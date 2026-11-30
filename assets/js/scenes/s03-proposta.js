/* Cena 03: a proposta. Um registro feito na cocheira percorre a fazenda: o sistema guarda, o histórico,
   o estoque e o custo se atualizam, e o proprietário recebe no WhatsApp. Tudo sobre o haras isométrico. */
Deck.add({
  n: 3, title: 'A proposta', icon: Kit.I.nos, hold: 7,
  mount(el) {
    const K = Kit, { fa, wa, brl } = K, C = D.CASO, c = D.cav(C.cav), vi = D.item(C.item);
    /* pontos no mundo (m) */
    this.PT = { baia: [11.5, 51, 2.4], sist: [40, 30, 19], coch: [30, 44, 7.2], galp: [50, 52, 7.6], esc: [68.5, 51, 6.4], dono: [62, -10, 24] };
    const pp = k => Iso.P(...this.PT[k]);
    const curva = (a, b, lift = 90) => { const [x1, y1] = pp(a), [x2, y2] = pp(b); return `M${x1},${y1} Q${(x1 + x2) / 2},${Math.min(y1, y2) - lift} ${x2},${y2}`; };
    this.rotas = [['baia', 'sist'], ['sist', 'coch'], ['sist', 'galp'], ['sist', 'esc'], ['sist', 'dono']];
    const svgRotas = this.rotas.map((r, i) => `<path class="rota r${i}" d="${curva(...r)}" pathLength="1"/>`).join('') + '<circle class="pacote" r="9"/>';
    const pin = (t, s, k, cls) => K.isoPin(t, s, this.PT[k], cls);
    el.innerHTML = `<div class="s3-l">${K.head('A proposta', 'Um registro.<br><em>A fazenda inteira informada.</em>', 'O funcionário registra uma vez, no celular, onde o cuidado acontece. O sistema leva a informação a cada área.')}
        <ol class="s3-li"><li data-i="0"><b>15:34</b>${D.P[C.resp].nome.split(' ')[0]} registra a vacina do ${c.nome} na cocheira</li><li data-i="1"><b>Sistema</b>guarda o registro com data, lote e responsável</li><li data-i="2"><b>Áreas</b>histórico, estoque e custo se atualizam juntos</li><li data-i="3"><b>Dono</b>recebe o aviso no WhatsApp</li></ol></div>
      <div class="s3-art">${Iso.svg({ depois: `<g class="s3-rt">${svgRotas}</g>` })}
        ${pin(`${D.P[C.resp].nome.split(' ')[0]} · Baia 03`, 'vacina do ' + c.nome, 'baia', 'p-baia')}
        <div class="s3-sis" style="left:${K.isoPos(...this.PT.sist)[0]}%;top:${K.isoPos(...this.PT.sist)[1]}%">${K.marca('claro')}<small>${fa('ok')}Registro salvo</small></div>
        ${pin('Histórico', 'nova linha na ficha', 'coch', 'ok p-h')}${pin('Estoque', `vacina: ${vi.saldo} para ${vi.saldo - 1} doses`, 'galp', 'ok p-e')}${pin('Custo', `+ ${brl(C.custo)} no ${c.nome}`, 'esc', 'ok p-c')}
        <div class="s3-wa" style="left:${K.isoPos(...this.PT.dono)[0]}%;top:${K.isoPos(...this.PT.dono)[1]}%"><span><img src="${D.FAZENDA.logo}" alt="">${D.FAZENDA.nome}</span><p><b>Vacinação registrada!</b> O cavalo ${c.nome} recebeu a vacina contra influenza equina.</p><em>${C.hora}</em></div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, railIn, flip } = K;
    railIn(tl, el, .1);
    const li = qa(el, '.s3-li li'), pk = q(el, '.pacote'), R = qa(el, '.rota');
    tl.fromTo(q(el, '.s3-art .iso'), { opacity: 0 }, { opacity: 1, duration: .6 }, .1);
    tl.fromTo(qa(el, '.iso-coch, .iso-galp, .iso-sede'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .7, stagger: .12, ease: 'power3.out' }, .3);
    tl.set([...qa(el, '.pin'), q(el, '.s3-sis'), q(el, '.s3-wa')], { opacity: 0 }, 0);
    tl.set(R, { strokeDasharray: '1 1', strokeDashoffset: 1 }, 0);
    tl.set(pk, { opacity: 0 }, 0);
    const lit = (i, t) => flip(tl, t, on => li.forEach((e, n) => e.classList.toggle('on', on ? n <= i : n < i)));
    /* o pacote corre pela rota i */
    const corre = (i, t, d = 1) => {
      const p = R[i], L = () => p.getTotalLength();
      tl.to(p, { strokeDashoffset: 0, duration: d, ease: 'power2.inOut' }, t);
      tl.fromTo({ k: 0 }, { k: 0 }, { k: 1, duration: d, ease: 'power2.inOut', immediateRender: false, onUpdate() { const pt = p.getPointAtLength(this.targets()[0].k * L()); pk.setAttribute('cx', pt.x); pk.setAttribute('cy', pt.y); } }, t);
    };
    tl.to(q(el, '.p-baia'), { opacity: 1, duration: .4 }, 1.4); lit(0, 1.4);

    tl.addLabel('e1', 2.6);
    tl.to(pk, { opacity: 1, duration: .1 }, 2.6); corre(0, 2.65, 1.1);
    tl.to(q(el, '.s3-sis'), { opacity: 1, duration: .4 }, 3.7); lit(1, 3.7);
    tl.to(pk, { opacity: 0, duration: .15 }, 3.75);

    tl.addLabel('e2', 4.8);
    [1, 2, 3].forEach((i, n) => { tl.to(pk, { opacity: 1, duration: .05 }, 4.85 + n * .9); corre(i, 4.85 + n * .9, .8); tl.to(qa(el, '.p-h, .p-e, .p-c')[n], { opacity: 1, duration: .35 }, 5.6 + n * .9); });
    lit(2, 4.85);
    tl.to(pk, { opacity: 0, duration: .15 }, 7.5);

    tl.addLabel('e3', 8.2);
    tl.to(pk, { opacity: 1, duration: .05 }, 8.25); corre(4, 8.25, 1.1);
    tl.to(pk, { opacity: 0, duration: .15 }, 9.35);
    tl.fromTo(q(el, '.s3-wa'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .5, ease: 'back.out(1.5)', immediateRender: false }, 9.35); lit(3, 9.35);
    tl.to({}, { duration: .1 }, 10.8);
  }
});
