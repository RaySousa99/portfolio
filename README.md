# Ray Sousa — Portfólio

Portfólio pessoal de **Ray Sousa**, desenvolvedor Web & Mobile. Reúne meus projetos (jogos, sistemas para empresas, sites e apps), habilidades, forma de trabalho e contato.

![Prévia do portfólio](img/og.jpg)

## Destaques

- **Página inicial** com efeito de código caindo no topo, digitação animada e seções de projetos, habilidades, como trabalho, sobre e contato
- **Página "Todos os projetos"** com filtro por tipo (Web, Mobile, Jogos) e busca por nome ou tecnologia
- **Galeria de imagens** em tela cheia para cada projeto
- **Lista única de projetos** em `js/projetos.js`: as duas páginas são montadas a partir dela
- **Currículo em PDF** gerado a partir de `curriculo/cv.html`
- Responsivo, acessível (navegação por teclado, foco visível, textos alternativos) e respeita a preferência de "reduzir movimento"
- Prévia de compartilhamento (Open Graph) para WhatsApp e LinkedIn

## Tecnologias

HTML, CSS e JavaScript puro, sem framework e sem etapa de build. O site é estático e roda em qualquer hospedagem (GitHub Pages, Netlify ou domínio próprio).

## Estrutura

```
index.html              página inicial
projetos.html           todos os projetos
css/site.css            estilos compartilhados
js/projetos.js          lista de projetos (fonte única)
js/site.js              menu, cards, filtros, galeria e animações
img/                    imagens dos projetos e prévia de compartilhamento
curriculo/cv.html       fonte do currículo
curriculo-ray-sousa.pdf currículo em PDF
```

## Como adicionar um projeto

1. Coloque as imagens em `img/` (de preferência `.webp`, 1600 px de largura).
2. Copie um bloco em `js/projetos.js` e preencha título, resumo, status, categorias, tecnologias, imagens e links.
3. Use `destaque: true` para ele aparecer também na página inicial.

## Pronto para buscadores e agentes de IA

- `robots.txt` com Content-Signal (`search=yes, ai-input=yes, ai-train=no`) e o endereço do sitemap
- `sitemap.xml`, `llms.txt` e `index.md` (versão em Markdown da página inicial)
- Dados estruturados JSON-LD (Person, ProfessionalService, WebSite, ProfilePage e lista de projetos)
- `.htaccess` (Hostinger): entrega o Markdown para quem pede `Accept: text/markdown` e envia o cabeçalho `Link`

Depois de mudar projetos ou contatos:

```bash
python3 scripts/miniaturas.py   # se entrou imagem nova (gera img/thumb e js/imagens.js)
node scripts/agentes.mjs        # gera projetos/<id>.html, llms.txt, index.md, sitemap.xml e o JSON-LD
```

## Rodar localmente

Abra o `index.html` no navegador, ou sirva a pasta:

```bash
npx serve .
```

## Contato

- Site: [raysousa.com.br](https://raysousa.com.br/)
- E-mail: contato@raysousa.com.br
- WhatsApp: (19) 99999-3744
- GitHub: [RaySousa99](https://github.com/RaySousa99)
