/* Cena 09: baias, piquetes e movimentações. Mapa da ocupação calculado da ficha de cada animal; a transferência
   atualiza o mapa e o histórico. Interativo: abrir qualquer baia ou piquete e transferir um animal. */
Deck.add({
  n: 9, title: 'Instalações', icon: Kit.I.inst, hold: 8, interactive: true,
  mount(el) {
    const K = Kit, { fa, tag, ava, app, head, beats, fitWrap, pessoa } = K;
    this.S = { mover: {}, sel: 'P2', log: [] };
    this.mapa = () => {
      const oc = D.ocupacao(this.S.mover), b = oc.filter(i => i.tipo === 'baia'), p = oc.filter(i => i.tipo === 'piquete');
      const baia = i => `<div class="s9-b ${i.animais.length ? 'oc' : i.manut ? 'mt' : 'lv'} ${this.S.sel === i.id ? 'sel' : ''}" data-u="${i.id}" data-live><small>${i.id}</small>${i.animais.length ? i.animais.map(a => `${ava(a, 'lg')}<b>${D.cav(a).nome}</b>`).join('') : `<span>${i.manut ? fa('martelo') + 'Manutenção' : i.obs && i.obs.startsWith('Reservada') ? fa('bebe') + 'Reservada' : 'Livre'}</span>`}</div>`;
      const piq = i => `<div class="s9-p ${i.vedado ? 'vd' : ''} ${this.S.sel === i.id ? 'sel' : ''}" data-u="${i.id}" data-live><div class="s9-ph"><b>${i.nome.split(' · ')[0]}</b><small>${i.uso} · ${K.dec(i.area, 1)} ha</small><em>${i.animais.length}/${i.cap}</em></div><div class="s9-pa">${i.animais.map(a => `<span data-a="${a}">${ava(a, 'lg')}<b>${D.cav(a).nome}</b></span>`).join('') || `<span class="vz">${i.vedado ? fa('folha') + 'Vedado para rebrota' : 'Vazio'}</span>`}</div></div>`;
      return `<div class="s9-coch"><div class="s9-ct">${fa('inst')}<b>Cocheira</b><small>${b.filter(x => x.animais.length).length} de ${b.length} baias ocupadas</small></div><div class="s9-row">${b.slice(0, 4).map(baia).join('')}</div><div class="s9-cor">Corredor</div><div class="s9-row">${b.slice(4).map(baia).join('')}</div></div>
        <div class="s9-pqs">${p.map(piq).join('')}</div>`;
    };
    this.det = id => {
      const i = D.ocupacao(this.S.mover).find(x => x.id === id), lim = i.manut || i.vedado;
      const dest = D.ocupacao(this.S.mover).filter(x => x.id !== id && x.livre > 0 && !x.manut && !x.vedado && !(x.obs || '').startsWith('Reservada'));
      const mv = [...this.S.log, ...D.MOV].filter(m => m.de === id || m.para === id).slice(0, 3);
      return `<div class="s9-dh"><small>${i.tipo === 'baia' ? 'Baia' : 'Piquete'}</small><h3>${i.nome}</h3><p>${i.tipo === 'baia' ? `Última limpeza em ${D.brc(i.limpeza)}` : `${i.uso} · ${K.dec(i.area, 1)} ha`}</p></div>
        <div class="s9-dl"><div><small>Capacidade</small><b>${i.cap} ${i.cap > 1 ? 'animais' : 'animal'}</b></div><div><small>Ocupação</small><b>${i.animais.length} de ${i.cap}</b></div></div>
        ${i.obs ? `<p class="s9-obs ${lim ? 'w' : ''}">${fa(lim ? 'aviso' : 'info')}${i.obs}</p>` : ''}
        <div class="s9-an">${i.animais.map((a, n) => `<button class="s9-ab ${n ? '' : 'on'}" data-a="${a}" data-live>${ava(a, 'sm')}<span><b>${D.cav(a).nome}</b><small>${D.cav(a).situ}</small></span></button>`).join('') || '<p class="s9-vz">Nenhum animal aqui agora.</p>'}</div>
        ${i.animais.length ? `<div class="s9-tf"><small>${fa('troca')}Transferir para</small><div>${dest.map(d => `<button class="chip s9-dest" data-d="${d.id}" data-live>${d.nome.split(' · ')[0]} <b>${d.livre}</b></button>`).join('')}</div></div>` : ''}
        <div class="s9-mv"><small>${fa('hist')}Movimentações</small>${mv.map(m => `<div><b>${D.brc(m.data)} ${m.hora}</b><span>${D.cav(m.cav).nome}: ${D.inst(m.de).nome.split(' · ')[0]} ${fa('seta')} ${D.inst(m.para).nome.split(' · ')[0]}</span><em>${D.P[m.resp].nome.split(' ')[0]}</em></div>`).join('') || '<p class="s9-vz">Sem movimentações recentes.</p>'}</div>`;
    };
    const oc = D.ocupacao(), bt = oc.filter(i => i.tipo === 'baia'), pt = oc.filter(i => i.tipo === 'piquete');
    const kp = [['Baias ocupadas', `${bt.filter(x => x.animais.length).length} de ${bt.length}`, `${bt.filter(x => x.manut).length} em manutenção · ${bt.filter(x => (x.obs || '').startsWith('Reservada')).length} reservada`], ['Vagas nos piquetes', `${D.sum(pt.filter(x => !x.vedado).map(x => x.livre))}`, `${pt.filter(x => x.vedado).length} piquete vedado para rebrota`], ['Área de pastagem', `${K.dec(D.sum(pt.map(x => x.area)), 1)} ha`, `${pt.length} piquetes`], ['Movimentações no mês', `${D.MOV.length}`, 'todas no histórico do animal']];
    const main = `<div class="s9-g"><div class="s9-k">${kp.map(k => `<div class="card kpi"><span>${k[0]}</span><b>${k[1]}</b><small>${k[2]}</small></div>`).join('')}</div>
      <div class="card s9-map">${this.mapa()}<div class="s9-fly">${ava('duque', 'lg')}</div></div>
      <div class="card s9-d">${this.det('P2')}</div>${K.feito()}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Instalações', 'Baias e piquetes, <em>quem está onde.</em>')}</div>${beats(['O mapa da ocupação', 'Um piquete por dentro', 'A transferência', 'Manutenção e limpeza'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'inst', crumb: 'Baias e piquetes / <b>Mapa da propriedade</b>', bell: 6 }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el);
    const MAP = q(el, '.s9-map'), DET = q(el, '.s9-d'), fly = q(el, '.s9-fly');
    const draw = () => { const f = fly; MAP.innerHTML = this.mapa(); MAP.appendChild(f); DET.innerHTML = this.det(this.S.sel); };
    const rel = sel => { const e = q(MAP, sel); if (!e) return [0, 0]; const a = MAP.getBoundingClientRect(), b = e.getBoundingClientRect(), k = a.width / MAP.offsetWidth || 1; return [(b.left - a.left + b.width / 2) / k, (b.top - a.top + b.height / 2) / k]; };
    const MV = { data: D.HOJE, hora: '16:04', cav: 'duque', de: 'P3', para: 'P1', resp: 'marcos', motivo: 'Rodízio de pastagem' };
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.s9-k .kpi'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .45, stagger: .08 }, .6);
    tl.fromTo(qa(el, '.s9-b'), { opacity: 0, scale: .94 }, { opacity: 1, scale: 1, duration: .35, stagger: .05 }, .8);
    tl.fromTo(qa(el, '.s9-p'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .45, stagger: .1 }, 1.2);
    tl.set(DET, { opacity: 0, x: 16 }, 0);
    tl.set(fly, { opacity: 0 }, 0);

    step(tl, el, 1, 3);
    c.show(tl, 3.05, 600, 300);
    c.go(tl, '.s9-p[data-u=P2]', 3.1, .6);
    tl.to(DET, { opacity: 1, x: 0, duration: .5, ease: 'power3.out' }, 3.9);
    c.hide(tl, 4.4);

    step(tl, el, 2, 5.6);
    flip(tl, 5.7, on => { this.S.sel = on ? 'P3' : 'P2'; draw(); });
    tl.fromTo(DET, { opacity: .3 }, { opacity: 1, duration: .3, immediateRender: false }, 5.72);
    tl.set(fly, { x: () => rel('.s9-p[data-u=P3] [data-a=duque]')[0] - 34, y: () => rel('.s9-p[data-u=P3] [data-a=duque]')[1] - 40 }, 6.3);
    flip(tl, 6.3, on => { const s = q(MAP, '.s9-p[data-u=P3] [data-a=duque]'); if (s) s.style.opacity = on ? 0 : 1; });
    tl.to(fly, { opacity: 1, duration: .15 }, 6.3);
    tl.to(fly, { x: () => rel('.s9-p[data-u=P1] .s9-pa')[0] + 20, y: () => rel('.s9-p[data-u=P1] .s9-pa')[1] - 40, duration: 1.1, ease: 'power2.inOut' }, 6.45);
    flip(tl, 7.6, on => { this.S.mover = on ? { duque: 'P1' } : {}; this.S.log = on ? [MV] : []; this.S.sel = on ? 'P1' : 'P3'; draw(); });
    tl.to(fly, { opacity: 0, duration: .2 }, 7.6);
    tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: 1.2, onUpdate() { const r = q(DET, '.s9-mv > div'); if (r) r.style.background = `rgba(142,94,51,${.18 * (1 - this.progress())})`; } }, 7.65);

    step(tl, el, 3, 9.4);
    c.show(tl, 9.45, 600, 300);
    c.go(tl, '.s9-b[data-u=B01]', 9.5, .6);
    flip(tl, 10.3, on => { this.S.sel = on ? 'B01' : 'P1'; draw(); });
    c.hide(tl, 10.8);
    tl.to({}, { duration: .1 }, 12);

    /* Ao vivo: abrir unidade, escolher animal, transferir */
    let anim = null;
    el.addEventListener('click', ev => {
      if (tl.progress() < .999) return;
      const u = ev.target.closest('.s9-map [data-u]'), a = ev.target.closest('.s9-ab'), d = ev.target.closest('.s9-dest');
      if (u) { this.S.sel = u.dataset.u; anim = null; draw(); gsap.fromTo(DET, { opacity: .3 }, { opacity: 1, duration: .3 }); }
      else if (a) { anim = a.dataset.a; qa(DET, '.s9-ab').forEach(x => x.classList.toggle('on', x === a)); }
      else if (d) {
        const i = D.ocupacao(this.S.mover).find(x => x.id === this.S.sel), id = anim || i.animais[0];
        this.S.mover[id] = d.dataset.d;
        this.S.log.unshift({ data: D.HOJE, hora: 'agora', cav: id, de: this.S.sel, para: d.dataset.d, resp: 'antonio' });
        this.S.sel = d.dataset.d; anim = null; draw();
        K.flash(el, 'Transferência registrada', `${D.cav(id).nome} para ${D.inst(d.dataset.d).nome.split(' · ')[0]} · no histórico do animal`);
      }
    });
  }
});
