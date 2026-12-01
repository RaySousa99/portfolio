{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PROJ = window.PROJETOS || [];
const STATUS = { 'no-ar': 'No ar', prototipo: 'Protótipo funcional', dev: 'Em desenvolvimento' };
const GH = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>';

// ---------- montagem dos cards ----------
const badge = p => STATUS[p.status] ? `<span class="st st-${esc(p.status)}">${STATUS[p.status]}</span>` : '';
const shot = p => {
  const n = p.imagens.length;
  return `<button class="shot-btn" data-gal="${esc(p.imagens.join('|'))}" data-cap="${esc(p.titulo)}" aria-label="Ver imagens de ${esc(p.titulo)}"><img src="${esc(p.imagens[0])}" alt="${esc(p.alt || p.titulo)}" loading="lazy">${n > 1 ? `<span class="count">${n} imagens</span>` : ''}</button>`;
};
const pills = p => `<div class="pills">${p.stack.map(t => `<span class="pill">${esc(t)}</span>`).join('')}</div>`;
const links = p => {
  let h = '';
  if (p.site) h += `<a class="gh go" href="${esc(p.site)}" target="_blank" rel="noopener">Ver site →</a>`;
  if (p.github) h += `<a class="gh" href="${esc(p.github)}" target="_blank" rel="noopener">${GH}Ver no GitHub →</a>`;
  return h ? `<div class="more">${h}</div>` : '';
};
const card = p => `<article class="card reveal" data-cat="${esc(p.categorias.join(' '))}">
  ${shot(p)}
  <div class="card-b">
    <div class="title-row"><h3>${esc(p.titulo)}</h3>${badge(p)}</div>
    <p class="desc">${esc(p.resumo)}</p>
    ${pills(p)}
    ${links(p)}
  </div>
</article>`;
const big = p => `<article class="feat reveal">
  ${shot(p)}
  <div class="feat-txt">
    <div>
      <div class="tag-row"><span class="tag">Projeto em destaque</span>${badge(p)}</div>
      <h3>${esc(p.titulo)}</h3>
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
  const words = ['const','=>','{ }','let','async','await','return','0','1','</>','fn()','if','.map','[ ]','===','npm','git','SQL','api','null','true','&&','//','div','node','res','req','JSON'];
  let cols = [], W = 0, H = 0; const step = 22;
  const resize = () => {
    const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1;
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.max(8, Math.floor(W / 46));
    cols = Array.from({ length: n }, (_, i) => ({ x: (i + .5) * W / n, y: Math.random() * H, v: .25 + Math.random() * .6, a: .25 + Math.random() * .75, list: Array.from({ length: 30 }, () => words[Math.random() * words.length | 0]) }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.font = '13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    for (const c of cols) {
      for (let j = 0; j < c.list.length; j++) {
        const y = c.y - j * step;
        if (y < -step || y > H + step) continue;
        ctx.fillStyle = j === 0 ? `rgba(232,234,237,${.55 * c.a})` : `rgba(124,224,163,${.22 * c.a * (1 - j / c.list.length)})`;
        ctx.fillText(c.list[j], c.x, y);
      }
      if (!reduce) { c.y += c.v; if (c.y - c.list.length * step > H) { c.y = -step; c.list.unshift(c.list.pop()); } }
    }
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
