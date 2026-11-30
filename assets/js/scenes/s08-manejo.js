/* Cena 08: manejo e equipe. O quadro do dia por situação (calculada pelo horário), a equipe com perfis de acesso
   e o celular do funcionário: ele conclui a tarefa no celular e o quadro do proprietário muda junto.
   Interativo: filtrar por pessoa, concluir tarefas no quadro ou no celular. */
Deck.add({
  n: 8, title: 'Manejo e equipe', icon: Kit.I.manejo, chapter: ['Capítulo 3', 'A rotina'], hold: 8, interactive: true,
  mount(el) {
    const K = Kit, { fa, tag, app, head, beats, pessoa, phone, meter } = K, TT = D.TT;
    this.T = D.TAREFAS.map(t => Object.assign({}, t));
    this.card = t => { const s = D.situTarefa(t); return `<div class="s8-tk ${s === 'Atrasada' ? 'bad' : ''}" data-t="${t.id}" data-r="${t.resp}" ${s !== 'Concluída' ? 'data-live' : ''}><div class="s8-tk-h"><b>${t.hora}</b>${fa(TT[t.tipo])}<span>${t.tit}</span></div><small>${t.alvo}</small><div class="s8-tk-f">${pessoa(t.resp)}<span>${D.P[t.resp].nome.split(' ')[0]}</span>${s === 'Concluída' ? `<em>${fa('check')}${t.feito === 'agora' ? 'agora' : t.feito}</em>` : s === 'Atrasada' ? `<em class="bad">${fa('relogio')}atrasada</em>` : `<em class="pend">Concluir</em>`}</div></div>`; };
    this.quadro = (f = 'todos') => { const C = [['Pendente', 'Pendentes'], ['Atrasada', 'Atrasadas'], ['Concluída', 'Concluídas']]; return C.map(c => { const l = this.T.filter(t => D.situTarefa(t) === c[0] && (f === 'todos' || t.resp === f)); return `<div class="s8-col s8-${c[0] === 'Concluída' ? 'ok' : c[0] === 'Atrasada' ? 'at' : 'pe'}"><div class="s8-ch">${tag(c[1], D.STATUS_CLS[c[0]])}<b>${l.length}</b></div><div class="s8-cl">${l.sort((a, b) => a.hora.localeCompare(b.hora)).map(this.card).join('')}</div></div>`; }).join(''); };
    const EQ = ['antonio', 'joao', 'marcos', 'rafael', 'seb'];
    this.equipe = () => EQ.map(id => { const p = D.P[id], l = this.T.filter(t => t.resp === id), d = l.filter(t => t.feito).length; return `<div class="s8-p" data-p="${id}">${pessoa(id, '')}<span><b>${p.nome}</b><small>${p.funcao} · perfil ${p.perfil.toLowerCase()}</small></span>${l.length ? `<em>${d} de ${l.length}</em>${meter(d / l.length)}` : `<em class="g">gestão</em>`}</div>`; }).join('');
    const chips = [['todos', 'Toda a equipe'], ['joao', 'João'], ['marcos', 'Marcos'], ['rafael', 'Rafael'], ['seb', 'Sebastião']];
    this.mob = () => { const l = this.T.filter(t => t.resp === 'seb'); return l.map(t => `<div class="m-card s8-mt ${t.feito ? 'ok' : ''}"><div><b>${t.hora} · ${t.tit}</b><small>${t.alvo}</small>${t.nota ? `<p>${t.nota}</p>` : ''}</div>${t.feito ? `<span class="s8-mok">${fa('check')}</span>` : `<button class="s8-mb" data-t="${t.id}" data-live>${fa('check')}Concluir</button>`}</div>`).join(''); };
    const tel = phone(`<div class="ph-status"><span>15:21</span><span>${fa('sinal')}${fa('wifi')}${fa('bateria')}</span></div><div class="m-app"><div class="m-bar">${fa('manejo')}<span><b>Minhas tarefas</b><small>Domingo, 29/11</small></span><span class="avatar">SR</span></div>
      <div class="m-body"><p class="s8-mh">Sebastião Rocha · Serviços gerais</p><div class="s8-ml">${this.mob()}</div>
        <div class="s8-nota">${fa('cadeado')}<span>Este perfil vê só as próprias tarefas. Sem acesso ao financeiro.</span></div></div>
      <div class="m-tab"><span class="on">${fa('manejo')}Tarefas</span><span>${fa('cavalo')}Animais</span><span>${fa('mais')}Registrar</span></div></div>`, 's8-ph');
    const main = `<div class="s8-g"><div class="s8-bar">${chips.map((c, i) => `<button class="chip ${i ? '' : 'on'}" data-f="${c[0]}" data-live>${c[1]}</button>`).join('')}<span class="s8-hj">${fa('relogio')}Agora: ${D.AGORA}</span></div>
      <div class="s8-k">${this.quadro()}</div>
      <div class="card s8-eq"><h4>${fa('equipe')}Equipe de hoje <small class="r">tarefas concluídas</small></h4><div class="s8-eql">${this.equipe()}</div>
        <h4 class="s8-ph4">${fa('escudo')}Perfis de acesso</h4><table class="s8-pf"><tr><th></th>${[1, 8, 9].map(i => `<th>${D.MODS[i]}</th>`).join('')}</tr>${D.PERFIS.map(p => `<tr><td>${p[0].split(' ')[0]}</td>${[1, 8, 9].map(i => `<td class="${p[1][i] === 'Sem acesso' ? 'no' : ''}">${p[1][i] === 'Sem acesso' ? fa('cadeado') : p[1][i]}</td>`).join('')}</tr>`).join('')}</table></div></div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Manejo e equipe', 'A rotina do dia, <em>com quem fez e quando.</em>')}</div>${beats(['O quadro do dia', 'O que está atrasado', 'Concluído no celular', 'A equipe e os acessos'])}</div>
      <div class="fitbox">${K.fitWrap(1792, 840, `<div class="s8-w">${app({ active: 'manejo', crumb: 'Manejo / <b>Tarefas de hoje</b>', bell: 6 }, main)}<div class="s8-tel">${tel}<p>${fa('celular')}O funcionário registra pelo celular</p></div></div>`, 1)}</div></div>`;
    /* o cursor anda entre o quadro e o celular: mora na composição inteira */
    const w = el.querySelector('.s8-w'); w.append(el.querySelector('.cursor'), el.querySelector('.ripple'));
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el, '.s8-w');
    const Q = q(el, '.s8-k'), M = q(el, '.s8-ml'), E = q(el, '.s8-eql');
    const t9 = this.T.find(t => t.id === 't9');
    const render = () => { Q.innerHTML = this.quadro(this.f || 'todos'); M.innerHTML = this.mob(); E.innerHTML = this.equipe(); };
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.s8-col'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .5, stagger: .12 }, .6);
    tl.fromTo(qa(el, '.s8-tk'), { opacity: 0 }, { opacity: 1, duration: .25, stagger: .03 }, .9);
    tl.fromTo(q(el, '.s8-tel'), { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: .6, ease: 'power3.out' }, 1.2);
    tl.set(q(el, '.s8-eq'), { opacity: 0, y: 12 }, 0);

    step(tl, el, 1, 3.2);
    const atr = () => q(el, '.s8-at .s8-tk');
    tl.call(() => {}, null, 3.2);
    flip(tl, 3.3, on => { const a = atr(); if (a) a.classList.toggle('hl', on); });
    flip(tl, 5.2, on => { const a = atr(); if (a) a.classList.toggle('hl', !on); });

    step(tl, el, 2, 5.6);
    c.show(tl, 5.65, 1500, 300);
    const mb = () => { const b = q(el, '.s8-mb[data-t=t9]'); return b ? c.at(b) : [1600, 400]; };
    tl.to(q(el, '.cursor'), { x: () => mb()[0], y: () => mb()[1], duration: .6, ease: 'power2.inOut' }, 5.7);
    tl.fromTo(q(el, '.cursor'), { scale: 1 }, { scale: .86, duration: .09, yoyo: true, repeat: 1, immediateRender: false }, 6.3);
    flip(tl, 6.45, on => { t9.feito = on ? '15:21' : undefined; t9.nota = on ? 'Cerca firme. Um mourão a trocar no canto norte.' : undefined; render(); });
    tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: 1.2, onUpdate() { const x = q(el, '.s8-ok .s8-tk[data-t=t9]'); if (x) x.style.boxShadow = `0 0 0 ${3 * (1 - this.progress())}px rgba(63,122,79,${.5 * (1 - this.progress())})`; } }, 6.5);
    c.hide(tl, 7.2);

    step(tl, el, 3, 8.6);
    tl.to(q(el, '.s8-eq'), { opacity: 1, y: 0, duration: .5 }, 8.7);
    tl.fromTo(qa(el, '.s8-p'), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: .3, stagger: .1 }, 8.9);
    tl.to({}, { duration: .1 }, 10.6);

    /* Ao vivo: filtro por pessoa; concluir no quadro ou no celular */
    el.addEventListener('click', ev => {
      if (tl.progress() < .999) return;
      const ch = ev.target.closest('.s8-bar .chip'), tk = ev.target.closest('.s8-k .s8-tk[data-live]'), mb2 = ev.target.closest('.s8-mb');
      if (ch) { this.f = ch.dataset.f; qa(el, '.s8-bar .chip').forEach(x => x.classList.toggle('on', x === ch)); render(); gsap.fromTo(qa(el, '.s8-tk'), { opacity: 0 }, { opacity: 1, duration: .25, stagger: .02 }); return; }
      const id = tk ? tk.dataset.t : mb2 ? mb2.dataset.t : null;
      if (!id) return;
      const t = this.T.find(x => x.id === id); t.feito = 'agora';
      render();
      K.flash(el, 'Tarefa concluída', `${t.tit} · ${D.P[t.resp].nome.split(' ')[0]}`);
    });
  }
});
