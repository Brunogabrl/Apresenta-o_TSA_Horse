/* Cena 17: encerramento. O filme termina sobre o haras; a assinatura e o próximo passo seguem vivos em HTML. */
Deck.add({
  n: 17, title: 'Encerramento', icon: Kit.I.aperto, film: 'encerramento', noBrand: true, bed: .7, hold: 9999,
  mount(el) {
    const K = Kit, { fa } = K;
    const mods = ['Plantel e fichas', 'Histórico', 'Saúde', 'Alimentação', 'Manejo e equipe', 'Baias e piquetes', 'Reprodução', 'Estoque', 'Financeiro', 'WhatsApp', 'Painel e relatórios'];
    el.innerHTML = `<div class="s17-art">${Iso.svg()}</div>
      <div class="s17-w"><div class="s17-mk">${K.marca('claro')}</div><p class="s17-dev">Desenvolvido por Tavares Sistemas e Automação</p>
        <div class="s17-cli"><img src="${D.FAZENDA.logo}" alt=""><span><small>Preparado para</small><b>${D.FAZENDA.nome}</b></span></div>
        <h2>A fazenda, os animais e a equipe em um só lugar. <em>Inclusive pelo WhatsApp.</em></h2>
        <div class="s17-m">${mods.map(m => `<span>${m}</span>`).join('')}</div>
        <p class="s17-p">O próximo passo é conhecer a rotina da Prosperidade e desenhar o sistema a partir dela. Depois, levar para outras fazendas.</p>
        <small>${fa('info')}Apresentação conceitual. Telas, nomes e valores são ilustrativos. O nome do produto será definido.</small>
        <img class="s17-logo" src="assets/img/tsa-logo-preta.png" alt="TSA, Tavares Sistemas e Automação"></div>`;
  },
  anim(tl, el) {
    const { q, qa } = Kit;
    tl.fromTo(q(el, '.s17-art'), { opacity: 0 }, { opacity: 1, duration: .8 }, 0);
    tl.fromTo(q(el, '.s17-mk .marca'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, .1);
    tl.fromTo(q(el, '.s17-dev'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, .45);
    tl.fromTo(q(el, '.s17-cli'), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: .5, ease: 'power3.out' }, .7);
    Kit.drift(tl, q(el, '.s17-w h2'), .5, .016);
    tl.fromTo(qa(el, '.s17-m span'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35, stagger: .05 }, 1.4);
    tl.fromTo(qa(el, '.s17-p, .s17-w small, .s17-logo'), { opacity: 0 }, { opacity: 1, duration: .6, stagger: .2 }, 2);
  }
});
