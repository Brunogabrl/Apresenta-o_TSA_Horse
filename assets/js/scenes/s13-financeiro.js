/* Cena 13: financeiro. O custo real da operação e quanto custa manter cada animal: dieta de 30 dias, registros
   com custo no mês e o rateio da estrutura por unidade animal. Interativo: abas e qualquer animal abre a sua conta. */
Deck.add({
  n: 13, title: 'Financeiro', icon: Kit.I.fin, hold: 8, interactive: true,
  mount(el) {
    const K = Kit, { fa, tag, ava, app, head, beats, fitWrap, brl, brl0, pct, donut, columns, hbars } = K;
    const P = D.painel(), CC = D.custos().sort((a, b) => b.total - a.total), DM = D.despesasMes(), S = D.serieMes();
    const max = Math.max(...CC.map(c => c.total));
    const seg = c => [['alim', c.alim, 'a'], ['saude', c.saude, 'b'], ['manejo', c.manejo, 'c'], ['rateio', c.rateio, 'g']].map(s => `<i class="k-${s[2]}" style="width:${(s[1] / max * 100).toFixed(2)}%"></i>`).join('');
    this.tabCusto = () => `<table class="tbl s13-ct"><tr><th>Animal</th><th class="n">Alimentação</th><th class="n">Saúde</th><th class="n">Cascos e cuidados</th><th class="n">Rateio da estrutura</th><th class="n">Total do mês</th><th style="width:240px"></th></tr>
      ${CC.map(c => `<tr data-c="${c.id}" data-live class="${c.id === 'imperador' ? 'sel' : ''}"><td><span class="s13-an">${ava(c.id, 'sm')}<b>${D.cav(c.id).nome}</b></span></td><td class="n">${brl(c.alim)}</td><td class="n">${brl(c.saude)}</td><td class="n">${brl(c.manejo)}</td><td class="n">${brl(c.rateio)}</td><td class="n"><b>${brl(c.total)}</b></td><td><span class="s13-sb">${seg(c)}</span></td></tr>`).join('')}
      <tfoot><tr><td>Plantel · ${D.CAVALOS.length} animais</td><td class="n">${brl(D.sum(CC.map(c => c.alim)))}</td><td class="n">${brl(D.sum(CC.map(c => c.saude)))}</td><td class="n">${brl(D.sum(CC.map(c => c.manejo)))}</td><td class="n">${brl(D.sum(CC.map(c => c.rateio)))}</td><td class="n">${brl(P.custoPlantel)}</td><td class="s13-lg"><span><i class="k"></i>Alim.</span><span><i class="k m"></i>Saúde</span><span><i class="k l"></i>Cascos</span><span><i class="k g"></i>Rateio</span></td></tr></tfoot></table>`;
    this.tabCat = () => `<div class="s13-cat"><div class="s13-dn">${donut({ r: 92, sw: 28, parts: DM.cat.map((c, i) => ({ name: c[0], v: c[1], cls: ['a', 'b', 'c', 'v', 'g', 'c', 'b', 'g'][i] })), fmt: v => brl0(v) })}<div class="s13-dc"><b>${brl0(DM.total)}</b><small>novembro</small></div></div>
      <div class="s13-hb">${hbars(DM.cat.map(c => [c[0], c[1], pct(c[1] / DM.total, 1)]).sort((a, b) => b[1] - a[1]), { fmt: v => brl0(v) })}</div>
      <div class="s13-col"><h5>Receitas e despesas · 6 meses</h5><div class="legend"><span><i class="k"></i>Despesas</span><span><i class="k l"></i>Receitas</span></div>${columns({ w: 520, h: 250, labels: D.MESES, series: [{ name: 'Despesas', vals: S.desp, cls: 'a' }, { name: 'Receitas', vals: S.rec, cls: 'b' }], fmt: v => K.num(v / 1000) + ' mil', tip: v => brl0(v), bw: 30, hl: 5 })}</div></div>`;
    const conta = (l, tipo) => `<table class="tbl"><tr><th>Vencimento</th><th>Descrição</th><th>${tipo === 'p' ? 'Fornecedor' : 'Cliente'}</th><th class="n">Valor</th><th>Situação</th></tr>${l.map(x => `<tr><td><b>${D.brc(x.venc)}</b><small>${D.sem(x.venc)}</small></td><td><b>${x.desc}</b>${x.cat ? `<small>${x.cat}</small>` : ''}</td><td>${x.forn || x.cli}</td><td class="n"><b>${brl(x.valor)}</b></td><td>${tag(tipo === 'p' ? 'A pagar' : 'A receber')}</td></tr>`).join('')}<tfoot><tr><td colspan="3">Total nos próximos 15 dias</td><td class="n">${brl(D.sum(l.map(x => x.valor)))}</td><td></td></tr></tfoot></table>
      ${tipo === 'r' ? `<p class="s13-rc">${fa('info')}Recebidos em novembro: ${D.RECEITAS_MES.map(r => `${r[0]} (${brl0(r[1])})`).join(' · ')}</p>` : ''}`;
    this.tabs = { custo: this.tabCusto, cat: this.tabCat, pagar: () => conta(D.PAGAR, 'p'), receber: () => conta(D.RECEBER, 'r') };
    this.conta = id => {
      const c = D.custoCavalo(id), h = D.HIST.filter(x => x.cav === id && x.data.startsWith('2026-11') && x.custo), d = D.dieta(id);
      return `<div class="s13-ah">${ava(id, 'xl')}<div><small>Custo de novembro</small><h3>${D.cav(id).nome}</h3><b>${brl(c.total)}</b></div></div>
        <div class="s13-dl">${[['Alimentação', c.alim, `${d.length} itens da dieta × 30 dias`], ['Saúde', c.saude, `${h.filter(x => D.TIPOS[x.tipo][2] === 'saude').length} registros com custo`], ['Cascos e cuidados', c.manejo, 'ferrageamento e casqueamento'], ['Rateio da estrutura', c.rateio, `${D.UA(D.cav(id)) === 1 ? '1 unidade animal' : 'meia unidade animal'} de ${K.dec(D.totalUA, 1)}`]].map(x => `<div><span><b>${x[0]}</b><small>${x[2]}</small></span><em>${brl(x[1])}</em></div>`).join('')}</div>
        <h5>${fa('recibo')}Registros com custo no mês</h5><div class="s13-rg">${h.length ? h.map(x => `<div><span>${D.brc(x.data)}</span><b>${x.tit}</b><em>${brl(x.custo)}</em></div>`).join('') : '<p>Nenhum registro com custo em novembro.</p>'}</div>
        <p class="s13-nt">${fa('info')}Equipe, manutenção, cama e energia divididas por unidade animal. Potro ao pé conta meia unidade.</p>`;
    };
    const kp = [['Despesas de novembro', brl0(P.despMes), `${DM.cat.length} categorias`, 'hero'], ['Receitas de novembro', brl0(P.recMes), 'hospedagem e cobertura'], ['Custo médio por animal', brl0(P.custoMedio), 'por mês, com rateio'], ['Alimentação do plantel', brl0(P.alimDia * 30), `${brl(P.alimDia)} por dia`], ['A pagar em 15 dias', brl0(D.sum(D.PAGAR.map(x => x.valor))), `${D.PAGAR.length} contas`]];
    const TB = [['custo', 'Custo por animal'], ['cat', 'Despesas por categoria'], ['pagar', 'Contas a pagar'], ['receber', 'Contas a receber']];
    const main = `<div class="s13-g"><div class="s13-k">${kp.map(k => `<div class="card kpi ${k[3] || ''}"><span>${k[0]}</span><b>${k[1]}</b><small>${k[2]}</small></div>`).join('')}</div>
      <div class="card s13-m"><div class="tabs s13-tabs">${TB.map((t, i) => `<button class="tab ${i ? '' : 'on'}" data-t="${t[0]}" data-live>${t[1]}</button>`).join('')}</div><div class="s13-b">${this.tabCusto()}</div></div>
      <div class="card s13-a">${this.conta('imperador')}</div></div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Financeiro', 'Quanto custa, de fato, <em>manter cada animal.</em>')}</div>${beats(['O mês da fazenda', 'O custo de cada animal', 'A conta do Imperador', 'Para onde vai o dinheiro', 'Contas a pagar'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'fin', crumb: 'Financeiro / <b>Novembro de 2026</b>', bell: 6 }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el);
    const B = q(el, '.s13-b'), tabs = qa(el, '.s13-tabs .tab');
    const aba = t => { B.innerHTML = this.tabs[t](); tabs.forEach(x => x.classList.toggle('on', x.dataset.t === t)); };
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.s13-k .kpi'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .45, stagger: .08 }, .6);
    tl.set(qa(el, '.s13-m, .s13-a'), { opacity: 0, y: 12 }, 0);

    step(tl, el, 1, 2.4);
    tl.to(q(el, '.s13-m'), { opacity: 1, y: 0, duration: .5 }, 2.5);
    tl.fromTo(qa(el, '.s13-sb'), { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: .8, stagger: .06, ease: 'power3.out' }, 2.8);

    step(tl, el, 2, 4.8);
    c.show(tl, 4.85, 500, 300);
    c.go(tl, '.s13-ct tr[data-c=imperador]', 4.9, .6);
    tl.to(q(el, '.s13-a'), { opacity: 1, y: 0, duration: .5 }, 5.6);
    tl.fromTo(qa(el, '.s13-dl > div, .s13-rg > div'), { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: .3, stagger: .08 }, 5.8);
    c.hide(tl, 6.2);

    step(tl, el, 3, 7.8);
    c.show(tl, 7.85, 500, 120);
    c.go(tl, tabs[1], 7.9, .6);
    flip(tl, 8.7, on => aba(on ? 'cat' : 'custo'));
    tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: .8, onUpdate() { qa(B, '.hb-t i').forEach(i => { i.style.transform = `scaleX(${this.progress()})`; }); } }, 8.72);

    step(tl, el, 4, 10.6);
    c.go(tl, tabs[2], 10.7, .6);
    flip(tl, 11.5, on => aba(on ? 'pagar' : 'cat'));
    c.hide(tl, 11.9);
    tl.to({}, { duration: .1 }, 13);

    el.addEventListener('click', ev => {
      if (tl.progress() < .999) return;
      const t = ev.target.closest('.s13-tabs .tab'), r = ev.target.closest('.s13-ct tr[data-c]');
      if (t) { aba(t.dataset.t); gsap.fromTo(B, { opacity: .3 }, { opacity: 1, duration: .3 }); }
      else if (r) { qa(el, '.s13-ct tr').forEach(x => x.classList.toggle('sel', x === r)); q(el, '.s13-a').innerHTML = this.conta(r.dataset.c); gsap.fromTo(q(el, '.s13-a'), { opacity: .3 }, { opacity: 1, duration: .3 }); }
    });
  }
});
