<?php
require_once __DIR__ . '/lead_common.php';
$data = lead_body();
if (($data['analytics_consent'] ?? false) !== true || !lead_uuid($data['event_key'] ?? null) || !in_array($data['event_name'] ?? '', ['phone_click', 'whatsapp_click'], true)) lead_json(['success' => false], 422);
lead_rate_limit($conn, 'events');
$name = $data['event_name'];
$key = strtolower($data['event_key']);
$service = lead_service($data['service'] ?? '') ? $data['service'] : '';
$path = lead_path($data['page_path'] ?? '/');
$stmt = $conn->prepare('INSERT IGNORE INTO contact_events (event_key, event_name, service, page_path) VALUES (?, ?, ?, ?)');
$stmt->bind_param('ssss', $key, $name, $service, $path);
$stmt->execute();
lead_json(['success' => true]);
