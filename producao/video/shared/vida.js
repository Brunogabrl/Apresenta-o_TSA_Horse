/* Vida do haras nos filmes: câmera por quadros-chave sobre o mundo isométrico, cavalos e tratador andando.
   Tudo é função do tempo t (o HyperFrames renderiza quadros fora de ordem). */
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const smooth = x => { x = clamp01(x); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;

/* o mundo ocupa, no fim, a mesma caixa da cena da apresentação: left, top, largura */
export function montar(cam, caixa, movers) {
  const vb = Iso.vb(), [L, T, Wd] = caixa, Hd = Wd * vb[3] / vb[2];
  const fixos = { safira: [28, 8, 'tord', 'x'], p3a: [55, 10, 'cast', 'y'] };
  const extra = movers.map(m => `<g id="mv-${m.id}">${m.tipo === 'pessoa' ? Iso.pessoa(m.rota[0][1], m.rota[0][2], m.cor) : Iso.cavalo(m.rota[0][1], m.rota[0][2], m.pel, m.dir, m.k || 1)}</g>`).join('');
  cam.innerHTML = `<svg viewBox="${vb.join(' ')}" style="left:${L}px;top:${T}px;width:${Wd}px;height:${Hd}px">${Iso.mundo({ fixos, pessoas: [[60, 35.5, '#8B735E']], extra })}</svg>`;
  /* posição no palco (sem câmera) de um ponto do mundo */
  const pos = (x, y, z = 0) => { const p = Iso.P(x, y, z); return [L + (p[0] - vb[0]) / vb[2] * Wd, T + (p[1] - vb[1]) / vb[3] * Hd]; };
  const els = movers.map(m => cam.querySelector('#mv-' + m.id));
  /* rota: [[t, x, y], ...] */
  const mover = t => movers.forEach((m, i) => {
    const r = m.rota; let j = 0; while (j < r.length - 2 && t > r[j + 1][0]) j++;
    const a = r[j], b = r[j + 1], k = clamp01((t - a[0]) / (b[0] - a[0]));
    const x = lerp(a[1], b[1], k), y = lerp(a[2], b[2], k), p0 = Iso.P(r[0][1], r[0][2]), p = Iso.P(x, y);
    const anda = k > 0 && k < 1 ? Math.abs(Math.sin(t * (m.passo || 9))) * -1.2 : 0;
    els[i].setAttribute('transform', `translate(${(p[0] - p0[0]).toFixed(2)},${(p[1] - p0[1] + anda).toFixed(2)})`);
  });
  return { pos, mover };
}

/* câmera: quadros-chave [t, escala, alvo no palco [x, y] ou null (sem câmera)] */
export function camera(keys, pos) {
  const tr = k => k[2] ? [960 - k[1] * k[2][0], 540 - k[1] * k[2][1]] : [0, 0];
  return t => {
    let j = 0; while (j < keys.length - 2 && t > keys[j + 1][0]) j++;
    const a = keys[j], b = keys[j + 1], k = smooth((t - a[0]) / (b[0] - a[0]));
    const s = lerp(a[1], b[1], k), A = tr(a), B = tr(b);
    return { s, x: lerp(A[0], B[0], k), y: lerp(A[1], B[1], k), na: p => [lerp(A[0], B[0], k) + s * p[0], lerp(A[1], B[1], k) + s * p[1]] };
  };
}
