/* Cena 14: gestão. O painel geral do proprietário: tudo o que as cenas anteriores registraram vira indicador,
   alerta e relatório, calculado do data.js. Interativo: período (mês, trimestre, semestre) e os nove relatórios. */
Deck.add({
  n: 14, title: 'Gestão', icon: Kit.I.painel, chapter: ['Capítulo 5', 'A visão do proprietário'], hold: 9, interactive: true,
  mount(el) {
    const K = Kit, { fa, tag, ava, app, head, beats, fitWrap, brl, brl0, columns, modal } = K;
    const P = D.painel(), S = D.serieMes();
    this.PER = { m: [5, '2026-11-01', 'Novembro'], t: [3, '2026-09-01', 'Set a nov'], s: [0, '2026-06-01', 'Jun a nov'] };
    this.calc = k => {
      const [a, ini] = this.PER[k], n = 6 - a, desp = D.sum(S.desp.slice(a)), rec = D.sum(S.rec.slice(a));
      return { desp, rec, mensal: desp / n, medio: desp / n / D.CAVALOS.length, reg: D.HIST.filter(h => h.data >= ini).length, vac: D.vacinas().filter(v => v.ult >= ini).length, n };
    };
    const hoje = [['cavalo', 'Cavalos cadastrados', P.total, `${P.ativos} ativos`], ['saude', 'Em tratamento', P.trat, D.TRAT.map(t => D.cav(t.cav).nome).join(' e '), 'warn'], ['seringa', 'Vacinas a vencer', P.vacProx, `em ${D.JANELA} dias · ${P.vacVenc} vencida`, 'warn'], ['esteto', 'Consultas agendadas', P.consultas, `próxima em ${D.brc(D.CONSULTAS[0].data)}`], ['manejo', 'Tarefas de hoje', `${P.tarConc}/${P.tarTot}`, `${P.tarPend} pendentes · ${P.tarAtr} atrasada`, P.tarAtr ? 'bad' : '']];
    this.per = k => { const c = this.calc(k); return [['trigo', 'Trato do dia', `${P.tratosFeitos}/${P.tratos}`, `alimentação ${brl0(P.alimDia)} por dia`], ['fin', 'Despesas do período', brl0(c.desp), `receitas ${brl0(c.rec)}`, 'hero'], ['moedas', 'Manutenção do plantel', brl0(c.mensal), 'média por mês'], ['cavalo', 'Custo médio por animal', brl0(c.medio), 'por mês, com rateio'], ['hist', 'Registros no histórico', c.reg, `${c.vac} vacinas aplicadas`]]; };
    const kp = (x, i) => `<div class="card kpi s14-kp ${x[4] === 'hero' ? 'hero' : ''}">${fa(x[0])}<span>${x[1]}</span><b class="${x[4] === 'bad' ? 'low' : x[4] === 'warn' ? 'wn' : ''}">${x[2]}</b><small>${x[3]}</small></div>`;
    this.chart = k => columns({ w: 560, h: 230, labels: D.MESES.map(m => m[0].toUpperCase() + m.slice(1)), series: [{ name: 'Despesas', vals: S.desp, cls: 'a' }], fmt: v => K.num(v / 1000) + ' mil', tip: v => brl0(v), bw: 44, hl: 5 });
    const al = D.alertas().slice(0, 7).map(a => `<div class="s14-al ${a.niv}">${a.cav ? ava(a.cav, 'sm') : `<i>${fa(a.ic)}</i>`}<span><b>${a.tit}</b><small>${a.sub}</small></span></div>`).join('');
    const REL = [['saude', 'Saúde do plantel'], ['seringa', 'Vacinações'], ['moedas', 'Custos por animal'], ['trigo', 'Consumo de alimentação'], ['manejo', 'Atividades executadas'], ['equipe', 'Desempenho da equipe'], ['inst', 'Ocupação de baias'], ['grafico', 'Despesas mensais'], ['dna', 'Reprodução']];
    this.rel = i => {
      const T = (h, rows) => `<table class="tbl s14-rt"><tr>${h.map((x, j) => `<th class="${j ? 'n' : ''}">${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map((x, j) => `<td class="${j ? 'n' : ''}">${x}</td>`).join('')}</tr>`).join('')}</table>`;
      const n = REL[i][1];
      if (i === 0) return T(['Animal', 'Situação', 'Doses a vencer', 'Último registro'], D.CAVALOS.map(c => [c.nome, c.situ, D.vacinas().filter(v => v.cav === c.id && v.situ !== 'Em dia').length, D.hist(c.id)[0] ? D.brc(D.hist(c.id)[0].data) : 'Sem registro']));
      if (i === 1) return T(['Animal', 'Vacina', 'Próxima dose', 'Situação'], D.vacinas().filter(v => v.situ !== 'Em dia').sort((a, b) => a.falta - b.falta).map(v => [D.cav(v.cav).nome, v.nome, D.br(v.prox), v.situ]));
      if (i === 2) return T(['Animal', 'Alimentação', 'Saúde', 'Total do mês'], D.custos().sort((a, b) => b.total - a.total).map(c => [D.cav(c.id).nome, brl(c.alim), brl(c.saude), brl(c.total)]));
      if (i === 3) return T(['Item', 'Por dia', 'Custo por mês'], Object.entries(D.consumo).filter(([k]) => ['Rações', 'Feno', 'Suplementos'].includes(D.item(k).cat)).map(([k, v]) => [D.item(k).curto || D.item(k).nome, D.qu(Math.round(v * 100) / 100, D.item(k).un), brl(v * D.item(k).preco * 30)]));
      if (i === 4) { const ini = '2026-11-01', g = {}; D.HIST.filter(h => h.data >= ini).forEach(h => { const t = D.TIPOS[h.tipo][0]; g[t] = (g[t] || 0) + 1; }); return T(['Tipo de registro em novembro', 'Quantidade'], Object.entries(g).sort((a, b) => b[1] - a[1])); }
      if (i === 5) return T(['Pessoa', 'Função', 'Tarefas hoje', 'Registros em novembro'], ['antonio', 'joao', 'marcos', 'rafael', 'seb', 'luciana'].map(id => { const t = D.TAREFAS.filter(x => x.resp === id); return [D.P[id].nome, D.P[id].funcao, t.length ? `${t.filter(x => x.feito).length} de ${t.length}` : 'Sem tarefas', D.HIST.filter(h => h.resp === id && h.data >= '2026-11-01').length]; }));
      if (i === 6) return T(['Instalação', 'Capacidade', 'Ocupação', 'Observação'], D.ocupacao().map(u => [u.nome, u.cap, `${u.animais.length} · ${u.animais.map(a => D.cav(a).nome).join(', ') || 'livre'}`, u.obs || 'Em uso']));
      if (i === 7) return T(['Mês', 'Despesas', 'Receitas', 'Resultado'], D.MESES.map((m, j) => [m[0].toUpperCase() + m.slice(1) + '/2026', brl0(S.desp[j]), brl0(S.rec[j]), brl0(S.rec[j] - S.desp[j])]));
      return T(['Égua', 'Tipo', 'Cobertura', 'Parto ou previsão'], D.COBERT.map(c => [c.externa ? c.egua : D.cav(c.egua).nome, c.tipo, D.br(c.data), D.br(c.parto || c.prev)]));
    };
    this.REL = REL;
    const main = `<div class="s14-g"><div class="s14-bar"><span class="s14-ti">${fa('painel')}Painel da fazenda <small>${D.sem(D.HOJE)}, ${D.ext(D.HOJE)}</small></span>${Object.entries(this.PER).map(([k, p], i) => `<button class="chip ${i ? '' : 'on'}" data-p="${k}" data-live>${['Mês', 'Trimestre', 'Semestre'][i]} <small>${p[2]}</small></button>`).join('')}</div>
      <div class="s14-k"><span class="s14-kt">Hoje</span>${hoje.map(kp).join('')}</div>
      <div class="s14-k s14-k2"><span class="s14-kt" id="s14pl">Novembro</span>${this.per('m').map(kp).join('')}</div>
      <div class="card s14-c1"><h4>${fa('sino')}Alertas importantes <small class="r">${D.alertas().length} no total</small></h4>${al}</div>
      <div class="card s14-c2"><h4>${fa('grafico')}Despesas mensais <small class="r">R$ mil</small></h4><div class="s14-ch">${this.chart('m')}</div></div>
      <div class="card s14-c3"><h4>${fa('relatorio')}Relatórios</h4><div class="s14-rl">${REL.map((r, i) => `<button class="s14-rb" data-r="${i}" data-live>${fa(r[0])}<span>${r[1]}</span></button>`).join('')}</div></div>
      ${modal('s14m', '<span id="s14mt">Custos por animal</span>', 'Gerado a partir dos registros da plataforma · dados ilustrativos', `<div id="s14mb">${this.rel(2)}</div>`, '<button class="btn s14-fc" data-live>Fechar</button><span class="muted" style="font-size:13px;align-self:center">Exportação em PDF e planilha prevista na implantação</span>', 760)}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Gestão', 'A fazenda inteira <em>em uma tela.</em>')}</div>${beats(['Indicadores de hoje', 'Custos do período', 'Alertas que pedem atenção', 'Relatórios'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'painel', crumb: 'Painel / <b>Visão geral</b>', bell: D.alertas().length }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, modalIn, modalOut } = K, c = K.cursor(el);
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.s14-k:not(.s14-k2) .kpi'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .45, stagger: .08 }, .6);
    tl.set(qa(el, '.s14-k2 .kpi, .s14-g > .card'), { opacity: 0, y: 12 }, 0);

    step(tl, el, 1, 2.6);
    tl.to(qa(el, '.s14-k2 .kpi'), { opacity: 1, y: 0, duration: .45, stagger: .08 }, 2.7);
    tl.to(q(el, '.s14-c2'), { opacity: 1, y: 0, duration: .5 }, 3.3);
    tl.fromTo(qa(el, '.s14-c2 .bar'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .6, stagger: .05 }, 3.5);

    step(tl, el, 2, 5.2);
    tl.to(q(el, '.s14-c1'), { opacity: 1, y: 0, duration: .5 }, 5.3);
    tl.fromTo(qa(el, '.s14-al'), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: .3, stagger: .12 }, 5.5);

    step(tl, el, 3, 7.6);
    tl.to(q(el, '.s14-c3'), { opacity: 1, y: 0, duration: .5 }, 7.7);
    c.show(tl, 8.1, 1300, 300);
    c.go(tl, '.s14-rb[data-r="2"]', 8.2, .6);
    modalIn(tl, el, 's14m', 9);
    c.hide(tl, 9.1);
    modalOut(tl, el, 's14m', 11.4);
    tl.to({}, { duration: .1 }, 11.8);

    /* Ao vivo: período recalcula; relatórios abrem */
    K.live(tl, el, '.s14-bar .chip', e => {
      const k = e.dataset.p, a = this.PER[k][0];
      qa(el, '.s14-bar .chip').forEach(x => x.classList.toggle('on', x === e));
      const kps = qa(el, '.s14-k2 .kpi'), v = this.per(k);
      kps.forEach((x, i) => { q(x, 'b').textContent = v[i][2]; q(x, 'small').textContent = v[i][3]; });
      q(el, '#s14pl').textContent = this.PER[k][2];
      qa(el, '.s14-c2 .bar').forEach(b => { const i = +(b.getAttribute('class').match(/b(\d)/) || [0, 0])[1]; b.style.opacity = i >= a ? 1 : .3; });
      gsap.fromTo(qa(el, '.s14-k2 .kpi b'), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: .3, stagger: .04 });
    });
    el.addEventListener('click', ev => {
      if (tl.progress() < .999) return;
      const r = ev.target.closest('.s14-rb'), f = ev.target.closest('.s14-fc, .modal-bg[data-for=s14m], #s14m .m-x');
      if (r) {
        q(el, '#s14mt').textContent = this.REL[+r.dataset.r][1];
        q(el, '#s14mb').innerHTML = this.rel(+r.dataset.r);
        gsap.to(q(el, '.modal-bg[data-for=s14m]'), { autoAlpha: 1, duration: .2 });
        gsap.fromTo(q(el, '#s14m'), { autoAlpha: 0, yPercent: -50, y: 20 }, { autoAlpha: 1, yPercent: -50, y: 0, duration: .3 });
      } else if (f) gsap.to([q(el, '.modal-bg[data-for=s14m]'), q(el, '#s14m')], { autoAlpha: 0, duration: .2 });
    });
  }
});
