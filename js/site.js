{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PROJ = window.PROJETOS || [];
const STATUS = { 'no-ar': 'No ar', prototipo: 'Protótipo funcional', dev: 'Em desenvolvimento' };
const GH = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>';

// ---------- montagem dos cards ----------
const badge = p => STATUS[p.status] ? `<span class="st st-${esc(p.status)}">${STATUS[p.status]}</span>` : '';
const IMG = window.IMAGENS || {};
// imagem responsiva: o navegador escolhe a miniatura (800px) ou a original conforme a tela
const foto = (src, sizes, alt) => {
  const i = IMG[src];
  const set = i ? ` srcset="${esc(i.t)} ${i.tw}w, ${esc(src)} ${i.w}w" sizes="${sizes}" width="${i.w}" height="${i.h}"` : '';
  return `<img src="${esc(i ? i.t : src)}"${set} alt="${esc(alt)}" loading="lazy" decoding="async">`;
};
const shot = (p, sizes = '(max-width: 720px) 92vw, 380px') => {
  const n = p.imagens.length;
  return `<button class="shot-btn" data-gal="${esc(p.imagens.join('|'))}" data-cap="${esc(p.titulo)}" aria-label="Ver imagens de ${esc(p.titulo)}">${foto(p.imagens[0], sizes, p.alt || p.titulo)}${n > 1 ? `<span class="count">${n} imagens</span>` : ''}</button>`;
};
// Ícones das tecnologias (mesmos da seção Habilidades)
const ICO = {
  'HTML':'html5','HTML5':'html5','CSS':'css3','CSS3':'css3','JavaScript':'javascript','React':'react',
  'Next.js':'nextjs*','TypeScript':'typescript','Tailwind':'tailwindcss','Vite':'vitejs','Node.js':'nodejs',
  'Django':'django#','Django REST':'django#','Supabase':'supabase','PostgreSQL':'postgresql','Go':'go',
  'Python':'python','Android':'android','Kotlin':'kotlin','Jetpack Compose':'jetpackcompose','Material 3':'android',
  'Windows':'windows','shadcn/ui':'shadcn#','Claude API':'claude','FastAPI':'fastapi','Ollama':'ollama#','Tauri':'tauri','Three.js':'threejs#','Godot':'godot','Git':'git','GitHub':'github#'
};
const SVG = d => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const GEN = {
  'PWA':'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 7v7m-3-3 3 3 3-3"/>',
  'WebSocket':'<path d="M7 7h10M7 7l3-3M7 7l3 3M17 17H7M17 17l-3-3M17 17l-3 3"/>',
  'Canvas 2D':'<path d="M18.4 2.6a2 2 0 0 1 3 3L12 15l-4 1 1-4z"/><path d="M7 21c-2 0-4-1-4-3 0-1.5 1.5-2 2.5-2S8 17 8 18.5 7.5 21 7 21z"/>',
  'Mercado Pago':'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  'WhatsApp':'<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2-5.4A8.4 8.4 0 1 1 21 11.5z"/>',
  'Responsivo':'<rect x="2" y="4" width="14" height="10" rx="1.5"/><rect x="17" y="8" width="5" height="12" rx="1"/><path d="M6 18h6"/>',
  'SpeechRecognition':'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>',
  'pyttsx3':'<path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  'Gemini API':'<path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z"/>',
  'Room':'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  'MVVM':'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="8.5" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4M6.5 10l3.5 4M17.5 10 14 14"/>',
  'Framer Motion':'<path d="M5 3h14v6H12zM5 9h7l7 6H5zM5 15h7v6z"/>'
};
const icone = t => {
  const f = ICO[t];
  if (f) {
    const cls = f.endsWith('*') ? ' class="inv"' : f.endsWith('#') ? ' class="mono"' : '';
    return `<img src="img/icons/${f.replace(/[*#]$/, '')}.svg" alt=""${cls} width="16" height="16" loading="lazy">`;
  }
  return GEN[t] ? SVG(GEN[t]) : '';
};
const pills = p => `<div class="pills">${p.stack.flatMap(t => t.split(' · ')).map(t => `<span class="pill">${icone(t)}${esc(t)}</span>`).join('')}</div>`;
const links = p => {
  let h = `<a class="gh" href="projetos/${esc(p.id)}.html">Detalhes →</a>`;
  if (p.site) h += `<a class="gh go" href="${esc(p.site)}" target="_blank" rel="noopener">Ver site →</a>`;
  if (p.github) h += `<a class="gh" href="${esc(p.github)}" target="_blank" rel="noopener">${GH}Ver no GitHub →</a>`;
  return h ? `<div class="more">${h}</div>` : '';
};
const card = p => `<article class="card reveal" data-cat="${esc(p.categorias.join(' '))}">
  ${shot(p)}
  <div class="card-b">
    <div class="title-row"><h3><a class="tlink" href="projetos/${esc(p.id)}.html">${esc(p.titulo)}</a></h3>${badge(p)}</div>
    <p class="desc">${esc(p.resumo)}</p>
    ${pills(p)}
    ${links(p)}
  </div>
</article>`;
const big = p => `<article class="feat reveal">
  ${shot(p, '(max-width: 1100px) 92vw, 1060px')}
  <div class="feat-txt">
    <div>
      <div class="tag-row"><span class="tag">Projeto em destaque</span>${badge(p)}</div>
      <h3><a class="tlink" href="projetos/${esc(p.id)}.html">${esc(p.titulo)}</a></h3>
      <p class="desc">${esc(p.resumo)}</p>
      ${links(p)}
    </div>
    <div>
      ${p.recursos ? `<ul class="feats">${p.recursos.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
      ${pills(p)}
    </div>
  </div>
</article>`;

// página inicial: destaque + até 3 cards + "ver todos"
const home = $('homeProjects');
if (home) {
  const main = PROJ.find(p => p.principal && p.destaque);
  const rest = PROJ.filter(p => p.destaque && p !== main).slice(0, 3);
  home.innerHTML = (main ? big(main) : '') + `<div class="cards">${rest.map(card).join('')}</div>`;
  const total = $('allCount'); if (total) total.textContent = PROJ.length;
}

// página de todos os projetos: busca + filtros
const grid = $('allGrid');
if (grid) {
  let cat = 'todos', q = '';
  const norm = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const render = () => {
    const list = PROJ.filter(p => (cat === 'todos' || p.categorias.includes(cat)) &&
      (!q || norm([p.titulo, p.resumo, p.stack.join(' ')].join(' ')).includes(q)));
    grid.innerHTML = list.length ? list.map(card).join('') : '<div class="empty">Nenhum projeto encontrado com esse filtro.</div>';
    $('allTotal').textContent = `${list.length} de ${PROJ.length} projetos`;
    grid.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  };
  document.querySelectorAll('.chip').forEach(ch => ch.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === ch));
    cat = ch.dataset.f; render();
  }));
  $('busca').addEventListener('input', e => { q = norm(e.target.value.trim()); render(); });
  // chegou pela busca da página inicial (projetos.html?q=...&categoria=...)
  const params = new URLSearchParams(location.search);
  const q0 = (params.get('q') || '').slice(0, 100).trim();
  if (q0) { $('busca').value = q0; q = norm(q0); }
  const c0 = params.get('categoria');
  const chip0 = c0 && document.querySelector(`.chip[data-f="${CSS.escape(c0)}"]`);
  if (chip0) { document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === chip0)); cat = c0; }
  render();
}

// ---------- menu ----------
const header = $('top');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 20);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = $('burger'), navLinks = $('links');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', navLinks.classList.toggle('open')));
navLinks.addEventListener('click', e => { if (e.target.tagName === 'A') { navLinks.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

// ---------- chuva de código (só no topo da página inicial) ----------
const cv = $('rain');
if (cv) {
  const ctx = cv.getContext('2d');
  const tema = document.documentElement.dataset.tema || '';
  const natal = tema === 'natal', anoNovo = tema === 'ano-novo';
  const words = natal ? ['*','·','+','❄','·','*','✦','·','{ }','</>','·','*'] : anoNovo ? ['✦','·','2027','*','✧','·','+','</>','·','✦'] : ['const','=>','{ }','let','async','await','return','0','1','</>','fn()','if','.map','[ ]','===','npm','git','SQL','api','null','true','&&','//','div','node','res','req','JSON'];
  let cols = [], W = 0, H = 0; const step = 22;
  const resize = () => {
    const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1;
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.max(8, Math.floor(W / 46));
    cols = Array.from({ length: n }, (_, i) => ({ x: (i + .5) * W / n, y: Math.random() * H, v: .25 + Math.random() * .6, a: .25 + Math.random() * .75, list: Array.from({ length: 30 }, () => words[Math.random() * words.length | 0]) }));
  };
  // fogos de artifício (só no tema de ano novo)
  const parts = []; let prox = 40;
  const CORES = ['233,185,73', '245,210,122', '185,166,255', '245,245,242', '124,224,163'];
  const fogos = () => {
    if (--prox <= 0) {
      prox = 70 + Math.random() * 90;
      const x = W * (.15 + Math.random() * .7), y = H * (.12 + Math.random() * .35), cor = CORES[Math.random() * CORES.length | 0], n = 46;
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, v = 1.2 + Math.random() * 1.8; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, cor }); }
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      const q = parts[i]; q.x += q.vx; q.y += q.vy; q.vx *= .985; q.vy = q.vy * .985 + .03; q.vida -= .012;
      if (q.vida <= 0) { parts.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(${q.cor},${q.vida * .85})`; ctx.beginPath(); ctx.arc(q.x, q.y, 1.6, 0, 6.283); ctx.fill();
    }
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.font = '13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    for (const c of cols) {
      for (let j = 0; j < c.list.length; j++) {
        const y = c.y - j * step;
        if (y < -step || y > H + step) continue;
        ctx.fillStyle = anoNovo ? `rgba(240,206,120,${(j === 0 ? .75 : .3) * c.a * (1 - j / c.list.length)})` : natal ? `rgba(236,242,246,${(j === 0 ? .7 : .32) * c.a * (1 - j / c.list.length)})` : (j === 0 ? `rgba(232,234,237,${.55 * c.a})` : `rgba(124,224,163,${.22 * c.a * (1 - j / c.list.length)})`);
        ctx.fillText(c.list[j], c.x, y);
      }
      if (!reduce) { c.y += (natal || anoNovo) ? c.v * .55 : c.v; if (c.y - c.list.length * step > H) { c.y = -step; c.list.unshift(c.list.pop()); } }
    }
    if (anoNovo && !reduce) fogos();
    if (!reduce) requestAnimationFrame(draw);
  };
  const rainObs = new ResizeObserver(() => { resize(); if (reduce) draw(); });
  rainObs.observe(cv); resize(); draw();
}

// ---------- digitação ----------
const typed = $('typed');
if (typed && !reduce) {
  const roles = ['sites', 'sistemas', 'apps', 'jogos', 'APIs'];
  let r = 0, i = roles[0].length, del = true;
  const tick = () => {
    const w = roles[r];
    i += del ? -1 : 1; typed.textContent = w.slice(0, i);
    let t = del ? 55 : 95;
    if (!del && i === w.length) { del = true; t = 1600; }
    else if (del && i === 0) { del = false; r = (r + 1) % roles.length; t = 300; }
    setTimeout(tick, t);
  };
  setTimeout(tick, 1600);
}

// ---------- aparecer ao rolar ----------
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));

// ---------- ampliar imagens ----------
const lb = $('lb'), lbImg = $('lbImg'), lbCap = $('lbCap'), lbP = $('lbP'), lbN = $('lbN');
let gal = [], gi = 0, cap = '', opener = null;
const show = () => {
  lbImg.src = gal[gi]; lbImg.alt = cap;
  lbCap.textContent = gal.length > 1 ? `${cap} · ${gi + 1} de ${gal.length}` : cap;
  lbP.style.display = lbN.style.display = gal.length > 1 ? '' : 'none';
};
const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; if (opener) opener.focus(); };
document.addEventListener('click', e => {
  const b = e.target.closest('.shot-btn'); if (!b) return;
  gal = b.dataset.gal.split('|'); gi = 0; cap = b.dataset.cap; opener = b;
  show(); lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('lbX').focus();
});
$('lbX').addEventListener('click', closeLb);
lbP.addEventListener('click', () => { gi = (gi - 1 + gal.length) % gal.length; show(); });
lbN.addEventListener('click', () => { gi = (gi + 1) % gal.length; show(); });
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
lb.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft' && gal.length > 1) lbP.click();
  if (e.key === 'ArrowRight' && gal.length > 1) lbN.click();
});

// ---------- copiar e-mail ----------
const copyBtn = $('copy');
if (copyBtn) copyBtn.addEventListener('click', async () => {
  const mail = $('mailTxt').textContent, lbl = $('copyLbl'), msg = $('copied');
  try { await navigator.clipboard.writeText(mail); lbl.textContent = 'Copiado!'; }
  catch (e) { msg.textContent = 'Não deu pra copiar automaticamente: ' + mail; }
  setTimeout(() => { lbl.textContent = 'Copiar'; msg.textContent = ''; }, 2500);
});
}
