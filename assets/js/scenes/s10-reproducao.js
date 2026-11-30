/* Cena 10: reprodução. Matrizes e garanhão, coberturas, gestação com previsão de parto calculada e a
   genealogia da potra Aurora. Interativo: cada cobertura mostra a sua linha do tempo; a árvore abre fichas. */
Deck.add({
  n: 10, title: 'Reprodução', icon: Kit.I.dna, hold: 8, interactive: true,
  mount(el) {
    const K = Kit, { fa, tag, ava, app, head, beats, fitWrap } = K, G = D.GEST;
    const rep = [['imperador', 'Garanhão', `${D.COBERT.filter(c => c.data >= '2026-01-01').length} coberturas em 2026`], ['safira', 'Matriz', `Gestante · dia ${D.COBERT[0].dia}`], ['estrela', 'Matriz', 'Em lactação · potra com 3 meses']];
    const reps = rep.map(r => `<div class="s10-rp"><img class="s10-ft" src="${K.foto(r[0])}" alt=""><div><small>${r[1]}</small><b>${D.cav(r[0]).nome}</b><span>${r[2]}</span></div></div>`).join('');
    this.gest = i => {
      const c = D.COBERT[i], nome = c.externa ? c.egua : D.cav(c.egua).nome;
      const fim = c.parto || c.prev, tot = D.dias(c.data, fim), hoje = Math.min(tot, c.dia), pp = hoje / tot;
      const M = [[c.data, 'Cobertura', fa('dna')], [c.diag, `Diagnóstico ${c.res === 'Aguardando' ? 'agendado' : 'positivo'}`, fa('esteto')]];
      if (c.egua === 'safira') M.push(['2026-07-18', 'Herpesvírus 5º mês', fa('seringa')], ['2026-10-03', 'Herpesvírus 7º mês', fa('seringa')], ['2026-12-02', 'Herpesvírus 9º mês', fa('seringa')]);
      M.push([fim, c.parto ? 'Parto: Aurora' : 'Previsão de parto', fa('bebe')]);
      const x = d => Math.max(0, Math.min(100, D.dias(c.data, d) / tot * 100));
      return `<div class="s10-gh"><div><small>${c.tipo} · ${D.cav(c.garanhao).nome}</small><h3>${nome}</h3></div>${tag(c.situ, c.parto ? 'ok' : c.res === 'Aguardando' ? 'info' : 'run')}</div>
        <div class="s10-big"><div><b>${c.parto ? 'Concluída' : `Dia ${c.dia}`}</b><small>${c.parto ? `${D.dias(c.data, c.parto)} dias de gestação` : `de cerca de ${G} dias`}</small></div><div><b>${D.br(fim)}</b><small>${c.parto ? 'data do parto' : 'previsão de parto'}</small></div><div><b>${c.parto ? D.idade(D.cav(c.potro).nasc) : (D.dias(D.HOJE, fim) + ' dias')}</b><small>${c.parto ? 'idade da potra' : 'para o parto'}</small></div></div>
        <div class="s10-bar"><i style="width:${(pp * 100).toFixed(1)}%"></i>${M.map(m => `<span class="${m[0] <= D.HOJE ? 'ok' : ''}" style="left:${x(m[0]).toFixed(1)}%">${m[2]}</span>`).join('')}<u style="left:${(pp * 100).toFixed(1)}%"><em>Hoje</em></u></div>
        <div class="s10-ms">${M.map(m => `<div class="${m[0] <= D.HOJE ? 'ok' : ''}"><b>${D.br(m[0])}</b><small>${m[1]}</small></div>`).join('')}</div>
        ${c.egua === 'safira' ? `<p class="s10-nt">${fa('inst')}Baia 08 · maternidade reservada para o parto. Alertas pelo WhatsApp a partir de 30 dias antes.</p>` : c.externa ? `<p class="s10-nt">${fa('dinheiro')}Égua de terceiro: a cobertura gera receita no financeiro (2 parcelas).</p>` : `<p class="s10-nt">${fa('folha')}Nova cobertura da Estrela planejada para janeiro de 2027.</p>`}`;
    };
    const cob = D.COBERT.map((c, i) => `<tr data-i="${i}" data-live class="${i ? '' : 'sel'}"><td><b>${c.externa ? c.egua : D.cav(c.egua).nome}</b><small>${D.cav(c.garanhao).nome}</small></td><td>${c.tipo}</td><td>${D.br(c.data)}</td><td>${c.res === 'Aguardando' ? D.br(c.diag) : 'Positivo'}</td><td>${D.br(c.parto || c.prev)}</td><td>${tag(c.situ, c.parto ? 'ok' : c.res === 'Aguardando' ? 'info' : 'run')}</td></tr>`).join('');
    const EV = [...D.COBERT.filter(c => c.res === 'Aguardando').map(c => [c.diag, `Diagnóstico de gestação · ${c.egua.split(' ')[0]}`]), ...D.CONSULTAS.filter(c => ['safira', 'estrela', 'imperador', 'aurora'].includes(c.cav)).map(c => [c.data, `${c.tit} · ${D.cav(c.cav).nome}`]), ...D.COBERT.filter(c => !c.parto && c.res !== 'Aguardando').map(c => [c.prev, `Previsão de parto · ${D.cav(c.egua).nome}`])].sort((a, b) => a[0].localeCompare(b[0]));
    const ev = EV.map(e => `<div class="s10-e"><b>${D.brc(e[0])}</b><span>${e[1]}</span></div>`).join('');
    const g = D.GENEALOGIA, no = (n, id, cls = '') => `<div class="s10-no ${cls} ${id ? 'id' : ''}" ${id ? `data-c="${id}" data-live` : ''}>${id ? ava(id, 'sm') : `<i>${fa(cls.includes('f') ? 'venus' : 'marte')}</i>`}<span>${n}</span></div>`;
    const arv = `<div class="s10-tree"><div class="s10-c1">${no('Aurora', 'aurora', 'raiz f')}</div><div class="s10-c2">${no(g.pai.n, g.pai.id, 'm')}${no(g.mae.n, g.mae.id, 'f')}</div><div class="s10-c3">${no(g.pai.pai, '', 'm')}${no(g.pai.mae, '', 'f')}${no(g.mae.pai, '', 'm')}${no(g.mae.mae, '', 'f')}</div>
      <svg class="s10-ln" viewBox="0 0 100 100" preserveAspectRatio="none"><path pathLength="1" d="M22,50 H30 V25 H38 M30,50 V75 H38"/><path pathLength="1" d="M62,25 H70 V12.5 H78 M70,25 V37.5 H78 M62,75 H70 V62.5 H78 M70,75 V87.5 H78"/></svg></div>`;
    this.mini = id => { const c = D.cav(id); return `${ava(id, 'lg')}<span><b>${c.nome}</b><small>${c.raca} · ${c.pelagem} · ${D.idade(c.nasc)}<br>${c.registro} · ${D.inst(c.local).nome}</small></span>`; };
    const main = `<div class="s10-g">
      <div class="s10-l"><div class="card"><h4>${fa('dna')}Reprodutores</h4>${reps}</div><div class="card s10-ev"><h4>${fa('cal')}Próximos eventos</h4>${ev}</div></div>
      <div class="s10-m"><div class="card s10-gs">${this.gest(0)}</div>
        <div class="card s10-cb"><h4>${fa('lista')}Coberturas da temporada <small class="r">clique para ver a linha do tempo</small></h4><table class="tbl"><tr><th>Égua</th><th>Tipo</th><th>Data</th><th>Diagnóstico</th><th>Parto</th><th>Situação</th></tr>${cob}</table></div></div>
      <div class="card s10-r"><h4>${fa('arvore')}Genealogia <small class="r">Aurora · ${D.br(D.cav('aurora').nasc)}</small></h4>${arv}<div class="s10-mini">${this.mini('aurora')}</div>
        <div class="s10-nasc"><small>${fa('bebe')}Nascimentos de 2026</small><div>${ava('aurora', 'sm')}<span><b>Aurora</b> · fêmea · alazã · 48 kg ao nascer</span><em>${D.brc(D.cav('aurora').nasc)}</em></div></div></div></div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Reprodução', 'Da cobertura ao potro, <em>cada data no lugar.</em>')}</div>${beats(['Matrizes e garanhão', 'A gestação da Safira', 'Coberturas da temporada', 'Genealogia e nascimentos'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'rep', crumb: 'Reprodução / <b>Temporada 2026</b>', bell: 6 }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn } = K;
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.s10-rp'), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: .45, stagger: .15 }, .6);
    tl.fromTo(qa(el, '.s10-ft'), { opacity: 0, scale: .94 }, { opacity: 1, scale: 1, duration: .5, stagger: .15, ease: 'power3.out' }, .6);
    tl.set(qa(el, '.s10-m > .card, .s10-r'), { opacity: 0, y: 12 }, 0);

    step(tl, el, 1, 2.6);
    tl.to(q(el, '.s10-gs'), { opacity: 1, y: 0, duration: .5 }, 2.7);
    tl.fromTo(q(el, '.s10-bar i'), { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'power2.inOut' }, 3);
    tl.fromTo(qa(el, '.s10-bar span, .s10-ms > div'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .1 }, 3.2);
    tl.fromTo(q(el, '.s10-bar u'), { opacity: 0 }, { opacity: 1, duration: .3 }, 4.5);

    step(tl, el, 2, 5.8);
    tl.to(q(el, '.s10-cb'), { opacity: 1, y: 0, duration: .5 }, 5.9);
    tl.fromTo(qa(el, '.s10-cb tr'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .12 }, 6.1);

    step(tl, el, 3, 8);
    tl.to(q(el, '.s10-r'), { opacity: 1, y: 0, duration: .5 }, 8.1);
    tl.fromTo(qa(el, '.s10-ln path'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .8, stagger: .2 }, 8.3);
    tl.fromTo(qa(el, '.s10-no'), { opacity: 0, scale: .9 }, { opacity: 1, scale: 1, duration: .35, stagger: .08 }, 8.3);
    tl.to({}, { duration: .1 }, 10);

    K.live(tl, el, '.s10-cb tr[data-i]', e => {
      qa(el, '.s10-cb tr').forEach(r => r.classList.toggle('sel', r === e));
      q(el, '.s10-gs').innerHTML = this.gest(+e.dataset.i);
      gsap.fromTo(q(el, '.s10-bar i'), { scaleX: 0 }, { scaleX: 1, duration: .9, ease: 'power2.out' });
    });
    K.live(tl, el, '.s10-no[data-c]', e => { q(el, '.s10-mini').innerHTML = this.mini(e.dataset.c); qa(el, '.s10-no').forEach(x => x.classList.toggle('on', x === e)); gsap.fromTo(q(el, '.s10-mini'), { opacity: .3 }, { opacity: 1, duration: .3 }); });
  }
});
