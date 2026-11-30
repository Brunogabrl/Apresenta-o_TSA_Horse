/* Cena 02: o desafio. A rotina deixa rastros em muitos lugares: caderno, quadro da cocheira, mensagens,
   planilha, receita. A mesma pergunta recebe três respostas. Desafios comuns, sem diagnosticar o cliente. */
Deck.add({
  n: 2, title: 'O desafio', icon: Kit.I.camadas, chapter: ['Capítulo 1', 'O contexto'], hold: 8,
  mount(el) {
    const { head, fa, brl0 } = Kit;
    const L = ['Vacinas e vermífugos com datas diferentes', 'Dietas que mudam conforme a fase do animal', 'Tarefas combinadas no pátio', 'Remédios dados em horários certos', 'Ração e feno contados no depósito', 'Custos espalhados em notas e planilhas'];
    el.innerHTML = `<div class="s2-l">${head('O desafio', 'A rotina da fazenda acontece <em>em muitos lugares.</em>', 'Situações comuns em propriedades com vários cavalos.')}
        <ul class="s2-ls">${L.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="s2-mesa">
        <div class="frag s2-cad" data-r="-3"><small>Caderno do tratador</small><p>29/11 · trato da manhã ok</p><p>Campeiro: remédio 8h</p><p>Trovão: curativo</p><p class="q">Imperador vacina em <u>junho</u></p></div>
        <div class="frag s2-quad" data-r="2"><small>Quadro da cocheira</small><div class="s2-qg">${['manutenção', 'Princesa', 'Imperador · vacina 02/06?', 'Trovão · curativo', 'Relâmpago', '', 'Campeiro · remédio', 'reservada'].map((b, i) => `<span><b>B0${i + 1}</b>${b}</span>`).join('')}</div></div>
        <div class="frag s2-cel" data-r="-2"><small>${fa('chat')}Mensagens</small><div class="m in">O Imperador já tomou a vacina da gripe?</div><div class="m out">Acho que foi em maio</div><div class="m in">O ferrador vem quando?</div></div>
        <div class="frag s2-pl" data-r="1.5"><small>custos_cavalos_nov.xlsx</small>${[['Ração e feno', 11800], ['Veterinário', 2900], ['Ferrador', 930], ['Funcionários', 18100]].map(r => `<div class="r"><span>${r[0]}</span><b>${brl0(r[1])}</b></div>`).join('')}<div class="t"><span>Total da planilha</span><b>${brl0(33730)}</b></div></div>
        <div class="frag s2-nota" data-r="-4"><small>Bilhete no galpão</small><p>Feno acabando?</p><p>Pedir mais alfafa</p></div>
        <div class="frag s2-rec" data-r="3"><small>${fa('pdf')}receita_campeiro.pdf</small><i></i><i></i><i class="c"></i></div>
      </div>
      <div class="s2-q"><small>A mesma pergunta, três respostas</small><p>Quando o Imperador tomou a última vacina?</p>
        <div class="s2-ans"><span>${fa('lapis')}Caderno: <b>junho</b></span><span>${fa('grade')}Quadro: <b>02/06?</b></span><span>${fa('chat')}Mensagem: <b>maio</b></span></div></div>`;
  },
  anim(tl, el) {
    const { q, qa, railIn, step } = Kit;
    railIn(tl, el, .1);
    tl.fromTo(qa(el, '.s2-ls li'), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: .35, stagger: .08 }, .7);
    const fr = qa(el, '.frag');
    fr.forEach((f, i) => tl.fromTo(f, { opacity: 0, y: 40, rotation: 0 }, { opacity: 1, y: 0, rotation: +f.dataset.r, duration: .7, ease: 'power3.out' }, .5 + i * .22));
    tl.set(q(el, '.s2-q'), { opacity: 0, y: 30 }, 0);
    tl.addLabel('e1', 3.4);
    ['.s2-cad .q', '.s2-quad span:nth-child(3)', '.s2-cel .out'].forEach((s, i) => Kit.cls(tl, q(el, s), 'hl3', 3.5 + i * .6));
    tl.to(qa(el, '.s2-pl, .s2-nota, .s2-rec'), { opacity: .45, duration: .5 }, 3.5);
    tl.addLabel('e2', 6);
    tl.to(q(el, '.s2-q'), { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, 6.05);
    tl.fromTo(qa(el, '.s2-ans span'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35, stagger: .2 }, 6.5);
    tl.to({}, { duration: .1 }, 7.6);
    void step;
  }
});
