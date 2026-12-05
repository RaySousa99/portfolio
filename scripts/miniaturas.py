"""Gera miniaturas (img/thumb/...) das imagens dos projetos e o mapa de larguras js/imagens.js.
Uso: python3 scripts/miniaturas.py   (rode depois de adicionar imagens novas)"""
import json, re, subprocess, os
from PIL import Image
proj = open('js/projetos.js', encoding='utf-8').read()
imgs = sorted(set(re.findall(r"'(img/[^']+\.(?:webp|jpg|png))'", proj)))
info = {}
for src in imgs:
    im = Image.open(src); w, h = im.size
    dst = src.replace('img/', 'img/thumb/', 1).rsplit('.', 1)[0] + '.webp'
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    t = im.convert('RGB'); t.thumbnail((800, 900), Image.LANCZOS)
    t.save(dst, 'WEBP', quality=80, method=6)
    info[src] = {'w': w, 'h': h, 't': dst, 'tw': t.size[0], 'th': t.size[1]}
open('js/imagens.js', 'w').write('// Gerado por scripts/miniaturas.py: tamanho de cada imagem e da miniatura\nwindow.IMAGENS = ' + json.dumps(info, separators=(',', ':')) + ';\n')
print(len(info), 'miniaturas')
