// Lista única de projetos: a página inicial, a página "Todos os projetos" e o currículo saem daqui.
// Para adicionar um projeto novo, copie um bloco e preencha.
// status: "no-ar" | "prototipo" | "dev" | "" (sem selo)
// categorias: "web" | "mobile" | "jogos" | "ia"
// destaque: aparece na página inicial (o primeiro com principal: true vira o card grande)
window.PROJETOS = [
  {
    id: 'eldoria',
    titulo: 'Chronicles of Eldoria',
    resumo: 'RPG de ação 2D online para Android e PC, com contas, servidor próprio e pagamentos reais. Também criei o painel administrativo com editor de mapas.',
    recursos: [
      'Multiplayer em tempo real: a mesma conta no celular e no PC, salva na nuvem',
      '4 classes com evoluções, arena PvP e eventos ao vivo',
      'Pets, forja, mercado entre jogadores e Passe de Batalha',
      'Loja com Mercado Pago e Pix'
    ],
    status: 'no-ar',
    categorias: ['jogos', 'mobile', 'web'],
    stack: ['JavaScript · Canvas 2D', 'Node.js', 'WebSocket', 'Supabase · PostgreSQL', 'Go', 'Mercado Pago', 'Android', 'Windows'],
    imagens: ['img/eldoria.webp', 'img/eldoria-pc-celular.webp'],
    alt: 'Capa do Chronicles of Eldoria com telas do jogo',
    site: 'https://chronicles-of-eldoria.netlify.app/',
    github: '',
    destaque: true,
    principal: true
  },
  {
    id: 'deliveryhub',
    titulo: 'DeliveryHub',
    resumo: 'Plataforma full stack de delivery: loja online com checkout e PIX (QR Code no padrão do Banco Central) e painel administrativo com pedidos, cardápio, entregas, cupons, financeiro, relatórios, cargos, 2FA e backups. Mais de 200 testes automatizados.',
    status: '',
    categorias: ['web'],
    stack: ['Django', 'Django REST', 'PostgreSQL', 'Next.js', 'TypeScript', 'Tailwind'],
    imagens: ['img/deliveryhub.webp'],
    alt: 'Capa do DeliveryHub com a arquitetura Next.js, Django e PostgreSQL e as principais funcionalidades',
    github: 'https://github.com/RaySousa99/deliveryhub',
    destaque: true
  },
  {
    id: 'doce-encanto',
    titulo: 'Doce Encanto',
    resumo: 'Site de encomendas para confeitaria artesanal: cardápio com filtros, novidades da semana, pedido de bolo personalizado e encomenda direto pelo WhatsApp com a mensagem pronta.',
    status: 'no-ar',
    categorias: ['web'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'WhatsApp', 'Responsivo'],
    imagens: ['img/doce-encanto.webp', 'img/doce-cardapio.webp', 'img/doce-personalizados.webp', 'img/doce-mobile.webp'],
    alt: 'Site Doce Encanto no computador e no celular',
    site: 'https://raysousa99.github.io/doce-encanto/',
    github: 'https://github.com/RaySousa99/doce-encanto',
    destaque: true
  },
  {
    id: 'jd-instalacoes',
    titulo: 'JD Instalações',
    resumo: 'Site de alto padrão para uma empresa de rodapés, piso vinílico, revestimentos e boiseries em São Paulo: visual escuro com dourado, animações, menu próprio para celular, tablet e computador, e formulário de orçamento que monta a mensagem e abre o WhatsApp da empresa.',
    recursos: [
      'Animações de entrada, letreiro de serviços e seções que aparecem ao rolar',
      'Menu em tela cheia no celular e botão flutuante do WhatsApp',
      'Orçamento com escolha de serviços e mensagem pronta no WhatsApp',
      'Respeita a preferência de reduzir movimento'
    ],
    status: 'prototipo',
    categorias: ['web'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'WhatsApp', 'Responsivo'],
    imagens: ['img/jd-instalacoes.webp', 'img/jd-instalacoes-secoes.webp', 'img/jd-instalacoes-mobile.webp'],
    alt: 'Site da JD Instalações no computador e no celular, em grafite e dourado',
    site: 'https://raysousa99.github.io/jd-instalacoes/',
    github: 'https://github.com/RaySousa99/jd-instalacoes',
    destaque: true
  },
  {
    id: 'formiart',
    titulo: 'Formi Art',
    resumo: 'Landing page para uma empresa de instalações especiais em São Paulo (rodapés, roda-teto, ripados, piso vinílico, laminados e boiseries): visual claro com o laranja da marca, logo animada em SVG, serviços em grade, comparador de antes e depois, galeria com filtros e orçamento direto pelo WhatsApp.',
    recursos: [
      'Logo animada em SVG (selo e horizontal) e ícones para aba, iPhone e Android',
      'Comparador de antes e depois que funciona com mouse, dedo e teclado',
      'Galeria com filtros e perguntas frequentes prontas para um painel de controle',
      'Orçamento com escolha de serviços e mensagem pronta no WhatsApp'
    ],
    status: 'prototipo',
    categorias: ['web'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'SVG', 'WhatsApp', 'Responsivo'],
    imagens: ['img/formiart.webp', 'img/formiart-secoes.webp', 'img/formiart-mobile.webp', 'img/formiart-logo.webp'],
    alt: 'Landing page da Formi Art no computador e no celular, em tons claros com laranja',
    site: 'https://raysousa99.github.io/formiart/',
    github: 'https://github.com/RaySousa99/formiart',
    destaque: true
  },
  {
    id: 'gestao-seguranca',
    titulo: 'Gestão de Segurança',
    resumo: 'Sistema para empresas de segurança privada: funcionários, postos, escalas, jornadas, férias e documentos. Funciona offline, roda no Android e no Windows e atende várias empresas com dados isolados (RLS).',
    status: 'no-ar',
    categorias: ['web', 'mobile'],
    stack: ['React', 'Vite', 'Supabase', 'PWA', 'Go', 'Android'],
    imagens: ['img/seguranca.webp', 'img/seguranca-escalas.webp', 'img/seguranca-telas.webp', 'img/gs/01-painel-principal.webp', 'img/gs/02-funcionarios.webp', 'img/gs/03-ficha-do-funcionario.webp', 'img/gs/04-escalas-calendario.webp', 'img/gs/05-posto-e-uniformes.webp', 'img/gs/06-horas-trabalhadas.webp', 'img/gs/07-controle-de-ferias.webp', 'img/gs/08-controle-de-cnv.webp', 'img/gs/09-relatorios.webp', 'img/gs/10-painel-tema-escuro.webp', 'img/gs/11-celular-painel.webp', 'img/gs/12-celular-escalas.webp'],
    alt: 'Painel do Gestão de Segurança no notebook e no celular',
    site: 'https://raysousa99.github.io/gestao-seguranca/',
    github: 'https://github.com/RaySousa99/gestao-seguranca',
    destaque: false
  },
  {
    id: 'nexus',
    titulo: 'N.E.X.U.S.',
    resumo: 'Assistente de IA pessoal inspirado no J.A.R.V.I.S., para Windows 11 e Android: conversa por voz sem botões, memória editável, visão quando autorizado e automação de tarefas com permissões e auditoria. Usa IA híbrida, local e na nuvem, e funciona offline. O código é fechado e o produto vai ser vendido por assinatura.',
    status: 'dev',
    categorias: ['ia', 'mobile'],
    stack: ['Python', 'FastAPI', 'Ollama', 'Claude API', 'Tauri', 'Three.js', 'Kotlin'],
    imagens: ['img/nexus.webp'],
    alt: 'Capa do N.E.X.U.S.: esfera de favos hexagonais com brilho laranja ao lado do nome do projeto',
    github: 'https://github.com/RaySousa99/NEXUS-showcase',
    destaque: true
  },
  {
    id: 'nexcode',
    titulo: 'NEXCODE',
    resumo: 'Meu próprio editor de código para Windows, no estilo do VS Code. Cria projetos em várias linguagens já configurados (até Django com ambiente virtual), roda tudo com um clique e completa a linha inteira com Tab. Também tem terminal, Git, depurador e site que atualiza sozinho enquanto você edita. Vai ser gratuito.',
    recursos: [
      'Editor Monaco (o mesmo do VS Code) com abas, editor dividido e temas',
      'Tab completa a linha inteira e correção automática enquanto digita',
      'Terminal integrado, depurador Node.js, painel de portas e Git (commit, enviar e receber)',
      'Site atualiza em tempo real ao salvar, inclusive em projetos Django',
      'Interface em português, inglês e espanhol, com atalhos editáveis'
    ],
    status: 'dev',
    categorias: ['web'],
    stack: ['Electron', 'Monaco Editor', 'xterm.js', 'Node.js', 'JavaScript', 'Git'],
    imagens: ['img/nexcode.webp', 'img/nexcode-recursos.webp', 'img/nexcode-boas-vindas.webp'],
    alt: 'Capa do NEXCODE: logo hexagonal azul e ciano ao lado do editor aberto com um projeto Django, editor dividido e terminal',
    github: 'https://github.com/RaySousa99/NEXCODE',
    destaque: false
  },
  {
    id: 'cire',
    titulo: 'Cire',
    resumo: 'Assistente virtual para Windows que ouve pelo microfone e acorda quando você diz "Cire". Entende pedidos naturais com IA, conversa e executa tarefas: abre programas e sites, toca músicas, pesquisa e cria pastas e arquivos.',
    status: 'dev',
    categorias: ['ia'],
    stack: ['Python', 'SpeechRecognition', 'pyttsx3', 'Gemini API', 'Claude API'],
    imagens: ['img/cire.webp'],
    alt: 'Capa da Cire: assistente virtual com voz e IA, com um terminal mostrando uma conversa',
    github: 'https://github.com/RaySousa99/ia_assistent',
    destaque: false
  },
  {
    id: 'agrogestor',
    titulo: 'AgroGestor',
    resumo: 'App Android de gestão da frota agrícola: máquinas, implementos associados aos tratores com regras transacionais e operações da fazenda, com painel de indicadores e banco local que funciona sem internet. Testes unitários e instrumentados, e o GitHub gera o APK a cada envio.',
    status: 'dev',
    categorias: ['mobile'],
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room', 'MVVM'],
    imagens: ['img/agrogestor.webp', 'img/agrogestor-telas.webp'],
    alt: 'Capa do AgroGestor com telas do app Android',
    github: 'https://github.com/RaySousa99/agrogestor',
    destaque: false
  },
  {
    id: 'barberflow',
    titulo: 'BarberFlow',
    resumo: 'Sistema de gestão e agendamento para barbearias: o cliente agenda em 4 passos, adiciona combos e compra produtos; o dono controla agenda, serviços, cupons, pedidos, clientes e as cores e a marca da barbearia.',
    status: 'prototipo',
    categorias: ['web'],
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'shadcn/ui', 'Framer Motion'],
    imagens: ['img/bf/capa.webp', 'img/bf/03-admin-dashboard.webp', 'img/bf/10-cliente-agendamento.webp', 'img/bf/04-admin-agendamentos.webp', 'img/bf/09-cliente-painel.webp', 'img/bf/08-admin-configuracoes.webp', 'img/bf/12-celular-inicio.webp'],
    alt: 'Capa do BarberFlow com o dashboard do dono, a tela de agendamento e a versão no celular',
    github: 'https://github.com/RaySousa99/barberflow',
    destaque: false
  },
  {
    id: 'agenda-barbearia',
    titulo: 'Agenda de Barbearia',
    resumo: 'Sistema de agendamento para barbearias: agenda do dono com status automáticos, página para o cliente agendar, lembretes no WhatsApp, lista de espera e clube de assinatura. Abra e toque em "Ver com dados de exemplo".',
    status: 'no-ar',
    categorias: ['web'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    imagens: ['img/barbearia.webp', 'img/barbearia-agenda.webp', 'img/barbearia-clube.webp'],
    alt: 'Agenda de Barbearia: painel do dono e tela de agendamento do cliente',
    site: 'https://raysousa99.github.io/agenda-barbearia/',
    github: 'https://github.com/RaySousa99/agenda-barbearia',
    destaque: true
  }
];
