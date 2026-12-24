// Presente de fim de ano: com um tema de época ligado, a mensagem do WhatsApp já pede o desconto.
(() => {
  if (!document.documentElement.dataset.tema) return;
  const extra = ' Vi o presente de fim de ano e quero usar os 20% de desconto.';
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a => {
    try {
      const u = new URL(a.href), t = u.searchParams.get('text');
      if (t && !t.includes('20%')) { u.searchParams.set('text', t + extra); a.href = u.toString(); }
    } catch (e) {}
  });
})();
