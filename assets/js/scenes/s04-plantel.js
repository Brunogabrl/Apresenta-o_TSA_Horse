/* Cena 04: o plantel. Lista com fotografia e filtros; a ficha individual é o centro de informações do animal.
   Interativo: filtros e qualquer cavalo abre a própria ficha. */
Deck.add({
  n: 4, title: 'O plantel', icon: Kit.I.cavalo, chapter: ['Capítulo 2', 'Os animais'], hold: 8, interactive: true,
  mount(el) {
    const K = Kit, { fa, tag, ava, app, head, beats, fitWrap, brl } = K;
    const F = [
      ['todos', 'Todos', () => true], ['machos', 'Machos', c => c.sexo.startsWith('Macho')], ['femeas', 'Fêmeas', c => c.sexo === 'Fêmea'],
      ['rep', 'Reprodução', c => ['Garanhão', 'Matriz', 'Potra'].includes(c.cat)], ['trat', 'Em tratamento', c => c.situ === 'Em tratamento']
    ];
    this.F = F;
    const chips = F.map((f, i) => `<button class="chip ${i ? '' : 'on'}" data-f="${f[0]}" data-live>${f[1]} <b>${D.CAVALOS.filter(f[2]).length}</b></button>`).join('');
    const rows = D.CAVALOS.map(c => `<div class="s4-li ${c.id === 'imperador' ? 'sel' : ''}" data-c="${c.id}" data-live>${ava(c.id)}<span class="s4-li-t"><b>${c.nome}</b><small>${c.raca} · ${D.idade(c.nasc)}</small></span><span class="s4-loc">${fa(c.local[0] === 'B' ? 'inst' : 'folha')}${D.inst(c.local).nome.split(' · ')[0]}</span>${tag(c.situ)}</div>`).join('');
    this.ficha = id => {
      const c = D.cav(id), v = D.vacinas().filter(x => x.cav === id).sort((a, b) => a.falta - b.falta)[0], h = D.hist(id)[0], cc = D.custoCavalo(id);
      const ult = D.vacinas().filter(x => x.cav === id).sort((a, b) => b.ult.localeCompare(a.ult))[0];
      const f = [['Raça', c.raca], ['Sexo', c.sexo], ['Nascimento', `${D.br(c.nasc)} · ${D.idade(c.nasc)}`], ['Pelagem', c.pelagem], ['Registro', c.registro], ['Microchip', c.chip],
        ['Origem e procedência', c.origem], ['Proprietário', c.dono], ['Local atual', D.inst(c.local).nome], ['Peso e altura', `${c.peso} kg · ${c.altura}`]];
      return `<div class="s4-fh"><img class="s4-foto" src="${K.foto(id)}" alt="${c.nome}"><div class="s4-fh-t"><small>${c.cat} · ${D.br(c.nasc).slice(6)}</small><h3>${c.nome}</h3><p>${c.raca} · ${c.pelagem} · ${c.sexo}</p><div class="s4-tags">${tag(c.situ)}<span class="s4-pill">${fa('pino')}${D.inst(c.local).nome}</span><span class="s4-pill">${fa('chip')}${c.registro}</span><span class="s4-pill">${fa('camera')}Fotos no cadastro</span></div></div></div>
        <div class="s4-fg">${f.map((x, i) => `<div class="s4-f s4-f${i}"><small>${x[0]}</small><b>${x[1]}</b></div>`).join('')}</div>
        <div class="s4-obs"><div class="s4-o"><small>${fa('notas')}Observações</small><p>${c.obs}</p></div><div class="s4-o ${c.alergia.startsWith('Nenhuma') ? '' : 'al'}"><small>${fa('aviso')}Alergias e cuidados</small><p>${c.alergia}</p></div><div class="s4-o s4-res"><small>${fa('id')}Resenha</small>${K.resenha(id)}<p>${c.resenha}</p></div></div>
        <div class="s4-st">
          <div><small>Última vacina</small><b>${ult ? D.br(ult.ult) : 'Sem registro'}</b><em>${ult ? ult.nome : ''}</em></div>
          <div><small>Próxima vacina</small><b>${v ? D.br(v.prox) : 'Sem registro'}</b><em>${v ? tag(v.situ) : ''}</em></div>
          <div><small>Último registro</small><b>${h ? D.brc(h.data) + ' · ' + h.hora : 'Sem registro'}</b><em>${h ? h.tit : ''}</em></div>
          <div><small>Custo em novembro</small><b>${brl(cc.total)}</b><em>com rateio da estrutura</em></div></div>`;
    };
    const main = `<div class="s4-g">
      <div class="card s4-l"><h4>${fa('cavalo')}Plantel <small class="r">${D.CAVALOS.length} animais cadastrados</small></h4><div class="s4-ch">${chips}</div><div class="s4-list">${rows}</div></div>
      <div class="card s4-d">${this.ficha('imperador')}</div></div>`;
    el.innerHTML = `<div class="lay lay-rail"><div class="rail">${head('O plantel', 'Cada cavalo com <em>sua ficha completa.</em>', 'Identificação, origem, local, situação e cuidados de cada animal, com fotografia e tudo o que já foi registrado.')}${beats(['O plantel cadastrado', 'Filtros por grupo', 'A ficha do Imperador', 'Identificação e origem', 'Situação e cuidados'])}</div>
      <div class="fitbox">${fitWrap(1330, 900, app({ active: 'cav', crumb: 'Plantel / <b>Imperador</b>', bell: 6 }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el);
    const li = qa(el, '.s4-li'), chips = qa(el, '.s4-ch .chip');
    const filtra = (k, on) => { const f = this.F.find(x => x[0] === (on ? k : 'todos'))[2]; li.forEach(r => { r.style.display = f(D.cav(r.dataset.c)) ? '' : 'none'; }); chips.forEach(x => x.classList.toggle('on', x.dataset.f === (on ? k : 'todos'))); };
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(li, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: .35, stagger: .06 }, .8);
    tl.fromTo(q(el, '.s4-d'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, 1.2);
    tl.fromTo(q(el, '.s4-foto'), { opacity: 0, scale: .96 }, { opacity: 1, scale: 1, duration: .6, ease: 'power3.out' }, 1.3);
    tl.fromTo(qa(el, '.s4-res .cv-corpo'), { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: 0 }, { strokeDashoffset: 0, fillOpacity: 1, duration: 1 }, 1.6);

    step(tl, el, 1, 3.2);
    c.show(tl, 3.25, 300, 300);
    c.go(tl, chips[3], 3.3, .6);
    flip(tl, 4.1, on => filtra('rep', on));
    c.go(tl, chips[0], 5.6, .5);
    flip(tl, 6.3, on => filtra('rep', !on));

    step(tl, el, 2, 6.8);
    c.go(tl, li[0], 6.9, .6);
    tl.fromTo(q(el, '.s4-fh-t'), { backgroundColor: 'rgba(142,94,51,.14)' }, { backgroundColor: 'rgba(142,94,51,0)', duration: 1.4 }, 7.7);
    c.hide(tl, 8);

    step(tl, el, 3, 9);
    [0, 2, 4, 5, 6, 7].forEach((i, n) => { const f = q(el, '.s4-f' + i); K.cls(tl, f, 'on', 9.1 + n * .3); K.cls(tl, f, 'on', 10.9, true); });

    step(tl, el, 4, 11.4);
    tl.fromTo(qa(el, '.s4-o'), { opacity: .2, y: 8 }, { opacity: 1, y: 0, duration: .45, stagger: .15 }, 11.5);
    tl.fromTo(qa(el, '.s4-st > div'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .4, stagger: .12, ease: 'power3.out' }, 11.9);
    tl.to({}, { duration: .1 }, 13.4);

    /* Ao vivo: filtros e ficha de qualquer animal */
    K.live(tl, el, '.s4-ch .chip', e => filtra(e.dataset.f, true));
    K.live(tl, el, '.s4-li', e => {
      li.forEach(r => r.classList.toggle('sel', r === e));
      q(el, '.s4-d').innerHTML = this.ficha(e.dataset.c);
      q(el, '.a-crumb').innerHTML = `Plantel / <b>${D.cav(e.dataset.c).nome}</b>`;
      gsap.fromTo(q(el, '.s4-d'), { opacity: .3, y: 8 }, { opacity: 1, y: 0, duration: .35 });
      gsap.fromTo(q(el, '.s4-foto'), { opacity: 0 }, { opacity: 1, duration: .4 });
    });
  }
});
