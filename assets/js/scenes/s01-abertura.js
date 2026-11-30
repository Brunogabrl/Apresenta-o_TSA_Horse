/* Cena 01: depois do filme, a tese ao lado do haras isométrico (o mesmo do filme), com as áreas sinalizadas. */
Deck.add({
  n: 1, title: 'Abertura', icon: Kit.I.cavalo, film: 'abertura', noBrand: true, hold: 6,
  mount(el) {
    const K = Kit;
    this.pins = [['Cocheira', '8 baias', [19, 51, 7.2]], ['Piquetes', '4 áreas de pasto', [32, 14, 1.4]], ['Galpão', 'feno e ração', [50, 52, 7.5]], ['Escritório', 'onde se decide', [68.5, 51, 6.4]], ['Redondel', 'treino', [84, 60, 1.6]]];
    el.innerHTML = `
      <div class="s1-t"><div class="s1-marca">${K.marca('claro')}</div><div class="kicker">Proposta conceitual de sistema</div>
        <h1>Gestão e cuidado<br>em um <em>só lugar.</em></h1>
        <p>Os animais, a rotina da fazenda, a equipe e os custos acompanhados em um sistema. Inclusive pelo WhatsApp.</p>
        <div class="s1-sign"><span>Desenvolvido por</span><img src="assets/img/tsa-logo-preta.png" alt="TSA, Tavares Sistemas e Automação"></div></div>
      <div class="s1-art">${Iso.svg()}${this.pins.map(p => K.isoPin(p[0], p[1], p[2])).join('')}</div>`;
  },
  anim(tl, el) {
    const { q, qa, drift } = Kit;
    tl.fromTo(q(el, '.s1-marca .marca'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, .05);
    tl.fromTo(q(el, '.kicker'), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: .5, ease: 'power3.out' }, .15);
    drift(tl, q(el, 'h1'), .25, .024);
    tl.fromTo(qa(el, '.s1-t p, .s1-sign'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .7, stagger: .2, ease: 'power3.out' }, 1.2);
    /* o haras monta: chão, piquetes, construções que sobem, cavalos e pessoas */
    tl.fromTo(q(el, '.s1-art .iso'), { opacity: 0 }, { opacity: 1, duration: .5 }, .1);
    tl.fromTo(qa(el, '.iso-piq'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .6, stagger: .12, ease: 'power3.out' }, .3);
    tl.fromTo(qa(el, '.iso-coch, .iso-galp, .iso-sede, .iso-red'), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .8, stagger: .15, ease: 'power3.out' }, .6);
    tl.fromTo(qa(el, '.iso-cav, .iso-pes'), { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: .4, stagger: .06, ease: 'back.out(2)' }, 1.4);
    tl.addLabel('e1', 3);
    tl.fromTo(qa(el, '.s1-art .pin'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .45, stagger: .14, ease: 'power3.out' }, 3.05);
    tl.to({}, { duration: .1 }, 4.4);
  }
});
