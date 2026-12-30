// Dormidos con las piezas del zombi de siempre: cabeza y tronco salen de su propio dibujo, sin deformar. Brazos y piernas, de su mismo grosor y largo.
import { p, rs, lienzo } from './base.js';
const K = '#12150a',
  S = Math.sin,
  PI = Math.PI,
  R = Math.round,
  tope = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  mez = (a, b, u) => a + (b - a) * u,
  CERR = '#4f7040';
const PZ = {};
/* piezas: c cabeza (10 x 8, con su contorno) segun ojos; t tronco (10 x 6); colores */
function piezas(v) {
  if (PZ[v]) return PZ[v];
  const o = window.ZMD.zombi('base', v),
    og = o.getContext('2d'),
    c = (x, y) => {
      const d = og.getImageData(x, y, 1, 1).data;
      return `rgb(${d[0]},${d[1]},${d[2]})`;
    },
    s = c(7, 7),
    d = c(9, 3),
    n = c(6, 14),
    C = [];
  for (let e = 0; e < 4; e++) {
    // 0 cerrados, 1 uno abierto, 2 abiertos, 3 cerrados y ladeados
    const q = lienzo(10, 8),
      g = q.getContext('2d');
    g.drawImage(o, -4, -1);
    [
      [2, 0],
      [6, 1],
    ].forEach(([x, i]) => {
      if (e === 2 || (e === 1 && i)) return;
      rs(g, s, [[x, 4, 2, 2]]);
      rs(g, CERR, [[x, e === 3 && !i ? 6 : 5, 2, 1]]);
    });
    C.push(q);
  }
  for (const e of [0, 2]) {
    // cabeza caida hacia delante: mas coronilla y la cara abajo
    const q = lienzo(10, 8),
      g = q.getContext('2d');
    g.drawImage(C[0], 0, 0);
    rs(g, s, [[1, 4, 8, 3]]);
    rs(g, d, [
      [4, 3, 2, 1],
      [6, 4, 1, 1],
    ]);
    if (e) {
      g.drawImage(o, 6, 5, 2, 2, 2, 5, 2, 2);
      g.drawImage(o, 10, 5, 2, 2, 6, 5, 2, 2);
    } else
      rs(g, CERR, [
        [2, 6, 2, 1],
        [6, 6, 2, 1],
      ]);
    rs(g, s, [[2, 7, 6, 1]]);
    rs(g, K, [
      [1, 7, 1, 1],
      [8, 7, 1, 1],
    ]);
    C.push(q);
  }
  const t = lienzo(10, 6),
    tg = t.getContext('2d');
  tg.drawImage(o, 4, 9, 10, 5, 0, 0, 10, 5);
  rs(tg, K, [
    [0, 0, 1, 6],
    [9, 0, 1, 6],
  ]);
  rs(tg, n, [[1, 5, 8, 1]]); // hombros cerrados y cintura
  rs(tg, c(6, 10), [
    [1, 3, 1, 1],
    [8, 3, 1, 1],
  ]);
  const l = lienzo(10, 5);
  l.getContext('2d').drawImage(o, 4, 13, 10, 5, 0, 0, 10, 5);
  rs(l.getContext('2d'), n, [[1, 0, 8, 1]]);
  rs(l.getContext('2d'), K, [
    [0, 0, 1, 1],
    [9, 0, 1, 1],
  ]);
  return (PZ[v] = { C, t, l, s, d, n });
}
const linea = (g, a, b, t, c) => {
  const x0 = R(a[0]),
    y0 = R(a[1]),
    x1 = R(b[0]),
    y1 = R(b[1]),
    n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1),
    o = Math.floor(t / 2);
  for (let i = 0; i <= n; i++) p(g, c, R(x0 + ((x1 - x0) * i) / n) - o, R(y0 + ((y1 - y0) * i) / n) - o, t, t);
};
const brazo = (g, a, b, Z) => {
  linea(g, a, b, 4, K);
  linea(g, a, b, 2, Z.s);
  const m = [mez(a[0], b[0], 0.8), mez(a[1], b[1], 0.8)];
  linea(g, m, b, 2, Z.d);
};
const piernaF = (g, a, b, Z) => {
  linea(g, a, b, 4, K);
  linea(g, a, b, 2, Z.n);
  const dx = b[0] - a[0],
    dy = b[1] - a[1];
  if (Math.abs(dx) > Math.abs(dy) * 1.5) rs(g, Z.d, [[R(b[0]) + (dx > 0 ? 0 : -1), R(b[1]) - 1, 1, 2]]);
  else rs(g, Z.d, [[R(b[0]) - 1, R(b[1]), 2, 1]]);
};
const pierna = (g, a, b, Z) => {
  linea(g, a, b, 5, K);
  linea(g, a, b, 3, Z.n);
  const dx = b[0] - a[0],
    dy = b[1] - a[1];
  if (Math.abs(dx) > Math.abs(dy) * 1.5) rs(g, Z.d, [[R(b[0]) + (dx > 0 ? 1 : -1), R(b[1]) - 1, 1, 3]]);
  else rs(g, Z.d, [[R(b[0]) - 1, R(b[1]) + 1, 3, 1]]);
};
/* postura. h: cabeza [x, y] y t: tronco [x, y] sobre su sitio de pie. m: manos y f: pies, desde el punto de apoyo. e: ojos (4 y 5, cabeza caida). de: brazos delante */
const P = (h, t, m1, m2, f1, f2, e, x = {}) => ({ n: [...h, ...t, ...m1, ...m2, ...f1, ...f2], e, x });
function figura(g, x, y, po, v, t = 0) {
  const Z = piezas(v),
    [hx, hy, tx, ty, ax, ay, bx, by, fx, fy, gx, gy] = po.n,
    X = x + tx,
    Y = y + ty;
  if (po.x.tum) {
    // tumbado: las mismas piezas, giradas
    const u = po.x.tum,
      gira = (c, a, b, w, h) => {
        g.save();
        g.translate(R(x + a), R(y + b));
        g.rotate(-PI / 2);
        g.drawImage(c, 0, 0);
        g.restore();
      };
    gira(Z.l, 3, 0);
    brazo(g, [x - 1, y - 10], [x + ax, y + ay], Z);
    brazo(g, [x - 1, y], [x + bx, y + by], Z);
    gira(Z.t, -3, 0);
    gira(Z.C[po.e], -10 + R(hx), 0 + R(hy));
    return;
  }
  const s1 = [X - 5, Y - 6],
    s2 = [X + 4, Y - 6],
    c1 = [X - 3, Y - 3],
    c2 = [X + 2, Y - 3],
    bz = () => {
      brazo(g, s1, [x + ax, y + ay], Z);
      brazo(g, s2, [x + bx, y + by], Z);
    },
    pn = po.x.fi ? piernaF : pierna,
    pz = () => {
      pn(g, c1, [x + fx, y + fy], Z);
      pn(g, c2, [x + gx, y + gy], Z);
    };
  if (!po.x.pd) pz();
  if (!po.x.bd) bz();
  g.drawImage(Z.t, R(X) - 5, R(Y) - 8);
  if (po.x.pd) pz();
  if (po.x.bd) bz();
  g.drawImage(Z.C[po.e], R(x + hx) - 5, R(y + hy) - 16);
  if (po.x.ba) {
    const b = S(t / 600) > 0 ? 2 : 1;
    rs(g, '#a9c6e8', [[R(x + hx) - 2, R(y + hy) - 8, 1, b]]);
  }
}
const PIE = [
  [-3, -2],
  [2, -2],
];
const ERGUIDO = P([0, 0], [0, 0], [-7, -4], [6, -4], ...PIE, 2),
  RUGE = P([0, -1], [0, 0], [-8, -12], [7, -12], ...PIE, 2),
  FRENTE = P([0, 0], [0, 0], [-7, -8], [6, -8], ...PIE, 2, { bd: 1 });
/* 0. sentado contra la pared: el tronco en el suelo, las piernas abiertas hacia ti, las manos caidas y la cabeza en el hombro */
const SENTADO = P([-2, 5], [0, 4], [-7, 1], [7, 1], [-4, 4], [4, 4], 3, { pd: 1, ba: 1, fi: 1 });
const SEN = [
  [0, SENTADO],
  [180, P([-1, 4], [0, 4], [-8, 0], [8, 0], [-4, 4], [4, 4], 0, { pd: 1, fi: 1 })],
  [430, P([0, 4], [0, 4], [-7, 1], [7, 1], [-4, 4], [4, 4], 1, { pd: 1, fi: 1 })],
  [760, P([1, 3], [0, 4], [-7, 1], [7, 1], [-4, 4], [4, 4], 2, { pd: 1, fi: 1 })],
  [1060, P([0, 6], [0, 4], [-6, 3], [5, 3], [-3, 3], [2, 3], 5, { bd: 1, fi: 1 })],
  [1340, P([0, 4], [0, 2], [-6, 2], [5, 2], [-3, 1], [2, 1], 5, { bd: 1 })],
  [1640, P([0, 1], [0, 1], [-6, 0], [5, 0], [-3, 0], [2, 0], 2)],
];
/* 1. tumbado boca arriba, un brazo por encima de la cabeza */
const T_ = (m1, m2, e, h = [0, 0]) => P(h, [0, 0], m1, m2, [0, 0], [0, 0], e, { tum: 1 });
const TUMBADO = T_([-4, -12], [2, 2], 0);
const TUM = [
  [0, TUMBADO],
  [170, T_([-3, -13], [1, 2], 0)],
  [420, T_([-4, -12], [2, 2], 1)],
  [740, T_([-3, -12], [1, 2], 2, [-1, 0])],
  // se incorpora: sentado de lado, recoge las piernas, apoya las manos y arriba
  [980, P([-1, 4], [-1, 3], [-7, 1], [4, 1], [4, 0], [5, 2], 2, { pd: 1, fi: 1 })],
  [1300, P([0, 3], [0, 3], [-7, 1], [6, 1], [0, 3], [4, 3], 2, { pd: 1, fi: 1 })],
  [1560, P([0, 5], [0, 3], [-6, 2], [5, 2], [-3, 2], [2, 2], 5, { bd: 1, fi: 1 })],
  [1820, P([0, 1], [0, 0], [-6, -2], [5, -2], ...PIE, 2)],
];
/* 2. de pie: el tronco vencido, la cabeza y los brazos colgando */
const colgado = (u) => P([2 + u * 1.2, 3], [u * 0.6, 0], [-7 + u * 1.8, 0], [7 + u * 1.8, 0], ...PIE, 4);
const COL = [
  [0, colgado(0)],
  [130, colgado(-1.2)],
  [260, colgado(1.4)],
  [600, P([2, 2], [0, 0], [-6, -1], [6, -1], ...PIE, 4)],
  [840, P([2, 1], [0, 0], [-7, -2], [6, -2], ...PIE, 1)],
  [980, P([-2, 0], [0, 0], [-7, -3], [6, -3], ...PIE, 2)],
  [1180, ERGUIDO],
];
const LINEA = [SEN, TUM, COL],
  FIN = [1700, 1880, 1240],
  DESP = 2400;
const entre = (A, B, u) => ({
  n: A.n.map((a, i) => mez(a, B.n[i], !!A.x.tum !== !!B.x.tum ? (u < 0.5 ? 0 : 1) : u)),
  e: u < 0.5 ? A.e : B.e,
  x: u < 0.5 ? A.x : B.x,
});
const zeta = (g, x, y, t) => {
  for (const f of [0, 0.5]) {
    const v = (t / 2200 + f) % 1,
      n = v < 0.45 ? 4 : 5;
    g.globalAlpha = v < 0.1 ? v * 10 : 1 - v;
    const a = R(x + v * 6 + S(v * 7) * 1.5),
      b = R(y - v * 13);
    rs(g, K, [[a - 1, b - 1, n + 2, n + 2]]);
    rs(g, '#f3f6df', [
      [a, b, n, 1],
      [a, b + n - 1, n, 1],
    ]);
    for (let i = 1; i < n - 1; i++) p(g, '#f3f6df', a + n - 1 - i, b + i);
  }
  g.globalAlpha = 1;
};
/* d < 0: dormido. d >= 0: ms desde que oye. Pasado DESP anda, ya con su dibujo de siempre */
function dormido(g, tipo, x, y, t, d = -1, v = 0) {
  x = R(x);
  y = R(y);
  const L = LINEA[tipo];
  let po;
  if (d < 0) {
    const r = S(t / 760);
    if (tipo === 2) po = colgado(S(t / 900));
    else {
      const A = L[0][1],
        n = [...A.n];
      if (tipo === 0) n[1] += r > 0.2 ? 1 : 0;
      else n[0] -= 0;
      if (Math.floor(t / 110) % 43 === 5) n[6] += 1;
      po = { n, e: A.e, x: A.x };
    }
  } else if (d < FIN[tipo]) {
    let i = 0;
    while (i < L.length - 1 && d >= L[i + 1][0]) i++;
    if (i === L.length - 1) po = L[i][1];
    else {
      const u = tope((d - L[i][0]) / (L[i + 1][0] - L[i][0]));
      po = entre(L[i][1], L[i + 1][1], u * u * (3 - 2 * u));
    }
  } else {
    const e = d - FIN[tipo],
      U = L[L.length - 1][1];
    if (e < 180) po = entre(U, RUGE, e / 180);
    else if (e < 480) {
      po = { ...RUGE, n: [...RUGE.n] };
      po.n[0] = Math.floor(e / 55) % 2 ? 1 : 0;
    } else if (e < 620) po = entre(RUGE, ERGUIDO, (e - 480) / 140);
    else {
      rs(g, '#0a0c0660', [[x - 6, y - 1, 13, 2]]);
      g.drawImage(window.ZMD.zombi(Math.floor(t / 190) % 2 ? 'paso1' : 'paso2', v), x - 9, y - 17);
      return;
    }
  }
  if (po.x.tum) rs(g, '#0a0c0660', [[x - 9, y - 1, 17, 3]]);
  else rs(g, '#0a0c0660', [[x - 7, R(y + Math.max(po.n[9], po.n[11])) + 1, 15, 2]]);
  if (tipo === 0 && d < 800) rs(g, '#0a0c0650', [[x + 3, y - 9, 4, 9]]);
  figura(g, x, y, po, v, t);
  if (d < 0) zeta(g, x + (tipo === 1 ? -11 : 5) + (tipo === 0 ? -1 : 0), y - (tipo === 1 ? 15 : tipo === 0 ? 14 : 14), t);
}
export { DESP, dormido };
