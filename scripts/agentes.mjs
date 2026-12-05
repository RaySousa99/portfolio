// Gera os arquivos para buscadores e agentes de IA a partir de js/projetos.js:
// llms.txt, index.md, sitemap.xml e o bloco JSON-LD do index.html.
// Uso: node scripts/agentes.mjs   (rode sempre que mudar projetos ou contatos)
import fs from 'node:fs';
import vm from 'node:vm';

const SITE = 'https://raysousa.com.br';
const PESSOA = {
  nome: 'Ray Sousa', nomeCompleto: 'José Rai Sousa Leite',
  cargo: 'Desenvolvedor Web & Full Stack',
  email: 'contato@raysousa.com.br', telefone: '+55 19 99999-3744', whatsapp: 'https://wa.me/5519999993744',
  github: 'https://github.com/RaySousa99',
  resumo: 'Desenvolvedor independente no Brasil. Crio sites, sistemas, apps Android e jogos do zero até a publicação. Disponível para projetos freelance e vagas de desenvolvedor web.'
};
const PERFIS = [PESSOA.github, 'https://raysousa99.github.io/portfolio/'];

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
llms += `## Páginas\n\n- [Página inicial](${SITE}/): projetos em destaque, habilidades, como trabalho, sobre e contato\n- [Página inicial em Markdown](${SITE}/index.md): versão em texto para agentes\n- [Todos os projetos](${SITE}/projetos.html): lista completa com filtros\n- [Sobre](${SITE}/sobre.html): quem é Ray Sousa\n- [Contato](${SITE}/contato.html): e-mail, WhatsApp e GitHub\n- [Currículo (PDF)](${SITE}/curriculo-ray-sousa.pdf)\n- [Termos e privacidade](${SITE}/privacidade.html)\n\n## Projetos\n\n`;
for (const p of projetos) {
  const link = p.site || p.github;
  llms += `- [${p.titulo}](${link})${STATUS[p.status] ? ` (${STATUS[p.status]})` : ''}: ${p.resumo}${p.github && p.site ? ` Código: ${p.github}` : ''}\n`;
}
llms += `\n## Contato\n\n- E-mail: ${PESSOA.email}\n- WhatsApp: ${PESSOA.whatsapp}\n- GitHub: ${PESSOA.github}\n`;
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
md += `## Habilidades\n\n- Front-end: HTML, CSS, JavaScript, React, Next.js, TypeScript, Tailwind, PWA\n- Back-end: Node.js, Django, Django REST, Supabase, PostgreSQL, WebSocket, Python, APIs REST\n- Ferramentas: Git, GitHub, Mercado Pago, VS Code\n- Aprendendo agora: Vite, Go, Netlify, Android, Kotlin, Jetpack Compose, Canvas 2D, Godot\n\n`;
md += `## Sobre\n\nSou ${PESSOA.nomeCompleto}, o Ray, desenvolvedor independente no Brasil. Aprendi construindo projetos de verdade e colocando no ar. Estudo por conta própria, com cursos, documentação e ferramentas de IA. Hoje estou aprofundando em back-end e procuro oportunidades como desenvolvedor web.\n\nCurrículo: ${SITE}/curriculo-ray-sousa.pdf\n\n`;
md += `## Contato\n\n- E-mail: ${PESSOA.email}\n- WhatsApp: ${PESSOA.whatsapp}\n- Site: ${SITE}/\n- GitHub: ${PESSOA.github}\n`;
fs.writeFileSync('index.md', md);

// sitemap.xml
const urls = [['/', '1.0'], ['/projetos.html', '0.8'], ['/sobre.html', '0.7'], ['/contato.html', '0.7'], ['/curriculo-ray-sousa.pdf', '0.6'], ['/privacidade.html', '0.3']];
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
