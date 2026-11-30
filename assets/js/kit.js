/* Componentes compartilhados e utilitários de animação.
   Adaptados do TSA DIESEL para o fazendas de cavalos.
   Toda mudança visual de uma cena passa pela linha do tempo do GSAP, para que pausar,
   voltar e pular etapas funcione sem estado escondido. As interações ao vivo só
   respondem depois que a animação da cena termina (Kit.live). */
window.Kit = (function () {
  const q = (r, s) => r.querySelector(s);
  const qa = (r, s) => Array.from(r.querySelectorAll(s));

  /* ---------- formatos ---------- */
  const brl = v => (v < 0 ? '−' : '') + 'R$ ' + Math.abs(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const brl0 = v => (v < 0 ? '−' : '') + 'R$ ' + Math.round(Math.abs(v)).toLocaleString('pt-BR');
  const mil = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR') + ' mil';
  const num = v => Math.round(v).toLocaleString('pt-BR');
  const dec = (v, d = 1) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const kg = (v, d = 1) => (Number.isInteger(v) ? num(v) : dec(v, d)) + ' kg';
  const pct = (v, d = 0) => (v * 100).toLocaleString('pt-BR', { maximumFractionDigits: d }) + '%';

  /* ---------- ícones (Font Awesome local, escape explícito) ---------- */
  const I = {
    painel: '', cavalo: '', cabeca: '', hist: '', saude: '', alim: '', trigo: '', manejo: '', inst: '',
    rep: '', dna: '', est: '', fin: '', equipe: '', rel: '', busca: '', sino: '', check: '', ok: '',
    x: '', alerta: '', relogio: '', clip: '', camera: '', mais: '', filtro: '', seta: '', dir: '', esq: '',
    baixo: '', user: '', fone: '', local: '', seringa: '', pilulas: '', esteto: '', tubo: '', troca: '',
    chuveiro: '', martelo: '', treino: '', vassoura: '', gota: '', lupa: '', caixa: '', carrinho: '',
    cal: '', calok: '', lista: '', chat: '', olho: '', olhoX: '', lapis: '', info: '', aviso: '',
    doc: '', pdf: '', img: '', enviar: '', subir: '', descer: '', cadeado: '', escudo: '', celular: '',
    venus: '', marte: '', bebe: '', arvore: '', folha: '', sol: '', lua: '', balanca: '', chip: '',
    etiqueta: '', pino: '', regua: '', medico: '', curativo: '', notas: '', trator: '', saco: '',
    dinheiro: '', recibo: '', moedas: '', calc: '', grafico: '', pizza: '', raio: '', elo: '', nos: '',
    rota: '', aperto: '', grade: '', pausa: '', play: '', mao: '', coracao: '', estrela: '', bolo: '',
    toggle: '', toggleOff: '', id: '', relatorio: '', camadas: '', imprimir: '', baixar: '', responder: '',
    mais3: '', tendencia: '', cubos: '', engrenagem: '', sinal: '', wifi: '', bateria: '', comentario: ''
  };
  const fa = (k, c = '') => `<i class="fa ${c}">${I[k] || k}</i>`;
  const wa = (c = '') => `<i class="fab ${c}"></i>`;

  /* ---------- casca do software ---------- */
  const NAV = [
    ['painel', 'painel', 'Painel'], ['cav', 'cavalo', 'Plantel'], ['hist', 'hist', 'Histórico'], ['saude', 'saude', 'Saúde'], ['alim', 'alim', 'Alimentação'],
    ['manejo', 'manejo', 'Manejo e tarefas'], ['inst', 'inst', 'Baias e piquetes'], ['rep', 'rep', 'Reprodução'], ['est', 'est', 'Estoque'],
    ['fin', 'fin', 'Financeiro'], ['wa', 'wa', 'WhatsApp'], ['equipe', 'equipe', 'Equipe'], ['rel', 'rel', 'Relatórios']
  ];
  const cursorHtml = `<svg class="cursor" viewBox="0 0 26 30"><path d="M3 2l18 15-8.2.8 4.8 9.3-4 2-4.7-9.5L3 25z" fill="#231B15" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg><div class="ripple"></div>`;

  /* o.hide: módulos que o perfil não enxerga (ex.: tratador sem financeiro) */
  const navHtml = (o) => NAV.filter(n => !(o.hide || []).includes(n[0])).map(n => `<div class="a-nav ${n[0] === o.active ? 'on' : ''}" data-nav="${n[0]}">${n[1] === 'wa' ? wa() : fa(n[1])}<span>${n[2]}</span>${(o.badges || {})[n[0]] ? `<b class="a-badge ${n[0] === 'wa' ? 'g' : ''}">${o.badges[n[0]]}</b>` : ''}</div>`).join('');
  function app(o, inner) {
    const u = o.user || D.P.prop;
    return `<div class="app ${o.cls || ''}">
      <aside class="a-side">
        <div class="a-logo"><img src="${D.FAZENDA.logo}" alt=""><span><small>Fazenda</small>${D.FAZENDA.curto}</span></div>
        <nav>${navHtml(o)}</nav>
        <div class="a-side-f">${marca('mk-side')}</div>
      </aside>
      <div class="a-top">
        <div class="a-crumb">${o.crumb || ''}</div>
        <div class="a-search">${fa('busca')}<span>${o.search || 'Buscar animal, baia, tarefa ou registro'}</span></div>
        <span class="a-demo">${fa('info')}Dados ilustrativos</span>
        <span class="a-bell">${fa('sino')}${o.bell ? `<b>${o.bell}</b>` : ''}</span>
        <div class="a-user"><span class="avatar">${u.ini}</span><span><b>${u.nome}</b><small>${u.perfil}</small></span></div>
      </div>
      <div class="a-main">${inner}${cursorHtml}</div></div>`;
  }

  function head(kicker, title, sub) {
    return `<div class="kicker">${kicker}</div><h2 class="t">${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ''}`;
  }
  const beats = arr => `<ol class="beats">${arr.map(b => `<li>${b}</li>`).join('')}</ol>`;

  /* Assinatura: monograma institucional da TSA (arquivo original, sem alteração de forma), fio e a
     descrição provisória do produto. O produto ainda não tem nome: nada de nome comercial aqui. */
  const marca = (cls = '') => `<span class="marca ${cls}" role="img" aria-label="TSA, Sistema de Gestão da Fazenda"><img class="mk-b" src="assets/img/tsa-monograma-branco.png" alt=""><img class="mk-a" src="assets/img/tsa-monograma-preto.png" alt=""><i></i><b><small>Sistema de</small><span>Gestão da <em>Fazenda</em></span></b></span>`;

  /* Selo de situação: marcador quadrado e texto na cor do estado, sem pílula */
  const tag = (s, cls) => `<span class="tag ${cls || D.STATUS_CLS[s] || 'neu'}">${s}</span>`;
  const avatar = (ini, c = '') => `<span class="avatar ${c}">${ini}</span>`;
  const pessoa = (id, c = 'sm') => { const p = D.P[id]; return `<span class="avatar ${c} l">${p.ini}</span>`; };
  /* Retrato do animal: fotografia do perfil (assets/img/cavalos/<id>.jpg) com anel na cor da pelagem */
  const PEL = { 'Baio': 'baio', 'Preto': 'preto', 'Tordilha': 'tord', 'Tordilho': 'tord', 'Alazã': 'alaz', 'Alazão': 'alaz', 'Castanho': 'cast', 'Castanha': 'cast', 'Palomino': 'palo' };
  const pel = id => PEL[D.cav(id).pelagem] || 'cast';
  const foto = id => `assets/img/cavalos/${id}.jpg`;
  const ava = (id, c = '') => `<img class="hava r-${pel(id)} ${c}" src="${foto(id)}" alt="${D.cav(id).nome}">`;

  /* ---------- desenho técnico do cavalo (vista lateral, frente à direita) ----------
     1 unidade = 1 cm, chão em y = 398. O mesmo perfil gera o cavalo 3D dos filmes
     (producao/video/shared/cavalo.js). Pontos 'c' são cantos vivos. */
  const CORPO = [
    [60, 262], [72, 251], [92, 246], [114, 252], [136, 256], [154, 252], [166, 245],
    [178, 234], [192, 220], [205, 209], [216, 203],
    [220, 199, 'c'], [224, 189, 'c'], [229, 200, 'c'],
    [237, 206], [247, 220], [256, 236], [262, 248], [265, 256], [264, 262],
    [260, 266], [254, 267], [247, 265], [239, 263], [232, 259], [228, 253],
    [224, 264], [218, 278], [212, 291], [211, 305],
    [206, 322], [201, 338], [199, 352], [199, 372], [200, 386], [203, 398, 'c'],
    [189, 398, 'c'], [188, 388], [188, 372], [187, 354], [186, 338], [180, 321],
    [164, 326], [143, 330], [122, 327], [105, 319],
    [97, 334], [89, 348], [85, 362], [84, 378], [85, 389], [88, 398, 'c'],
    [74, 398, 'c'], [72, 388], [71, 374], [69, 358], [62, 340], [55, 318], [52, 298], [54, 279]
  ];
  const DET = {
    crina: [[[61, 263], [50, 278], [43, 302], [41, 328], [45, 350], [42, 366]], [[59, 268], [51, 290], [48, 316], [51, 340], [50, 356]],
      [[166, 243], [176, 230], [189, 216], [202, 205], [213, 198], [219, 197]], [[171, 240], [182, 228], [195, 215], [207, 205]], [[231, 203], [238, 211], [235, 216]]],
    musc: [[[168, 250], [184, 274], [205, 300]], [[184, 274], [188, 298], [182, 318]], [[98, 250], [104, 280], [106, 312]], [[76, 300], [86, 318], [97, 330]], [[229, 252], [234, 238], [243, 233]]],
    coroa: [[[189, 391], [202, 391]], [[74, 391], [87, 391]], [[199, 360], [188, 360]], [[85, 364], [70, 360]]]
  };
  /* Marcas brancas da resenha: na face e nos membros do lado visível (esquerdo) */
  const MARCAS = {
    estrela: 'M236,207l3.2,-3.4l3.2,3.4l-3.2,3.4z',
    frente: 'M235,207C240,204 243,208 246,214L262,247C263,252 259,254 257,250L240,216C237,212 233,210 235,207Z',
    AE: 'M188.4,398L202.6,398L200.2,386L199.2,368L188.2,368L188.1,388Z',
    PE: 'M74.3,398L87.6,398L85.2,389L84.4,372L71.2,370L72.2,388Z'
  };
  const SPOTS = { pescoco: [200, 236], cabeca: [244, 232], ventre: [146, 300], anterior: [195, 380], posterior: [79, 380], garupa: [92, 262], dorso: [130, 268] };
  function curva(pts, closed = true, k = .5) {
    const n = pts.length, P = i => pts[(i + n) % n];
    let d = `M${P(0)[0]},${P(0)[1]}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      const s1 = p1[2] === 'c' ? 0 : k / 3, s2 = p2[2] === 'c' ? 0 : k / 3;
      d += `C${(p1[0] + (p2[0] - p0[0]) * s1).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) * s1).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) * s2).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) * s2).toFixed(1)} ${p2[0]},${p2[1]}`;
    }
    return d + (closed ? 'Z' : '');
  }
  const D_CORPO = curva(CORPO);
  /* o: { cotas, cls, pel (resenha colorida), marcas: ['frente','AE',...], chao } */
  function cavalo(o = {}) {
    const p = (d, c) => `<path pathLength="1" class="${c}" d="${d}"/>`;
    const cot = o.cotas ? `<g class="cv-cota">
        <path pathLength="1" d="M268,245H294 M288,245V398 M282,398H294"/><text x="296" y="318">${o.alt || '1,52 m'}</text><text x="296" y="328" class="sm">cernelha</text>
        <path pathLength="1" d="M52,404V416 M211,404V416 M52,411H211"/><text x="131" y="424" text-anchor="middle">${o.comp || '1,59 m'}</text>
      </g>` : '';
    const mk = o.pel ? (o.marcas || []).map(m => `<path class="cv-mk" d="${MARCAS[m]}"/>`).join('') : '';
    return `<svg class="cavalo ${o.pel ? 'pel p-' + o.pel : ''} ${o.cls || ''}" viewBox="${o.cotas ? '30 172 300 262' : '34 180 236 222'}" fill="none" aria-hidden="true">
      ${o.chao !== false ? '<path pathLength="1" class="cv-chao" d="M30,398H300"/>' : ''}
      ${p(D_CORPO, 'cv-corpo')}${mk}
      ${DET.musc.map(x => p(curva(x, false), 'cv-musc')).join('')}${DET.coroa.map(x => p(curva(x, false), 'cv-coroa')).join('')}
      ${DET.crina.map(x => p(curva(x, false), 'cv-crina')).join('')}
      <ellipse class="cv-olho" cx="240" cy="218" rx="2.3" ry="1.5"/><path pathLength="1" class="cv-musc" d="M257,254q2,-2.6 3.2,0"/>
      ${cot}</svg>`;
  }
  /* Posição de um ponto do haras isométrico em % da ilustração (para rótulos em HTML) */
  const isoPos = (x, y, z = 0) => { const v = Iso.vb(), p = Iso.P(x, y, z); return [((p[0] - v[0]) / v[2] * 100).toFixed(2), ((p[1] - v[1]) / v[3] * 100).toFixed(2)]; };
  const isoPin = (t, sub, pt, cls = '') => { const [l, tp] = isoPos(...pt); return `<div class="pin ${cls}" style="left:${l}%;top:${tp}%"><span><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span><i></i></div>`; };
  /* Resenha: o desenho na cor da pelagem, com as marcas brancas do animal */
  const resenha = (id, cls = '') => { const c = D.cav(id); return cavalo({ pel: pel(id), marcas: c.marcas || [], cls: 'resenha ' + cls, chao: false }); };
  const qtd = (v, un) => D.qu(v, un);

  /* ---------- gráficos SVG ---------- */
  const niceMax = v => { const m = 10 ** Math.floor(Math.log10(v)); const n = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(x => x * m >= v); return n * m; };

  /* Colunas empilhadas ou agrupadas. series: [{name, vals, cls}] */
  function columns(o) {
    const W = o.w, H = o.h, L = o.left || 56, B = 30, T = 14, ih = H - B - T, iw = W - L - 6;
    const stacked = !!o.stacked;
    const tops = o.labels.map((_, i) => stacked ? o.series.reduce((a, s) => a + s.vals[i], 0) : Math.max(...o.series.map(s => s.vals[i])));
    const max = o.max || niceMax(Math.max(...tops));
    const g = iw / o.labels.length, n = stacked ? 1 : o.series.length, bw = Math.min(o.bw || 44, (g - 18) / n - 3);
    const fmt = o.fmt || num, tipf = o.tip || (v => fmt(v));
    let s = `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img">`;
    [0, .5, 1].forEach(k => { const yy = T + ih - ih * k; s += `<line class="gl" x1="${L}" x2="${W}" y1="${yy}" y2="${yy}"/><text class="ax" x="${L - 10}" y="${yy + 5}" text-anchor="end">${k ? fmt(max * k) : '0'}</text>`; });
    o.labels.forEach((m, i) => {
      const cx = L + g * i + g / 2, tot = n * bw + (n - 1) * 3;
      s += `<text class="ax ${o.hl === i ? 'hl' : ''}" x="${cx}" y="${H - 7}" text-anchor="middle">${m}</text>`;
      let acc = 0;
      o.series.forEach((se, k) => {
        const v = se.vals[i], h = Math.max(1, v / max * ih);
        const x = stacked ? cx - bw / 2 : cx - tot / 2 + k * (bw + 3);
        const y0 = T + ih - (stacked ? acc / max * ih : 0), yy = y0 - h;
        const r = !stacked || k === o.series.length - 1 ? 3 : 0;
        s += `<path class="bar ${se.cls} b${i}" d="M${x},${y0}V${yy + r}q0,-${r} ${r},-${r}H${x + bw - r}q${r},0 ${r},${r}V${y0}Z"/>`;
        acc += v;
      });
      s += `<rect class="hit" x="${cx - g / 2}" y="${T}" width="${g}" height="${ih}" data-tip="<b>${o.tipTitle ? o.tipTitle(i) : m}</b><br>${o.series.map(se => `${se.name}: ${tipf(se.vals[i])}`).join('<br>')}${stacked && o.series.length > 1 ? `<br>Total: ${tipf(tops[i])}` : ''}"/>`;
    });
    return s + `<line class="bl" x1="${L}" x2="${W}" y1="${T + ih}" y2="${T + ih}"/></svg>`;
  }

  /* Linha com área. vals em uma série; opcional segunda série tracejada */
  function line(o) {
    const W = o.w, H = o.h, L = o.left || 56, B = 30, T = 16, ih = H - B - T, iw = W - L - 26;
    const all = [...o.vals, ...(o.vals2 || [])];
    const max = o.max || niceMax(Math.max(...all)), min = o.min || 0;
    const x = i => L + 12 + iw * i / (o.vals.length - 1), y = v => T + ih - (v - min) / (max - min) * ih;
    const fmt = o.fmt || num;
    let s = `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img">`;
    [0, .5, 1].forEach(k => { const v = min + (max - min) * k, yy = y(v); s += `<line class="gl" x1="${L}" x2="${W}" y1="${yy}" y2="${yy}"/><text class="ax" x="${L - 10}" y="${yy + 5}" text-anchor="end">${fmt(v)}</text>`; });
    o.labels.forEach((m, i) => { s += `<text class="ax" x="${x(i)}" y="${H - 7}" text-anchor="middle">${m}</text>`; });
    const d = vs => vs.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
    s += `<path class="ar" d="${d(o.vals)}L${x(o.vals.length - 1)},${T + ih}L${x(0)},${T + ih}Z"/>`;
    if (o.vals2) s += `<path class="ln2" pathLength="1" d="${d(o.vals2)}"/>`;
    s += `<path class="ln" pathLength="1" d="${d(o.vals)}"/>`;
    o.vals.forEach((v, i) => {
      s += `<circle class="pt" cx="${x(i)}" cy="${y(v)}" r="5"/><rect class="hit" x="${x(i) - iw / o.vals.length / 2}" y="${T}" width="${iw / o.vals.length}" height="${ih}" data-tip="${o.tip ? o.tip(i) : `<b>${o.labels[i]}</b><br>${fmt(v)}`}"/>`;
    });
    return s + '</svg>';
  }

  /* Rosca: parts [{name, v, cls}] */
  function donut(o) {
    const R = o.r || 70, w = o.sw || 22, C = 2 * Math.PI * R, tot = o.parts.reduce((a, p) => a + p.v, 0);
    let acc = 0, s = `<svg class="ch donut" viewBox="0 0 ${R * 2 + w + 4} ${R * 2 + w + 4}"><g transform="translate(${R + w / 2 + 2},${R + w / 2 + 2}) rotate(-90)">`;
    s += `<circle r="${R}" fill="none" class="dn-bg" stroke-width="${w}"/>`;
    o.parts.forEach(p => {
      const len = p.v / tot * C;
      s += `<circle r="${R}" fill="none" class="dn ${p.cls}" stroke-width="${w}" stroke-dasharray="${len - 2} ${C}" stroke-dashoffset="${-acc}" data-tip="<b>${p.name}</b><br>${o.fmt ? o.fmt(p.v) : num(p.v)} · ${pct(p.v / tot)}"/>`;
      acc += len;
    });
    return s + '</g></svg>';
  }

  /* Barras horizontais em HTML: rows [[rótulo, valor, extra]] */
  const hbars = (rows, o = {}) => {
    const max = o.max || Math.max(...rows.map(r => r[1]));
    return `<div class="hb">${rows.map((r, i) => `<div class="hb-r ${o.cls ? o.cls(r, i) : ''}" data-tip="<b>${r[0]}</b><br>${o.tip ? o.tip(r) : (o.fmt || num)(r[1])}"><span class="hb-l">${r[0]}</span><span class="hb-t"><i style="width:${(r[1] / max * 100).toFixed(1)}%"></i></span><b class="hb-v">${(o.fmt || num)(r[1])}</b>${r[2] !== undefined ? `<small>${r[2]}</small>` : ''}</div>`).join('')}</div>`;
  };

  /* Medidor de uso: barra fina com marcador do limite */
  const meter = (v, cls = '') => `<span class="meter ${cls} ${v >= 1 ? 'over' : v >= .85 ? 'near' : ''}"><i style="width:${Math.min(100, v * 100).toFixed(1)}%"></i></span>`;

  /* ---------- celular ---------- */
  const phone = (inner, cls = '') => `<div class="phone ${cls}"><div class="ph-notch"></div><div class="ph-s">${inner}</div></div>`;

  /* ---------- WhatsApp ---------- */
  const tick = '<svg class="wa-tick" viewBox="0 0 18 11"><path d="M1 6l3 3 6-7M7 9l1 1 7-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  /* Mensagem: *negrito* na primeira linha, quebras de linha preservadas. m.alerta destaca a ocorrência. */
  const waTxt = t => t.replace(/\*([^*]+)\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  function bubble(m) {
    const at = m.anexo ? `<div class="wa-att">${fa(m.anexo[0])}<span><b>${m.anexo[1]}</b><small>${m.anexo[2] || ''}</small></span></div>` : '';
    return `<div class="wa-m ${m.de} ${m.alerta ? 'alerta' : ''}">${m.gat ? `<span class="wa-gat">${m.de === 'out' ? fa('raio') : ''}${m.gat}</span>` : ''}${at}<p>${waTxt(m.txt)}</p><span class="wa-h">${m.hora}${m.de === 'out' ? tick : ''}</span></div>`;
  }

  /* ---------- confirmação animada (visto, X) ---------- */
  const feito = (id = 'feito') => `<div class="feito" id="${id}"><div class="feito-c"><svg viewBox="0 0 52 52"><circle class="circ" cx="26" cy="26" r="24" pathLength="1"/><path class="marca" d="M15 27 l7 7 l15 -15" pathLength="1"/></svg><b></b><span></span></div></div>`;
  function feitoIn(tl, root, t, titulo, texto, id = 'feito', dur = 1.4) {
    const f = q(root, '#' + id);
    flip(tl, t, on => { if (on) { q(f, 'b').textContent = titulo; q(f, 'span').textContent = texto || ''; } });
    tl.fromTo(f, { autoAlpha: 0 }, { autoAlpha: 1, duration: .18, immediateRender: false }, t);
    tl.fromTo(q(f, '.feito-c'), { scale: .9 }, { scale: 1, duration: .3, ease: 'back.out(2)', immediateRender: false }, t);
    tl.fromTo(q(f, '.circ'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .38, ease: 'power2.out', immediateRender: false }, t + .05);
    tl.fromTo(q(f, '.marca'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .26, ease: 'power2.out', immediateRender: false }, t + .32);
    tl.to(f, { autoAlpha: 0, duration: .2 }, t + dur);
    return t + dur + .2;
  }

  /* ---------- janela (modal) ---------- */
  const modal = (id, title, sub, body, foot, w) => `<div class="modal-bg" data-for="${id}"></div><div class="modal" id="${id}" ${w ? `style="width:${w}px;margin-left:-${w / 2}px"` : ''}><div class="m-h"><div><h3>${title}</h3>${sub ? `<p class="m-sub">${sub}</p>` : ''}</div><span class="m-x">${fa('x')}</span></div><div class="m-b">${body}</div><div class="m-f">${foot}</div></div>`;
  function modalIn(tl, root, id, t) {
    tl.to(q(root, `.modal-bg[data-for=${id}]`), { autoAlpha: 1, duration: .22 }, t);
    tl.fromTo(q(root, '#' + id), { autoAlpha: 0, yPercent: -50, y: 24 }, { autoAlpha: 1, yPercent: -50, y: 0, duration: .38, ease: 'power3.out' }, t + .04);
  }
  function modalOut(tl, root, id, t) {
    tl.to([q(root, `.modal-bg[data-for=${id}]`), q(root, '#' + id)], { autoAlpha: 0, duration: .2 }, t);
  }
  const field = (label, val, cls = '', id = '') => `<div class="field ${cls}"><label>${label}</label><div ${id ? `id="${id}"` : ''}>${val}</div></div>`;

  /* ---------- animação ---------- */
  /* Revelação "pixel drift" do kit TSA: cada letra nasce desfocada e assenta no lugar */
  function splitLetters(el) {
    if (el.dataset.split) return qa(el, '.ch-l');
    el.dataset.split = 1;
    const walk = n => Array.from(n.childNodes).forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
          const wd = document.createElement('span'); wd.className = 'ch-w';
          w.split('').forEach(ch => { const s = document.createElement('span'); s.className = 'ch-l'; s.textContent = ch; wd.appendChild(s); });
          f.appendChild(wd);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1) walk(c);
    });
    walk(el);
    return qa(el, '.ch-l');
  }
  let seed = 7;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  function drift(tl, el, t, st = .022) {
    const L = splitLetters(el);
    L.forEach((l, i) => {
      tl.fromTo(l, { opacity: 0, x: (rnd() - .5) * 28, y: -4 - rnd() * 10, filter: 'blur(6px)' }, { opacity: 1, x: 0, y: 0, filter: 'blur(0px)', duration: .5, ease: 'power3.out' }, t + i * st);
    });
    return t + L.length * st + .5;
  }

  function railIn(tl, root, t = .15) {
    const k = qa(root, '.kicker'), h = q(root, 'h2.t'), s = qa(root, 'p.sub');
    tl.fromTo(k, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: .5, ease: 'power3.out' }, t);
    if (h) drift(tl, h, t + .08, Math.min(.022, .9 / h.textContent.length));
    if (s.length) tl.fromTo(s, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, t + .55);
    const b = qa(root, '.beats li');
    if (b.length) tl.fromTo(b, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: .4, stagger: .06, ease: 'power2.out' }, t + .6);
    const f = q(root, '.fit-in');
    if (f) tl.fromTo(f, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .85, ease: 'power4.out' }, t + .3);
  }

  /* Alterna um estado de forma reversível: funciona ao avançar, voltar e saltar. */
  function flip(tl, t, apply) {
    const o = { v: 0 };
    tl.to(o, { v: 1, duration: .001, ease: 'none', onUpdate() { apply(o.v >= 1); } }, t);
  }
  const text = (tl, el, a, b, t) => flip(tl, t, on => { el.textContent = on ? b : a; });
  const html = (tl, el, a, b, t) => flip(tl, t, on => { el.innerHTML = on ? b : a; });
  const cls = (tl, el, c, t, off) => flip(tl, t, on => [].concat(el).forEach(e => e.classList.toggle(c, off ? !on : on)));
  /* Troca o selo de situação de forma reversível */
  const status = (tl, el, a, b, t) => flip(tl, t, on => { const s = on ? b : a; el.className = 'tag ' + (D.STATUS_CLS[s] || 'neu'); el.textContent = s; });

  function beat(tl, root, i, t) {
    const li = qa(root, '.beats li');
    flip(tl, t, on => li.forEach((e, n) => {
      if (n === i) e.classList.toggle('on', on);
      if (n === i - 1) e.classList.toggle('on', !on);
    }));
  }
  /* Abre uma etapa: rótulo e destaque na lista lateral */
  function step(tl, root, i, t) {
    if (i > 0) tl.addLabel('e' + i, t);
    beat(tl, root, i, t);
  }

  function type(tl, el, str, t, cps = 34) {
    const o = { n: 0 }, d = str.length / cps;
    tl.to(o, { n: str.length, duration: d, ease: 'none', onUpdate() { el.textContent = str.slice(0, Math.round(o.n)); } }, t);
    return t + d;
  }

  function count(tl, el, to, t, d = 1.2, fmt = num, from = 0) {
    const o = { v: from };
    el.textContent = fmt(from);
    tl.to(o, { v: to, duration: d, ease: 'power3.out', onUpdate() { el.textContent = fmt(o.v); } }, t);
  }

  /* Linha que chega: entra com um destaque azul que esmaece */
  function arrive(tl, el, t) {
    if (typeof el === 'function') {
      tl.call(() => { const e = el(); if (e && tl.progress() < .999) gsap.fromTo(e, { opacity: 0, backgroundColor: 'rgba(142,94,51,.18)' }, { opacity: 1, backgroundColor: 'rgba(142,94,51,0)', duration: 1.3 }); }, null, t);
      return;
    }
    tl.set(el, { display: '' }, t);
    tl.fromTo(el, { opacity: 0, backgroundColor: 'rgba(142,94,51,.16)' }, { opacity: 1, backgroundColor: 'rgba(142,94,51,0)', duration: 1.3, immediateRender: false }, t + .01);
  }

  /* Cursor demonstrativo: posições relativas a .a-main */
  function cursor(root, hostSel) {
    const c = q(root, '.cursor'), r = q(root, '.ripple'), host = hostSel ? q(root, hostSel) : c.parentElement;
    const at = sel => {
      const el = typeof sel === 'string' ? q(root, sel) : sel;
      const a = host.getBoundingClientRect(), b = el.getBoundingClientRect();
      const k = a.width / host.offsetWidth || 1;
      return [(b.left - a.left + b.width / 2) / k, (b.top - a.top + b.height / 2) / k];
    };
    return {
      at,
      show(tl, t, x = 900, y = 560) { tl.set(c, { x, y }, t - .01); tl.to(c, { opacity: 1, duration: .25 }, t); },
      hide(tl, t) { tl.to(c, { opacity: 0, duration: .2 }, t); },
      move(tl, sel, t, d = .6) { const p = Array.isArray(sel) ? sel : at(sel); tl.to(c, { x: p[0], y: p[1], duration: d, ease: 'power2.inOut' }, t); return p; },
      click(tl, sel, t) {
        const p = Array.isArray(sel) ? sel : at(sel);
        tl.fromTo(c, { scale: 1 }, { scale: .86, duration: .09, yoyo: true, repeat: 1, ease: 'power1.inOut', immediateRender: false }, t);
        tl.fromTo(r, { x: p[0], y: p[1], opacity: .55, scale: .3 }, { x: p[0], y: p[1], opacity: 0, scale: 1.4, duration: .45, ease: 'power2.out', immediateRender: false }, t);
      },
      /* Move e clica; devolve o instante seguinte */
      go(tl, sel, t, d = .6) { this.move(tl, sel, t, d); this.click(tl, sel, t + d); return t + d + .2; }
    };
  }

  /* Ajusta telas de tamanho fixo à área disponível */
  function fit(root) {
    qa(root, '.fit').forEach(f => {
      const box = f.parentElement, w = +f.dataset.w, h = +f.dataset.h;
      const s = Math.min(box.clientWidth / w, box.clientHeight / h, +f.dataset.max || 1.12);
      f.style.width = w + 'px'; f.style.height = h + 'px';
      f.style.transform = `translate(${-w * s / 2}px,${-h * s / 2}px) scale(${s})`;
      f.style.setProperty('--s', s);
    });
  }
  /* .fit recebe a escala; .fit-in é o que anima */
  const fitWrap = (w, h, inner, max) => `<div class="fit" data-w="${w}" data-h="${h}" ${max ? `data-max="${max}"` : ''}><div class="fit-in">${inner}</div></div>`;

  /* Liga uma interação que só responde depois da animação da cena */
  function live(tl, root, sel, fn, ev = 'click') {
    qa(root, sel).forEach((e, i) => {
      e.setAttribute('data-live', '');
      e.addEventListener(ev, x => { if (tl.progress() >= .999) fn(e, i, x); });
    });
  }
  /* Pequena confirmação para as interações ao vivo (fora da linha do tempo) */
  function flash(root, titulo, texto, id = 'feito') {
    const f = q(root, '#' + id);
    if (!f) return;
    q(f, 'b').textContent = titulo; q(f, 'span').textContent = texto || '';
    gsap.killTweensOf([f, q(f, '.circ'), q(f, '.marca')]);
    gsap.set(f, { autoAlpha: 1 });
    gsap.fromTo(q(f, '.circ'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .38, ease: 'power2.out' });
    gsap.fromTo(q(f, '.marca'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .26, delay: .28, ease: 'power2.out' });
    gsap.to(f, { autoAlpha: 0, duration: .2, delay: 1.3 });
  }

  return { cursorHtml, marca, q, qa, brl, brl0, mil, num, dec, pct, kg, qtd, I, fa, wa, app, navHtml, head, beats, tag, avatar, pessoa,  ava, foto, pel, cavalo, resenha, isoPos, isoPin, SPOTS, waTxt, columns, line, donut, hbars, meter, phone, bubble, feito, feitoIn, modal, modalIn, modalOut, field, drift, splitLetters, railIn, flip, text, html, cls, status, beat, step, type, count, arrive, cursor, fit, fitWrap, live, flash };
})();
