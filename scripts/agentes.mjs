// Gera, a partir de js/projetos.js: as páginas de cada projeto (projetos/<id>.html),
// llms.txt, index.md, sitemap.xml e o bloco JSON-LD do index.html.
// Antes, se entrou imagem nova: python3 scripts/miniaturas.py
// Uso: node scripts/agentes.mjs   (rode sempre que mudar projetos ou contatos)
import fs from 'node:fs';
import vm from 'node:vm';

const SITE = 'https://raysousa.com.br';
const PESSOA = {
  nome: 'Ray Sousa', nomeCompleto: 'José Rai Sousa Leite',
  cargo: 'Desenvolvedor Web & Full Stack',
  email: 'contato@raysousa.com.br', telefone: '+55 19 99999-3744', whatsapp: 'https://wa.me/5519999993744',
  github: 'https://github.com/RaySousa99',
  resumo: 'Desenvolvedor independente no Brasil. Crio sites, sistemas, apps Android e jogos do zero até a publicação. Atendo pequenos negócios e empresas com sites, sistemas e apps sob medida.'
};
const PERFIS = [PESSOA.github, 'https://www.linkedin.com/in/raysousaleite/', 'https://www.instagram.com/raysousa.tech/', 'https://raysousa99.github.io/portfolio/'];

const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('js/projetos.js', 'utf8'), ctx);
const projetos = ctx.window.PROJETOS;
const STATUS = { 'no-ar': 'No ar', prototipo: 'Protótipo', dev: 'Em desenvolvimento' };
const hoje = new Date().toISOString().slice(0, 10);
const abs = u => u.startsWith('http') ? u : `${SITE}/${u}`;
const stack = p => p.stack.flatMap(t => t.split(' · '));

// llms.txt
let llms = `# ${PESSOA.nome} — Portfólio\n\n> ${PESSOA.resumo}\n\n`;
llms += `${PESSOA.nomeCompleto} (${PESSOA.nome}), ${PESSOA.cargo}. Autodidata, trabalha com React, Next.js, TypeScript, Node.js, Django, Go, PostgreSQL, Kotlin e Jetpack Compose.\n\n`;
llms += `## Páginas\n\n- [Página inicial](${SITE}/): projetos em destaque, habilidades, como trabalho, sobre e contato\n- [Página inicial em Markdown](${SITE}/index.md): versão em texto para agentes\n- [Serviços](${SITE}/servicos.html): criação de sites, sistemas web e apps Android\n- [Todos os projetos](${SITE}/projetos.html): lista completa com filtros\n- [Sobre](${SITE}/sobre.html): quem é Ray Sousa\n- [Contato](${SITE}/contato.html): e-mail, WhatsApp e GitHub\n- [Currículo (PDF)](${SITE}/curriculo-ray-sousa.pdf)\n- [Termos e privacidade](${SITE}/privacidade.html)\n\n## Projetos\n\n`;
for (const p of projetos) {
  const link = `${SITE}/projetos/${p.id}.html`;
  llms += `- [${p.titulo}](${link})${STATUS[p.status] ? ` (${STATUS[p.status]})` : ''}: ${p.resumo}${p.github && p.site ? ` Código: ${p.github}` : ''}\n`;
}
llms += `\n## Serviços e preços\n\n- Landing page: a partir de R$ 900 (7 a 10 dias)\n- Site institucional: a partir de R$ 1.500 (15 a 20 dias)\n- Sistema ou app: a partir de R$ 4.500 (30 dias ou mais, sob consulta)\n- Plano de hospedagem e manutenção: a partir de R$ 59/mês\n- Preço e prazo finais após o briefing: ${SITE}/servicos.html\n`;
llms += `\n## Contato\n\n- E-mail: ${PESSOA.email}\n- WhatsApp: ${PESSOA.whatsapp}\n- GitHub: ${PESSOA.github}\n- LinkedIn: https://www.linkedin.com/in/raysousaleite/\n- Instagram: https://www.instagram.com/raysousa.tech/\n`;
fs.writeFileSync('llms.txt', llms);

// index.md (versão Markdown da página inicial)
let md = `# ${PESSOA.nome} — ${PESSOA.cargo}\n\n${PESSOA.resumo}\n\n## Projetos\n\n`;
for (const p of projetos) {
  md += `### ${p.titulo}${STATUS[p.status] ? ` — ${STATUS[p.status]}` : ''}\n\n${p.resumo}\n\n`;
  if (p.recursos?.length) md += p.recursos.map(r => `- ${r}`).join('\n') + '\n\n';
  md += `Tecnologias: ${stack(p).join(', ')}\n\n`;
  if (p.site) md += `- Site: ${p.site}\n`;
  if (p.github) md += `- Código: ${p.github}\n`;
  md += '\n';
}
md += `## Serviços e preços\n\n- Landing page: a partir de R$ 900, prazo estimado de 7 a 10 dias\n- Site institucional: a partir de R$ 1.500, prazo estimado de 15 a 20 dias\n- Sistema ou app: a partir de R$ 4.500, 30 dias ou mais, sob consulta\n- Plano de hospedagem e manutenção: a partir de R$ 59/mês (sistemas e apps a partir de R$ 149/mês)\n\nPreço e prazo finais são definidos após o briefing. Detalhes e perguntas frequentes: ${SITE}/servicos.html\n\n`;
md += `## Habilidades\n\n- Front-end: HTML, CSS, JavaScript, React, Next.js, TypeScript, Tailwind, PWA\n- Back-end: Node.js, Django, Django REST, Supabase, PostgreSQL, WebSocket, Python, APIs REST\n- Ferramentas: Git, GitHub, Mercado Pago, VS Code\n- Aprendendo agora: Vite, Go, Netlify, Android, Kotlin, Jetpack Compose, Canvas 2D, Godot\n\n`;
md += `## Sobre\n\nSou ${PESSOA.nomeCompleto}, o Ray, desenvolvedor independente no Brasil. Aprendi construindo projetos de verdade e colocando no ar. Estudo por conta própria, com cursos, documentação e ferramentas de IA. Hoje atendo pequenos negócios e empresas com sites, sistemas e apps sob medida, e sigo aprofundando em back-end.\n\nCurrículo: ${SITE}/curriculo-ray-sousa.pdf\n\n`;
md += `## Contato\n\n- E-mail: ${PESSOA.email}\n- WhatsApp: ${PESSOA.whatsapp}\n- Site: ${SITE}/\n- GitHub: ${PESSOA.github}\n- LinkedIn: https://www.linkedin.com/in/raysousaleite/\n- Instagram: https://www.instagram.com/raysousa.tech/\n`;
md += `\n## Páginas do site\n\n- [Sobre](${SITE}/sobre.html)\n- [Contato](${SITE}/contato.html)\n- [Serviços e preços](${SITE}/servicos.html)\n- [Todos os projetos](${SITE}/projetos.html)\n- [Termos de uso e privacidade](${SITE}/privacidade.html)\n`;
fs.writeFileSync('index.md', md);

const WA = msg => 'https://wa.me/5519999993744?text=' + encodeURIComponent(msg);
// páginas de cada projeto
const imgCtx = { window: {} }; vm.createContext(imgCtx);
vm.runInContext(fs.readFileSync('js/imagens.js', 'utf8'), imgCtx);
const IMG = imgCtx.window.IMAGENS;
const siteJs = fs.readFileSync('js/site.js', 'utf8');
const ICO = vm.runInNewContext('(' + siteJs.match(/const ICO = (\{[\s\S]*?\});/)[1] + ')');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const STATUS_LONGO = { 'no-ar': 'No ar', prototipo: 'Protótipo funcional', dev: 'Em desenvolvimento' };
const CSP = `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests`;
const TIPO = { jogos: 'VideoGame', mobile: 'MobileApplication', ia: 'SoftwareApplication', web: 'WebApplication' };
const pill = t => {
  const f = ICO[t];
  const ic = f ? `<img src="../img/icons/${f.replace(/[*#]$/, '')}.svg" alt=""${f.endsWith('*') ? ' class="inv"' : f.endsWith('#') ? ' class="mono"' : ''} width="16" height="16">` : '';
  return `<span class="pill">${ic}${esc(t)}</span>`;
};
const imgTag = (src, sizes, alt, lazy = true) => {
  const i = IMG[src];
  return `<img src="../${esc(i.t)}" srcset="../${esc(i.t)} ${i.tw}w, ../${esc(src)} ${i.w}w" sizes="${sizes}" width="${i.w}" height="${i.h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">`;
};
fs.mkdirSync('projetos', { recursive: true });
for (const p of projetos) {
  const url = `${SITE}/projetos/${p.id}.html`;
  const titulo = `${p.titulo} — Projeto de ${PESSOA.nome}`;
  const desc = p.resumo.length > 155 ? p.resumo.slice(0, 152).replace(/\s+\S*$/, '') + '…' : p.resumo;
  const tipo = TIPO[p.categorias[0]] || 'SoftwareApplication';
  const ldp = { '@context': 'https://schema.org', '@graph': [
    { '@type': tipo, '@id': url + '#projeto', name: p.titulo, description: p.resumo, url, image: p.imagens.map(abs),
      applicationCategory: p.categorias.includes('jogos') ? 'GameApplication' : 'BusinessApplication', operatingSystem: p.stack.join(' ').match(/Android|Windows/g)?.join(', ') || 'Web',
      keywords: stack(p).join(', '), author: { '@type': 'Person', '@id': `${SITE}/#ray`, name: PESSOA.nome, url: `${SITE}/` },
      ...(p.site ? { sameAs: [p.site] } : {}), ...(p.github ? { codeRepository: p.github } : {}), inLanguage: 'pt-BR' },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Projetos', item: `${SITE}/projetos.html` },
      { '@type': 'ListItem', position: 3, name: p.titulo, item: url }] }
  ] };
  const outros = projetos.filter(o => o !== p).map(o => `<a href="${o.id}.html">${esc(o.titulo)}</a>`).join('');
  const galeria = p.imagens.slice(1).map(src => `<a href="../${esc(src)}" target="_blank" rel="noopener">${imgTag(src, '(max-width: 720px) 46vw, 360px', `${p.titulo}: imagem do projeto`)}</a>`).join('');
  const botoes = [p.site && `<a class="btn btn-p" href="${esc(p.site)}" target="_blank" rel="noopener">Ver site no ar →</a>`, p.github && `<a class="btn" href="${esc(p.github)}" target="_blank" rel="noopener">Ver código no GitHub</a>`].filter(Boolean).join('');
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#0F1115">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${abs(p.imagens[0])}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="../fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="../fonts/space-grotesk-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../css/fonts.css">
<link rel="stylesheet" href="../css/site.css">
<link rel="stylesheet" href="../css/paginas.css">
<script type="application/ld+json">${JSON.stringify(ldp)}</script>
</head>
<body>
<header id="top">
 <div class="wrap nav">
  <a class="logo" href="../" aria-label="Ray Sousa, ir para o início"><span class="br br-l">&lt;</span>ray<b>.</b>sousa<span class="sl">/</span><span class="br br-r">&gt;</span></a>
  <button class="burger" id="burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="links">
   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
  </button>
  <nav class="links" id="links">
   <a href=".././" aria-current="page">Início</a>
   <a href="../projetos.html">Projetos</a>
   <a href="../servicos.html">Serviços</a>
   <a href="../sobre.html">Sobre</a>
   <a href="../contato.html">Contato</a>
  </nav>
 </div>
</header>
<div class="grid-bg" aria-hidden="true"></div>
<main class="wrap legal proj">
 <nav class="crumbs" aria-label="Você está em"><a href="../">Início</a><span>/</span><a href="../projetos.html">Projetos</a><span>/</span><span>${esc(p.titulo)}</span></nav>
 <div class="proj-head"><h1>${esc(p.titulo)}</h1>${STATUS_LONGO[p.status] ? `<span class="st st-${p.status}">${STATUS_LONGO[p.status]}</span>` : ''}</div>
 <p class="proj-lead">${esc(p.resumo)}</p>
 ${botoes ? `<div class="btns">${botoes}</div>` : ''}
 <figure class="proj-capa">${imgTag(p.imagens[0], '(max-width: 820px) 92vw, 760px', p.alt || p.titulo, false)}</figure>
 ${p.recursos?.length ? `<h2>Principais recursos</h2><ul class="feats">${p.recursos.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
 <h2>Tecnologias</h2>
 <div class="pills">${stack(p).map(pill).join('')}</div>
 ${galeria ? `<h2>Mais imagens</h2><div class="proj-gal">${galeria}</div>` : ''}
 <div class="proj-cta"><div><strong>Quer um projeto assim para o seu negócio?</strong><span>Sites, sistemas e apps do zero até a publicação.</span></div><a class="btn btn-p" href="${WA(`Olá, Ray! Vi o projeto ${p.titulo} no seu portfólio e quero algo parecido.`)}" target="_blank" rel="noopener">Falar no WhatsApp →</a></div>
 <h2>Outros projetos</h2>
 <div class="proj-outros">${outros}</div>
</main>
<footer>
 <div class="wrap foot"><span>© 2026 Ray Sousa · <span class="mono">feito com código, café e paciência</span></span><nav class="foot-links" aria-label="Rodapé"><a href="../projetos.html">Projetos</a><a href="../servicos.html">Serviços</a><a href="../sobre.html">Sobre</a><a href="../contato.html">Contato</a><a href="https://www.linkedin.com/in/raysousaleite/" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.instagram.com/raysousa.tech/" target="_blank" rel="noopener">Instagram</a><a href="../privacidade.html">Termos e privacidade</a></nav></div>
</footer>
<script src="../js/nav.js"></script>
</body>
</html>
`;
  fs.writeFileSync(`projetos/${p.id}.html`, html);
}

// sitemap.xml
const urls = [['/', '1.0'], ['/servicos.html', '0.9'], ['/projetos.html', '0.8'], ...projetos.map(p => [`/projetos/${p.id}.html`, '0.7']), ['/sobre.html', '0.7'], ['/contato.html', '0.7'], ['/curriculo-ray-sousa.pdf', '0.6'], ['/privacidade.html', '0.3']];
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(([u, pr]) => `  <url><loc>${SITE}${u}</loc><lastmod>${hoje}</lastmod><priority>${pr}</priority></url>`).join('\n') + '\n</urlset>\n');

// JSON-LD
const pessoaId = `${SITE}/#ray`, orgId = `${SITE}/#negocio`;
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Person', '@id': pessoaId, name: PESSOA.nome, alternateName: PESSOA.nomeCompleto, jobTitle: PESSOA.cargo,
      description: PESSOA.resumo, url: `${SITE}/`, image: `${SITE}/img/ray.webp`, email: `mailto:${PESSOA.email}`, telephone: PESSOA.telefone,
      address: { '@type': 'PostalAddress', addressCountry: 'BR' }, sameAs: PERFIS,
      knowsAbout: ['Desenvolvimento web', 'React', 'Next.js', 'TypeScript', 'Node.js', 'Django', 'PostgreSQL', 'Kotlin', 'Desenvolvimento de jogos'] },
    { '@type': 'Organization', '@id': orgId, additionalType: 'https://schema.org/ProfessionalService', name: `${PESSOA.nome} — Desenvolvimento Web`, description: 'Criação de sites, sistemas web, apps Android e jogos para pequenos negócios e empresas.',
      url: `${SITE}/`, logo: `${SITE}/apple-touch-icon.png`, image: `${SITE}/img/og.jpg`, email: PESSOA.email, telephone: PESSOA.telefone,
      founder: { '@id': pessoaId }, areaServed: { '@type': 'Country', name: 'Brasil' }, address: { '@type': 'PostalAddress', addressCountry: 'BR' },
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: PESSOA.email, telephone: PESSOA.telefone, availableLanguage: 'pt-BR' },
      sameAs: PERFIS },
    { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: `${PESSOA.nome} — Portfólio`, inLanguage: 'pt-BR', publisher: { '@id': pessoaId } },
    { '@type': 'ProfilePage', '@id': `${SITE}/#pagina`, url: `${SITE}/`, name: `${PESSOA.nome} — Portfólio`, isPartOf: { '@id': `${SITE}/#site` }, mainEntity: { '@id': pessoaId }, dateModified: hoje },
    { '@type': 'ItemList', '@id': `${SITE}/#projetos`, name: 'Projetos', itemListElement: projetos.map((p, i) => ({
      '@type': 'ListItem', position: i + 1, item: { '@type': 'CreativeWork', name: p.titulo, description: p.resumo, image: abs(p.imagens[0]),
        url: p.site || p.github, ...(p.github ? { codeRepository: p.github } : {}), keywords: stack(p).join(', '), creator: { '@id': pessoaId } } })) }
  ]
};
const bloco = `<!-- json-ld:inicio (gerado por scripts/agentes.mjs) -->\n<script type="application/ld+json">\n${JSON.stringify(ld, null, 1)}\n</script>\n<!-- json-ld:fim -->`;
let html = fs.readFileSync('index.html', 'utf8');
html = /<!-- json-ld:inicio[\s\S]*?json-ld:fim -->/.test(html)
  ? html.replace(/<!-- json-ld:inicio[\s\S]*?json-ld:fim -->/, bloco)
  : html.replace('</head>', bloco + '\n</head>');
fs.writeFileSync('index.html', html);
console.log(`ok: ${projetos.length} projetos`);

// Servidor MCP (servidor-mcp/index.php): dados que as ferramentas devolvem
const dadosMcp = {
  projetos: projetos.map(p => ({
    nome: p.titulo, resumo: p.resumo, status: STATUS[p.status] || null, categorias: p.categorias,
    tecnologias: stack(p), pagina: `${SITE}/projetos/${p.id}.html`, site: p.site || null, codigo: p.github || null
  })),
  servicos: {
    servicos: [
      { nome: 'Landing page', a_partir_de: 'R$ 900', prazo: '7 a 10 dias' },
      { nome: 'Site institucional', a_partir_de: 'R$ 1.500', prazo: '15 a 20 dias' },
      { nome: 'Sistema ou app', a_partir_de: 'R$ 4.500', prazo: '30 dias ou mais, sob consulta' }
    ],
    plano_mensal: { nome: 'Hospedagem e manutenção', a_partir_de: 'R$ 59/mês', sistemas_e_apps: 'a partir de R$ 149/mês' },
    observacao: 'Preço e prazo finais são definidos depois do briefing.',
    detalhes: `${SITE}/servicos.html`
  },
  contato: {
    email: PESSOA.email, whatsapp: '(19) 99999-3744',
    linkedin: 'https://www.linkedin.com/in/raysousaleite/', instagram: 'https://www.instagram.com/raysousa.tech/', github: PESSOA.github,
    paginas: { sobre: `${SITE}/sobre.html`, contato: `${SITE}/contato.html`, termos_e_privacidade: `${SITE}/privacidade.html` }
  }
};
fs.mkdirSync('servidor-mcp', { recursive: true });
fs.writeFileSync('servidor-mcp/dados.json', JSON.stringify(dadosMcp, null, 2) + '\n');

// MCP Server Card (SEP-1649 / SEP-2127): /.well-known/mcp/server-card.json e /mcp/server-card
const VERSAO_MCP = (fs.readFileSync('servidor-mcp/index.php', 'utf8').match(/VERSAO_SERVIDOR = '([^']+)'/) || [])[1] || '1.0.0';
const card = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
  name: 'br.com.raysousa/portfolio',
  version: VERSAO_MCP,
  title: 'Ray Sousa — Portfólio',
  description: 'Projetos, serviços com preços iniciais e contato de Ray Sousa, desenvolvedor web e mobile.',
  websiteUrl: `${SITE}/`,
  repository: { url: 'https://github.com/RaySousa99/portfolio', source: 'github', subfolder: 'servidor-mcp' },
  icons: [{ src: `${SITE}/apple-touch-icon.png`, mimeType: 'image/png', sizes: ['180x180'] }],
  remotes: [{ type: 'streamable-http', url: `${SITE}/mcp`, supportedProtocolVersions: ['2025-11-25', '2025-06-18', '2025-03-26'] }],
  // Campos abaixo repetem o que o servidor informa no initialize, para leitores do rascunho SEP-1649
  serverInfo: { name: 'raysousa-portfolio', title: 'Ray Sousa — Portfólio', version: VERSAO_MCP },
  transport: { type: 'streamable-http', endpoint: `${SITE}/mcp` },
  capabilities: { tools: { listChanged: false } },
  authentication: { required: false },
  tools: [
    { name: 'listar_projetos', description: 'Lista os projetos do portfólio, com filtro por categoria e busca.' },
    { name: 'ver_servicos_e_precos', description: 'Serviços oferecidos, preços iniciais, prazos e plano mensal.' },
    { name: 'obter_contato', description: 'E-mail, WhatsApp, LinkedIn, Instagram e GitHub.' }
  ]
};
fs.mkdirSync('.well-known/mcp', { recursive: true });
fs.writeFileSync('.well-known/mcp/server-card.json', JSON.stringify(card, null, 2) + '\n');
