/* Cena 05: o histórico. A vida de cada animal numa linha do tempo: data, responsável, descrição, anexos e custo.
   Interativo: trocar de animal, filtrar por tipo, abrir um anexo. */
Deck.add({
  n: 5, title: 'O histórico', icon: Kit.I.hist, hold: 8, interactive: true,
  mount(el) {
    const K = Kit, { fa, ava, app, head, beats, fitWrap, brl, modal, pessoa } = K, T = D.TIPOS;
    this.FT = [['todos', 'Tudo'], ['saude', 'Saúde'], ['alim', 'Alimentação'], ['manejo', 'Manejo e cuidados'], ['treino', 'Treinos'], ['ocor', 'Ocorrências']];
    const sel = D.CAVALOS.map(c => `<button class="s5-cv ${c.id === 'imperador' ? 'on' : ''}" data-c="${c.id}" data-live>${ava(c.id, 'sm')}<span>${c.nome}</span></button>`).join('');
    this.item = h => `<div class="s5-it ${h.destaque ? 'dest' : ''}" data-g="${T[h.tipo][2]}">
        <div class="s5-dt"><b>${D.brc(h.data)}</b><small>${h.data.slice(0, 4)} · ${h.hora}</small></div>
        <div class="s5-ic t-${T[h.tipo][2]}">${fa(T[h.tipo][1])}</div>
        <div class="s5-tx"><span class="s5-ty">${T[h.tipo][0]}</span><b>${h.tit}</b><p>${h.desc}</p>
          <div class="s5-ft">${pessoa(h.resp)}<span>${D.P[h.resp].nome}</span>${(h.anexo || []).map(a => `<button class="s5-ax" data-a="${a}" data-live>${fa(/\.pdf$/.test(a) ? 'pdf' : 'img')}${a}</button>`).join('')}</div></div>
        <div class="s5-cs">${h.custo ? `<b>${brl(h.custo)}</b><small>custo</small>` : ''}</div></div>`;
    this.lista = (id, g) => { const l = D.hist(id).filter(h => g === 'todos' || T[h.tipo][2] === g); return l.length ? l.map(this.item).join('') : `<p class="s5-vz">${fa('info')}Nenhum registro deste tipo para ${D.cav(id).nome}.</p>`; };
    this.resumo = id => {
      const c = D.cav(id), h = D.hist(id), cnt = g => h.filter(x => T[x.tipo][2] === g).length;
      const anexos = h.flatMap(x => x.anexo || []), gasto = D.sum(h.filter(x => x.data.startsWith('2026')).map(x => x.custo || 0));
      return `<div class="s5-rh"><img class="s5-foto" src="${K.foto(id)}" alt="${c.nome}"><div><h3>${c.nome}</h3><p>${c.raca}<br>${D.idade(c.nasc)} · ${D.inst(c.local).nome.split(' · ')[0]}</p></div></div>
        <div class="s5-cnt">${this.FT.slice(1).map(f => `<div><b>${cnt(f[0])}</b><small>${f[1]}</small></div>`).join('')}<div><b>${h.length}</b><small>Registros</small></div></div>
        <div class="s5-rs"><span>Gastos registrados em 2026</span><b>${brl(gasto)}</b></div>
        <div class="s5-an"><small>${fa('clip')}Anexos do animal</small>${anexos.length ? anexos.map(a => `<button class="s5-ax" data-a="${a}" data-live>${fa(/\.pdf$/.test(a) ? 'pdf' : 'img')}${a}</button>`).join('') : '<p>Nenhum anexo</p>'}</div>`;
    };
    const doc = `<div class="s5-doc"><div class="s5-dh"><b id="s5dn">Laudo andrológico.pdf</b><small>Anexado por ${D.P.luciana.nome} em 21/11/2026</small></div>
      <div class="s5-pg"><div class="s5-pg-h"><span>Documento ilustrativo</span><b>Laudo de avaliação andrológica</b></div><div class="s5-pg-l">${[['Animal', 'Imperador · MM 184552'], ['Data', '21/11/2026'], ['Exame clínico', 'Sem alterações'], ['Conclusão', 'Apto para a temporada de reprodução']].map(x => `<div><small>${x[0]}</small><b>${x[1]}</b></div>`).join('')}</div><i></i><i></i><i class="c"></i></div></div>`;
    const main = `<div class="s5-g"><div class="s5-sel">${sel}</div>
      <div class="card s5-r">${this.resumo('imperador')}</div>
      <div class="card s5-t"><div class="tabs s5-tabs">${this.FT.map((f, i) => `<button class="tab ${i ? '' : 'on'}" data-g="${f[0]}" data-live>${f[1]}</button>`).join('')}<span class="s5-novo">${fa('mais')}Novo registro</span></div><div class="s5-l">${this.lista('imperador', 'todos')}</div></div>
      ${modal('s5m', 'Anexo do registro', 'Laudos, exames, receitas e fotos ficam no histórico do animal', doc, `<button class="btn s5-fc" data-live>Fechar</button><button class="btn pri">${fa('baixar')}Baixar</button>`, 560)}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('O histórico', 'A vida de cada animal <em>em uma linha do tempo.</em>')}</div>${beats(['Tudo em ordem cronológica', 'Filtro por tipo', 'Anexos no registro', 'Outro animal, outra história'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'hist', crumb: 'Histórico / <b>Imperador</b>', bell: 6 }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip, modalIn, modalOut } = K, c = K.cursor(el);
    const L = q(el, '.s5-l'), tabs = qa(el, '.s5-tabs .tab'), cvs = qa(el, '.s5-cv'), R = q(el, '.s5-r');
    const show = (id, g) => {
      L.innerHTML = this.lista(id, g); R.innerHTML = this.resumo(id);
      tabs.forEach(t => t.classList.toggle('on', t.dataset.g === g)); cvs.forEach(x => x.classList.toggle('on', x.dataset.c === id));
      q(el, '.a-crumb').innerHTML = `Histórico / <b>${D.cav(id).nome}</b>`;
    };
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(cvs, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: .3, stagger: .04 }, .6);
    tl.fromTo(R, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: .5 }, .8);
    tl.fromTo(qa(el, '.s5-it'), { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: .4, stagger: .1, ease: 'power3.out' }, 1);

    step(tl, el, 1, 3.4);
    c.show(tl, 3.45, 900, 300);
    c.go(tl, tabs[1], 3.5, .6);
    flip(tl, 4.3, on => { show('imperador', on ? 'saude' : 'todos'); });
    tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: .5, onUpdate() { qa(L, '.s5-it').forEach((r, i) => { r.style.opacity = Math.min(1, Math.max(0, this.progress() * 6 - i)); }); } }, 4.32);

    step(tl, el, 2, 6.2);
    const ax = () => { const a = q(L, '.s5-ax'); return a ? c.at(a) : [900, 400]; };
    tl.to(q(el, '.cursor'), { x: () => ax()[0], y: () => ax()[1], duration: .6, ease: 'power2.inOut' }, 6.3);
    tl.fromTo(q(el, '.cursor'), { scale: 1 }, { scale: .86, duration: .09, yoyo: true, repeat: 1, immediateRender: false }, 6.9);
    modalIn(tl, el, 's5m', 7.1);
    tl.fromTo(qa(el, '.s5-pg-l > div'), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: .3, stagger: .1 }, 7.4);
    c.hide(tl, 7.2);
    modalOut(tl, el, 's5m', 9.4);

    step(tl, el, 3, 10);
    c.show(tl, 10.05, 900, 120);
    c.go(tl, cvs[4], 10.1, .6);
    flip(tl, 10.9, on => { show(on ? 'campeiro' : 'imperador', on ? 'todos' : 'saude'); });
    tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: .6, onUpdate() { qa(L, '.s5-it').forEach((r, i) => { r.style.opacity = Math.min(1, Math.max(0, this.progress() * 6 - i)); }); } }, 10.92);
    c.hide(tl, 11.6);
    tl.to({}, { duration: .1 }, 13);

    /* Ao vivo: animal, tipo e anexos */
    const S = { c: 'campeiro', g: 'todos' };
    const anima = () => { const it = qa(L, '.s5-it'); if (it.length) gsap.fromTo(it, { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: .3, stagger: .05 }); };
    el.addEventListener('click', ev => {
      if (tl.progress() < .999) return;
      const cv = ev.target.closest('.s5-cv'), t = ev.target.closest('.s5-tabs .tab'), a = ev.target.closest('.s5-ax'), f = ev.target.closest('.s5-fc, .modal-bg, .m-x');
      if (cv) { S.c = cv.dataset.c; show(S.c, S.g); anima(); }
      else if (t) { S.g = t.dataset.g; show(S.c, S.g); anima(); }
      else if (a) {
        q(el, '#s5dn').textContent = a.dataset.a;
        gsap.to(q(el, '.modal-bg[data-for=s5m]'), { autoAlpha: 1, duration: .2 });
        gsap.fromTo(q(el, '#s5m'), { autoAlpha: 0, yPercent: -50, y: 20 }, { autoAlpha: 1, yPercent: -50, y: 0, duration: .3 });
      } else if (f) gsap.to([q(el, '.modal-bg[data-for=s5m]'), q(el, '#s5m')], { autoAlpha: 0, duration: .2 });
    });
  }
});
