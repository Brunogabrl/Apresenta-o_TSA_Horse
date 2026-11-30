/* Cena 12: WhatsApp, o destaque da apresentação. O funcionário registra a vacina do Imperador no celular, o
   histórico e as áreas se atualizam e o proprietário recebe a mensagem. Tudo simulado: nenhuma mensagem é
   enviada. Interativo: simular os outros tipos de notificação no WhatsApp do proprietário. */
Deck.add({
  n: 12, title: 'WhatsApp', icon: Kit.I.chat, chapter: ['Capítulo 4', 'O proprietário informado'], dark: true, hold: 10, interactive: true,
  mount(el) {
    const K = Kit, { fa, wa, tag, ava, head, beats, fitWrap, phone, bubble, brl, pessoa } = K, C = D.CASO, c = D.cav(C.cav), joao = D.P[C.resp];
    const st = (h, cls = '') => `<div class="ph-status ${cls}"><span>${h}</span><span>${fa('sinal')}${fa('wifi')}${fa('bateria')}</span></div>`;
    const v = D.vacinas().find(x => x.cav === C.cav && x.vac === 'flu');
    /* Celular do funcionário: ficha, formulário e confirmação */
    const scrFicha = `<div class="s12-scr s12-s1"><div class="m-bar">${fa('esq')}<span><b>${c.nome}</b><small>${D.inst(c.local).nome} · ${c.raca}</small></span><span class="avatar">${joao.ini}</span></div>
      <div class="m-body"><img class="s12-ft" src="${K.foto(c.id)}" alt="${c.nome}"><div class="s12-nm"><b>${c.nome}</b>${tag(c.situ)}</div>
        <div class="s12-al">${fa('seringa')}<span><b>Vacina contra influenza ${v.situ.toLowerCase()}</b><small>Tarefa das ${D.TAREFAS.find(t => t.caso).hora} · ${joao.nome.split(' ')[0]}</small></span></div>
        <div class="m-btn s12-reg">${fa('mais')}Registrar procedimento</div><div class="m-btn sec">${fa('hist')}Ver histórico</div></div></div>`;
    const tipos = [['seringa', 'Vacina'], ['pilulas', 'Medicamento'], ['trigo', 'Trato'], ['chuveiro', 'Cuidado'], ['alerta', 'Ocorrência']];
    const scrForm = `<div class="s12-scr s12-s2"><div class="m-bar">${fa('x')}<span><b>Novo registro</b><small>${c.nome} · ${D.inst(c.local).nome}</small></span><span class="avatar">${joao.ini}</span></div>
      <div class="m-body"><div class="s12-tp">${tipos.map((t, i) => `<span class="${i ? '' : 'on'}">${fa(t[0])}${t[1]}</span>`).join('')}</div>
        <div class="m-f s12-f0"><span>Vacina</span><div>Influenza equina</div></div>
        <div class="m-f s12-f1"><span>Data e hora</span><div>${D.br(C.data)} · ${C.hora}</div></div>
        <div class="m-f s12-f2"><span>Responsável</span><div>${joao.nome}<small>pelo login</small></div></div>
        <div class="m-f s12-f3"><span>Lote</span><div id="s12lote">&nbsp;</div></div>
        <div class="m-f s12-f4"><span>Próxima dose</span><div>${D.br(C.prox)}<small>pelo protocolo</small></div></div>
        <div class="s12-foto">${fa('camera')}Adicionar foto (opcional)</div>
        <div class="m-btn ok s12-cf">${fa('check')}Confirmar registro</div></div></div>`;
    const scrOk = `<div class="s12-scr s12-s3"><div class="m-body s12-okb"><svg viewBox="0 0 52 52"><circle class="circ" cx="26" cy="26" r="24" pathLength="1"/><path class="marca" d="M15 27 l7 7 l15 -15" pathLength="1"/></svg>
      <b>Vacina registrada</b><p>Salva no histórico do ${c.nome}<br>em ${D.br(C.data)} às ${C.hora}</p>
      <ul>${['Histórico atualizado', `Próxima dose em ${D.brc(C.prox)}`, 'Proprietário avisado'].map(x => `<li>${fa('check')}${x}</li>`).join('')}</ul><div class="m-btn sec">Voltar à ficha</div></div></div>`;
    const telA = phone(`${st('15:34', 'light')}<div class="m-app s12-app">${scrFicha}${scrForm}${scrOk}</div>`, 's12-pa');
    /* Plataforma: histórico e efeitos do mesmo registro */
    const P0 = D.painel(), P1 = D.painel(true), vi = D.item('vflu');
    const hist = D.hist(C.cav).slice(0, 3);
    const hi = h => `<div class="s12-hi">${fa(D.TIPOS[h.tipo][1])}<span><b>${h.tit}</b><small>${D.brc(h.data)} · ${h.hora} · ${D.P[h.resp].nome.split(' ')[0]}</small></span></div>`;
    const ef = [['cal', 'Calendário sanitário', `Próxima dose em ${D.br(C.prox)}`, ''], ['caixa', 'Estoque', `Vacina influenza: <s>${vi.saldo}</s> <b id="s12es">${vi.saldo - 1} doses</b>`, `no mínimo (${vi.min}): entra na sugestão de compra`], ['fin', 'Custo do animal', `+ ${brl(C.custo)} no ${c.nome}`, 'lançado em novembro'], ['painel', 'Painel do proprietário', `Vacinas a vencer: <s>${P0.vacProx}</s> <b>${P1.vacProx}</b>`, 'indicador recalculado']];
    const centro = `<div class="s12-c"><div class="s12-ch">${K.marca()}</div>
      <div class="s12-hc"><h4>${fa('hist')}Histórico do ${c.nome}</h4><div class="s12-new">${fa('seringa')}<span><b>${C.tit}</b><small>${D.brc(C.data)} · ${C.hora} · ${joao.nome.split(' ')[0]} · lote ${C.lote}</small></span><em>Novo</em></div>${hist.map(hi).join('')}</div>
      <div class="s12-ef">${ef.map(e => `<div class="s12-e">${fa(e[0])}<span><small>${e[1]}</small><b>${e[2]}</b>${e[3] ? `<em>${e[3]}</em>` : ''}</span></div>`).join('')}</div></div>`;
    /* WhatsApp do proprietário */
    const m0 = [{ dia: 'Ontem' }, { de: 'in', txt: D.WA.ocorrencia(), hora: '18:43', alerta: true }, { dia: 'Hoje' }, { de: 'in', txt: D.WA.alerta(), hora: '07:00' }];
    const msg = m => m.dia ? `<span class="wa-day">${m.dia}</span>` : bubble(m);
    const telB = phone(`${st('15:34', 'light')}<div class="wa-top">${fa('esq')}<img class="wa-pic" src="${D.FAZENDA.logo}" alt=""><span><b>${D.WA.contato}</b><small>avisos da plataforma</small></span><span class="ic">${fa('fone')}${fa('mais3')}</span></div>
      <div class="wa-body wa-real s12-wb"><span class="wa-sys">${fa('cadeado')} Simulação para demonstração. Nenhuma mensagem é enviada.</span>${m0.map(msg).join('')}<div class="s12-nv">${bubble({ de: 'in', txt: D.WA.vacina(C), hora: C.hora })}</div><div class="s12-mais"></div></div>
      <div class="wa-in"><span>Mensagem</span><i class="send">${fa('enviar')}</i></div>
      <div class="s12-nt"><img class="wa-pic" src="${D.FAZENDA.logo}" alt=""><span><b>${D.WA.contato}</b><small>Vacinação registrada! O cavalo ${c.nome} recebeu a vacina contra influenza equina.</small></span><em>agora</em></div>`, 's12-pb');
    const TIPOS = [['vacina', 'seringa', 'Vacinação', 'A cada vacina registrada'], ['alimentacao', 'trigo', 'Alimentação', 'Trato confirmado por horário'], ['medicamento', 'pilulas', 'Medicamento', 'Animal, medicamento, horário e responsável'], ['ocorrencia', 'alerta', 'Ocorrência', 'Em destaque, na hora do registro'], ['alerta', 'calok', 'Alerta preventivo', 'Vacinas, vermífugo e consultas'], ['resumo', 'lista', 'Resumo do dia', 'Concluído, pendente e ocorrências']];
    const lado = `<div class="s12-sd"><h4>${wa()}O que o proprietário recebe</h4><p class="s12-sdp">Clique para simular no celular</p>
      ${TIPOS.map(t => `<button class="s12-ty" data-k="${t[0]}" data-live>${fa(t[1])}<span><b>${t[2]}</b><small>${t[3]}</small></span>${fa('enviar', 's12-go')}</button>`).join('')}
      <div class="s12-cpt">${fa('info')}<p><b>Simulação visual.</b> A integração com o WhatsApp (API oficial do WhatsApp Business) depende de configuração e contratação na implantação.</p></div>
      <div class="s12-fut">${fa('comentario')}<p><b>Possibilidade futura, fora desta proposta:</b> o proprietário perguntar pelo WhatsApp. "Como está o Campeiro?" ou "Envie o resumo da semana."</p></div></div>`;
    el.innerHTML = `<div class="lay lay-top s12-lay"><div class="lt-h"><div>${head('WhatsApp', 'O funcionário registra uma vez.<br><em>O proprietário acompanha pelo WhatsApp.</em>')}</div>${beats(['A ficha no celular', 'O registro', 'Tudo se atualiza', 'A mensagem chega', 'Ao longo do dia'])}</div>
      <div class="fitbox">${fitWrap(1792, 820, `<div class="s12-w"><div class="s12-col"><small>${fa('celular')}Celular do funcionário</small>${telA}</div><div class="s12-col s12-mid"><small>${fa('nos')}Plataforma</small>${centro}</div><div class="s12-col"><small>${wa()}WhatsApp do proprietário</small>${telB}</div>${lado}<div class="s12-pk">${fa('enviar')}</div>${K.cursorHtml}</div>`, 1)}</div></div>`;
    this.TIPOS = TIPOS;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el, '.s12-w');
    const W = q(el, '.s12-w'), pk = q(el, '.s12-pk');
    const at = sel => { const e = typeof sel === 'string' ? q(el, sel) : sel, a = W.getBoundingClientRect(), b = e.getBoundingClientRect(), k = a.width / W.offsetWidth || 1; return [(b.left - a.left + b.width / 2) / k, (b.top - a.top + b.height / 2) / k]; };
    const scr = n => q(el, '.s12-s' + n);
    railIn(tl, el, .1);
    tl.fromTo(qa(el, '.s12-col, .s12-sd'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .7, stagger: .12, ease: 'power3.out' }, .4);
    tl.set([scr(2), scr(3)], { xPercent: 100 }, 0);
    tl.set(q(el, '.s12-new'), { display: 'none' }, 0);
    tl.set(qa(el, '.s12-e'), { opacity: .32 }, 0);
    tl.set(q(el, '.s12-nv'), { display: 'none' }, 0);
    tl.set(q(el, '.s12-nt'), { yPercent: -160 }, 0);
    tl.set(pk, { opacity: 0 }, 0);

    step(tl, el, 0, .3);
    c.show(tl, 1.4, 300, 600);
    c.go(tl, '.s12-reg', 1.5, .7);

    step(tl, el, 1, 2.6);
    tl.to(scr(2), { xPercent: 0, duration: .45, ease: 'power3.out' }, 2.6);
    [0, 1, 2].forEach(i => { K.cls(tl, q(el, `.s12-f${i} > div`), 'foc', 3.1 + i * .45); K.cls(tl, q(el, `.s12-f${i} > div`), 'foc', 3.5 + i * .45, true); });
    K.cls(tl, q(el, '.s12-f3 > div'), 'foc', 4.5);
    K.type(tl, q(el, '#s12lote'), D.CASO.lote, 4.6, 14);
    K.cls(tl, q(el, '.s12-f3 > div'), 'foc', 5.3, true);
    tl.fromTo(q(el, '.s12-f4 > div'), { backgroundColor: 'rgba(63,122,79,.18)' }, { backgroundColor: 'rgba(63,122,79,0)', duration: 1.2 }, 5.4);
    c.go(tl, '.s12-cf', 5.9, .6);

    step(tl, el, 2, 6.8);
    tl.to(scr(3), { xPercent: 0, duration: .45, ease: 'power3.out' }, 6.8);
    c.hide(tl, 6.9);
    tl.fromTo(q(el, '.s12-okb .circ'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .45 }, 7.1);
    tl.fromTo(q(el, '.s12-okb .marca'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .3 }, 7.45);
    tl.fromTo(qa(el, '.s12-okb li'), { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: .3, stagger: .25 }, 7.6);
    tl.set(pk, { x: () => at('.s12-okb svg')[0] - 22, y: () => at('.s12-okb svg')[1] - 22 }, 7.5);
    tl.to(pk, { opacity: 1, duration: .15 }, 7.5);
    tl.to(pk, { x: () => at('.s12-hc')[0] - 22, y: () => at('.s12-hc')[1] - 60, duration: .8, ease: 'power2.inOut' }, 7.6);
    tl.to(pk, { opacity: 0, duration: .15 }, 8.4);
    K.arrive(tl, q(el, '.s12-new'), 8.4);
    qa(el, '.s12-e').forEach((e, i) => { tl.to(e, { opacity: 1, duration: .3 }, 8.9 + i * .35); K.cls(tl, e, 'on', 8.9 + i * .35); });

    step(tl, el, 3, 10.6);
    tl.set(pk, { x: () => at('.s12-hc')[0] - 22, y: () => at('.s12-hc')[1] - 60 }, 10.6);
    tl.to(pk, { opacity: 1, duration: .15 }, 10.6);
    tl.to(pk, { x: () => at('.s12-pb')[0] - 22, y: () => at('.s12-pb')[1] - 300, duration: .8, ease: 'power2.inOut' }, 10.7);
    tl.to(pk, { opacity: 0, duration: .15 }, 11.5);
    tl.to(q(el, '.s12-nt'), { yPercent: 0, duration: .45, ease: 'back.out(1.4)' }, 11.5);
    tl.to(q(el, '.s12-nt'), { yPercent: -160, duration: .35, ease: 'power2.in' }, 13.2);
    tl.set(q(el, '.s12-nv'), { display: '' }, 12.3);
    tl.fromTo(q(el, '.s12-nv'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out', immediateRender: false }, 12.31);
    K.cls(tl, q(el, '.s12-ty[data-k=vacina]'), 'on', 12.3);

    step(tl, el, 4, 14.2);
    const mais = q(el, '.s12-mais');
    const extra = [['alimentacao', '17:12'], ['medicamento', '20:04'], ['resumo', '21:30']];
    flip(tl, 14.3, on => { mais.innerHTML = on ? `<span class="wa-day">Mais tarde, hoje</span>` : ''; });
    extra.forEach((x, i) => {
      flip(tl, 14.6 + i * .9, on => {
        const b = mais.querySelector(`[data-m=${x[0]}]`);
        if (on && !b) { const d = document.createElement('div'); d.dataset.m = x[0]; d.innerHTML = K.bubble({ de: 'in', txt: D.WA[x[0]](), hora: x[1] }); mais.appendChild(d); if (tl.progress() < .999) gsap.fromTo(d, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4 }); }
        if (!on && b) b.remove();
      });
      K.cls(tl, q(el, `.s12-ty[data-k=${x[0]}]`), 'on', 14.6 + i * .9);
    });
    tl.to({}, { duration: .1 }, 17.4);

    /* Ao vivo: simular cada tipo de notificação */
    K.live(tl, el, '.s12-ty', e => {
      const k = e.dataset.k, d = document.createElement('div');
      d.innerHTML = K.bubble({ de: 'in', txt: k === 'vacina' ? D.WA.vacina(D.CASO) : D.WA[k](), hora: 'agora', alerta: k === 'ocorrencia' });
      mais.appendChild(d);
      qa(el, '.s12-ty').forEach(x => x.classList.toggle('on', x === e));
      const nt = q(el, '.s12-nt');
      q(nt, 'small').textContent = D.WA[k === 'vacina' ? 'vacina' : k](D.CASO).replace(/\*[^*]+\*\n\n/, '').split('\n')[0];
      gsap.fromTo(nt, { yPercent: -160 }, { yPercent: 0, duration: .4, ease: 'back.out(1.4)' });
      gsap.to(nt, { yPercent: -160, duration: .3, delay: 1.8 });
      gsap.fromTo(d, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4, delay: .3 });
    });
  }
});
