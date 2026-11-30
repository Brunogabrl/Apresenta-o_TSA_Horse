/* Cena 16: o sistema nasce na Fazenda Prosperidade e pode servir a outras fazendas: cada uma com seus dados,
   a mesma base ajustada à rotina de cada perfil. Conceito de negócio a conversar, sem prometer números. */
Deck.add({
  n: 16, title: 'Para outras fazendas', icon: Kit.I.nos, chapter: ['Capítulo 6', 'Além da porteira'], hold: 8,
  mount(el) {
    const K = Kit, { fa } = K, F = D.FAZENDA;
    const tiles = [['haras', 'Haras', 'cavalos de esporte e lazer', 't1'], ['criatorio', 'Criatório', 'matrizes, potros e genealogia', 't2'], ['treino', 'Centro de treinamento', 'treinos e agenda de provas', 't3'], ['hotel', 'Hotel de cavalos', 'animais de vários proprietários', 't4']];
    const pts = [['escudo', 'Cada fazenda com os seus dados', 'separados e protegidos, cada uma com o seu acesso'], ['engrenagem', 'A mesma base, ajustada à rotina', 'módulos prontos e testados aqui, adaptados a cada perfil'], ['raio', 'Implantação mais rápida', 'o que foi construído na Prosperidade vira ponto de partida'], ['cavalo', 'Muitos perfis de propriedade', 'do criatório ao hotel de cavalos da região']];
    el.innerHTML = `<div class="s16-l">${K.head('Para outras fazendas', `Nasce na ${F.curto}.<br><em>Pode servir a outras fazendas.</em>`)}
        <ul class="s16-pt">${pts.map(p => `<li>${fa(p[0])}<span><b>${p[1]}</b><small>${p[2]}</small></span></li>`).join('')}</ul>
        <p class="s16-nt">${fa('info')}Possibilidade de negócio para conversar. Modelo comercial a definir em conjunto com a TSA.</p></div>
      <div class="s16-r"><svg class="s16-ln" viewBox="0 0 1100 860">${tiles.map((t, i) => `<path class="l${i}" pathLength="1" d=""/>`).join('')}</svg>
        <div class="s16-hub">${K.marca('claro')}<small>um sistema, várias fazendas</small></div>
        <div class="s16-c"><div class="s16-ch"><img src="${F.logo}" alt=""><span><small>Fazenda modelo</small><b>${F.nome}</b></span></div>${Iso.mini('prosp', { logo: F.logo })}</div>
        ${tiles.map(t => `<div class="s16-t ${t[3]}">${Iso.mini(t[0])}<b>${t[1]}</b><small>${t[2]}</small><em>${fa('cadeado')}dados próprios</em></div>`).join('')}</div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, railIn } = K;
    railIn(tl, el, .1);
    const R = q(el, '.s16-r'), hub = q(el, '.s16-hub'), T = qa(el, '.s16-t'), L = qa(el, '.s16-ln path');
    /* linhas de cada fazenda até o sistema, calculadas pelo layout */
    const liga = () => { const r = R.getBoundingClientRect(), k = r.width / R.offsetWidth || 1, h = hub.getBoundingClientRect(), hx = (h.left - r.left + h.width / 2) / k, hy = (h.top - r.top + h.height) / k; T.forEach((t, i) => { const b = t.getBoundingClientRect(), x = (b.left - r.left + b.width / 2) / k, y = (b.top - r.top + 10) / k; L[i].setAttribute('d', `M${x},${y} C${x},${(y + hy) / 2} ${hx},${(y + hy) / 2} ${hx},${hy}`); }); };
    tl.call(liga, null, 0); liga();
    tl.fromTo(hub, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: .5 }, .5);
    tl.fromTo(q(el, '.s16-c'), { opacity: 0, scale: .9 }, { opacity: 1, scale: 1, duration: .7, ease: 'back.out(1.4)' }, .7);
    tl.set([...T, ...qa(el, '.s16-pt li'), q(el, '.s16-nt')], { opacity: 0 }, 0);
    tl.set(L, { strokeDasharray: 1, strokeDashoffset: 1 }, 0);
    tl.addLabel('e1', 2.4);
    T.forEach((t, i) => { tl.fromTo(t, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .55, ease: 'power3.out', immediateRender: false }, 2.5 + i * .35); tl.to(L[i], { strokeDashoffset: 0, duration: .6 }, 2.7 + i * .35); });
    tl.addLabel('e2', 5);
    tl.fromTo(qa(el, '.s16-pt li'), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: .45, stagger: .25, ease: 'power3.out', immediateRender: false }, 5.05);
    tl.to(q(el, '.s16-nt'), { opacity: 1, duration: .5 }, 6.3);
    tl.to({}, { duration: .1 }, 7.2);
  }
});
