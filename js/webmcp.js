// WebMCP: ferramentas que agentes de IA no navegador podem usar nesta página.
// Todas são só de leitura: devolvem informações públicas do site, não enviam nada.
(() => {
  const mc = (typeof document !== 'undefined' && document.modelContext) || (typeof navigator !== 'undefined' && navigator.modelContext);
  if (!mc || typeof mc.registerTool !== 'function') return;

  const SITE = 'https://raysousa.com.br';
  const WA = msg => 'https://wa.me/5519999993744?text=' + encodeURIComponent(msg);
  const STATUS = { 'no-ar': 'No ar', prototipo: 'Protótipo', dev: 'Em desenvolvimento' };
  const CATS = ['web', 'mobile', 'jogos', 'ia'];
  const texto = obj => ({ content: [{ type: 'text', text: JSON.stringify(obj, null, 2) }] });

  const tools = [
    {
      name: 'listar_projetos',
      title: 'Listar projetos',
      description: 'Lista os projetos do portfólio de Ray Sousa (sites, sistemas, apps e jogos), com resumo, tecnologias, status e links. Pode filtrar por categoria: web, mobile, jogos ou ia.',
      inputSchema: { type: 'object', properties: { categoria: { type: 'string', enum: CATS, description: 'Filtra os projetos por categoria (opcional).' } } },
      annotations: { readOnlyHint: true },
      execute: async (input = {}) => {
        const cat = CATS.includes(input.categoria) ? input.categoria : null;
        const lista = (window.PROJETOS || []).filter(p => !cat || p.categorias.includes(cat)).map(p => ({
          nome: p.titulo, resumo: p.resumo, status: STATUS[p.status] || null, categorias: p.categorias,
          tecnologias: p.stack, pagina: `${SITE}/projetos/${p.id}.html`, site: p.site || null, codigo: p.github || null
        }));
        return texto({ total: lista.length, projetos: lista });
      }
    },
    {
      name: 'ver_servicos_e_precos',
      title: 'Serviços e preços',
      description: 'Mostra os serviços oferecidos por Ray Sousa (landing page, site institucional, sistema ou app), com preço inicial, prazo estimado e o plano mensal de hospedagem e manutenção.',
      inputSchema: { type: 'object', properties: {} },
      annotations: { readOnlyHint: true },
      execute: async () => texto({
        servicos: [
          { nome: 'Landing page', a_partir_de: 'R$ 900', prazo: '7 a 10 dias' },
          { nome: 'Site institucional', a_partir_de: 'R$ 1.500', prazo: '15 a 20 dias' },
          { nome: 'Sistema ou app', a_partir_de: 'R$ 4.500', prazo: '30 dias ou mais, sob consulta' }
        ],
        plano_mensal: { nome: 'Hospedagem e manutenção', a_partir_de: 'R$ 59/mês', sistemas_e_apps: 'a partir de R$ 149/mês' },
        observacao: 'Preço e prazo finais são definidos depois do briefing.',
        detalhes: `${SITE}/servicos.html`
      })
    },
    {
      name: 'obter_contato',
      title: 'Contato',
      description: 'Devolve as formas de falar com Ray Sousa: e-mail, WhatsApp (com link de mensagem pronta), LinkedIn, Instagram e GitHub. Pode receber um assunto para montar a mensagem do WhatsApp.',
      inputSchema: { type: 'object', properties: { assunto: { type: 'string', description: 'Assunto ou pedido para a mensagem do WhatsApp (opcional).' } } },
      annotations: { readOnlyHint: true },
      execute: async (input = {}) => {
        const assunto = typeof input.assunto === 'string' ? input.assunto.slice(0, 300).trim() : '';
        return texto({
          email: 'contato@raysousa.com.br',
          whatsapp: '(19) 99999-3744',
          link_whatsapp: WA('Olá, Ray! ' + (assunto || 'Vi seu portfólio e quero conversar sobre um projeto.')),
          linkedin: 'https://www.linkedin.com/in/raysousaleite/',
          instagram: 'https://www.instagram.com/raysousa.tech/',
          github: 'https://github.com/RaySousa99',
          paginas: { sobre: `${SITE}/sobre.html`, contato: `${SITE}/contato.html`, termos_e_privacidade: `${SITE}/privacidade.html` }
        });
      }
    }
  ];

  for (const t of tools) {
    try {
      const r = mc.registerTool(t);
      if (r && typeof r.catch === 'function') r.catch(() => {});
    } catch (e) { /* navegador sem suporte completo: ignora */ }
  }
})();
