// Carta de boas-vindas dos temas de época: o envelope aparece, abre e a mensagem vem para a frente.
// Aparece uma vez por visita (sessão). Feche com o X, Esc ou clicando fora.
(() => {
  const tema = document.documentElement.dataset.tema;
  const TEXTOS = {
    'natal': { titulo: 'Feliz Natal!', texto: 'Obrigado por passar por aqui. Que o seu Natal seja leve, com gente querida por perto, e que 2027 seja o ano em que o seu projeto sai do papel.' },
    'ano-novo': { titulo: 'Feliz Ano Novo!', texto: 'Que 2027 venha cheio de ideias saindo do papel. Para começar o ano com o pé direito, deixei um presente para você.' }
  };
  const t = TEXTOS[tema];
  if (!t) return;
  try { if (sessionStorage.getItem('carta-' + tema)) return; sessionStorage.setItem('carta-' + tema, '1'); } catch (e) {}

  const GIFT = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="10" width="18" height="11" rx="1.5" fill="#D9363E"/><rect x="2" y="7" width="20" height="4.5" rx="1.2" fill="#E5484D"/><rect x="10.6" y="7" width="2.8" height="14" fill="#F5D27A"/><path d="M12 7C10 3 6 2.6 5.6 4.8 5.2 7 9 7.2 12 7zM12 7c2-4 6-4.4 6.4-2.2C18.8 7 15 7.2 12 7z" fill="none" stroke="#F5D27A" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const naHome = !!document.getElementById('servicos');

  const fundo = document.createElement('div');
  fundo.className = 'carta-fundo';
  fundo.innerHTML =
    '<div class="env" role="button" tabindex="0" aria-label="Abrir a carta">' +
      '<div class="env-costas"></div><div class="env-papel"></div>' +
      '<svg class="env-frente" viewBox="0 0 300 190" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0L150 104L300 0V184Q300 190 294 190H6Q0 190 0 184Z"/><path class="dobra" d="M2 188L150 92L298 188"/></svg>' +
      '<svg class="env-aba" viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H300L150 110Z"/></svg><div class="env-selo">R</div>' +
    '</div>' +
    '<div class="bilhete" role="dialog" aria-modal="true" aria-labelledby="carta-titulo">' +
      '<button class="bilhete-x" type="button" aria-label="Fechar">×</button>' +
      '<h2 id="carta-titulo"></h2><p class="bilhete-texto"></p>' +
      '<div class="bilhete-presente">' + GIFT + '<div><b>20% de desconto</b><span>em qualquer serviço, para projetos fechados até 6 de janeiro.</span></div></div>' +
      '<p class="bilhete-ass">Ray</p>' +
      '<div class="bilhete-acoes"><a class="btn pri" href="' + (naHome ? '#servicos' : '/#servicos') + '">Ver preços com desconto</a><button class="btn" type="button">Agora não</button></div>' +
    '</div>';
  fundo.querySelector('h2').textContent = t.titulo;
  fundo.querySelector('.bilhete-texto').textContent = t.texto;

  const anterior = document.activeElement;
  const fechar = () => {
    fundo.classList.add('sai');
    document.documentElement.classList.remove('carta-aberta');
    document.removeEventListener('keydown', tecla);
    setTimeout(() => fundo.remove(), reduz ? 0 : 300);
    if (anterior && anterior.focus) anterior.focus();
  };
  const tecla = e => { if (e.key === 'Escape') fechar(); };
  let aberto = false;
  const abrir = () => {
    if (aberto) return; aberto = true;
    fundo.classList.add('abre');
    setTimeout(() => { fundo.classList.add('mostra'); fundo.querySelector('.pri').focus({ preventScroll: true }); }, reduz ? 0 : 2900);
  };

  const env = fundo.querySelector('.env');
  env.addEventListener('click', abrir);
  env.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); } });
  fundo.querySelector('.bilhete-x').addEventListener('click', fechar);
  fundo.querySelector('.bilhete-acoes button').addEventListener('click', fechar);
  fundo.querySelector('.bilhete-acoes a').addEventListener('click', fechar);
  fundo.addEventListener('click', e => { if (e.target === fundo) fechar(); });
  document.addEventListener('keydown', tecla);

  const iniciar = () => {
    document.body.appendChild(fundo);
    document.documentElement.classList.add('carta-aberta');
    if (reduz) { abrir(); return; }
    requestAnimationFrame(() => fundo.classList.add('entra'));
    setTimeout(abrir, 1900);
  };
  setTimeout(iniciar, 700);
})();
