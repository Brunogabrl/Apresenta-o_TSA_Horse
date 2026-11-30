/* Cena 07: alimentação. Cada animal com a sua dieta; o trato do dia é confirmado por horário e o consumo
   do plantel sai das próprias dietas. Interativo: trocar de animal e confirmar o trato das 17:00. */
Deck.add({
  n: 7, title: 'Alimentação', icon: Kit.I.trigo, hold: 8, interactive: true,
  mount(el) {
    const K = Kit, { fa, tag, ava, app, head, beats, fitWrap, brl, kg, pessoa, hbars } = K;
    const qtdTxt = x => x.un === 'kg' && x.q < 1 ? `${Math.round(x.q * 1000)} g` : x.un === 'L' ? `${K.dec(x.q, 1)} L` : kg(x.q);
    const HR = ['06:30', '11:30', '17:00', '21:00'];
    const lista = D.CAVALOS.map(c => { const r = D.dieta(c.id)[0]; return `<div class="s7-li ${c.id === 'imperador' ? 'on' : ''}" data-c="${c.id}" data-live>${ava(c.id, 'sm')}<span><b>${c.nome}</b><small>${r.curto} · ${qtdTxt(r)}</small></span><em>${brl(D.custoDia(c.id))}<small>por dia</small></em></div>`; }).join('');
    this.dieta = id => {
      const c = D.cav(id), d = D.dieta(id), nota = d.find(x => x.nota);
      return `<div class="s7-dh">${ava(id, 'xl')}<div><small>Dieta individual</small><h3>${c.nome}</h3><p>${c.cat} · ${c.peso} kg · ${c.situ}</p></div>${nota ? `<span class="s7-nota">${fa('info')}${nota.nota}</span>` : ''}</div>
        <table class="tbl s7-t"><tr><th>Alimento</th><th class="n">Por dia</th><th>Horários</th><th class="n">Custo por dia</th></tr>
        ${d.map(x => `<tr><td><b>${x.nome}</b><small>${x.cat}</small></td><td class="n"><b>${qtdTxt(x)}</b></td><td>${x.h.map(h => `<span class="s7-h">${h}</span>`).join('')}</td><td class="n">${brl(x.dia)}</td></tr>`).join('')}
        <tfoot><tr><td>Total</td><td></td><td class="s7-mes">${brl(D.custoDia(id) * 30)} por mês</td><td class="n">${brl(D.custoDia(id))}</td></tr></tfoot></table>
        <div class="s7-ref">${HR.map(h => { const it = d.filter(x => x.h.includes(h)); return `<div><b>${fa(h < '12' ? 'sol' : h < '18' ? 'sol' : 'lua')}${h}</b>${it.length ? it.map(x => `<span>${x.curto} · ${qtdTxt(Object.assign({}, x, { q: x.q / x.h.length }))}</span>`).join('') : '<span class="vz">Sem oferta</span>'}</div>`; }).join('')}</div>`;
    };
    const tratos = D.TAREFAS.filter(t => t.tipo === 'alimentacao');
    this.trato = t => `<div class="s7-tr ${t.feito ? 'ok' : ''}" data-t="${t.id}"><span class="s7-th">${t.hora}</span><span><b>${t.tit}</b><small>${t.feito ? `Confirmado por ${D.P[t.resp].nome.split(' ')[0]} às ${t.feito}` : `${D.P[t.resp].nome.split(' ')[0]} · ${t.alvo.toLowerCase()}`}</small></span>${t.feito ? `<i class="s7-ok">${fa('check')}</i>` : t.id === 't12' ? `<button class="btn sm pri s7-cf" data-live>${fa('check')}Confirmar</button>` : tag('Pendente')}</div>`;
    const cons = Object.entries(D.consumo).filter(([k]) => ['Rações', 'Feno'].includes(D.item(k).cat)).map(([k, v]) => [D.item(k).curto, v, brl(v * D.item(k).preco) + ' por dia']).sort((a, b) => b[1] - a[1]);
    const main = `<div class="s7-g">
      <div class="card s7-l"><h4>${fa('trigo')}Dietas <small class="r">custo diário</small></h4>${lista}</div>
      <div class="card s7-d">${this.dieta('imperador')}</div>
      <div class="s7-r"><div class="card"><h4>${fa('calok')}Trato de hoje <small class="r">domingo, 29/11</small></h4><div class="s7-trs">${tratos.map(this.trato).join('')}</div></div>
        <div class="card s7-c"><h4>${fa('grafico')}Consumo do plantel <small class="r">kg por dia</small></h4>${hbars(cons, { fmt: v => K.dec(v, 1), tip: r => `${K.dec(r[1], 1)} kg · ${r[2]}` })}
          <div class="s7-tot"><span>Alimentação do plantel</span><b>${brl(D.painel().alimDia)} <small>por dia</small></b><b>${brl(D.painel().alimDia * 30)} <small>por mês</small></b></div></div></div>
      ${K.feito()}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Alimentação', 'Cada cavalo com <em>a sua dieta.</em>')}</div>${beats(['Dietas do plantel', 'A dieta do Imperador', 'Outra fase, outra dieta', 'O trato do dia', 'Consumo e custo'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'alim', crumb: 'Alimentação / <b>Dietas e trato</b>', bell: 6 }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el);
    const li = qa(el, '.s7-li'), D7 = q(el, '.s7-d');
    const ver = id => { D7.innerHTML = this.dieta(id); li.forEach(x => x.classList.toggle('on', x.dataset.c === id)); };
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(li, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: .3, stagger: .05 }, .6);
    tl.set(qa(el, '.s7-d, .s7-r > .card'), { opacity: 0, y: 12 }, 0);

    step(tl, el, 1, 2.2);
    tl.to(D7, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, 2.3);
    tl.fromTo(qa(el, '.s7-t tr, .s7-ref > div'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .06 }, 2.5);

    step(tl, el, 2, 4.8);
    c.show(tl, 4.85, 300, 400);
    c.go(tl, li[2], 4.9, .6);
    flip(tl, 5.7, on => ver(on ? 'safira' : 'imperador'));
    tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: .5, onUpdate() { qa(D7, '.s7-t tr').forEach((r, i) => { r.style.opacity = Math.min(1, Math.max(0, this.progress() * 7 - i)); }); } }, 5.72);
    c.hide(tl, 6.4);

    step(tl, el, 3, 7.6);
    tl.to(q(el, '.s7-r > .card'), { opacity: 1, y: 0, duration: .5 }, 7.7);
    tl.fromTo(qa(el, '.s7-tr'), { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: .3, stagger: .14 }, 7.9);

    step(tl, el, 4, 9.8);
    tl.to(q(el, '.s7-c'), { opacity: 1, y: 0, duration: .5 }, 9.9);
    tl.fromTo(qa(el, '.s7-c .hb-t i'), { scaleX: 0 }, { scaleX: 1, duration: .7, stagger: .06 }, 10.1);
    tl.to({}, { duration: .1 }, 11.8);

    K.live(tl, el, '.s7-li', e => { ver(e.dataset.c); gsap.fromTo(D7, { opacity: .3 }, { opacity: 1, duration: .3 }); });
    K.live(tl, el, '.s7-cf', e => {
      const t = Object.assign({}, D.TAREFAS.find(x => x.id === 't12'), { feito: '17:12' });
      const row = e.closest('.s7-tr'); row.outerHTML = this.trato(t);
      K.flash(el, 'Trato da tarde confirmado', `${D.CAVALOS.length} animais · baixa automática no estoque pela dieta de cada um`);
    });
  }
});
