/* Cena 06: saúde. Calendário sanitário de todo o plantel calculado das aplicações, com alertas, tratamentos,
   agenda veterinária e alergias. Interativo: filtros e qualquer célula abre o detalhe da dose. */
Deck.add({
  n: 6, title: 'Saúde', icon: Kit.I.saude, hold: 8, interactive: true,
  mount(el) {
    const K = Kit, { fa, tag, ava, app, head, beats, fitWrap, pessoa } = K, P = D.painel();
    const V = D.vacinas(), COL = [['flu', 'Influenza'], ['tri', 'Encefalomielite e tétano'], ['raiva', 'Raiva'], ['ehv', 'Herpesvírus'], ['verm', 'Vermifugação']];
    const cel = (c, k) => {
      const x = k === 'verm' ? Object.assign({ nome: 'Vermifugação' }, D.VERM.find(v => v.cav === c)) : V.find(v => v.cav === c && v.vac === k);
      if (!x) return `<td class="s6-na">Não se aplica</td>`;
      const cls = D.STATUS_CLS[x.situ];
      return `<td class="s6-c ${cls}" data-c="${c}" data-k="${k}" data-s="${x.situ}" data-live><b>${D.brc(x.prox)}</b><small>${x.situ === 'Em dia' ? 'em ' + x.falta + ' dias' : x.situ === 'Vencida' ? 'há ' + -x.falta + ' dias' : x.situ === 'Vence hoje' ? 'hoje' : 'em ' + x.falta + ' dias'}</small></td>`;
    };
    this.det = (c, k) => {
      const x = k === 'verm' ? Object.assign({ nome: 'Vermifugação', vac: 'verm' }, D.VERM.find(v => v.cav === c)) : V.find(v => v.cav === c && v.vac === k);
      const prot = k === 'verm' ? (c === 'aurora' ? 'A cada 60 dias (potros)' : 'A cada 90 dias') : k === 'ehv' ? '5º, 7º e 9º mês de gestação' : `A cada ${D.VAC[k][1]} dias`;
      const ag = D.CONSULTAS.find(a => a.cav === c);
      return `<div class="s6-dh">${ava(c, 'lg')}<div><small>${x.nome}</small><b>${D.cav(c).nome}</b></div>${tag(x.situ)}</div>
        <div class="s6-dl"><div><small>Última aplicação</small><b>${D.br(x.ult)}</b></div><div><small>Próxima dose</small><b>${D.br(x.prox)}</b></div><div><small>Protocolo</small><b>${prot}</b></div><div><small>Aviso ao proprietário</small><b>${D.JANELA} dias antes, pelo WhatsApp</b></div></div>
        ${ag ? `<p class="s6-ag">${fa('calok')}Agendado: ${ag.tit.toLowerCase()} em ${D.brc(ag.data)} às ${ag.hora}</p>` : ''}`;
    };
    const rows = D.CAVALOS.map(c => `<tr data-c="${c.id}"><td><span class="s6-n">${ava(c.id, 'sm')}<b>${c.nome}</b></span></td>${COL.map(k => cel(c.id, k[0])).join('')}</tr>`).join('');
    const kp = [['Vacinas a vencer', P.vacProx, `nos próximos ${D.JANELA} dias`, 'warn'], ['Vacinas vencidas', P.vacVenc, 'exige atenção', 'bad'], ['Vermifugação a vencer', P.vermProx, `nos próximos ${D.JANELA} dias`, 'warn'], ['Animais em tratamento', P.trat, D.TRAT.map(t => D.cav(t.cav).nome).join(' e '), ''], ['Consultas agendadas', P.consultas, `próxima em ${D.brc(D.CONSULTAS[0].data)}`, '']];
    const trat = D.TRAT.map(t => { const tot = D.dias(t.ini, t.fim) + 1, d = Math.min(tot, D.dias(t.ini, D.HOJE) + 1); return `<div class="s6-tr">${ava(t.cav)}<span><b>${D.cav(t.cav).nome} · ${t.nome}</b><small>${t.freq} · dia ${d} de ${tot} · ${t.prox}</small>${K.meter(d / tot)}</span></div>`; }).join('');
    const ag = D.CONSULTAS.slice(0, 3).map(a => `<div class="s6-a"><span class="s6-ad"><b>${D.brc(a.data)}</b><small>${D.sem(a.data).slice(0, 3)} · ${a.hora}</small></span><span><b>${a.tit}</b><small>${D.cav(a.cav).nome} · ${D.P[a.resp].nome}</small></span></div>`).join('');
    const al = D.CAVALOS.filter(c => !c.alergia.startsWith('Nenhuma')).map(c => `<div class="s6-al">${fa('aviso')}<span><b>${c.nome}: ${c.alergia.toLowerCase()}</b><small>Aparece em destaque na ficha e em todo registro de medicamento</small></span></div>`).join('');
    const main = `<div class="s6-g">
      <div class="s6-k">${kp.map(k => `<div class="card kpi"><span>${k[0]}</span><b class="${k[3] === 'bad' ? 'low' : k[3] === 'warn' ? 'wn' : ''}">${k[1]}</b><small>${k[2]}</small></div>`).join('')}</div>
      <div class="card s6-m"><h4>${fa('cal')}Calendário sanitário <small>próxima dose de cada animal, calculada pelo protocolo</small><span class="r s6-f">${[['todos', 'Todos'], ['alerta', 'A vencer'], ['venc', 'Vencidas']].map((f, i) => `<button class="chip ${i ? '' : 'on'}" data-f="${f[0]}" data-live>${f[1]}</button>`).join('')}</span></h4>
        <table class="tbl s6-t"><tr><th>Animal</th>${COL.map(k => `<th>${k[1]}</th>`).join('')}</tr>${rows}</table></div>
      <div class="s6-r"><div class="card s6-d">${this.det('imperador', 'flu')}</div>
        <div class="card"><h4>${fa('pilulas')}Tratamentos em curso</h4>${trat}</div>
        <div class="card"><h4>${fa('esteto')}Agenda veterinária</h4>${ag}</div>
        <div class="card s6-alc"><h4>${fa('aviso')}Alergias e observações</h4>${al}</div></div></div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Saúde', 'Vacinas, tratamentos e veterinário <em>sem nada esquecido.</em>')}</div>${beats(['Calendário do plantel', 'O que vence primeiro', 'O detalhe da dose', 'Tratamentos e alergias', 'Agenda veterinária'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'saude', crumb: 'Saúde / <b>Calendário sanitário</b>', bell: 6 }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el);
    const chips = qa(el, '.s6-f .chip'), cells = qa(el, '.s6-c'), trs = qa(el, '.s6-t tr[data-c]');
    const filtra = f => {
      chips.forEach(x => x.classList.toggle('on', x.dataset.f === f));
      const ok = s => f === 'todos' || (f === 'venc' ? s === 'Vencida' : s !== 'Em dia');
      cells.forEach(x => x.classList.toggle('dim', !ok(x.dataset.s)));
      trs.forEach(r => r.classList.toggle('dim', f !== 'todos' && !qa(r, '.s6-c').some(x => ok(x.dataset.s))));
    };
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.s6-k .kpi'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .45, stagger: .08 }, .6);
    tl.fromTo(trs, { opacity: 0 }, { opacity: 1, duration: .3, stagger: .06 }, .9);
    tl.set(qa(el, '.s6-r > .card'), { opacity: 0, y: 12 }, 0);

    step(tl, el, 1, 3);
    c.show(tl, 3.05, 900, 200);
    c.go(tl, chips[1], 3.1, .6);
    flip(tl, 3.9, on => filtra(on ? 'alerta' : 'todos'));

    step(tl, el, 2, 5.6);
    const ci = q(el, '.s6-c[data-c=imperador][data-k=flu]');
    c.go(tl, ci, 5.7, .6);
    K.cls(tl, ci, 'sel', 6.4);
    tl.to(q(el, '.s6-d'), { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, 6.5);
    c.hide(tl, 7);

    step(tl, el, 3, 8.4);
    tl.to(qa(el, '.s6-r > .card:nth-child(2), .s6-alc'), { opacity: 1, y: 0, duration: .5, stagger: .2 }, 8.5);
    tl.fromTo(qa(el, '.s6-tr .meter i'), { scaleX: 0 }, { scaleX: 1, duration: .8, stagger: .15 }, 8.7);

    step(tl, el, 4, 10.6);
    tl.to(q(el, '.s6-r > .card:nth-child(3)'), { opacity: 1, y: 0, duration: .5 }, 10.7);
    tl.fromTo(qa(el, '.s6-a'), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: .3, stagger: .12 }, 10.9);
    tl.to({}, { duration: .1 }, 12.4);

    K.live(tl, el, '.s6-f .chip', e => filtra(e.dataset.f));
    K.live(tl, el, '.s6-c', e => {
      cells.forEach(x => x.classList.toggle('sel', x === e));
      q(el, '.s6-d').innerHTML = this.det(e.dataset.c, e.dataset.k);
      gsap.fromTo(q(el, '.s6-d'), { opacity: .3 }, { opacity: 1, duration: .3 });
    });
  }
});
