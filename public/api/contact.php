<?php

declare(strict_types=1);

const SENDER_NAME = 'Glanzwerk Reinigungsservice';
const BREVO_ENDPOINT = 'https://api.brevo.com/v3/smtp/email';
const SONSTIGES_SLUG = 'sonstiges';
const DEFAULT_TO_EMAIL = 'info@glanzwerkberlin.de';
const MAX_BODY_BYTES = 65536;
const RATE_LIMIT = 6;
const RATE_WINDOW_SECONDS = 600;
const MAX_LENGTHS = [
    'service' => 300,
    'serviceOther' => 2000,
    'name' => 200,
    'email' => 200,
    'phone' => 50,
    'message' => 5000,
];
const VALUE_KEYS = ['service', 'serviceOther', 'name', 'email', 'phone', 'message', 'privacy'];
const MAX_DETAILS_ENTRIES = 15;
const MAX_DETAIL_KEY_LENGTH = 60;
const MAX_DETAIL_VALUE_LENGTH = 300;

function respond(int $status, array $payload, array $headers = []): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    foreach ($headers as $name => $value) {
        header($name . ': ' . $value);
    }
    echo json_encode($payload);
    exit;
}

function textLength(string $value): int
{
    return mb_strlen($value, 'UTF-8');
}

function readValues(mixed $raw): ?array
{
    if (!is_array($raw)) {
        return null;
    }
    $values = [];
    foreach (VALUE_KEYS as $key) {
        $incoming = $raw[$key] ?? null;
        if ($key === 'privacy') {
            $values['privacy'] = $incoming === true;
            continue;
        }
        if (!is_string($incoming)) {
            return null;
        }
        if (isset(MAX_LENGTHS[$key]) && textLength($incoming) > MAX_LENGTHS[$key]) {
            return null;
        }
        $values[$key] = $incoming;
    }
    return $values;
}

function readDetails(mixed $raw): array
{
    if (!is_array($raw) || array_is_list($raw)) {
        return [];
    }
    $details = [];
    foreach (array_slice($raw, 0, MAX_DETAILS_ENTRIES, true) as $key => $value) {
        $key = (string) $key;
        if (!is_string($value)) {
            continue;
        }
        if (textLength($key) > MAX_DETAIL_KEY_LENGTH || textLength($value) > MAX_DETAIL_VALUE_LENGTH) {
            continue;
        }
        $details[$key] = $value;
    }
    return $details;
}

function readContext(mixed $raw): array
{
    if (!is_array($raw)) {
        return ['source' => '', 'honeypot' => '', 'details' => [], 'kind' => 'request'];
    }
    return [
        'source' => is_string($raw['source'] ?? null) ? mb_substr($raw['source'], 0, 200, 'UTF-8') : '',
        'honeypot' => is_string($raw['honeypot'] ?? null) ? $raw['honeypot'] : '',
        'details' => readDetails($raw['details'] ?? null),
        'kind' => ($raw['kind'] ?? null) === 'estimate' ? 'estimate' : 'request',
    ];
}

function isValid(array $values): bool
{
    foreach (['service', 'name', 'email'] as $field) {
        if (trim($values[$field]) === '') {
            return false;
        }
    }
    if ($values['privacy'] !== true) {
        return false;
    }
    if (!preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]+$/u', $values['email'])) {
        return false;
    }
    if ($values['service'] === SONSTIGES_SLUG && trim($values['serviceOther']) === '') {
        return false;
    }
    return true;
}

function privateDirectory(): string
{
    return dirname(__DIR__) . '/_privat';
}

function loadConfig(): array
{
    $file = privateDirectory() . '/kontakt-config.php';
    $config = is_file($file) ? require $file : [];
    return is_array($config) ? $config : [];
}

function rateLimitAllows(string $ip): array
{
    $directory = privateDirectory() . '/kontakt-ratelimit';
    if (!is_dir($directory) && !@mkdir($directory, 0700) && !is_dir($directory)) {
        return [true, 0];
    }
    foreach (glob($directory . '/*') ?: [] as $stale) {
        if (is_file($stale) && filemtime($stale) < time() - 2 * RATE_WINDOW_SECONDS) {
            @unlink($stale);
        }
    }
    $handle = @fopen($directory . '/' . hash('sha256', $ip), 'c+');
    if ($handle === false) {
        return [true, 0];
    }
    flock($handle, LOCK_EX);
    $now = time();
    $hits = array_values(array_filter(
        array_map('intval', explode(',', (string) stream_get_contents($handle))),
        static fn (int $time): bool => $time > 0 && $now - $time < RATE_WINDOW_SECONDS,
    ));
    $allowed = count($hits) < RATE_LIMIT;
    if ($allowed) {
        $hits[] = $now;
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, implode(',', $hits));
    flock($handle, LOCK_UN);
    fclose($handle);
    $retryAfter = $allowed ? 0 : max(1, $hits[0] + RATE_WINDOW_SECONDS - $now);
    return [$allowed, $retryAfter];
}

function serviceLabel(array $values): string
{
    if ($values['service'] === SONSTIGES_SLUG) {
        $other = trim($values['serviceOther']);
        return $other !== '' ? $other : 'Sonstiges';
    }
    $file = __DIR__ . '/leistungen.json';
    $labels = is_file($file) ? json_decode((string) file_get_contents($file), true) : null;
    if (is_array($labels) && is_string($labels[$values['service']] ?? null)) {
        return $labels[$values['service']];
    }
    return $values['service'];
}

function buildText(array $values, array $context, string $label): string
{
    $lines = [
        $context['kind'] === 'estimate'
            ? 'Ereignis: Preisrechner – Richtwert berechnet (noch keine abgeschickte Anfrage)'
            : 'Ereignis: Website-Anfrage – abgeschickt',
        'Quelle: ' . ($context['source'] !== '' ? $context['source'] : 'unbekannt'),
        'Leistung: ' . $label,
        'Name: ' . $values['name'],
        'E-Mail: ' . $values['email'],
        'Telefon: ' . (trim($values['phone']) !== '' ? trim($values['phone']) : 'nicht angegeben'),
        'Nachricht: ' . (trim($values['message']) !== '' ? trim($values['message']) : 'keine'),
    ];
    foreach ($context['details'] as $key => $value) {
        $lines[] = $key . ': ' . $value;
    }
    return implode("\n", $lines);
}

function sendMail(array $values, array $context, array $config): bool
{
    $apiKey = (string) ($config['brevo_api_key'] ?? '');
    $from = (string) ($config['contact_from_email'] ?? '');
    if ($apiKey === '' || $from === '') {
        error_log('[kontakt] Brevo-Zugangsdaten fehlen');
        return false;
    }
    $to = (string) ($config['contact_to_email'] ?? '') ?: DEFAULT_TO_EMAIL;
    $label = serviceLabel($values);
    $subject = $context['kind'] === 'estimate'
        ? 'Preisrechner genutzt – ' . $label
        : 'Neue Website-Anfrage – ' . $label;

    $payload = json_encode([
        'sender' => ['name' => SENDER_NAME, 'email' => $from],
        'to' => [['email' => $to]],
        'subject' => $subject,
        'textContent' => buildText($values, $context, $label),
        'replyTo' => ['email' => $values['email'], 'name' => $values['name']],
    ], JSON_UNESCAPED_UNICODE);

    $curl = curl_init(BREVO_ENDPOINT);
    curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_HTTPHEADER => ['api-key: ' . $apiKey, 'Content-Type: application/json', 'Accept: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 15,
    ]);
    $body = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    $error = curl_error($curl);

    if ($body === false) {
        error_log('[kontakt] Netzwerkfehler bei Brevo: ' . $error);
        return false;
    }
    if ($status < 200 || $status >= 300) {
        $decoded = json_decode((string) $body, true);
        $detail = is_array($decoded) && is_string($decoded['message'] ?? null) ? ': ' . $decoded['message'] : '';
        error_log('[kontakt] Brevo antwortete ' . $status . $detail);
        return false;
    }
    return true;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['error' => 'method_not_allowed'], ['Allow' => 'POST']);
}

$rawBody = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
if ($rawBody === false || strlen($rawBody) > MAX_BODY_BYTES) {
    respond(400, ['error' => 'invalid_payload']);
}

try {
    $body = json_decode($rawBody, true, 16, JSON_THROW_ON_ERROR);
} catch (JsonException) {
    respond(400, ['error' => 'invalid_json']);
}

$body = is_array($body) ? $body : [];
$values = readValues($body['values'] ?? null);
$context = readContext($body['context'] ?? null);

if ($values === null) {
    respond(400, ['error' => 'invalid_payload']);
}

if ($context['honeypot'] !== '') {
    respond(200, ['ok' => true]);
}

if (!isValid($values)) {
    respond(400, ['error' => 'validation_failed']);
}

$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '');
if ($ip !== '') {
    [$allowed, $retryAfter] = rateLimitAllows($ip);
    if (!$allowed) {
        respond(429, ['error' => 'rate_limited'], ['Retry-After' => (string) $retryAfter]);
    }
}

if (!sendMail($values, $context, loadConfig())) {
    respond(503, ['error' => 'delivery_unavailable']);
}

respond(200, ['ok' => true]);
