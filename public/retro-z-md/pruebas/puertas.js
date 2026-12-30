// Las puertas de las casas: cerradas, abiertas y rotas.
import { p, rs } from './base.js';
const K = '#12150a';
const HOJA = {
  marron: ['#c49560', '#a47743', '#7a5530', '#4e3019'],
  verde: ['#8fa04a', '#5f7330', '#3f5020', '#2a3616'],
  azul: ['#8fb0dd', '#5b82b8', '#35507a', '#22344f'],
  roja: ['#d0695c', '#a9443a', '#7d2f29', '#54201d'],
};
const COLOR_P = {
  1: ['verde', 'azul', 'marron'],
  2: ['verde', 'azul', 'roja'],
  3: ['marron', 'verde', 'roja', 'azul'],
  4: ['marron'],
  5: ['marron', 'verde', 'azul'],
};
/* x: borde de la casilla del hueco. y: arriba de la casilla. w: casillas. El dintel sigue la pared y la une de lado a lado */
const dintel = (g, x, y, w, M) => {
  const a = x - 4,
    W = w * 16 + 8;
  rs(g, K, [[a, y - 6, W, 7]]);
  rs(g, M.tapa[1], [[a - 1, y - 5, W + 2, 5]]);
  rs(g, M.tapa[0], [[a - 1, y - 5, W + 2, 1]]);
};
const postes = (g, x, y, w) => {
  const a = x - 4,
    b = x + w * 16 + 4;
  for (const q of [a, b - 3]) {
    rs(g, K, [[q, y, 3, 15]]);
    rs(g, '#7a5530', [[q + (q === a ? 0 : 1), y + 1, 2, 13]]);
    rs(g, '#a47743', [[q + (q === a ? 0 : 1), y + 1, 1, 13]]);
  }
};
/* hojas: 0 tablones, 1 paneles, 2 con cristal, 3 granero, 4 chapa */
const ESTILOS = ['tablones', 'paneles', 'cristal', 'granero', 'chapa'];
function hojaFrente(g, x, y, W, C, der, es = 'tablones') {
  const [c0, c1, c2, c3] = es === 'chapa' ? ['#d3d6c2', '#a9ad94', '#7d826c', '#565a49'] : C;
  rs(g, K, [[x, y, W, 15]]);
  rs(g, c1, [[x + 1, y + 1, W - 2, 13]]);
  rs(g, c0, [
    [x + 1, y + 1, W - 2, 1],
    [x + 1, y + 1, 1, 13],
  ]);
  rs(g, c2, [
    [x + W - 2, y + 2, 1, 12],
    [x + 1, y + 13, W - 2, 1],
  ]);
  if (es === 'tablones') {
    for (let i = 5; i < W - 4; i += 5) rs(g, c3, [[x + i, y + 2, 1, 11]]);
    rs(g, c3, [
      [x + 2, y + 4, W - 5, 1],
      [x + 2, y + 10, W - 5, 1],
    ]);
  }
  if (es === 'paneles') {
    const m = Math.floor(W / 2),
      w = m - 4;
    for (const q of [x + 3, x + W - 3 - w]) {
      rs(g, c2, [[q, y + 3, w, 9]]);
      rs(g, c3, [
        [q, y + 3, w, 1],
        [q, y + 3, 1, 9],
      ]);
      rs(g, c0, [[q + 1, y + 11, w - 1, 1]]);
    }
  }
  if (es === 'cristal') {
    const w = W - 10;
    rs(g, c3, [[x + 5, y + 3, w, 5]]);
    rs(g, '#35507a', [[x + 6, y + 4, w - 2, 3]]);
    rs(g, '#8fb0dd', [
      [x + 7, y + 4, 2, 1],
      [x + 6, y + 5, 2, 1],
    ]);
  }
  if (es === 'granero') {
    rs(g, c3, [[x + 2, y + 2, W - 4, 11]]);
    rs(g, c2, [[x + 3, y + 3, W - 6, 9]]);
    const n = W - 6;
    for (let i = 0; i < n; i++) rs(g, c0, [[x + 3 + i, y + 3 + Math.round((i * 7) / (n - 1)), 1, 2]]);
    rs(g, c1, [[x + 1, y + 6, 2, 2]]);
  }
  if (es === 'chapa') {
    for (let i = 3; i < W - 3; i += 3) rs(g, c2, [[x + i, y + 2, 1, 11]]);
    for (const [q, w] of [
      [2, 2],
      [W - 3, 2],
      [2, 12],
      [W - 3, 12],
    ])
      p(g, c3, x + q, y + w);
    rs(g, '#9a4d17', [
      [x + 3, y + 11, 3, 2],
      [x + W - 6, y + 2, 2, 2],
    ]);
  }
  const h = der ? x + 3 : x + W - 5;
  if (es === 'chapa') rs(g, '#363a30', [[h, y + 6, 2, 3]]);
  else rs(g, '#ffd08a', [[h, y + (es === 'cristal' ? 9 : 7), 2, 2]]);
}
/* detras: la hoja abierta, que va por debajo de quien pasa. delante: dintel y hoja cerrada */
function puerta(g, x, y, w, e, col, M, capa, sac = 0, es = 'tablones') {
  const C = es === 'chapa' ? ['#d3d6c2', '#a9ad94', '#7d826c', '#565a49'] : HOJA[col],
    a = x - 4,
    W = w * 16 + 8;
  if (capa === 0) {
    if (e === 'abierta')
      for (const q of w > 1 ? [a + 3, a + W - 7] : [a + 3]) {
        rs(g, K, [[q - 1, y - 14, 6, 27]]);
        rs(g, C[2], [[q, y - 13, 4, 25]]);
        rs(g, C[0], [[q, y - 13, 4, 3]]);
        rs(g, C[1], [[q, y - 10, 1, 22]]);
        rs(g, C[3], [[q + 3, y - 10, 1, 22]]);
        rs(g, '#ffd08a', [[q + 1, y - 7, 1, 2]]);
      }
    if (e === 'rota') {
      for (const [b, c, d, f] of [
        [4, 17, 8, 0],
        [14, 19, 6, 1],
        [9, 22, 5, 0],
        [1, 21, 3, 1],
      ]) {
        rs(g, K, [[x + b - 1, y + c - 1, d + 2, 4]]);
        rs(g, C[f ? 2 : 1], [[x + b, y + c, d, 2]]);
        rs(g, C[0], [[x + b, y + c, d - 1, 1]]);
      }
    }
    return;
  }
  if (e === 'cerrada') {
    const n = w > 1 ? 2 : 1,
      H = (W - 4) / n;
    for (let i = 0; i < n; i++) hojaFrente(g, a + 2 + i * H + sac, y, H, C, i === 1, es);
  }
  if (e === 'rota') {
    rs(g, K, [[a + 2, y, 7, 15]]);
    [5, 4, 5, 3, 4, 2, 3, 2, 4, 3, 5, 4, 5].forEach((l, i) => {
      rs(g, C[1], [[a + 3, y + 1 + i, l, 1]]);
      p(g, C[0], a + 3, y + 1 + i);
      p(g, i % 3 ? C[2] : C[0], a + 2 + l, y + 1 + i);
      p(g, K, a + 3 + l, y + 1 + i);
    });
    g.clearRect;
  }
  postes(g, x, y, w);
  dintel(g, x, y, w, M);
}
export { puerta, COLOR_P, ESTILOS };
