/* Haras isométrico gerado por código (SVG). Usado na tela inicial, nas cenas 01, 03 e 16 e nos filmes
   (producao/video/shared copia este arquivo). Composição conceitual: não representa a propriedade do cliente.
   Unidade: 1 = 1 metro. x cresce para a direita e para baixo, y para a esquerda e para baixo, z para cima. */
(function (root) {
  'use strict';
  const U = 11, C = .866, S = .5;
  const P = (x, y, z = 0) => [(x - y) * C * U, (x + y) * S * U - z * U];
  const pts = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const poly = (a, fill, extra = '') => `<polygon points="${pts(a)}" fill="${fill}" ${extra}/>`;
  const line = (a, b, col, w = 1, extra = '') => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;

  const PAL = {
    chao: '#EEE8DE', chaoB: '#E5DDD0', terra: '#E0D3BF', terraB: '#D4C4AC', pasto: '#DEE2C9', pastoB: '#D2D8B9',
    paredeL: '#FBF8F3', paredeR: '#ECE4D7', telhaA: '#B4836A', telhaB: '#9B6C55', telhaR: '#8A5D48', linha: '#D6CBBB',
    madeira: '#7A5A43', madeiraB: '#5E4332', cerca: '#9A8068', poste: '#7E6550', sombra: 'rgba(56,41,31,.10)',
    arvore: '#C8D1AD', arvoreB: '#AFBC91', tronco: '#8B735E', agua: '#C5D6D4', feno: '#D8B978', fenoB: '#C3A05E', fenoT: '#E6CC92',
    vidro: '#5E4A3C', marca: '#65452F', areia: '#E9DCC4'
  };
  const PEL = { baio: ['#B58A4E', '#9C7440', '#C9A16A', '#2E2724'], preto: ['#2E2724', '#211B18', '#463C37', '#141010'], tord: ['#B9B5AF', '#9F9A94', '#D2CEC8', '#77716B'],
    alaz: ['#A4552E', '#8A4424', '#BC6E45', '#7E3B1E'], cast: ['#5E3B22', '#4A2E1A', '#77502F', '#211612'], palo: ['#D7B56E', '#BE9A55', '#E6CA8D', '#F1E6C8'] };

  function shade(hex, k) {
    const n = parseInt(hex.slice(1), 16), f = c => Math.max(0, Math.min(255, Math.round(c + (k > 0 ? (255 - c) * k : c * k))));
    return '#' + [f(n >> 16 & 255), f(n >> 8 & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
  }
  const st = `stroke="${PAL.linha}" stroke-width=".7" stroke-linejoin="round"`;
  function box(x, y, z, w, d, h, o = {}) {
    const top = o.top || PAL.paredeL, l = o.l || PAL.paredeL, r = o.r || PAL.paredeR, s = o.noStroke ? '' : st;
    return poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], l, s) +
      poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], r, s) +
      poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], top, s);
  }
  const onL = (x, yF, z, w, h, fill, extra = '') => poly([P(x, yF, z), P(x + w, yF, z), P(x + w, yF, z + h), P(x, yF, z + h)], fill, extra);
  const onR = (xF, y, z, d, h, fill, extra = '') => poly([P(xF, y, z), P(xF, y + d, z), P(xF, y + d, z + h), P(xF, y, z + h)], fill, extra);
  const flat = (x, y, w, d, fill, extra = '') => poly([P(x, y), P(x + w, y), P(x + w, y + d), P(x, y + d)], fill, extra);
  function sombra(x, y, w, d, h) { const k = Math.min(h * .6, 6); return poly([P(x + w, y), P(x + w + k, y + k * .3), P(x + w + k, y + d + k * .3), P(x + k, y + d + k * .3), P(x, y + d)], PAL.sombra); }

  /* telhado de duas águas com cumeeira ao longo de x */
  function telhado(x, y, w, d, h, r, beiral = .6) {
    const a = PAL.telhaA, b = PAL.telhaB;
    let s = poly([P(x - beiral, y - beiral, h), P(x + w + beiral, y - beiral, h), P(x + w + beiral, y + d / 2, h + r), P(x - beiral, y + d / 2, h + r)], b, st);
    s += poly([P(x + w, y, h), P(x + w, y + d, h), P(x + w, y + d / 2, h + r)], PAL.paredeR, st);
    s += poly([P(x - beiral, y + d + beiral, h), P(x + w + beiral, y + d + beiral, h), P(x + w + beiral, y + d / 2, h + r), P(x - beiral, y + d / 2, h + r)], a, st);
    const n = Math.floor(w / 1.6);
    for (let i = 1; i < n; i++) s += line(P(x - beiral + i * (w + 2 * beiral) / n, y + d + beiral, h), P(x - beiral + i * (w + 2 * beiral) / n, y + d / 2, h + r), PAL.telhaR, .6, 'opacity=".5"');
    return s;
  }

  /* cavalo isométrico em blocos: dir 'x' (de lado, cabeça para +x) ou 'y' (cabeça para +y).
     Peças: 4 pernas, tronco, pescoço em dois degraus inclinados, cabeça longa com focinho, crina e cauda. */
  function cavalo(x, y, pel = 'baio', dir = 'x', k = 1) {
    const [c, cd, cl, crina] = PEL[pel] || PEL.baio, o = { l: c, r: cd, top: cl, noStroke: true }, cr = { l: crina, r: crina, top: crina, noStroke: true };
    const L = 2.3 * k, W = .62 * k, H = .78 * k, zc = .92 * k, lg = .18 * k;
    /* b(a, lat, z, comp, larg, alt): a = ao longo do corpo, lat = de lado, independe da direção */
    const b = (a, lat, z, comp, larg, alt, oo = o) => dir === 'x' ? box(x + a, y + lat, z, comp, larg, alt, oo) : box(x + lat, y + a, z, larg, comp, alt, oo);
    const sh = dir === 'x' ? [P(x - .2, y + .3), P(x + L + 1.2, y + .3), P(x + L + 1.5, y + W + .6), P(x, y + W + .6)] : [P(x + .3, y - .2), P(x + W + .6, y), P(x + W + .6, y + L + 1.5), P(x + .3, y + L + 1.2)];
    let s = `<g class="iso-cav">` + poly(sh, PAL.sombra);
    [[.12, W - lg], [L - .36, W - lg]].forEach(([a, l]) => { s += b(a, l, 0, lg, lg, zc, { l: cd, r: shade(cd, -.2), top: cd, noStroke: true }); });
    s += b(-.12, W / 2 - .08, zc - .45, .16, .16, .75, cr);
    s += b(0, 0, zc, L, W, H);
    [[.12, 0], [L - .36, 0]].forEach(([a, l]) => { s += b(a, l, 0, lg, lg, zc, { l: c, r: cd, top: c, noStroke: true }); });
    s += b(L - .55, .07, zc + H - .15, .62, W - .14, .5);
    s += b(L - .25, .09, zc + H + .25, .55, W - .18, .5);
    s += b(L - .55, W / 2 - .07, zc + H + .25, .36, .14, .22, cr) + b(L - .3, W / 2 - .07, zc + H + .72, .34, .14, .14, cr);
    s += b(L + .1, .1, zc + H + .52, .72, W - .2, .34);
    s += b(L + .7, .12, zc + H + .38, .34, W - .24, .3, { l: cl, r: c, top: cl, noStroke: true });
    s += b(L + .05, .12, zc + H + .84, .1, .1, .16, { l: cd, r: cd, top: cd, noStroke: true });
    return s + '</g>';
  }
  function pessoa(x, y, cor = PAL.marca) {
    const [bx, by] = P(x, y, 0);
    return `<g class="iso-pes"><ellipse cx="${bx + 2}" cy="${by + 1}" rx="5" ry="2.2" fill="${PAL.sombra}"/><rect x="${bx - 2.6}" y="${by - 15}" width="5.2" height="9" rx="2" fill="${cor}"/><rect x="${bx - 2.2}" y="${by - 7}" width="1.8" height="7" fill="#4A3A2E"/><rect x="${bx + .4}" y="${by - 7}" width="1.8" height="7" fill="#4A3A2E"/><circle cx="${bx}" cy="${by - 18}" r="3" fill="#E8C9A8"/><path d="M${bx - 4},${by - 19.5}h8l-1.2,-2.6h-5.6z" fill="#C9A16A"/></g>`;
  }
  function arvore(x, y, s = 1) {
    const [bx, by] = P(x, y, 0);
    return `<g><ellipse cx="${bx + 4 * s}" cy="${by + 1}" rx="${10 * s}" ry="${4 * s}" fill="${PAL.sombra}"/><rect x="${bx - 1.3}" y="${by - 12 * s}" width="2.6" height="${12 * s}" fill="${PAL.tronco}"/><circle cx="${bx}" cy="${by - 17 * s}" r="${9 * s}" fill="${PAL.arvore}"/><circle cx="${bx + 3 * s}" cy="${by - 14 * s}" r="${6 * s}" fill="${PAL.arvoreB}"/></g>`;
  }
  /* cerca: postes e duas réguas ao longo de um segmento no chão */
  function cerca(a, b, n) {
    let s = '';
    [.55, 1.05].forEach(z => { s += line(P(a[0], a[1], z), P(b[0], b[1], z), PAL.cerca, 1.1); });
    for (let i = 0; i <= n; i++) { const t = i / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; s += line(P(x, y, 0), P(x, y, 1.25), PAL.poste, 1.6); }
    return s;
  }
  function piquete(x, y, w, d, o = {}) {
    const fill = o.fill || PAL.pasto;
    let s = `<g class="iso-piq" data-id="${o.id || ''}">` + flat(x, y, w, d, fill, `stroke="${PAL.pastoB}" stroke-width=".8"`);
    for (let i = 0; i < (o.tufos || 14); i++) { const r = Math.sin(i * 12.9898 + x) * 43758.5453, fx = r - Math.floor(r), r2 = Math.sin(i * 78.233 + y) * 12543.12, fy = r2 - Math.floor(r2); const p = P(x + 1 + fx * (w - 2), y + 1 + fy * (d - 2)); s += `<path d="M${p[0] - 2},${p[1]}q2,-4 2,-4q0,0 2,4" stroke="${PAL.pastoB}" stroke-width="1" fill="none"/>`; }
    s += cerca([x, y], [x + w, y], Math.round(w / 3)) + cerca([x, y], [x, y + d], Math.round(d / 3));
    s += o.dentro || '';
    s += cerca([x, y + d], [x + w, y + d], Math.round(w / 3)) + cerca([x + w, y], [x + w, y + d], Math.round(d / 3));
    return s + '</g>';
  }
  /* cocheira: baias no lado frontal (face y + d), meia porta com o cavalo olhando para fora */
  function cocheira(x, y, w, d, h, baias) {
    let s = `<g class="iso-coch">` + sombra(x, y, w, d, h + 3) + box(x, y, 0, w, d, h);
    const n = baias.length, bw = w / n;
    baias.forEach((b, i) => {
      const bx = x + i * bw + bw * .2, dw = bw * .6;
      s += onL(bx, y + d, 0, dw, 2.2, PAL.madeira) + onL(bx, y + d, 1.25, dw, .08, PAL.madeiraB);
      s += onL(bx, y + d, 2.2, dw, .9, b ? '#3A2C22' : '#4E3D31');
      if (b) { const [c] = PEL[b] || PEL.baio; s += onL(bx + dw * .3, y + d, 2.0, dw * .42, .9, c) + onL(bx + dw * .38, y + d, 2.75, dw * .26, .35, shade(c, .15)); }
    });
    s += onL(x, y + d, h - .5, w, .25, PAL.marca) + onR(x + w, y, h - .5, d, .25, PAL.marca);
    s += onR(x + w, y + d * .3, 0, d * .4, 2.8, PAL.madeira);
    return s + telhado(x, y, w, d, h, 2.6) + '</g>';
  }
  function galpao(x, y, w, d, h) {
    let s = `<g class="iso-galp">` + sombra(x, y, w, d, h + 2) + box(x, y, 0, w, d, h, { l: PAL.paredeL });
    s += onL(x + 1, y + d, 0, w - 2, h - .8, '#5C4637');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) s += box(x + 1.6 + i * 2.6, y + d - 1.6, j * 1.1, 2.4, 1.3, 1.05, { l: PAL.feno, r: PAL.fenoB, top: PAL.fenoT, noStroke: true });
    s += box(x + 2.9, y + d - 1.6, 2.2, 2.4, 1.3, 1.05, { l: PAL.feno, r: PAL.fenoB, top: PAL.fenoT, noStroke: true });
    return s + telhado(x, y, w, d, h, 2.2) + '</g>';
  }
  function sede(x, y, w, d, h) {
    let s = `<g class="iso-sede">` + sombra(x, y, w, d, h + 2.5) + box(x, y, 0, w, d, h);
    for (let i = 0; i < 3; i++) s += onL(x + 1.2 + i * 3, y + d, 1.2, 1.6, 1.3, PAL.vidro);
    s += onL(x + w - 2.4, y + d, 0, 1.4, 2.5, PAL.madeira);
    for (let i = 0; i < 2; i++) s += onR(x + w, y + 1.4 + i * 3.6, 1.2, 1.8, 1.3, PAL.vidro);
    s += box(x - .2, y + d, 0, w + .4, 2, .2, { l: PAL.chaoB, r: PAL.chaoB, top: PAL.areia, noStroke: true });
    return s + telhado(x, y, w, d, h, 2.4, .8) + '</g>';
  }
  function redondel(cx, cy, r) {
    const [x, y] = P(cx, cy), rx = r * U * C * 1.414, ry = r * U * S * 1.414;
    let s = `<g class="iso-red"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${PAL.areia}" stroke="${PAL.terraB}"/>`;
    [.55, 1.05].forEach(z => { s += `<ellipse cx="${x}" cy="${y - z * U}" rx="${rx}" ry="${ry}" fill="none" stroke="${PAL.cerca}" stroke-width="1.1"/>`; });
    for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, px = x + Math.cos(a) * rx, py = y + Math.sin(a) * ry; s += line([px, py], [px, py - 1.25 * U], PAL.poste, 1.5); }
    return s + '</g>';
  }
  /* caminhonete de entrega de ração, voltada para +x */
  function caminhonete(x, y) {
    let s = poly([P(x, y + 2.3), P(x + 5.6, y + 2.3), P(x + 6, y + 2.9), P(x + .4, y + 2.9)], PAL.sombra);
    s += box(x, y, .45, 3.4, 2, .9, { l: '#EDE5D8', r: '#DCD2C3', top: '#E4DACB', noStroke: true });
    for (let i = 0; i < 2; i++) s += box(x + .3 + i * 1.5, y + .3, 1.35, 1.3, 1.4, .7, { l: PAL.feno, r: PAL.fenoB, top: PAL.fenoT, noStroke: true });
    s += box(x + 3.4, y, .45, 1.9, 2, 1.6, { l: '#FBF8F3', r: '#E7DFD2', top: '#FBF8F3', noStroke: true });
    s += onL(x + 3.7, y + 2, 1.25, 1, .6, PAL.vidro) + onR(x + 5.3, y + .25, 1.25, 1.5, .6, PAL.vidro) + onL(x, y + 2, .75, 5.3, .16, PAL.marca);
    [[x + .9, y + 2], [x + 4.4, y + 2]].forEach(([a, b]) => { const c = P(a, b, .45); s += `<ellipse cx="${c[0]}" cy="${c[1]}" rx="4.6" ry="6" fill="#3A2E26" transform="rotate(-30 ${c[0]} ${c[1]})"/>`; });
    return s;
  }
  /* porteira na entrada, atravessando a estrada, com a placa da fazenda (face voltada para +x) */
  /* porteira na entrada, atravessando a estrada, com a placa da fazenda (face voltada para +x) */
  function porteira(x, y0, y1, logo, nome) {
    const pr = { l: PAL.madeiraB, r: PAL.madeira, top: PAL.madeira, noStroke: true };
    let s = `<g class="iso-port">` + box(x, y0 - .4, 0, .4, .4, 8.4, pr) + box(x, y1, 0, .4, .4, 8.4, pr);
    s += box(x - .05, y0 - .5, 5.0, .45, y1 - y0 + 1, 3.3, { l: '#5E4332', r: '#F7F2EA', top: '#6E5140', noStroke: true });
    s += box(x - .05, y0 - .5, 4.05, .45, y1 - y0 + 1, .75, { l: '#4A3628', r: '#65452F', top: '#5E4332', noStroke: true });
    const yc = (y0 + y1) / 2, xf = x + .4;
    if (logo) { const D = 3.0, k = D / 600, [X, Y] = P(xf, yc + D / 2, 8.15); s += `<image href="${logo}" width="600" height="600" transform="matrix(${(C * U * k).toFixed(5)},${(-S * U * k).toFixed(5)},0,${(U * k).toFixed(5)},${X.toFixed(2)},${Y.toFixed(2)})"/>`; }
    if (nome) { const [X, Y] = P(xf, y1 + .3, 4.25); s += `<g transform="matrix(${(C * U).toFixed(4)},${(-S * U).toFixed(4)},0,${U},${X.toFixed(2)},${Y.toFixed(2)})"><text x="${((y1 - y0 + .6) / 2).toFixed(2)}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size=".34" fill="#F2E6D4" letter-spacing=".04">${nome}</text></g>`; }
    s += box(x + .1, y0 - .3, 1.0, .15, y1 - y0 + .6, .16, pr) + box(x + .1, y0 - .3, 1.8, .15, y1 - y0 + .6, .16, pr);
    return s + '</g>';
  }
  function bebedouro(x, y) { return box(x, y, 0, 1.6, .7, .55, { l: '#B9C6C4', r: '#A4B3B1', top: PAL.agua, noStroke: true }); }

  /* O haras inteiro. o.cavalos: posições extras {id: [x, y, pel, dir]} sobrescrevem as padrão */
  const AREAS = {
    cocheira: [23, 46, 5], galpao: [50, 47, 6], sede: [68, 46, 6], piquetes: [26, 14, 1], redondel: [84, 60, 2],
    p1: [11, 15, 1], p2: [32, 15, 1], p3: [57, 15, 1], p4: [76, 15, 1]
  };
  function mundo(o = {}) {
    let s = '';
    s += poly([P(-6, -6), P(98, -6), P(98, 76), P(-6, 76)], PAL.chao) + poly([P(98, -6), P(98, 76), P(98, 76, -1.2), P(98, -6, -1.2)], PAL.chaoB) + poly([P(-6, 76), P(98, 76), P(98, 76, -1.2), P(-6, 76, -1.2)], '#F4EFE7');
    s += flat(-6, 33, 104, 4.5, PAL.terra) + flat(44, -6, 4, 39, PAL.terra) + flat(62, 37.5, 3.5, 4.5, PAL.terra) + flat(30, 37.5, 3.5, 2.5, PAL.terra);
    const cav = o.fixos || Object.assign({
      valente: [6, 18, 'alaz', 'x'], duque: [15, 8, 'alaz', 'y'],
      safira: [28, 8, 'tord', 'x'], estrela: [33, 19, 'alaz', 'x'], aurora: [37.5, 21.5, 'alaz', 'x', .7],
      p3a: [55, 10, 'cast', 'y']
    }, o.cavalos || {});
    const em = (x0, x1) => Object.values(cav).filter(c => c[0] >= x0 && c[0] < x1).map(c => cavalo(c[0], c[1], c[2], c[3], c[4] || 1)).join('');
    s += piquete(2, 2, 19, 27, { id: 'p1', dentro: em(2, 21) + bebedouro(16, 24) });
    s += piquete(23, 2, 19, 27, { id: 'p2', dentro: em(23, 42) + bebedouro(37, 4) });
    s += piquete(50, 2, 16, 27, { id: 'p3', dentro: em(50, 66) });
    s += piquete(68, 2, 22, 27, { id: 'p4', fill: '#E4E3CF', tufos: 24 });
    s += arvore(-2, 30, 1.1) + arvore(46.5, 4, .9) + arvore(93, 31, 1.2) + arvore(-3, 6, 1) + arvore(93, 8, .9);
    s += porteira(-1.5, 33.1, 37.4, o.logo === undefined ? root.ISO_LOGO : o.logo, o.nome === undefined ? (root.ISO_NOME || '') : o.nome);
    s += cocheira(4, 41, 30, 10, 4.2, ['palo', 'baio', 'cast', 'preto', null, 'cast', null, null]);
    s += galpao(44, 42, 12, 10, 5);
    s += sede(62, 42, 13, 9, 3.6);
    s += redondel(84, 60, 6.5);
    s += arvore(40, 60, 1.2) + arvore(58, 64, 1) + arvore(77, 70, 1.1) + arvore(-2, 66, 1.3) + arvore(20, 70, 1) + arvore(8, 58, .9) + arvore(28, 64, 1.1);
    s += caminhonete(46, 54.5);
    s += (o.pessoas || [[36, 36.2, PAL.marca], [60, 35.5, '#8B735E']]).map(p => pessoa(p[0], p[1], p[2])).join('');
    s += o.extra || '';
    return s;
  }
  /* Mini fazendas para a cena "outras fazendas": perfis diferentes no mesmo traço */
  function mini(tipo, o = {}) {
    let s = poly([P(0, 0), P(30, 0), P(30, 24), P(0, 24)], PAL.chao) + poly([P(30, 0), P(30, 24), P(30, 24, -.8), P(30, 0, -.8)], PAL.chaoB) + poly([P(0, 24), P(30, 24), P(30, 24, -.8), P(0, 24, -.8)], '#F4EFE7');
    s += flat(0, 11, 30, 2.4, PAL.terra);
    const T = {
      prosp: () => piquete(1, 1, 13, 9, { tufos: 8, dentro: cavalo(4, 4, 'baio', 'x') + cavalo(8, 6, 'alaz', 'x') }) + piquete(16, 1, 12, 9, { tufos: 8, dentro: cavalo(19, 4, 'tord', 'x') }) + porteira(-.5, 11.1, 13.3, o.logo, '') + cocheira(2, 15, 13, 6, 3.6, ['baio', 'cast', null, 'preto']) + galpao(17, 15, 5, 6, 4) + sede(23, 15, 6, 6, 3.2),
      haras: () => piquete(1, 1, 18, 9, { tufos: 10, dentro: cavalo(5, 3, 'cast', 'x') + cavalo(11, 6, 'baio', 'x') }) + redondel(25, 5.5, 3.4) + cocheira(2, 15, 18, 6, 3.6, ['palo', 'cast', 'baio', null, 'preto']) + sede(23, 15, 6, 6, 3.2),
      criatorio: () => piquete(1, 1, 9, 9, { tufos: 6, dentro: cavalo(3, 4, 'alaz', 'x') + cavalo(6.5, 6.5, 'alaz', 'x', .7) }) + piquete(11, 1, 9, 9, { tufos: 6, dentro: cavalo(13, 4, 'tord', 'x') }) + piquete(21, 1, 8, 9, { tufos: 6, dentro: cavalo(23, 5, 'cast', 'x', .7) }) + cocheira(3, 15, 10, 6, 3.4, ['alaz', null, 'tord']) + sede(19, 15, 7, 6, 3.2),
      treino: () => `<ellipse cx="${P(15, 5.5)[0]}" cy="${P(15, 5.5)[1]}" rx="${11 * U * C * 1.15}" ry="${11 * U * S * 1.15}" fill="${PAL.areia}" stroke="${PAL.terraB}"/>` + redondel(15, 5.5, 3) + cavalo(6, 4, 'preto', 'x') + cocheira(2, 15, 16, 6, 3.6, ['preto', 'cast', 'baio', 'alaz']) + galpao(21, 15, 7, 6, 4),
      hotel: () => piquete(1, 1, 28, 9, { tufos: 12, dentro: cavalo(5, 4, 'palo', 'x') + cavalo(14, 6, 'cast', 'x') + cavalo(22, 3, 'baio', 'x') }) + cocheira(1, 14.5, 13, 6, 3.6, ['palo', 'baio', 'cast', 'alaz']) + cocheira(16, 14.5, 13, 6, 3.6, ['tord', null, 'preto', 'baio'])
    };
    s += (T[tipo] || T.haras)();
    const a = P(0, 24), b = P(30, 0), c = P(0, 0, 9), d = P(30, 24, -.8);
    return `<svg class="iso mini" viewBox="${a[0] - 10} ${c[1] - 10} ${b[0] - a[0] + 20} ${d[1] - c[1] + 20}" aria-hidden="true">${s}</svg>`;
  }
  /* caixa da vista: a área desenhada em pixels (para o viewBox) */
  const vb = (pad = 30) => { const a = P(-6, 76), b = P(98, -6), c = P(-6, -6, 12), d = P(98, 76, -1.2); return [a[0] - pad, c[1] - pad, b[0] - a[0] + 2 * pad, d[1] - c[1] + 2 * pad]; };
  const svg = (o = {}) => { const v = o.vb || vb(); return `<svg class="iso ${o.cls || ''}" viewBox="${v.join(' ')}" aria-hidden="true">${mundo(o)}${o.depois || ''}</svg>`; };

  root.Iso = { U, P, PAL, PEL, box, cavalo, pessoa, mundo, svg, vb, AREAS, shade, poly, flat, cerca, mini };
})(typeof window !== 'undefined' ? window : globalThis);
