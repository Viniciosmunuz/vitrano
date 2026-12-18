/**
 * Verificador de configuracao do Supabase.
 *
 *   npm run check:supabase
 *
 * Le o .env.local, tenta falar com o seu projeto e diz, item a item, o que
 * ja esta pronto e o que falta. Nao grava nada e nao imprime chaves.
 */
import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? '';
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? '';
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? '';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? '';

const lines = [];
let failures = 0;
let warnings = 0;

const ok = (msg) => lines.push(`  \x1b[32m✓\x1b[0m ${msg}`);
const warn = (msg) => { warnings += 1; lines.push(`  \x1b[33m!\x1b[0m ${msg}`); };
const fail = (msg) => { failures += 1; lines.push(`  \x1b[31m✗\x1b[0m ${msg}`); };
const title = (msg) => lines.push(`\n\x1b[1m${msg}\x1b[0m`);

title('Variáveis de ambiente');

const urlLooksValid = /^https?:\/\/.+/.test(url);

if (!url) fail('NEXT_PUBLIC_SUPABASE_URL não definida (.env.local)');
else if (url.startsWith('sb_')) fail('NEXT_PUBLIC_SUPABASE_URL recebeu uma chave — aqui vai o endereço do projeto (https://....supabase.co)');
else if (!urlLooksValid) fail('NEXT_PUBLIC_SUPABASE_URL não é um endereço http(s) válido');
else if (url.includes('/rest/v1') || url.includes('/auth/v1') || url.includes('/storage/v1')) fail('NEXT_PUBLIC_SUPABASE_URL deve ser só o endereço do projeto, sem /rest/v1 no final');
else if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url)) warn(`NEXT_PUBLIC_SUPABASE_URL com formato inesperado: ${url}`);
else ok('NEXT_PUBLIC_SUPABASE_URL definida');

if (!anonKey) fail('NEXT_PUBLIC_SUPABASE_ANON_KEY não definida (.env.local)');
else if (anonKey.startsWith('sb_secret_')) fail('NEXT_PUBLIC_SUPABASE_ANON_KEY recebeu a chave SECRETA — use a publicável (sb_publishable_...)');
else if (anonKey.startsWith('sb_publishable_')) ok('NEXT_PUBLIC_SUPABASE_ANON_KEY definida (chave publicável)');
else if (anonKey.startsWith('ey')) ok('NEXT_PUBLIC_SUPABASE_ANON_KEY definida (anon key legada)');
else warn('NEXT_PUBLIC_SUPABASE_ANON_KEY com formato inesperado');

if (!serviceKey) warn('SUPABASE_SERVICE_ROLE_KEY não definida — o contador de cliques do botão COMPRAR fica desligado');
else if (serviceKey === anonKey) fail('SUPABASE_SERVICE_ROLE_KEY é igual à chave pública — use a chave secreta');
else if (serviceKey.startsWith('sb_publishable_')) fail('SUPABASE_SERVICE_ROLE_KEY recebeu a chave publicável — use a secreta (sb_secret_...)');
else if (serviceKey.startsWith('sb_secret_')) ok('SUPABASE_SERVICE_ROLE_KEY definida (chave secreta)');
else if (serviceKey.startsWith('ey')) ok('SUPABASE_SERVICE_ROLE_KEY definida (service_role legada)');
else warn('SUPABASE_SERVICE_ROLE_KEY com formato inesperado');

if (!siteUrl) warn('NEXT_PUBLIC_SITE_URL não definida — canonical, sitemap e Open Graph usarão o valor padrão');
else ok(`NEXT_PUBLIC_SITE_URL = ${siteUrl}`);

if (!urlLooksValid || !anonKey) {
  lines.push('\nFalta a URL do projeto ou a chave publicável. Preencha o .env.local e rode de novo.');
  console.log(lines.join('\n'));
  process.exit(1);
}

const supabase = createClient(url, anonKey, { auth: { persistSession: false } });

title('Tabelas (leitura pública, como um visitante)');

const tables = ['categories', 'products', 'banners', 'articles'];
const counts = {};

for (const table of tables) {
  const { count, error } = await supabase.from(table).select('*', { count: 'exact', head: true });
  if (error) {
    if (error.code === '42P01' || /does not exist/i.test(error.message)) {
      fail(`${table}: tabela não existe — rode supabase/schema.sql no SQL Editor`);
    } else if (/fetch failed|ENOTFOUND|network/i.test(error.message)) {
      fail(`${table}: não foi possível falar com o projeto — confira NEXT_PUBLIC_SUPABASE_URL`);
    } else if (/invalid api key|jwt/i.test(error.message)) {
      fail(`${table}: chave recusada — confira NEXT_PUBLIC_SUPABASE_ANON_KEY`);
    } else {
      fail(`${table}: ${error.message}`);
    }
    continue;
  }
  counts[table] = count ?? 0;
  ok(`${table}: ${count ?? 0} ${count === 1 ? 'registro visível' : 'registros visíveis'}`);
}

if (counts.categories === 0) {
  warn('Nenhuma categoria ativa — rode supabase/seed.sql para criar as 10 categorias iniciais');
}
if (counts.products === 0) {
  warn('Nenhum produto ativo — cadastre em /admin/produtos (até lá a vitrine aparece vazia)');
}

title('Segurança');

// Com a anon key, escrever tem de ser negado pela RLS.
const { error: writeError } = await supabase
  .from('categories')
  .insert({ name: '__teste_rls__', slug: `__teste_rls_${Date.now()}` });

if (!writeError) {
  fail('A anon key conseguiu gravar em categories — revise as políticas de RLS do schema.sql');
} else if (writeError.code === '42501' || /row-level security|permission denied/i.test(writeError.message)) {
  ok('RLS bloqueia escrita anônima, como esperado');
} else if (writeError.code === '42P01') {
  fail('categories: tabela não existe');
} else if (/fetch failed|ENOTFOUND|network/i.test(writeError.message)) {
  fail('Não foi possível testar a RLS: o projeto não respondeu');
} else {
  warn(`Escrita anônima recusada com mensagem inesperada: ${writeError.message}`);
}

title('Service role e contador de cliques');

if (!serviceKey) {
  warn('Pulado: SUPABASE_SERVICE_ROLE_KEY não definida');
} else {
  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });
  const { error: rpcError } = await admin.rpc('increment_product_views', {
    product_id: '00000000-0000-0000-0000-000000000000',
  });
  if (!rpcError) ok('Função increment_product_views disponível');
  else if (/could not find the function|does not exist/i.test(rpcError.message)) {
    fail('Função increment_product_views não encontrada — rode supabase/schema.sql por inteiro');
  } else if (/invalid api key|jwt/i.test(rpcError.message)) {
    fail('SUPABASE_SERVICE_ROLE_KEY inválida');
  } else {
    warn(`Resposta inesperada da função: ${rpcError.message}`);
  }
}

title('Autenticação do painel');

try {
  const base = url.endsWith('/') ? url.slice(0, -1) : url;
  const health = await fetch(`${base}/auth/v1/health`, { headers: { apikey: anonKey } });
  if (health.ok) ok('Serviço de autenticação respondendo');
  else fail(`Serviço de autenticação respondeu com HTTP ${health.status}`);
} catch {
  fail('Não foi possível falar com o serviço de autenticação — confira a URL do projeto');
}
lines.push('  \x1b[2m•\x1b[0m Crie o usuário admin em Authentication → Users, com "Auto Confirm User" marcado.');

const resumo = failures
  ? `\n\x1b[31m${failures} ${failures === 1 ? 'problema' : 'problemas'}\x1b[0m` +
    (warnings ? ` e \x1b[33m${warnings} ${warnings === 1 ? 'aviso' : 'avisos'}\x1b[0m.` : '.')
  : warnings
    ? `\n\x1b[32mConexão ok\x1b[0m, com \x1b[33m${warnings} ${warnings === 1 ? 'aviso' : 'avisos'}\x1b[0m.`
    : '\n\x1b[32mTudo pronto.\x1b[0m O site já pode sair do modo demonstração.';

console.log(`${lines.join('\n')}\n${resumo}\n`);
process.exit(failures ? 1 : 0);
