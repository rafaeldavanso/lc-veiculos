<?php
/*
 * Recebe os dados do cliente quando ele libera o simulador de financiamento
 * e envia um e-mail para a loja. Precisa de hospedagem com PHP (ex.: Hostinger).
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function responder(int $status, array $dados): void
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    responder(405, ['ok' => false, 'erro' => 'metodo']);
}

$config = require __DIR__ . '/config.php';
$para = trim((string)($config['email_loja'] ?? ''));
$de = trim((string)($config['email_remetente'] ?? ''));
if (!filter_var($para, FILTER_VALIDATE_EMAIL) || stripos($para, 'CONFIGURAR@') === 0
    || !filter_var($de, FILTER_VALIDATE_EMAIL) || stripos($de, 'CONFIGURAR@') === 0) {
    responder(503, ['ok' => false, 'erro' => 'email_nao_configurado']);
}

// Só aceita pedidos vindos do próprio site.
$host = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
$origem = (string)($_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '');
$hostOrigem = strtolower((string)parse_url($origem, PHP_URL_HOST));
if ($host === '' || $hostOrigem === '' || preg_replace('/^www\./', '', $hostOrigem) !== preg_replace('/^www\./', '', preg_replace('/:\d+$/', '', $host))) {
    responder(403, ['ok' => false, 'erro' => 'origem']);
}

$bruto = file_get_contents('php://input', false, null, 0, 4096);
$d = json_decode((string)$bruto, true);
if (!is_array($d)) {
    responder(400, ['ok' => false, 'erro' => 'formato']);
}

// Campo anti-robô: pessoas não preenchem.
if (!empty($d['site'])) {
    responder(200, ['ok' => true]);
}

// Limite de envios por IP.
$ip = (string)($_SERVER['REMOTE_ADDR'] ?? '0');
$arq = sys_get_temp_dir() . '/lc_sim_' . hash('sha256', $ip . __DIR__);
$agora = time();
$janela = (int)($config['janela_segundos'] ?? 600);
$hist = [];
if (is_file($arq)) {
    $hist = array_filter(
        array_map('intval', explode(',', (string)file_get_contents($arq))),
        fn($t) => $t > $agora - $janela
    );
}
if (count($hist) >= (int)($config['max_envios'] ?? 5)) {
    responder(429, ['ok' => false, 'erro' => 'limite']);
}

// --- Validação (a mesma regra do navegador) ---
$limpa = fn($s) => trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)$s));

$nome = preg_replace('/\s+/u', ' ', $limpa($d['nome'] ?? ''));
$partes = array_filter(explode(' ', $nome), fn($p) => mb_strlen(preg_replace("/[.'-]/u", '', $p)) >= 2);
if (mb_strlen($nome) > 120 || !preg_match("/^[\p{L}' .-]+$/u", $nome) || count($partes) < 2) {
    responder(422, ['ok' => false, 'erro' => 'nome']);
}

$nasc = $limpa($d['nascimento'] ?? '');
$dt = DateTime::createFromFormat('!d/m/Y', $nasc);
if (!$dt || $dt->format('d/m/Y') !== $nasc) {
    responder(422, ['ok' => false, 'erro' => 'nascimento']);
}
$idade = $dt->diff(new DateTime('today'))->y;
if ($idade < 18 || $idade > 100 || $dt > new DateTime('today')) {
    responder(422, ['ok' => false, 'erro' => 'nascimento']);
}

function cpf_valido(string $cpf): bool
{
    $c = preg_replace('/\D/', '', $cpf);
    if (strlen($c) !== 11 || preg_match('/^(\d)\1{10}$/', $c)) {
        return false;
    }
    for ($t = 9; $t < 11; $t++) {
        $soma = 0;
        for ($i = 0; $i < $t; $i++) {
            $soma += (int)$c[$i] * ($t + 1 - $i);
        }
        $dv = ($soma * 10) % 11;
        if ($dv === 10) {
            $dv = 0;
        }
        if ((int)$c[$t] !== $dv) {
            return false;
        }
    }
    return true;
}

$cpfNum = preg_replace('/\D/', '', $limpa($d['cpf'] ?? ''));
if (!cpf_valido($cpfNum)) {
    responder(422, ['ok' => false, 'erro' => 'cpf']);
}
$cpf = substr($cpfNum, 0, 3) . '.' . substr($cpfNum, 3, 3) . '.' . substr($cpfNum, 6, 3) . '-' . substr($cpfNum, 9, 2);

if (empty($d['consentimento'])) {
    responder(422, ['ok' => false, 'erro' => 'consentimento']);
}

$pagina = $limpa($d['pagina'] ?? '');
if (!preg_match('#^https?://#i', $pagina)) {
    $pagina = '';
}

// --- E-mail ---
$quando = (new DateTime('now', new DateTimeZone('America/Sao_Paulo')))->format('d/m/Y \à\s H:i');
$texto = "Um cliente liberou o simulador de financiamento no site.\n\n"
    . "Nome: {$nome}\n"
    . "Data de nascimento: {$nasc} ({$idade} anos)\n"
    . "CPF: {$cpf}\n"
    . "Autorizou o uso dos dados: sim\n"
    . "Quando: {$quando}\n"
    . ($pagina !== '' ? "Página: {$pagina}\n" : '')
    . "\nSe ele tocar em \"Enviar Simulação\", a simulação completa chega pelo WhatsApp.\n";

$assunto = '=?UTF-8?B?' . base64_encode('Simulador de financiamento: ' . mb_substr($nome, 0, 60)) . '?=';
$cabecalhos = implode("\r\n", [
    'From: =?UTF-8?B?' . base64_encode('LC Veículos (site)') . '?= <' . $de . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

$enviado = mail($para, $assunto, $texto, $cabecalhos, '-f' . $de);

$hist[] = $agora;
@file_put_contents($arq, implode(',', $hist), LOCK_EX);

if (!$enviado) {
    responder(500, ['ok' => false, 'erro' => 'envio']);
}
responder(200, ['ok' => true]);
