<?php
session_start();
if (empty($_SESSION['admin_logged_in'])) { header('Location: login.php'); exit; }
require_once __DIR__ . '/../api/lead_common.php';
header('Content-Type: text/html; charset=utf-8');
if (empty($_SESSION['csrf_token'])) $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
$statuses = ['new' => 'Yeni', 'qualified' => 'Nitelikli', 'visit' => 'Keşif', 'quoted' => 'Teklif', 'won' => 'Satış', 'lost' => 'Sonuçlanmadı', 'spam' => 'Spam'];
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!hash_equals($_SESSION['csrf_token'], $_POST['csrf'] ?? '')) { http_response_code(403); exit('Geçersiz işlem.'); }
    $id = $_POST['id'] ?? '';
    $status = $_POST['status'] ?? '';
    if (is_string($id) && preg_match('/^[a-f0-9]{32}$/', $id) && isset($statuses[$status])) {
        $stmt = $conn->prepare('UPDATE leads SET status = ? WHERE id = ?');
        $stmt->bind_param('ss', $status, $id);
        $stmt->execute();
        header('Location: leads.php'); exit;
    }
    $error = 'Durum güncellenemedi.';
}
$page = max(1, min(10000, (int)($_GET['page'] ?? 1)));
$offset = ($page - 1) * 30;
$filter = isset($statuses[$_GET['status'] ?? '']) ? $_GET['status'] : '';
$stmt = $conn->prepare("SELECT * FROM leads WHERE (? = '' OR status = ?) ORDER BY created_at DESC, id DESC LIMIT 31 OFFSET ?");
$stmt->bind_param('ssi', $filter, $filter, $offset);
$stmt->execute();
$rows = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
$hasNext = count($rows) > 30;
$rows = array_slice($rows, 0, 30);
$counts = $conn->query("SELECT status, COUNT(*) AS total FROM leads WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) GROUP BY status")->fetch_all(MYSQLI_ASSOC);
$events = $conn->query("SELECT event_name, COUNT(*) AS total FROM contact_events WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) GROUP BY event_name")->fetch_all(MYSQLI_ASSOC);
function h($value) { return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8'); }
?>
<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Talep Yönetimi — Özpen</title>
<style>
body{font-family:Arial,sans-serif;color:#262626;margin:0;background:#f6f6f4}header,main{max-width:1200px;margin:auto;padding:24px}header{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}a{color:#a51920}h1{font-size:26px;margin:0}h2{font-size:20px}.summary{display:flex;gap:20px;flex-wrap:wrap;background:white;padding:20px;margin-bottom:12px}.scroll{overflow:auto}table{border-collapse:collapse;background:white;width:100%;min-width:900px}th,td{padding:14px;text-align:left;vertical-align:top;border-bottom:1px solid #ddd}small{display:block;color:#666;line-height:1.7}select,button{padding:9px;margin:4px 0}button{cursor:pointer}p{line-height:1.6}.note{white-space:pre-wrap;max-width:280px;overflow-wrap:anywhere}nav{display:flex;gap:20px;padding:20px 0}.filter{margin:20px 0}
</style></head><body>
<header><h1>Teklif talepleri</h1><nav><a href="dashboard.php">Referanslar</a><a href="logout.php">Çıkış</a></nav></header>
<main>
<h2>Son 30 günde gelen talepler</h2>
<div class="summary"><?php foreach ($counts as $count): ?><span><?= h($statuses[$count['status']] ?? $count['status']) ?>: <strong><?= h($count['total']) ?></strong></span><?php endforeach; ?><?php if (!$counts): ?>Henüz talep yok.<?php endif; ?></div>
<p>Bu sayılar son 30 günde kaydedilen taleplerin güncel durumudur. Nitelikli: hizmet ve bölge uygunluğu telefon görüşmesiyle doğrulanmış talep. Satış: işletme tarafından sonuçlandırılmış iş.</p>
<div class="summary"><?php foreach ($events as $event): ?><span><?= $event['event_name'] === 'phone_click' ? 'Telefon tıklaması' : 'WhatsApp tıklaması' ?>: <strong><?= h($event['total']) ?></strong></span><?php endforeach; ?></div>
<p>Tıklamalar yalnızca ölçüm izni veren ziyaretçilerden sayılır. Arama yapıldığını, mesaj gönderildiğini veya satış oluştuğunu göstermez.</p>
<?php if ($error): ?><p role="alert"><?= h($error) ?></p><?php endif; ?>
<form method="get" class="filter"><label>Durum <select name="status"><option value="">Tümü</option><?php foreach ($statuses as $key => $label): ?><option value="<?= h($key) ?>" <?= $filter === $key ? 'selected' : '' ?>><?= h($label) ?></option><?php endforeach; ?></select></label><button>Filtrele</button></form>
<div class="scroll"><table><thead><tr><th>Tarih / Kayıt</th><th>Müşteri</th><th>Hizmet / Not</th><th>Kaynak</th><th>Durum</th></tr></thead><tbody>
<?php foreach ($rows as $row): ?>
<tr><td><?= h($row['created_at']) ?><small><?= h(substr($row['id'], 0, 8)) ?></small></td>
<td><?= h($row['name']) ?><br><a href="tel:<?= h($row['phone']) ?>"><?= h($row['phone']) ?></a><small><?= h($row['district']) ?></small></td>
<td><?= h($row['service']) ?><p class="note"><?= h($row['note']) ?></p></td>
<td><?= h($row['page_path']) ?><?php foreach ((json_decode($row['attribution'], true) ?: []) as $key => $value): ?><small><?= h($key) ?>: <?= h($value) ?></small><?php endforeach; ?></td>
<td><form method="post"><input type="hidden" name="csrf" value="<?= h($_SESSION['csrf_token']) ?>"><input type="hidden" name="id" value="<?= h($row['id']) ?>"><label>Durum <select name="status"><?php foreach ($statuses as $key => $label): ?><option value="<?= h($key) ?>" <?= $row['status'] === $key ? 'selected' : '' ?>><?= h($label) ?></option><?php endforeach; ?></select></label><br><button>Kaydet</button></form></td></tr>
<?php endforeach; ?>
<?php if (!$rows): ?><tr><td colspan="5">Bu görünümde talep yok.</td></tr><?php endif; ?>
</tbody></table></div>
<nav><?php if ($page > 1): ?><a href="?page=<?= $page - 1 ?>&amp;status=<?= h($filter) ?>">Önceki</a><?php endif; ?><?php if ($hasNext): ?><a href="?page=<?= $page + 1 ?>&amp;status=<?= h($filter) ?>">Sonraki</a><?php endif; ?></nav>
</main></body></html>
