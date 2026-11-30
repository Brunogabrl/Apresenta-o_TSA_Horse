/* Cena 15: o mesmo registro, segundo a segundo. Às 15:34 o João confirma a vacina; em poucos segundos o
   histórico, a saúde, o estoque, o custo, as tarefas, o painel e o WhatsApp do proprietário mudam juntos. */
Deck.add({
  n: 15, title: 'Jornada completa', icon: Kit.I.rota, hold: 8,
  mount(el) {
    const K = Kit, { fa, wa, brl } = K, C = D.CASO, c = D.cav(C.cav), j = D.P[C.resp].nome.split(' ')[0], vi = D.item(C.item), P0 = D.painel(), P1 = D.painel(true);
    const R = [
      ['02', 'celular', 'Celular', `${j} confirma a vacina do ${c.nome}`, `lote ${C.lote} · Baia 03`],
      ['02', 'hist', 'Histórico', `Nova linha na ficha do ${c.nome}`, 'data, hora, responsável e lote'],
      ['03', 'seringa', 'Saúde', `Próxima dose em ${D.br(C.prox)}`, `alerta ${D.JANELA} dias antes`],
      ['03', 'caixa', 'Estoque', `Vacina contra influenza: ${vi.saldo} para ${vi.saldo - 1} doses`, 'no mínimo: entra na sugestão de compra'],
      ['03', 'fin', 'Custo', `+ ${brl(C.custo)} na conta do ${c.nome}`, 'novembro'],
      ['03', 'manejo', 'Tarefas', 'Tarefa das 15:30 concluída', `${P1.tarConc} de ${P1.tarTot} hoje`],
      ['04', 'painel', 'Painel', `Vacinas a vencer: ${P0.vacProx} para ${P1.vacProx}`, 'indicador recalculado'],
      ['05', 'wa', 'WhatsApp', 'Proprietário avisado', 'Vacinação registrada! O cavalo Imperador recebeu a vacina contra influenza equina.']
    ];
    el.innerHTML = `<div class="s15-l"><div class="s15-h">15<span>:</span>34</div><h2 class="t">Um registro,<br><em>segundo a segundo.</em></h2>
        <p class="sub">Ninguém digita de novo. Em poucos segundos, cada área da fazenda e o proprietário já sabem o que aconteceu na Baia 03.</p>
        <span class="a-demo s15-d">${fa('info')}Dados ilustrativos · WhatsApp simulado</span></div>
      <div class="s15-tl"><i class="s15-ln"><u></u></i>${R.map((r, i) => `<div class="s15-r ${r[1] === 'wa' ? 'wa' : ''}" data-i="${i}"><time>15:34:<b>${r[0]}</b></time><span class="s15-ic">${r[1] === 'wa' ? wa() : fa(r[1])}</span><div><small>${r[2]}</small><b>${r[3]}</b><em>${r[4]}</em></div></div>`).join('')}</div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, drift } = K;
    tl.fromTo(q(el, '.s15-h'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .8, ease: 'power3.out' }, .1);
    drift(tl, q(el, '.s15-l h2'), .4, .03);
    tl.fromTo(qa(el, '.s15-l p, .s15-d'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .6, stagger: .2 }, 1);
    const rows = qa(el, '.s15-r'), u = q(el, '.s15-ln u');
    tl.set(rows, { opacity: 0, x: 24 }, 0);
    tl.set(u, { scaleY: 0, transformOrigin: '50% 0' }, 0);
    const T = [1.6, 2.2, 3.6, 4.2, 5.6, 6.2, 7.6, 8.4];
    rows.forEach((r, i) => {
      if (i && i % 2 === 0) tl.addLabel('e' + i / 2, T[i] - .05);
      tl.to(r, { opacity: 1, x: 0, duration: .45, ease: 'power3.out' }, T[i]);
      tl.to(u, { scaleY: (i + 1) / rows.length, duration: .45, ease: 'power2.out' }, T[i]);
    });
    tl.to({}, { duration: .1 }, 9.6);
  }
});
