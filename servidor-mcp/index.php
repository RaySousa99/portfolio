<?php
// Servidor MCP de raysousa.com.br — https://raysousa.com.br/mcp
// Transporte Streamable HTTP, sem sessão e só de leitura: devolve informações públicas do site.
// Os dados vêm de servidor-mcp/dados.json, gerado por scripts/agentes.mjs a partir de js/projetos.js.

declare(strict_types=1);

const VERSAO_SERVIDOR = '1.0.0';
const VERSOES = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id, Last-Event-ID');
header('Access-Control-Expose-Headers: Mcp-Protocol-Version');
header('Cache-Control: no-store');

$metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($metodo === 'OPTIONS') { http_response_code(204); exit; }

// GET /mcp: este servidor não abre stream SSE (a especificação pede 405).
// Para quem abre o endereço no navegador, explica o que é e onde está o Server Card.
if ($metodo === 'GET' || $metodo === 'HEAD') {
  http_response_code(405);
  header('Allow: POST, OPTIONS');
  header('Content-Type: application/json; charset=utf-8');
  if ($metodo === 'GET') {
    echo json_encode([
      'mensagem' => 'Servidor MCP de Ray Sousa (Streamable HTTP). Envie requisições JSON-RPC via POST para este endereço.',
      'server_card' => 'https://raysousa.com.br/.well-known/mcp/server-card.json',
      'site' => 'https://raysousa.com.br/'
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
  }
  exit;
}
if ($metodo !== 'POST') { http_response_code(405); header('Allow: POST, GET, OPTIONS'); exit; }

function responder(int $status, $corpo = null): void {
  http_response_code($status);
  if ($corpo !== null) {
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($corpo, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  }
  exit;
}
function erro($id, int $codigo, string $msg): array {
  return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $codigo, 'message' => $msg]];
}
function texto($obj): array {
  return ['content' => [['type' => 'text', 'text' => json_encode($obj, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT)]]];
}

$bruto = file_get_contents('php://input', false, null, 0, 65536);
$msg = json_decode($bruto ?: '', true);
if (!is_array($msg)) responder(400, erro(null, -32700, 'JSON inválido'));
if (isset($msg[0])) responder(400, erro(null, -32600, 'Lotes (batch) não são aceitos'));
if (($msg['jsonrpc'] ?? null) !== '2.0' || !is_string($msg['method'] ?? null)) {
  // resposta de cliente ou mensagem sem método: só confirma o recebimento
  responder(isset($msg['result']) || isset($msg['error']) ? 202 : 400, isset($msg['result']) || isset($msg['error']) ? null : erro($msg['id'] ?? null, -32600, 'Requisição inválida'));
}

$id = $msg['id'] ?? null;
$m = $msg['method'];
$params = is_array($msg['params'] ?? null) ? $msg['params'] : [];

// notificações (sem id) não têm resposta
if (!array_key_exists('id', $msg)) responder(202);

$dados = json_decode((string) @file_get_contents(__DIR__ . '/dados.json'), true);
if (!is_array($dados)) responder(500, erro($id, -32603, 'Dados indisponíveis'));

$CATS = ['web', 'mobile', 'jogos', 'ia'];
$ferramentas = [
  [
    'name' => 'listar_projetos',
    'title' => 'Listar projetos',
    'description' => 'Lista os projetos do portfólio de Ray Sousa (sites, sistemas, apps e jogos), com resumo, tecnologias, status e links. Pode filtrar por categoria (web, mobile, jogos ou ia) e buscar por nome ou tecnologia.',
    'inputSchema' => ['type' => 'object', 'properties' => [
      'categoria' => ['type' => 'string', 'enum' => $CATS, 'description' => 'Filtra por categoria (opcional).'],
      'busca' => ['type' => 'string', 'description' => 'Texto para buscar no nome, resumo ou tecnologias (opcional).']
    ]],
    'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false]
  ],
  [
    'name' => 'ver_servicos_e_precos',
    'title' => 'Serviços e preços',
    'description' => 'Mostra os serviços oferecidos por Ray Sousa (landing page, site institucional, sistema ou app), com preço inicial, prazo estimado e o plano mensal de hospedagem e manutenção.',
    'inputSchema' => ['type' => 'object', 'properties' => new stdClass()],
    'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false]
  ],
  [
    'name' => 'obter_contato',
    'title' => 'Contato',
    'description' => 'Devolve as formas de falar com Ray Sousa: e-mail, WhatsApp (com link de mensagem pronta), LinkedIn, Instagram e GitHub. Pode receber um assunto para montar a mensagem do WhatsApp.',
    'inputSchema' => ['type' => 'object', 'properties' => [
      'assunto' => ['type' => 'string', 'description' => 'Assunto ou pedido para a mensagem do WhatsApp (opcional).']
    ]],
    'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false]
  ]
];

function normalizar(string $t): string {
  $t = mb_strtolower($t, 'UTF-8');
  $s = @iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $t);
  return $s === false ? $t : $s;
}

switch ($m) {
  case 'initialize':
    $pedida = $params['protocolVersion'] ?? '';
    responder(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => [
      'protocolVersion' => in_array($pedida, VERSOES, true) ? $pedida : VERSOES[0],
      'capabilities' => ['tools' => ['listChanged' => false]],
      'serverInfo' => ['name' => 'raysousa-portfolio', 'title' => 'Ray Sousa — Portfólio', 'version' => VERSAO_SERVIDOR, 'websiteUrl' => 'https://raysousa.com.br/'],
      'instructions' => 'Informações públicas de Ray Sousa, desenvolvedor web e mobile no Brasil: projetos, serviços com preços iniciais e contato. Todas as ferramentas são só de leitura.'
    ]]);

  case 'ping':
    responder(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => new stdClass()]);

  case 'tools/list':
    responder(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['tools' => $ferramentas]]);

  case 'tools/call':
    $nome = $params['name'] ?? '';
    $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
    if ($nome === 'listar_projetos') {
      $cat = in_array($args['categoria'] ?? null, $CATS, true) ? $args['categoria'] : null;
      $busca = is_string($args['busca'] ?? null) ? normalizar(trim(mb_substr($args['busca'], 0, 100))) : '';
      $lista = array_values(array_filter($dados['projetos'], function ($p) use ($cat, $busca) {
        if ($cat && !in_array($cat, $p['categorias'], true)) return false;
        if ($busca !== '' && strpos(normalizar($p['nome'] . ' ' . $p['resumo'] . ' ' . implode(' ', $p['tecnologias'])), $busca) === false) return false;
        return true;
      }));
      $r = texto(['total' => count($lista), 'projetos' => $lista]);
    } elseif ($nome === 'ver_servicos_e_precos') {
      $r = texto($dados['servicos']);
    } elseif ($nome === 'obter_contato') {
      $assunto = is_string($args['assunto'] ?? null) ? trim(mb_substr($args['assunto'], 0, 300)) : '';
      $c = $dados['contato'];
      $c['link_whatsapp'] = 'https://wa.me/5519999993744?text=' . rawurlencode('Olá, Ray! ' . ($assunto !== '' ? $assunto : 'Vi seu portfólio e quero conversar sobre um projeto.'));
      $r = texto($c);
    } else {
      responder(200, erro($id, -32602, 'Ferramenta desconhecida: ' . mb_substr((string) $nome, 0, 60)));
    }
    responder(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => $r]);

  case 'resources/list':
    responder(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['resources' => []]]);
  case 'prompts/list':
    responder(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['prompts' => []]]);

  default:
    responder(200, erro($id, -32601, 'Método não encontrado'));
}
