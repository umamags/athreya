<?php
declare(strict_types=1);

// athreya API entry point. Endpoints are added to the switch below as they are designed.
// Deployed under /athreya/backend/public/, so routes are matched from the /api part on.

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function respond(mixed $data, int $status = 200): never
{
    http_response_code($status);
    echo json_encode(['data' => $data], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(string $message, int $status = 404): never
{
    http_response_code($status);
    echo json_encode(['error' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

$path = '/' . trim((string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH), '/');
if (($apiAt = strpos($path, '/api')) !== false) {
    $path = substr($path, $apiAt);
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    fail('Method not allowed', 405);
}

switch (true) {
    case $path === '/' || $path === '/api' || $path === '/api/health':
        respond([
            'status' => 'ok',
            'service' => 'athreya-api',
            'endpoints' => [],
        ]);

    default:
        fail('Not found');
}
