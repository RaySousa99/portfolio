// Menu do topo nas páginas internas: botão de menu no celular e fundo ao rolar
{
  const header = document.getElementById('top');
  const burger = document.getElementById('burger'), links = document.getElementById('links');
  const onScroll = () => header && header.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (burger && links) {
    burger.addEventListener('click', () => burger.setAttribute('aria-expanded', links.classList.toggle('open')));
    links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
  }
}
