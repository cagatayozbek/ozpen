<?php
// Used by the public lead endpoints and the authenticated lead inbox.
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Content-Type: application/json; charset=utf-8');

set_exception_handler(function ($error) {
    error_log('Lead endpoint: ' . get_class($error));
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Kayıt şu anda yapılamıyor. Lütfen tekrar deneyin veya bizi arayın.']);
});

// Environment configuration also allows isolated local/integration testing.
if (getenv('OZPEN_DB_NAME')) {
    $conn = new mysqli(getenv('OZPEN_DB_HOST') ?: '127.0.0.1', getenv('OZPEN_DB_USER') ?: 'root', getenv('OZPEN_DB_PASS') ?: '', getenv('OZPEN_DB_NAME'), (int)(getenv('OZPEN_DB_PORT') ?: 3306));
    $conn->set_charset('utf8mb4');
} else {
    require_once __DIR__ . '/../config.php';
}

function lead_json($payload, $code = 200) {
    http_response_code($code);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function lead_body() {
    $origins = ['https://ozpenpvc.com.tr', 'https://www.ozpenpvc.com.tr'];
    if (getenv('OZPEN_DEV') === '1') {
        $origins = array_merge($origins, ['http://localhost:4321', 'http://127.0.0.1:4321', 'http://localhost:3000']);
    }
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin && !in_array($origin, $origins, true)) lead_json(['success' => false, 'message' => 'Geçersiz kaynak.'], 403);
    if ($origin) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
    }
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') lead_json([], 204);
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        header('Allow: POST, OPTIONS');
        lead_json(['success' => false], 405);
    }
    if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) lead_json(['success' => false], 415);
    $raw = file_get_contents('php://input', false, null, 0, 16385);
    if (strlen($raw) > 16384) lead_json(['success' => false], 413);
    $data = json_decode($raw, true);
    if (!is_array($data)) lead_json(['success' => false, 'message' => 'Geçersiz veri.'], 400);
    return $data;
}

function lead_text($data, $key, $max, $required = true) {
    $value = $data[$key] ?? '';
    if (!is_string($value) || !mb_check_encoding($value, 'UTF-8')) lead_json(['success' => false, 'message' => 'Geçersiz alan: ' . $key], 422);
    $value = trim($value);
    if (($required && $value === '') || mb_strlen($value) > $max || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', $value)) lead_json(['success' => false, 'message' => 'Lütfen form bilgilerinizi kontrol edin.'], 422);
    return $value;
}

function lead_uuid($value) {
    return is_string($value) && preg_match('/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i', $value);
}

function lead_service($value) {
    return in_array($value, ['PVC Pencere', 'PVC Kapı', 'Cam Balkon', 'Hepsi'], true);
}

function lead_path($value) {
    // Never persist arbitrary URLs, search strings, fragments or personal data.
    $paths = ['/', '/perakende', '/ev-pencere-kapi', '/ankara-pvc-pencere', '/ankara-cam-balkon', '/iletisim', '/kurumsal', '/referanslar'];
    if (in_array($value, $paths, true)) return $value;
    if (is_string($value) && strpos($value, '/urunler') === 0) return '/urunler';
    return '/';
}

function lead_rate_limit($conn, $group) {
    $salt = getenv('OZPEN_RATE_SALT') ?: (defined('DB_PASS') ? DB_PASS : 'local-development');
    $window = (int)floor(time() / 600);
    $bucket = hash_hmac('sha256', $group . ($_SERVER['REMOTE_ADDR'] ?? '') . $window, $salt);
    $stmt = $conn->prepare('INSERT INTO lead_rate_limits (bucket_key, expires_at) VALUES (?, DATE_ADD(NOW(), INTERVAL 20 MINUTE)) ON DUPLICATE KEY UPDATE hits = hits + 1');
    $stmt->bind_param('s', $bucket);
    $stmt->execute();
    $stmt = $conn->prepare('SELECT hits FROM lead_rate_limits WHERE bucket_key = ?');
    $stmt->bind_param('s', $bucket);
    $stmt->execute();
    $hits = (int)$stmt->get_result()->fetch_assoc()['hits'];
    $conn->query('DELETE FROM lead_rate_limits WHERE expires_at < NOW() LIMIT 100');
    if ($hits > ($group === 'leads' ? 10 : 60)) {
        header('Retry-After: 600');
        lead_json(['success' => false, 'message' => 'Çok fazla deneme yaptınız. Bir süre sonra tekrar deneyin veya bizi arayın.'], 429);
    }
}
