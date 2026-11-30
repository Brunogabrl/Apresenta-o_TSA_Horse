/* Cena 11: estoque. Saldo, mínimo e dias de cobertura calculados pelo consumo das próprias dietas; o trato dá
   baixa automática e a sugestão de compra sai do mínimo mais 15 dias de consumo.
   Interativo: filtro por categoria e gerar os pedidos de compra. */
Deck.add({
  n: 11, title: 'Estoque', icon: Kit.I.est, hold: 8, interactive: true,
  mount(el) {
    const K = Kit, { fa, tag, app, head, beats, fitWrap, brl, brl0, pessoa, meter } = K;
    const E = D.estoque(), CAT = ['Todos', 'Rações', 'Feno', 'Suplementos', 'Medicamentos', 'Limpeza', 'Equipamentos'];
    const q = (v, un) => D.qu(Math.round(v * 100) / 100, un);
    const rows = E.map(e => `<tr data-cat="${e.cat}" class="${e.situ === 'Abaixo do mínimo' ? 'baixo' : ''}"><td><b>${e.nome}</b><small>${e.emb} · ${D.FORN[e.forn]}</small></td><td class="n"><b>${q(e.saldo, e.un)}</b></td><td class="n">${q(e.min, e.un)}</td><td class="n">${e.dia ? q(e.dia, e.un) : '<span class="muted">sob demanda</span>'}</td><td class="s11-cob">${e.cob !== null ? `<i class="s11-bar ${e.cob < 15 ? 'w' : ''}"><u style="width:${Math.min(100, e.cob / 30 * 100).toFixed(1)}%"></u></i><span>${Math.floor(e.cob)} dias</span>` : '<span class="muted">conforme uso</span>'}</td><td>${tag(e.situ)}</td></tr>`).join('');
    const sug = E.filter(e => e.qEmb);
    this.sug = sug;
    const porF = {};
    sug.forEach(e => { (porF[e.forn] = porF[e.forn] || []).push(e); });
    const P = D.painel(), tot = D.sum(sug.map(e => e.sug));
    const kp = [['Itens controlados', E.length, `${CAT.length - 1} categorias`], ['Abaixo do mínimo', P.estBaixo, 'entram na sugestão de compra', 'bad'], ['Repor em breve', E.filter(e => e.situ === 'Repor em breve').length, 'menos de 15 dias ou no mínimo', 'warn'], ['Valor em estoque', brl0(D.sum(E.map(e => e.valor))), 'pelo custo de compra'], ['Alimentação por dia', brl(P.alimDia), 'consumo pelas dietas']];
    const mov = D.MOVEST.map(m => `<div class="s11-mv"><span class="s11-mt ${m.tipo === 'Entrada' ? 'in' : ''}">${fa(m.tipo === 'Entrada' ? 'descer' : 'subir')}</span><span><b>${m.tipo === 'Entrada' ? '+' : '−'}${q(m.q, D.item(m.it).un)} · ${D.item(m.it).curto || D.item(m.it).nome}</b><small>${m.ref}</small></span><em>${D.brc(m.data)} ${m.hora}<small>${D.P[m.resp].nome.split(' ')[0]}</small></em></div>`).join('');
    const main = `<div class="s11-g"><div class="s11-k">${kp.map(k => `<div class="card kpi"><span>${k[0]}</span><b class="${k[3] === 'bad' ? 'low' : k[3] === 'warn' ? 'wn' : ''}">${k[1]}</b><small>${k[2]}</small></div>`).join('')}</div>
      <div class="card s11-t"><div class="s11-f">${CAT.map((c, i) => `<button class="chip ${i ? '' : 'on'}" data-c="${c}" data-live>${c}${i ? ` <b>${E.filter(e => e.cat === c).length}</b>` : ''}</button>`).join('')}</div>
        <table class="tbl"><tr><th>Item</th><th class="n">Saldo</th><th class="n">Mínimo</th><th class="n">Consumo por dia</th><th>Cobertura</th><th>Situação</th></tr>${rows}</table></div>
      <div class="s11-r"><div class="card s11-s"><h4>${fa('carrinho')}Sugestão de compra <small class="r">mínimo + 15 dias</small></h4>
          ${Object.entries(porF).map(([f, l]) => `<div class="s11-fo"><small>${D.FORN[f]}</small>${l.map(e => `<div><span>${e.curto || e.nome}</span><em>${D.qu(e.qEmb, ['kg', 'L'].includes(e.un) ? e.emb.split(' ')[0] : e.un)}</em><b>${brl(e.sug)}</b></div>`).join('')}</div>`).join('')}
          <div class="s11-tot"><span>Total sugerido</span><b>${brl(tot)}</b></div><button class="btn pri s11-gp" data-live>${fa('enviar')}Gerar ${Object.keys(porF).length} pedidos de compra</button></div>
        <div class="card s11-m"><h4>${fa('troca')}Movimentações</h4>${mov}</div></div>${K.feito()}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Estoque', 'Ração, feno e medicamentos <em>sem faltar.</em>')}</div>${beats(['Tudo o que a fazenda consome', 'Cobertura em dias', 'O que comprar e de quem', 'Baixa automática pelo trato'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'est', crumb: 'Estoque / <b>Itens e compras</b>', bell: 6 }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el);
    const chips = qa(el, '.s11-f .chip'), trs = qa(el, '.s11-t tr[data-cat]');
    const filtra = cat => { chips.forEach(x => x.classList.toggle('on', x.dataset.c === cat)); trs.forEach(r => { r.style.display = cat === 'Todos' || r.dataset.cat === cat ? '' : 'none'; }); };
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.s11-k .kpi'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .45, stagger: .08 }, .6);
    tl.fromTo(trs, { opacity: 0 }, { opacity: 1, duration: .25, stagger: .03 }, .8);
    tl.set(qa(el, '.s11-r > .card'), { opacity: 0, y: 12 }, 0);

    step(tl, el, 1, 2.8);
    c.show(tl, 2.85, 700, 200);
    c.go(tl, chips[2], 2.9, .6);
    flip(tl, 3.7, on => filtra(on ? 'Feno' : 'Todos'));
    tl.fromTo(qa(el, '.s11-cob .s11-bar u'), { scaleX: 0 }, { scaleX: 1, duration: .7, stagger: .05, immediateRender: false }, 3.75);
    c.go(tl, chips[0], 5, .5);
    flip(tl, 5.7, on => filtra(on ? 'Todos' : 'Feno'));
    c.hide(tl, 6);

    step(tl, el, 2, 6.6);
    tl.to(q(el, '.s11-s'), { opacity: 1, y: 0, duration: .5 }, 6.7);
    tl.fromTo(qa(el, '.s11-fo > div'), { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: .3, stagger: .08 }, 6.9);
    K.cls(tl, qa(el, '.s11-t tr.baixo'), 'hl2', 7);

    step(tl, el, 3, 9.2);
    tl.to(q(el, '.s11-m'), { opacity: 1, y: 0, duration: .5 }, 9.3);
    tl.fromTo(qa(el, '.s11-mv'), { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: .3, stagger: .1 }, 9.5);
    tl.to({}, { duration: .1 }, 11.2);

    K.live(tl, el, '.s11-f .chip', e => filtra(e.dataset.c));
    K.live(tl, el, '.s11-gp', e => {
      e.outerHTML = `<p class="s11-ok">${K.fa('ok')}Pedidos gerados e enviados para aprovação do gerente</p>`;
      K.flash(el, 'Pedidos de compra gerados', `${this.sug.length} itens · ${K.brl(D.sum(this.sug.map(x => x.sug)))} · simulação`);
    });
  }
});
