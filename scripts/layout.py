"""Cabeçalho, rodapé e links de WhatsApp padronizados para todas as páginas.
Uso: python3 scripts/layout.py  (o agentes.mjs gera as páginas de projeto com o mesmo layout)"""
import re, glob, urllib.parse
WA_NUM = '5519999993744'
def wa(msg): return f'https://wa.me/{WA_NUM}?text=' + urllib.parse.quote(msg)
MENU = [('Início', ''), ('Projetos', 'projetos.html'), ('Serviços', 'servicos.html'), ('Sobre', 'sobre.html'), ('Contato', 'contato.html')]
def header(pre, atual):
    itens = ''.join(f'\n   <a href="{pre}{h or "./"}"{" aria-current=\"page\"" if atual and h == atual else ""}>{n}</a>' for n, h in MENU)
    return f'''<header id="top">
 <div class="wrap nav">
  <a class="logo" href="{pre or './'}" aria-label="Ray Sousa, ir para o início"><span class="br br-l">&lt;</span>ray<b>.</b>sousa<span class="sl">/</span><span class="br br-r">&gt;</span></a>
  <button class="burger" id="burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="links">
   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
  </button>
  <nav class="links" id="links">{itens}
  </nav>
 </div>
</header>'''
def footer_links(pre):
    return f'<nav class="foot-links" aria-label="Rodapé"><a href="{pre}projetos.html">Projetos</a><a href="{pre}servicos.html">Serviços</a><a href="{pre}sobre.html">Sobre</a><a href="{pre}contato.html">Contato</a><a href="https://www.linkedin.com/in/raysousaleite/" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.instagram.com/raysousa.tech/" target="_blank" rel="noopener">Instagram</a><a href="{pre}privacidade.html">Termos e privacidade</a></nav>'
WA_GERAL = wa('Olá, Ray! Vi seu portfólio e quero conversar sobre um projeto.')

if __name__ == '__main__':
    INTERNAS = {'sobre.html': 'sobre.html', 'contato.html': 'contato.html', 'servicos.html': 'servicos.html', 'privacidade.html': '', 'projetos.html': 'projetos.html'}
    for f in ['index.html'] + list(INTERNAS):
        s = open(f, encoding='utf-8').read()
        # rodapé com Projetos
        s = re.sub(r'<nav class="foot-links" aria-label="Rodapé">.*?</nav>', footer_links(''), s, flags=re.S)
        # WhatsApp com mensagem pronta
        s = re.sub(r'https://wa\.me/' + WA_NUM + r'(\?text=[^"]*)?"', WA_GERAL + '"', s)
        if f in INTERNAS:
            novo = header('', INTERNAS[f])
            if '<header id="top">' in s:
                s = re.sub(r'<header id="top">.*?</header>', novo, s, flags=re.S)
            else:
                s = s.replace('<body>\n', '<body>\n' + novo + '\n', 1)
            s = re.sub(r'\s*<a class="back" href="\./">← Voltar para o portfólio</a>', '', s)
            if 'js/nav.js' not in s and 'js/site.js' not in s:
                s = s.replace('</body>', '<script src="js/nav.js"></script>\n</body>', 1)
        open(f, 'w', encoding='utf-8').write(s)
    print('ok')
