// Temas de época, ligados e desligados sozinhos pelas datas abaixo (dia/mês, inclusive).
// Para testar fora da data: ?tema=natal (vale até fechar a aba) e ?tema=normal desliga.
(() => {
  const TEMAS = [
    { nome: 'natal', inicio: [1, 12], fim: [26, 12] },    // Natal: 1º a 26 de dezembro
    { nome: 'ano-novo', inicio: [27, 12], fim: [6, 1] }   // Ano Novo: 27 de dezembro a 6 de janeiro
  ];
  const hoje = new Date(), dia = hoje.getDate(), mes = hoje.getMonth() + 1;
  const n = (d, m) => m * 100 + d, agora = n(dia, mes);
  const ativo = t => {
    const a = n(...t.inicio), b = n(...t.fim);
    return a <= b ? agora >= a && agora <= b : agora >= a || agora <= b; // b < a: atravessa a virada do ano
  };
  let tema = (TEMAS.find(ativo) || {}).nome || '';
  try {
    const q = new URLSearchParams(location.search).get('tema');
    if (q) sessionStorage.setItem('tema', q);
    const teste = sessionStorage.getItem('tema');
    if (teste === 'normal') tema = ''; else if (teste) tema = teste;
  } catch (e) {}
  if (tema) document.documentElement.dataset.tema = tema;
})();
