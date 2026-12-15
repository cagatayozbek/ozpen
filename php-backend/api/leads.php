<?php
require_once __DIR__ . '/lead_common.php';
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
$data = lead_body();
lead_rate_limit($conn, 'leads');
if (!empty($data['website'])) lead_json(['success' => false, 'message' => 'Kayıt yapılamadı.'], 422);
if (!lead_uuid($data['request_key'] ?? null)) lead_json(['success' => false], 422);
$name = lead_text($data, 'name', 120);
$phone = lead_text($data, 'phone', 20);
$district = lead_text($data, 'district', 160);
$service = lead_text($data, 'service', 40);
$note = lead_text($data, 'note', 2000, false);
$phone = preg_replace('/[\s().-]/', '', $phone);
if (!preg_match('/^(?:\+90|90|0)?5[0-9]{9}$/', $phone) && !preg_match('/^(?:\+90|90|0)?[234][0-9]{9}$/', $phone)) lead_json(['success' => false, 'message' => 'Geçerli bir Türkiye telefon numarası yazın.'], 422);
if (!lead_service($service) || ($data['privacy_version'] ?? '') !== '2026-11-16') lead_json(['success' => false, 'message' => 'Form bilgilerini kontrol edin.'], 422);
$path = lead_path($data['page_path'] ?? '/');
$attribution = [];
if (($data['analytics_consent'] ?? false) === true && is_array($data['attribution'] ?? null)) {
    foreach (['utm_source', 'utm_medium', 'utm_campaign', 'utm_id'] as $key) {
        $value = $data['attribution'][$key] ?? '';
        if (is_string($value) && preg_match('/^[a-zA-Z0-9_.-]{1,100}$/', $value)) $attribution[$key] = $value;
    }
}
if (($data['ads_consent'] ?? false) === true && is_array($data['attribution'] ?? null)) {
    foreach (['gclid', 'gbraid', 'wbraid'] as $key) {
        $value = $data['attribution'][$key] ?? '';
        if (is_string($value) && preg_match('/^[a-zA-Z0-9_.-]{1,200}$/', $value)) $attribution[$key] = $value;
    }
}
$attribution = json_encode($attribution, JSON_UNESCAPED_UNICODE);
$id = bin2hex(random_bytes(16));
$key = strtolower($data['request_key']);
$version = '2026-11-16';
try {
    $stmt = $conn->prepare('INSERT INTO leads (id, request_key, name, phone, district, service, note, page_path, attribution, privacy_version) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    $stmt->bind_param('ssssssssss', $id, $key, $name, $phone, $district, $service, $note, $path, $attribution, $version);
    $stmt->execute();
} catch (mysqli_sql_exception $error) {
    if ($error->getCode() !== 1062) throw $error;
    // A retry must return the original ID, never create another lead.
    $stmt = $conn->prepare('SELECT id, name, phone, district, service, note FROM leads WHERE request_key = ?');
    $stmt->bind_param('s', $key);
    $stmt->execute();
    $existing = $stmt->get_result()->fetch_assoc();
    if (!$existing || $existing['name'] !== $name || $existing['phone'] !== $phone || $existing['district'] !== $district || $existing['service'] !== $service || $existing['note'] !== $note) lead_json(['success' => false, 'message' => 'Form değişti. Sayfayı yenileyip tekrar deneyin.'], 409);
    lead_json(['success' => true, 'id' => $existing['id'], 'created' => false]);
}
lead_json(['success' => true, 'id' => $id, 'created' => true], 201);
