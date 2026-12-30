// La cinematica del principio: el coche, el bosque de noche y la llegada al claro. Son 31 segundos dibujados con las piezas del juego.
import { PI, S, cosa, eli, lienzo, mez, rs, tope } from './base.js';
import { muneco, puesto } from './personaje.js';
import { aviso } from './piezas.js';
import { lobo } from './ambiente.js';

const R = Math.round,
  C = Math.cos,
  W = 195,
  H = 460,
  BASE = 310,
  K = '#0b0e0a';
/* lo que lleva viva la pantalla de inicio: mueve nubes y lluvia sin que avance la historia */
let VIVO = 0;
/* lo que se ve de alto: en un movil alargado la camara ensena mas bosque, y asi no quedan franjas */
let ALTO = BASE;
const estira = (h) => (ALTO = R(tope(h, BASE, H - 8)));
const sua = (q) => {
  q = tope(q);
  return q * q * (3 - 2 * q);
};
const tr = (t, a, b) => tope((t - a) / (b - a));
const az = (a, b = 0) => {
  const q = S(a * 127.1 + b * 311.7) * 43758.5453;
  return q - Math.floor(q);
};
/* ---------- formas con el pixel del juego ---------- */
function pol(g, c, P) {
  let a = 1e9,
    b = -1e9;
  for (const p of P) {
    if (p[1] < a) a = p[1];
    if (p[1] > b) b = p[1];
  }
  g.fillStyle = c;
  for (let y = Math.floor(a); y <= b; y++) {
    const X = [],
      v = y + 0.5;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const [x0, y0] = P[i],
        [x1, y1] = P[j];
      if (y0 > v !== y1 > v) X.push(x0 + ((v - y0) / (y1 - y0)) * (x1 - x0));
    }
    X.sort((m, n) => m - n);
    for (let i = 0; i + 1 < X.length; i += 2) {
      const l = R(X[i]),
        r = R(X[i + 1]);
      if (r > l) g.fillRect(l, y, r - l, 1);
    }
  }
}
const elip = (g, c, x, y, a, b) =>
  pol(
    g,
    c,
    Array.from({ length: 40 }, (_, i) => [x + C((i * PI) / 20) * a, y + S((i * PI) / 20) * b]),
  );
const halo = (g, x, y, r, c, a) => {
  if (a <= 0) return;
  const f = g.createRadialGradient(x, y, 0, x, y, r);
  f.addColorStop(0, c + 'ff');
  f.addColorStop(1, c + '00');
  g.globalAlpha = tope(a);
  g.fillStyle = f;
  g.fillRect(x - r, y - r, 2 * r, 2 * r);
  g.globalAlpha = 1;
};
const lluvia = (g, t, v = 1, dx = -1.2) => {
  for (let i = 0; i < 34 * v; i++) {
    const q = (t * (1.5 + az(i) * 0.7) + az(i, 1)) % 1,
      x = (az(i, Math.floor(t * (1.5 + az(i) * 0.7) + az(i, 1))) * 1.5 - 0.1) * W + dx * q * 60,
      y = q * (ALTO + 30) - 20;
    g.globalAlpha = 0.34;
    rs(g, i % 3 ? '#7fa3ad' : '#b9d3d6', [[x, y, 1, 7]]);
  }
  g.globalAlpha = 1;
};
const orbe = (g, x, y, r, t, a = 1) => {
  halo(g, x, y, r * 9, '#8fdcff', 0.34 * a);
  halo(g, x, y, r * 4, '#bdeeff', 0.5 * a);
  g.globalAlpha = a;
  const q = r + S(t * 9) * 1;
  elip(g, '#8ebcd4', x, y, q + 2, q + 2);
  elip(g, '#ecfafc', x, y, q, q);
  for (let i = 0; i < 9; i++) {
    const u = (t * 0.8 + i / 9) % 1;
    g.globalAlpha = (1 - u) * a;
    rs(g, i % 2 ? '#8ebcd4' : '#ecfafc', [[x + S(i * 2.4 + t * 2) * (6 + u * r * 2.4), y - u * r * 6, 3, 3]]);
  }
  g.globalAlpha = 1;
};
const DB = {};
const dib = (k, w, h, f) =>
  (DB[k] ??= (() => {
    const a = lienzo(w, h),
      g = a.getContext('2d');
    f(g);
    const d = g.getImageData(0, 0, w, h).data,
      o = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 0;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++)
        if (!o(x, y) && (o(x - 1, y) || o(x + 1, y) || o(x, y - 1) || o(x, y + 1))) rs(g, '#12150a', [[x, y, 1, 1]]);
    return a;
  })());
/* a: medio ancho de abajo, n: pisos, p: alto de cada piso. Las ramas caen en escalones, cada piso un poco distinto */
const pinoD = (k, a, n, p, roto) =>
  dib('pn' + k, a * 2 + 6, n * p + 16, (g) => {
    const c = a + 3,
      H_ = n * p + 14;
    rs(g, '#7a5530', [[c - 2, H_ - 7, 4, 7]]);
    rs(g, '#4e3019', [[c, H_ - 7, 2, 7]]);
    rs(g, '#a47743', [[c - 2, H_ - 7, 1, 7]]);
    for (let i = 0; i < n; i++) {
      if (roto && i === n - 1) {
        rs(g, '#7a5530', [[c - 1, H_ - 8 - i * p - 7, 2, 9]]);
        rs(g, '#ffd08a', [[c - 1, H_ - 9 - i * p - 7, 1, 2]]);
        break;
      }
      const y0 = H_ - 6 - i * p,
        w = R(a * (1 - i / (n + 0.35))),
        al = p + 4;
      for (let j = 0; j < al; j++) {
        const m = Math.max(1, R(w * (1 - (Math.floor(j / 2) * 2) / (al + 1))));
        rs(g, '#4a6a34', [[c - m, y0 - j, m * 2, 1]]);
        rs(g, '#33502a', [[c + Math.max(0, R(m * 0.1)), y0 - j, m - Math.max(0, R(m * 0.1)), 1]]);
        if (j > 1 && m > 2) rs(g, '#6f8f42', [[c - m + 1, y0 - j, Math.max(1, R(m * 0.3)), 1]]);
      }
      for (let u = -w; u < w - 1; u += 4) rs(g, u < 0 ? '#4a6a34' : '#33502a', [[c + u + (i % 2), y0 + 1, 2, 1 + ((u + i) & 1)]]);
      rs(g, '#233a20', [
        [c - w + 3 + (i % 3), y0 - 1, 3, 1],
        [c + 2, y0 - 2, Math.max(1, w >> 1), 1],
      ]);
    }
  });
const PIN = {
  p1: () => pinoD(1, 8, 3, 7),
  p2: () => pinoD(2, 12, 4, 8),
  p3: () => pinoD(3, 14, 5, 9),
  p4: () => pinoD(4, 20, 6, 11),
  p5: () => pinoD(5, 11, 4, 8, 1),
  p6: () => pinoD(6, 9, 5, 8),
  cruz: () =>
    dib('cruzb', 14, 18, (g) => {
      rs(g, '#7a5530', [
        [6, 1, 3, 15],
        [2, 5, 10, 3],
      ]);
      rs(g, '#a47743', [
        [6, 1, 1, 15],
        [2, 5, 10, 1],
      ]);
    }),
  losa: () =>
    dib('losab', 14, 16, (g) => {
      rs(g, '#7d826c', [
        [2, 3, 10, 11],
        [4, 1, 6, 2],
      ]);
      rs(g, '#a5aa92', [
        [2, 3, 2, 11],
        [4, 1, 6, 1],
      ]);
      rs(g, '#565a49', [
        [5, 6, 5, 1],
        [5, 9, 4, 1],
      ]);
    }),
};
const IMG = {};
const cos_ = (k) => (PIN[k] ? PIN[k]() : cosa(k));
const pieC = (k) =>
  (IMG[k] ??= (() => {
    const c = cos_(k),
      d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    let a = c.width,
      b = 0,
      q = 0;
    for (let y = 0; y < c.height; y++)
      for (let x = 0; x < c.width; x++)
        if (d[(y * c.width + x) * 4 + 3]) {
          a = Math.min(a, x);
          b = Math.max(b, x);
          q = y;
        }
    return [c, (a + b + 1) >> 1, q];
  })());
/* x: centro, y: donde pisa */
const osc = (k, n) =>
  (IMG[k + '|' + n] ??= (() => {
    const [c, a, b] = pieC(k),
      o = lienzo(c.width, c.height),
      g = o.getContext('2d');
    g.drawImage(c, 0, 0);
    g.globalCompositeOperation = 'source-atop';
    g.globalAlpha = n / 10;
    g.fillStyle = '#0a1018';
    g.fillRect(0, 0, 200, 200);
    return [o, a, b];
  })());
const co = (g, k, x, y, F = 1, n = 0) => {
  const [c, a, b] = n ? osc(k, n) : pieC(k);
  if (F < 0) {
    g.save();
    g.translate(R(x), 0);
    g.scale(-1, 1);
    g.drawImage(c, -a, R(y) - b);
    g.restore();
  } else g.drawImage(c, R(x) - a, R(y) - b);
};
const humo = (g, x, y, t, n = 6) => {
  for (let i = 0; i < n; i++) {
    const q = (t * 0.45 + i / n) % 1,
      r = 2 + R(q * 5);
    g.globalAlpha = (1 - q) * 0.8;
    rs(g, i % 2 ? '#7d826c' : '#a5aa92', [[x + S(i * 2.3 + q * 4) * 3 + q * 6 - r / 2, y - q * 30 - r / 2, r, r]]);
  }
  g.globalAlpha = 1;
};
const luzE = (g, c, x, y, r, a, n = 3) => {
  for (let i = 0; i < n; i++) {
    g.globalAlpha = a / n;
    elip(g, c, x, y, r * (1 - i / n), r * (1 - i / n));
  }
  g.globalAlpha = 1;
};
/* cielo con luna: comun a las dos. L: ancho; k: tamano */
function noche(g, w, h, t, mx, my, r) {
  ['#080f1a', '#0b1622', '#0f1f2c', '#142a35', '#1a353c', '#21423f'].forEach((c, i) =>
    rs(g, c, [[0, R((i * h) / 6), w, Math.ceil(h / 6) + 1]]),
  );
  const e = w > 90 ? 2 : 1;
  for (let i = 0; i < 34; i++) if ((t * 2 + i) % 5 > 0.5) rs(g, '#cfd9bd', [[az(i) * w, az(i, 3) * h * 0.6, e, e]]);
  luzE(g, '#9fc4c0', mx, my, r * 2.2, 0.3, 4);
  eli(g, '#cfd9bd', mx, my, r, r);
  eli(g, '#eef3da', mx - R(r * 0.16), my - R(r * 0.16), R(r * 0.8), R(r * 0.8));
  const u = r / 13;
  rs(
    g,
    '#b9c6a8',
    [
      [mx - 6 * u, my - 7 * u, 4 * u, 3 * u],
      [mx + 3 * u, my - 2 * u, 5 * u, 4 * u],
      [mx - 3 * u, my + 4 * u, 3 * u, 2 * u],
      [mx + 5 * u, my + 6 * u, 3 * u, 2 * u],
    ].map((q) => q.map(R)),
  );
  for (const [y, v, l, x0] of [
    [-9, 3, 26, 12],
    [4, 5, 34, -18],
    [22, 2, 24, 18],
  ]) {
    const x = mx + (x0 - t * v) * u,
      L = l * u,
      y1 = my + y * u;
    rs(
      g,
      '#1c303c',
      [
        [x - L / 2, y1, L, 4 * u],
        [x - L / 2 + 5 * u, y1 - 2 * u, L - 12 * u, 2 * u],
        [x - L / 2 - 4 * u, y1 + 2 * u, L + 8 * u, 2 * u],
      ].map((q) => q.map(R)),
    );
  }
}
const CL = new Image();
const via = (L, t) => {
  if (t <= L[0][0]) return L[0].slice(1);
  for (let i = 1; i < L.length; i++)
    if (t < L[i][0]) {
      const [a, x, y] = L[i - 1],
        [b, u, v] = L[i],
        q = (t - a) / (b - a);
      return [mez(x, u, q), mez(y, v, q)];
    }
  return L.at(-1).slice(1);
};
const BH = 1440,
  RIO = 786,
  rio = (x) => RIO + S(x / 25) * 6 + S(x / 9) * 1.5;
const senda = (y) =>
  97.5 +
  (S(y / 57) * 25 + S(y / 23) * 5) *
    tope(Math.min((y - 330) / 120, 1)) *
    (y > 590 && y < 830 ? 1 - 0.85 * Math.min(1, Math.min(y - 590, 830 - y) / 50) : 1);
const YO = [
  [2.3, 66, 1262],
  [2.75, 84, 1268],
  [3.35, 86, 1267],
  [4.5, senda(1200), 1200],
];
for (let y = 1185; y > 750; y -= 15) YO.push([4.5 + (1200 - y) / 55.5, senda(y), y]);
YO.push(
  [12.75, senda(742), 742],
  [13.9, senda(742), 742],
  [14.5, 97, 706],
  [15.2, 97, 670],
  [15.45, 97, 668],
  [16.25, 98, 670],
  [16.75, 97, 622],
  [17.3, 97, 622],
);
for (let y = 607; y > 480; y -= 15) YO.push([17.3 + (622 - y) / 46, senda(y), y]);
YO.push([20.4, senda(480), 480], [22.7, senda(480), 480]);
for (let y = 468; y > 206; y -= 12) YO.push([22.7 + (480 - y) / 51, senda(y), y]);
YO.push([28.1, 97.5, 206]);
/* [sale, lado, tono, retraso, dx, fila]. Salen de entre los arboles, a la altura por la que pasas */
const HORDA = [
  [8.4, -1, 0, 1, 0, 0],
  [2.7, -2, 1, 2.6, 14, 2],
  [2.9, 2, 2, 3, -16, 3],
  [3.3, -2, 0, 3.4, 24, 4],
  [5.4, 1, 2, 1.8, 15, 1],
  [6.1, -1, 1, 1.9, -16, 1],
  [6.8, 1, 0, 1.7, 22, 2],
  [7.4, -1, 2, 1.8, -24, 2],
  [7.9, 1, 1, 1.5, 9, 1],
  [8.9, -1, 0, 1.9, -9, 3],
  [9.4, 1, 2, 1.9, 30, 3],
  [9.9, -1, 1, 1.7, -32, 1],
  [10.4, 1, 0, 1.75, 36, 1],
  [10.9, -1, 2, 1.8, -28, 3],
  [11.4, 1, 1, 1.8, 28, 4],
  [4.2, -2, 0, 4.2, -6, 4],
  [12.1, -1, 0, 1.75, -12, 1],
  [13, 1, 2, 1.9, 13, 2],
  [13.6, -1, 2, 2.1, -20, 4],
  [14.3, 1, 1, 2.1, 19, 4],
  [15, -1, 0, 2.2, 4, 4],
].map(([a, l, k, r, d, f], i) => {
  const y = Math.abs(l) > 1 ? 1300 + az(i) * 40 : via(YO, a)[1] + 22 + az(i) * 44;
  return [a, Math.abs(l) > 1 ? (l < 0 ? -14 : 210) : tope(senda(y) + l * (44 + az(i, 2) * 30), 8, 188), y, k, r, d, f];
});
const YL = 648,
  enAgua = (x, y) => Math.abs(y - rio(x)) < 8;
/* altura a la que va cada uno: la media de un rato, para que la fila no se clave cuando el se para */
function yHorda(i, T) {
  const [, , , , lag, , fila] = HORDA[i],
    uy = T < 15.45 ? via(YO, T)[1] : 668 - 46 * tr(T, 17.2, 18);
  return Math.max(
    via(YO, Math.max(2.3, T - lag))[1] + 16 + fila * 9,
    uy + 40 + fila * 9 + az(i, 7) * 16,
    YL + 4 + fila * 13 + az(i, 7) * 14,
  );
}
function zeta(i, t) {
  const [a, x0, y0, , lag, dx, fila] = HORDA[i];
  if (t < a) return null;
  const T = Math.min(t, 18.4);
  let [x, y] = via(YO, Math.max(2.3, T - lag));
  const e = sua((T - a) / 1.3);
  x += dx + S(i * 3 + T * 1.3) * 3;
  y = 0;
  for (let k = -6; k <= 6; k++) y += yHorda(i, Math.min(18.4, T + k * 0.2)) / 13;
  y = Math.max(y, (T < 15.45 ? via(YO, T)[1] : 668 - 46 * tr(T, 17.2, 18)) + 30 + fila * 7);
  x = mez(x0, x, e);
  y = mez(y0, y, e);
  let huye = 0;
  if (t > 18.4) {
    const r = sua(tr(t, 18.4, 18.9)) * 9,
      h = tr(t, 19.4 + i * 0.04, 21.3) ** 1.3,
      l = Math.sign(dx || -1);
    x += l * h * 120;
    y += r + h * 130;
    huye = h;
  }
  return [x, y, huye];
}
/* cielo con la luna y, detras, pinos lejanos del color del aire. HZ: donde empieza el bosque de verdad */
const TL = {};
const lejos = (k, c) =>
  (TL[k + c] ??= (() => {
    const [o, a, b] = pieC(k),
      l = lienzo(o.width, o.height),
      g = l.getContext('2d');
    g.drawImage(o, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = c;
    g.fillRect(0, 0, 200, 200);
    return [l, a, b];
  })());
function cielo2(g, t, HZ, mx, my, estrella) {
  g.save();
  g.translate(0, HZ - 330);
  rs(g, '#080f1a', [[0, -200, W, 201]]);
  noche(g, W, 340, t, mx, my, 36);
  if (estrella) {
    const q = tr(t, 0.35, 0.95);
    if (q > 0 && q < 1)
      for (let i = 0; i < 12; i++) {
        g.globalAlpha = (1 - i / 12) * (1 - q * 0.5);
        rs(g, '#eef3da', [[34 + q * 96 - i * 4, 40 + q * 40 - i * 1.7, i < 3 ? 3 : 2, i < 3 ? 3 : 2]]);
      }
    g.globalAlpha = 1;
  }
  g.restore();
  [
    [-34, '#1c3a45', 9, 5],
    [-19, '#17303a', 11, 0],
    [-5, '#11242c', 13, 8],
    [12, '#0c1a1f', 12, 3],
  ].forEach(([dy, c, sep, d], q) => {
    for (let i = 0; i < 24; i++) {
      const x = i * sep - d + (az(i, q) - 0.5) * 6;
      if (x > W + 20) break;
      const [o, a, b] = lejos(['p4', 'p3', 'p4', 'p2', 'p6'][(i * 3 + q) % 5], c);
      g.drawImage(o, R(x) - a, R(HZ + dy + az(i, q + 5) * 6) - b);
    }
    rs(g, c, [[0, HZ + dy - 6, W, 30]]);
  });
}
const CAPA = lienzo(W, H);
/* el mundo va en su hoja, con su luz; el cielo se pone detras sin que la noche lo apague */
function conCielo(g, t, ui, f, HZ, mx, my, e) {
  const h = CAPA.getContext('2d');
  h.setTransform(1, 0, 0, 1, 0, 0);
  h.globalCompositeOperation = 'source-over';
  h.globalAlpha = 1;
  h.imageSmoothingEnabled = false;
  h.clearRect(0, 0, W, H);
  const cy = f(h, t, ui, true);
  g.save();
  g.translate(0, -cy);
  cielo2(g, t + VIVO, HZ, mx, my, e);
  g.restore();
  g.drawImage(CAPA, 0, 0);
  lluvia(g, t + VIVO, e ? 0 : 0.8);
}
const linde = (o, hay, HZ, senda) => {
  for (let i = 0; i < 26; i++) {
    const x = -4 + i * 8.2 + (az(i, 300) - 0.5) * 5,
      y = HZ + 5 + az(i, 301) * 22;
    if (Math.abs(x - senda(y)) < 17) continue;
    hay.push([x, y, 10]);
    o(['p4', 'p3', 'p3', 'p2', 'p4', 'p6'][Math.floor(az(i, 302) * 6)], x, y, i % 2 ? 1 : -1);
  }
};
let TERR = null;
const OBJ = [],
  HZB = 940;
function terreno() {
  if (TERR) return TERR;
  const c = lienzo(W, BH),
    g = c.getContext('2d'),
    s = window.ZMD.suelo(12, 20, false);
  for (let y = 288; y < BH; y += 256) g.drawImage(s, 16, 16, W, 256, 0, y, W, 256);
  // hojarasca y camino, a manchas de dos pixeles como los del juego
  for (let y = 290; y < BH; y += 2)
    for (let x = 0; x < W; x += 2) {
      const d = Math.abs(x + 1 - senda(y)),
        o = S((x + y * 0.7) / 11) * 2.4 + S((x - y) / 5.3) * 1.3,
        z = az(x, y);
      if (d < 9 + o * 0.6 && y < 1262) rs(g, z < 0.14 ? '#6d5833' : z < 0.24 ? '#46371f' : '#5b4a2c', [[x, y, 2, 2]]);
      else if (y < 1290 && d > 26 + o * 3) {
        if (z < 0.16) rs(g, '#3f4a1c', [[x, y, 2, 2]]);
        else if (z < 0.24) rs(g, '#5a4c26', [[x, y, 2, 2]]);
        else if (d > 44 + o * 4) rs(g, z < 0.6 ? '#2f3816' : '#343d16', [[x, y, 2, 2]]);
      }
    }
  for (let x = 0; x < W; x++) {
    const m = rio(x),
      a = 8 + S(x / 13) * 1.2;
    rs(g, '#46371f', [[x, m - a - 3, 1, a * 2 + 6]]);
    rs(g, '#24505c', [[x, m - a, 1, a * 2]]);
    rs(g, '#1b3d48', [[x, m - a, 1, 3]]);
    rs(g, '#2f6672', [[x, m + a * 0.3, 1, 3]]);
  }
  rs(g, '#3a3d30', [[0, 1284, W, 76]]);
  rs(g, '#565a49', [
    [0, 1282, W, 2],
    [0, 1360, W, 2],
  ]);
  rs(g, '#2e3127', [[0, 1284, W, 4]]);
  for (let i = 0; i < 200; i++) rs(g, i % 2 ? '#43473a' : '#33362b', [[az(i, 60) * W, 1290 + az(i, 61) * 66, 3, 1]]);
  for (let i = -1; i < 7; i++) rs(g, '#93903f', [[i * 34 + 6, 1320, 18, 3]]);
  for (let q = 0; q < 1; q += 0.006) {
    const x = mez(196, 58, q),
      y = mez(1348, 1262, q ** 1.6);
    rs(g, '#1c2110', [
      [x, y, 3, 2],
      [x - 4, y - 9 * (1 - q * 0.4), 3, 2],
    ]);
  }
  for (let y = 288; y < 420; y += 2) {
    g.globalAlpha = 0.86 * (1 - (y - 288) / 132);
    rs(g, '#0a1018', [[0, y, W, 2]]);
  }
  g.globalAlpha = 1;
  const o = (k, x, y, F = 1) => OBJ.push([y, k, x, F]),
    hay = [],
    cabe = (x, y, d) => hay.every(([u, v, e]) => Math.hypot(u - x, (v - y) * 1.35) > (d + e) / 2),
    libre = (x, y, m) =>
      Math.abs(x - senda(y)) > m &&
      Math.abs(x - senda(y - 10)) > m - 2 &&
      Math.abs(y - rio(x)) > 15 &&
      !(y > 1215 && x > 30 && x < 125) &&
      !(y > 628 && y < 734 && Math.abs(x - 97) < 47);
  const mete = (L, n, d, m, s, y0 = 318, y1 = 1262) => {
    for (let i = 0; i < n; i++) {
      const x = az(i, s) * (W + 24) - 12,
        y = y0 + az(i, s + 1) * (y1 - y0),
        k = L[Math.floor(az(i, s + 2) * L.length)];
      if (libre(x, y, m) && cabe(x, y, d)) {
        hay.push([x, y, d]);
        o(k, x, y, az(i, s + 3) < 0.5 ? 1 : -1);
      }
    }
  };
  // la raya con el claro: pinos a los lados del camino
  for (const [k, x, y] of [
    ['p3', 10, 306],
    ['p2', 34, 300],
    ['p4', 60, 316],
    ['p2', 134, 304],
    ['p4', 154, 320],
    ['p3', 180, 308],
    ['p1', 76, 322],
    ['mata2', 122, 318],
  ]) {
    hay.push([x, y, 16]);
    o(k, x, y);
  }
  for (const [k, x, y] of [
    ['cruz', 62, 640],
    ['losa', 134, 612],
    ['cruz', 58, 560],
    ['losa', 156, 640],
  ]) {
    hay.push([x, y, 22]);
    o(k, x, y);
  }
  for (const [k, x, y] of [
    ['caido', 146, 1120],
    ['seco5', 52, 930],
    ['caido', 50, 720],
    ['p4', 150, 880],
    ['p4', 40, 1040],
    ['seco2', 146, 1010],
    ['p4', 46, 480],
    ['seco7', 150, 530],
    ['pie2', 144, 762],
    ['p5', 60, 836],
    ['seco3', 138, 420],
    ['junco', 24, 802],
    ['junco', 170, 800],
    ['junco', 136, 806],
  ]) {
    hay.push([x, y, 30]);
    o(k, x, y);
  }
  linde(o, hay, HZB, senda);
  mete(['p4', 'p3', 'p3'], 170, 30, 40, 100);
  mete(['p3', 'p2', 'p6', 'p2', 'p5', 'seco2', 'seco4', 'arbol3', 'seco6'], 420, 19, 30, 110);
  mete(['p2', 'p6', 'p1', 'seco3', 'seco7', 'mata2'], 520, 14, 25, 120);
  mete(['mata1', 'mata5', 'mata3', 'tocon', 'pie1', 'p1', 'mata6', 'mata2'], 520, 13, 19, 130);
  mete(['mata1', 'p1', 'mata5'], 60, 16, 200, 140, 1372, 1436);
  for (const [k, x, y] of [
    ['mata2', 20, 1392],
    ['p3', 48, 1420],
    ['p2', 90, 1404],
    ['mata5', 120, 1420],
    ['p3', 160, 1410],
    ['p2', 186, 1396],
  ])
    o(k, x, y);
  o('arbol3', 84, 1251);
  o('cocheH1', 60, 1254);
  o('senal', 160, 1280);
  o('quitaH2', 126, 1280);
  o('quitaH', 188, 1280);
  o('quitaH', 8, 1280);
  OBJ.sort((a, b) => a[0] - b[0]);
  return (TERR = c);
}
const pies = (g, x, y) => {
  g.globalAlpha = 0.38;
  eli(g, K, R(x), R(y - 1), 7, 2);
  g.globalAlpha = 1;
};
const salpica = (g, x, y, t) => {
  for (let i = 0; i < 5; i++) {
    const q = (t * 3 + i / 5) % 1;
    rs(g, i % 2 ? '#9cc9cc' : '#d8eef0', [[x + (i - 2) * 4 * (0.5 + q), y - S(q * PI) * 8, 2, 2]]);
  }
};
/* ---------- munecos por piezas: cabeza, cuerpo, brazos y piernas de los dibujos del juego, cada una suelta ---------- */
const PZ = {
  g: '#9ccb7a',
  G: '#6b9a55',
  w: '#fff6d8',
  r: '#d8261c',
  k: '#15180a',
  q: '#4b4460',
  j: '#c8f53c',
  J: '#8fb51f',
  y: '#f6ffd0',
  N: '#1c2110',
  e: '#f6ffd0',
  s: '#f2bd8d',
  p: '#3f5a8a',
  b: '#2a1d14',
  B: '#5a4030',
  W: '#fff6d8',
  t: '#e2504a',
  T: '#9c2b2e',
};
const CAB = {
  z: {
    base: ['.gggggg.', 'ggggGggg', 'gGgggggg', 'gwwggwwg', 'gwrggrwg', 'gggggggg', '.gkkkkg.'],
    izq: ['.gggggg.', 'ggggGggg', 'gGgggggg', 'wwggwwgg', 'rwggrwgg', 'gggggggg', 'gkkkkgg.'],
    ojos: ['.gggggg.', 'ggggGggg', 'gGgggggg', 'gggggggg', 'gGGggGGg', 'gggggggg', '.gkkkkg.'],
    boca: ['.gggggg.', 'ggggGggg', 'gwwggwwg', 'gwrggrwg', 'ggkkkkgg', 'gkwrrwkg', '.gkkkkg.'],
    muerde: ['.gggggg.', 'ggggGggg', 'gwwggwwg', 'rwggrwgg', 'kkkkgggg', 'wrrwkggg', 'kkkkggg.'],
  },
  y: {
    base: ['...jjjj...', '.jjjjjjjj.', 'jjyjjjjjjj', 'jjJJJJJJjj', 'jJNNNNNNJj', 'jJNeNNeNJj', 'jJNssssNJj', '.jJJJJJJj.'],
    susto: ['...jjjj...', '.jjjjjjjj.', 'jjyjjjjjjj', 'jjJJJJJJjj', 'jJNWWWWNJj', 'jJNkWWkNJj', 'jJNssssNJj', '.jJJkkJJj.'],
    ojos: ['...jjjj...', '.jjjjjjjj.', 'jjyjjjjjjj', 'jjJJJJJJjj', 'jJNNNNNNJj', 'jJNNNNNNJj', 'jJNssssNJj', '.jJJJJJJj.'],
    der: ['...jjjj...', '.jjjjjjjj.', 'jjyjjjjjjj', 'jjJJJJJJjj', 'jJJNNNNNNj', 'jJJNeNNeNj', 'jJJNssssNj', '.jJJJJJJj.'],
    izq: ['...jjjj...', '.jjjjjjjj.', 'jjyjjjjjjj', 'jjJJJJJJjj', 'jNNNNNNJJj', 'jNeNNeNJJj', 'jNssssNJJj', '.jJJJJJJj.'],
  },
};
const CUE = {
  z: ['tttttttttt', 'ttttTTtttt', 'tTttttttTt', '.ttTttttt.', '.tt.tttTt.'],
  y: ['.jjjyyjjj.', '.jjjyyjjj.', '.JjjyyjjJ.', '.JjjyyjjJ.', '.JJJJJJJJ.'],
};
const HO = lienzo(72, 72),
  HG = HO.getContext('2d', { willReadFrequently: true }),
  HB = lienzo(72, 72),
  OX = 36,
  OY = 46;
const uno = (c, x, y) => {
    HG.fillStyle = PZ[c];
    HG.fillRect(OX + R(x), OY + R(y), 1, 1);
  },
  letras = (L, x, y) => L.forEach((f, b) => [...f].forEach((c, a) => c !== '.' && uno(c, x + a, y + b)));
/* brazo: del hombro a la mano pasando por el codo. Manga al principio y piel despues; es parte del dibujo, con el mismo grosor */
function miembro(z, a, m, cod, mano) {
  const [x0, y0] = a,
    [x1, y1] = m,
    ex = (x0 + x1) / 2 + cod[0],
    ey = (y0 + y1) / 2 + cod[1],
    P = [];
  for (const [p, q, u, v] of [
    [x0, y0, ex, ey],
    [ex, ey, x1, y1],
  ]) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(u - p), Math.abs(v - q))));
    for (let i = 0; i <= n; i++) P.push([mez(p, u, i / n), mez(q, v, i / n)]);
  }
  const L = P.length;
  P.forEach(([x, y], i) => {
    const f = i / L,
      c = z ? (f < 0.3 ? 't' : 'g') : 'j',
      d = z ? (f < 0.3 ? 'T' : 'G') : 'J';
    uno(c, x, y);
    uno(c, x + 1, y);
    uno(d, x, y + 1);
    uno(d, x + 1, y + 1);
  });
  const l = x1 < x0 - 0.5 ? -1 : 1,
    X = R(x1),
    Y = R(y1);
  if (!z) {
    for (const [u, v] of [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ])
      uno('B', X + u, Y + v);
    return;
  }
  for (let u = 0; u < 3; u++) for (let v = 0; v < 3; v++) uno(v === 2 ? 'G' : 'g', X + u - (l < 0 ? 1 : 0), Y + v - 0);
  if (mano === 'abre')
    for (const [u, v] of [
      [2, -1],
      [3, 0],
      [2, 2],
    ])
      uno(v < 1 ? 'g' : 'G', X + (l < 0 ? 1 - u : u) + (l < 0 ? 0 : 1), Y + v);
  else if (mano === 'cierra') {
    uno('G', X + (l < 0 ? -1 : 2), Y + 1);
    uno('k', X + (l < 0 ? 0 : 1), Y + 1);
  }
}
/* s: lean, hx, hy (cabeza), c (agachado), cara, L y R (manos, desde los pies), cL y cR (codos), mL y mR ('abre','cierra'), pl y pr (pies), punta (capucha estirada), rot (cuartos de vuelta), solo ('cuerpo','brazos') */
function fig(g, X, Y, z, s) {
  HG.clearRect(0, 0, 72, 72);
  const c = s.c || 0,
    le = s.lean || 0,
    en = (r) => (le * (13 - r)) / 13,
    br = s.solo !== 'cuerpo',
    cu = s.solo !== 'brazos',
    hL = [-5 + en(8), -7 + c],
    hR = [(z ? 3 : 4) + en(8), -7 + c];
  const L = s.L || (z ? [-7 + en(8), -4 + c] : [-6 + en(8), -4 + c]),
    Q = s.R || (z ? [6 + en(8), -4 + c] : [4 + en(8), -4 + c]);
  const manL = () => miembro(z, hL, L, s.cL || [0, 0], s.mL),
    manR = () => miembro(z, hR, Q, s.cR || [0, 0], s.mR);
  if (br && s.atras) (s.atras === 'L' ? manL : manR)();
  if (cu) {
    const [a, b] = s.pl || [0, 0],
      [d, e] = s.pr || [0, 0],
      hip = -2 + c;
    for (const [x, u, v] of [
      [-4, a, b],
      [1, d, e],
    ]) {
      const y1 = R(v),
        n = Math.max(1, Math.max(Math.abs(y1 - hip), Math.abs(u)));
      for (let i = 0; i <= n; i++) for (let k = 0; k < 3; k++) uno(z ? 'q' : 'p', x + k + (u * i) / n, mez(hip, y1 - 1, i / n));
      for (let k = 0; k < 3; k++) uno(z ? 'G' : 'b', x + k + u, y1);
    }
    letras([z ? 'qqqqqqqq' : 'pppppppp'], -4, hip);
    CUE[z ? 'z' : 'y'].forEach((f, i) => letras([f], -5 + en(8 + i), -7 + i + c));
    const H_ = CAB[z ? 'z' : 'y'][s.cara] || CAB[z ? 'z' : 'y'].base,
      px = (z ? -4 : -5) + en(5) + (s.hx || 0),
      py = (z ? -14 : -15) + c + (s.hy || 0);
    if (s.punta) {
      const [u, v] = s.punta,
        x0 = px + (u > 0 ? 7 : 2),
        y0 = py + 2,
        n = Math.max(1, R(Math.abs(u - x0)));
      for (let i = 0; i <= n; i++) {
        const y = mez(y0, v, i / n),
          h = i < n * 0.4 ? 4 : 3;
        for (let k = 0; k < h; k++) uno(k > h - 2 ? 'J' : 'j', mez(x0, u, i / n), y + k);
      }
    }
    letras(H_, px, py);
  }
  if (br) {
    if (s.atras !== 'L') manL();
    if (s.atras !== 'R') manR();
  }
  if (s.trapo) {
    const [u, v] = [L[0], L[1]];
    const w = S(s.trapo * 9) > 0 ? 1 : 0;
    letras(['jjJ', 'jjJ', 'jjJ', 'jJJ'], u - 2, v + 3);
    uno('j', u - 2 + w, v + 7);
    uno('J', u + w, v + 7);
  }
  const D = HG.getImageData(0, 0, 72, 72).data,
    o = (x, y) => x >= 0 && y >= 0 && x < 72 && y < 72 && D[(y * 72 + x) * 4 + 3] > 0,
    b = HB.getContext('2d');
  b.clearRect(0, 0, 72, 72);
  b.fillStyle = '#12150a';
  for (let y = 0; y < 72; y++)
    for (let x = 0; x < 72; x++) if (!o(x, y) && (o(x - 1, y) || o(x + 1, y) || o(x, y - 1) || o(x, y + 1))) b.fillRect(x, y, 1, 1);
  b.drawImage(HO, 0, 0);
  g.save();
  g.translate(R(X), R(Y));
  const ro = R(s.rot || 0);
  if (ro) {
    g.translate(0, -5);
    g.rotate((ro * PI) / 2);
    g.translate(0, 6);
  }
  g.drawImage(HB, -OX, -OY - 1);
  g.restore();
}
/* entre posturas clave: los numeros se mezclan, las caras cambian al llegar */
const MZ = (a, b, q) =>
  typeof a === 'number' && typeof b === 'number'
    ? mez(a, b, q)
    : Array.isArray(a) && Array.isArray(b)
      ? a.map((v, i) => mez(v, b[i], q))
      : q < 1
        ? a
        : b;
const CERO = { x: 0, y: 0, lean: 0, hx: 0, hy: 0, c: 0, L: [-7, -4], R: [6, -4], cL: [0, 0], cR: [0, 0], pl: [0, 0], pr: [0, 0], rot: 0 };
const claves = (K_, t) => {
  let a = { ...CERO, ...K_[0][1] };
  for (let i = 0; i < K_.length; i++) {
    const b = { ...a, ...K_[i][1] };
    for (const k of ['punta', 'mL', 'mR', 'trapo', 'solo', 'atras', 'cara']) if (!(k in K_[i][1]) && i) b[k] = a[k];
    if (t < K_[i][0]) {
      const p = i ? K_[i - 1][0] : K_[i][0] - 1,
        q = sua((t - p) / (K_[i][0] - p)),
        o = {};
      for (const k in b) o[k] = MZ(a[k] ?? b[k], b[k], q);
      return o;
    }
    a = b;
  }
  return a;
};
/* andar y correr con las piezas */
const anda_ = (t, z, v = 9) => {
  const s = S(t * v * PI),
    u = Math.abs(s);
  return z
    ? { pl: [s * 2, s > 0 ? -1 : 0], pr: [s * 2, s < 0 ? -1 : 0], L: [-7 + s, -5 - s], R: [6 + s, -5 + s], lean: -1, hy: u > 0.6 ? 0 : 1 }
    : { pl: [s * 1.5, s > 0 ? -2 : 0], pr: [s * 1.5, s < 0 ? -2 : 0], L: [-6 - s, -5 + s], R: [4 - s, -5 - s] };
};
const loc = (X, Y, x, y) => [x - X, y - Y];
const polvo = (g, x, y, o, n = 7, w = 26) => {
  if (o > 0 && o < 0.5)
    for (let i = 0; i < n; i++) {
      const u = (i / (n - 1) - 0.5) * 2;
      g.globalAlpha = 1 - o * 2;
      rs(g, i % 2 ? '#a08a58' : '#7f683e', [[x + u * (4 + w * o), y - S(i * 2 + 1) * 2 - o * 12, o < 0.2 ? 3 : 2, o < 0.2 ? 3 : 2]]);
    }
  g.globalAlpha = 1;
};
const golpe = (g, x, y, o) => {
  if (o < 0 || o > 0.16) return;
  const e = o < 0.08 ? 1 : 0;
  rs(g, '#fff6c8', [
    [x - 1, y - 4 - e, 2, 9 + e * 2],
    [x - 4 - e, y - 1, 9 + e * 2, 2],
  ]);
  rs(g, '#ffd45a', [
    [x - 3, y - 3, 2, 2],
    [x + 2, y - 3, 2, 2],
    [x - 3, y + 2, 2, 2],
    [x + 2, y + 2, 2, 2],
  ]);
};
const ir = (t) => [mez(97, 97, 0), mez(670, 622, sua(tr(t, 16.55, 17.3)))];
const trozos = (g, x, y, o) => {
  if (o > 0 && o < 0.6)
    for (let i = 0; i < 12; i++)
      rs(g, i % 2 ? '#c8f53c' : '#8fb51f', [[x + (az(i) - 0.5) * 60 * o, y + (az(i, 1) - 0.8) * 60 * o + 70 * o * o, 2, 2]]);
};
function agarre(L, t) {
  const p = t > 15.4 && t < 16.2 ? Math.max(0, S(((t - 15.4) / 0.8) * PI * 3)) : 0,
    zx = t < 15.12 ? mez(150, 114, tr(t, 14.6, 15.12)) : t < 16.2 ? 114 + p : 114 + sua(tr(t, 16.2, 16.5)) * 11,
    zy = 671,
    y = t < 15.2 ? via(YO, t)[1] : t < 16.2 ? 670 : ir(t)[1],
    x = t < 15.3 ? 97 : t < 16.2 ? 97 - p * 2 : 95 - S(tr(t, 16.2, 16.8) * PI) * 9 + 2 * tr(t, 16.8, 17.3),
    hx = 104 + p * 4,
    hy = y - 13;
  let z;
  if (t < 14.95) z = { ...anda_(t, 1), cara: 'izq' };
  else if (t < 16.2) {
    z = claves(
      [
        [14.95, { lean: -1, L: [-8, -5] }],
        [15.12, { lean: 2, L: [-4, -17], cL: [-3, 1], mL: 'abre', R: [8, -8], pl: [-2, 0], cara: 'boca' }],
        [15.3, { lean: -4, L: loc(zx, zy, hx, hy), cL: [0, 1], mL: 'abre', R: [8, -10], pl: [-3, 0], pr: [2, 0], cara: 'boca' }],
        [15.38, { lean: -3, c: 1, mL: 'cierra' }],
      ],
      t,
    );
    if (t > 15.3) {
      z.L = loc(zx, zy, hx, hy + 1);
      z.lean = -3 + p * 6;
      z.c = 1 + p;
      z.R = [7 - p * 2, -9 + p * 3];
      z.mL = 'cierra';
      z.cara = p > 0.4 ? 'boca' : 'izq';
    }
  } else
    z = claves(
      [
        [16.2, { lean: 3, L: [-9, -13], R: [7, -8], cara: 'boca', c: 1, mL: 'cierra', trapo: t }],
        [16.42, { lean: 6, L: [-6, -17], R: [9, -14], pl: [-4, -2], pr: [1, 0], c: 1 }],
        [16.75, { lean: 0, L: [-8, -13], R: [6, -4], pl: [-1, 0], pr: [1, 0], c: 0, cara: 'izq' }],
        [17.3, { lean: -1, L: [-8, -12] }],
      ],
      t,
    );
  let s;
  if (t < 15.3) s = { ...anda_(t, 0), cara: t > 15.05 ? 'der' : 'base' };
  else if (t < 16.2) {
    const c = S(t * 40) > 0;
    s = {
      lean: 1 + p * 2,
      hx: 1 + p * 2,
      cara: p > 0.3 ? 'susto' : 'ojos',
      c: p > 0.5 ? 1 : 0,
      L: p > 0.4 ? [-9, -9] : [-9, -6],
      R: [3 + p * 2, -13],
      cR: [3, 1],
      pl: [-3 - p, c ? -1 : 0],
      pr: [-1, c ? 0 : -1],
      punta: [hx - x, hy - y],
    };
  } else
    s =
      t < 16.8
        ? {
            ...claves(
              [
                [16.2, { lean: -2, L: [-9, -8], R: [2, -12] }],
                [16.36, { lean: -7, L: [-13, -6], R: [-2, -12], pl: [-5, 0], pr: [4, -3], cara: 'ojos' }],
                [16.58, { lean: -5, L: [-11, -10], R: [7, -9], pl: [2, -2], pr: [-3, 0] }],
                [16.8, { lean: 0, L: [-7, -5], R: [5, -5], pl: [0, 0], pr: [0, 0], cara: 'base' }],
              ],
              t,
            ),
          }
        : anda_(t, 0);
  L.push([
    zy,
    (g) => {
      pies(g, zx, zy);
      fig(g, zx, zy, 1, z);
      polvo(g, zx + 2, zy, t - 16.34);
    },
  ]);
  L.push([
    y + (t < 15.3 ? 0.2 : 1.2),
    (g) => {
      pies(g, x, y);
      if (t > 15.3 && t < 16.2) polvo(g, x - 4, y, ((t * 4) % 1) * 0.4, 4, 14);
      fig(g, x, y - (t > 16.2 && t < 16.5 ? S(tr(t, 16.2, 16.5) * PI) * 4 : 0), 0, s);
      if (t > 15.3 && t < 16.2) {
        HG;
        fig(g, zx, zy, 1, { ...z, solo: 'brazos', R: [4 + z.lean * 0.4, -6], atras: 'R' });
      }
    },
  ]);
  L.push([
    9990,
    (g) => {
      golpe(g, 107, y - 12, t - 16.2);
      trozos(g, 106, 656, t - 16.2);
    },
  ]);
  return [x, y, zx, zy];
}
function bosqueB(g, t, ui = 0, capa = false) {
  if (t < 2.7 && !capa) return conCielo(g, t, ui, bosqueB, HZB, 126, 110);
  const Z = window.ZMD,
    F0 = terreno(),
    P0 = via(YO, t),
    ag_ = t > 14.55 && t < 17.3,
    LA = [],
    GA = ag_ ? agarre(LA, t) : null,
    x = GA ? GA[0] : P0[0],
    y = GA ? GA[1] : P0[1],
    z2 = t > 12.6 && t < 17.15,
    cielo_ = t < 2.7,
    HZ = HZB;
  let cy = Math.min(BH - ALTO, y - 176 - (ALTO - BASE) / 2 + 44 * (sua(tr(t, 17.4, 18.1)) * (1 - sua(tr(t, 20.2, 21)))));
  if (t < 4.6)
    cy = mez(
      mez(HZ - 330 - (ALTO - BASE) * 0.7, Math.min(BH - ALTO, 1082 - (ALTO - BASE) / 2), sua(tr(t, 0.5, 2.3))),
      cy,
      sua(tr(t, 3, 4.6)),
    );
  if (t > 22.7) cy = Math.max(mez(-6, -7, 0), mez(y - 176, y - 212, sua(tr(t, 22.7, 27))) - (ALTO - BASE) / 2);
  if (t > 27) cy = Math.max(-6, cy);
  cy = R(cy);
  if (ui) cy = Math.min(cy, -6);
  const Y_ = t > 24 ? 60 : 0,
    luz = sua(tr(t, 17.75, 18.4)) * (1 - tr(t, 20.8, 21.1));
  let a0 = cy - Y_,
    a1 = cy + ALTO + 60;
  g.save();
  if (z2) {
    g.scale(2, 2);
    const vy = t < 15.2 ? P0[1] : mez(670, 622, sua(tr(t, 16.3, 17.3))),
      vx = P0[0] + 7 * sua(tr(t, 14.6, 15.1)) * (1 - sua(tr(t, 16.5, 17.15)));
    a0 = R(vy - ALTO / 4 + 2);
    a1 = a0 + ALTO / 2;
    g.translate(-R(tope(vx - W / 4, 0, W / 2)), -a0);
  } else g.translate(0, -cy + R(ui * (7 - 62)));
  if (a0 < 0) rs(g, '#0a1013', [[0, -80, W, 90]]);
  if (a0 < 320 && CL.naturalWidth) g.drawImage(CL, 0, 0);
  {
    const y0 = capa ? HZ : 288;
    g.drawImage(F0, 0, y0, W, BH - y0, 0, y0, W, BH - y0);
  }
  if (a0 < 330 && CL.naturalWidth) {
    g.drawImage(CL, 0, 270, 80, 30, 0, 270, 80, 30);
    g.drawImage(CL, 116, 270, 79, 30, 116, 270, 79, 30);
  }
  if (!capa && a0 < RIO + 20 && a1 > RIO - 20)
    for (let i = 0; i < 14; i++) {
      const q = ((az(i, 90) * W + t * (12 + (i % 5) * 4)) % (W + 20)) - 10;
      rs(g, i % 3 ? '#3f7885' : '#7fb0b4', [[q, rio(q) - 5 + az(i, 91) * 10, 5, 1]]);
    }
  const L = [];
  for (const [oy, k, ox, F] of OBJ)
    if (oy > a0 - 4 && oy - 80 < a1 && (!cielo_ || oy > HZ + 2))
      L.push([
        oy,
        () => {
          let dx = 0;
          for (let i = 0; i < 21; i++) {
            const e = HORDA[i];
            if (Math.abs(t - e[0] - 0.2) < 0.45 && Math.hypot(e[1] - ox, e[2] - oy) < 26) dx = R(S(t * 40 + ox) * 1.4);
          }
          co(g, k, ox + dx, oy, F, oy < 420 && oy > 290 ? Math.max(0, R(((420 - oy) / 130) * 6.5)) : 0);
          if (k === 'cocheH1' && Math.floor(t * 2.6) % 2)
            for (const q of [-16, 15]) {
              rs(g, '#ff8a2a', [[ox + q, oy - 7, 2, 2]]);
              halo(g, ox + q + 1, oy - 6, 20, '#ff7a2a', 0.5);
            }
        },
      ]);
  const quieto = (t > 2.75 && t < 3.35) || (t > 20.4 && t < 22.7) || (t > 12.75 && t < 13.9) || t > 28.1,
    corre = t > 2.3 && !quieto,
    f = Math.floor(t * (t > 22.7 ? 5.5 : 9)) % 2;
  LA.forEach(([a, f]) => L.push([a, () => f(g)]));
  if (ag_ && t < 15.15) L.push([9999, () => aviso(g, 2, R(GA[2]), R(GA[3] - 27), t * 1000, 14700)]);
  for (let k = 0; k < 12; k++) {
    const o = t - 14.6;
    if (o > 0 && o < 0.6)
      L.push([
        690,
        () => rs(g, k % 2 ? '#6f8f42' : '#93903f', [[146 + (az(k, 3) - 0.5) * 80 * o * 1.6, 666 - az(k, 4) * 50 * o + 90 * o * o, 3, 2]]),
      ]);
  }
  if (t >= 17.3 && t < 21.3) {
    const h = tr(t, 19.4, 21.3) ** 1.3,
      mie = t > 18.4 && t < 19.5,
      u = 125 + h * 90,
      v = 671 + sua(tr(t, 18.4, 18.9)) * 9 + h * 90;
    if (h < 1)
      L.push([
        v,
        () => {
          g.globalAlpha = 1 - tr(h, 0.75, 1);
          pies(g, u, v);
          g.drawImage(Z.zombi(mie ? 'come1' : Math.floor(t * 6) % 2 ? 'paso1' : 'paso2', 0), R(u - 9 + (mie ? S(t * 50) : 0)), R(v - 17));
          g.globalAlpha = 1;
        },
      ]);
  }
  if (t > 2.3 && !ag_)
    L.push([
      y,
      () => {
        const ag = enAgua(x, y);
        if (!ag) pies(g, x, y);
        let po = corre ? (f ? 'paso1' : 'paso2') : 'base',
          F = 1,
          gi = 0,
          dy = corre ? Math.abs(S(t * (t > 22.7 ? 8.6 : 14))) * (t > 22.7 ? -2 : -3) : 0,
          tx = 0;
        if (t > 2.75 && t < 3.35) po = t < 3.05 ? 'izq' : 'susto1';
        if (t > 12.75 && t < 13.9) {
          po = t > 13.2 ? 'susto1' : 'izq';
          dy = t > 13.2 && t < 13.5 ? -S(((t - 13.2) / 0.3) * PI) * 6 : 0;
        }
        if (t > 20.4 && t < 22.7) {
          const q = t - 20.4;
          po = q < 0.7 ? (Math.floor(q * 5) % 2 ? 'baja' : 'base') : q < 1.1 ? 'izq' : q < 1.5 ? 'der' : 'base';
        }
        if (t > 28.1) {
          F = t > 28.9 && t < 29.5 ? -1 : 1;
          po = t > 28.5 && t < 29.7 ? 'base' : 'manos1';
          tx = t > 29.8 ? R(S(t * 40) * 0.7) : 0;
        }
        if (gi) {
          g.save();
          g.translate(R(x), R(y - 9 + dy));
          g.rotate((Math.round(gi / (PI / 2)) * PI) / 2);
          g.drawImage(Z.elYo('susto1'), -9, -9);
          g.restore();
        } else muneco(Z, g, po, x + tx, y + dy, F);
        if (ag) salpica(g, x, y, t);
        else if (corre && t < 22)
          for (let i = 0; i < 3; i++) {
            const q = (t * 3 + i / 3) % 1;
            g.globalAlpha = (1 - q) * 0.5;
            rs(g, '#6d6b3f', [[x + S(i * 4) * 6, y + q * 12, 3, 2]]);
            g.globalAlpha = 1;
          }
      },
    ]);
  HORDA.forEach((V, i) => {
    const p = zeta(i, t);
    if (!p || p[2] >= 1) return;
    const [u, v, h] = p,
      a = V[0];
    if (Math.abs(V[2] - 1320) > 30)
      for (let k = 0; k < 10; k++) {
        const o = t - a - 0.05;
        if (o > 0 && o < 0.6)
          L.push([
            V[2] + 1,
            () =>
              rs(g, k % 2 ? '#6f8f42' : '#93903f', [
                [V[1] + (az(k, i) - 0.5) * 80 * o * 1.6, V[2] - 12 - az(k, i + 3) * 50 * o + 90 * o * o, 3, 2],
              ]),
          ]);
      }
    const mie = t > 18.4 && t < 19.5 + i * 0.04;
    L.push([
      v,
      () => {
        const ag = enAgua(u, v),
          s = Math.floor(t * 6 + i * 0.37) % 2,
          im = Z.zombi(mie ? 'come1' : s ? 'paso1' : 'paso2', V[3]),
          sa = t - a < 0.4 ? S(((t - a) / 0.4) * PI) * 10 : 0;
        g.globalAlpha = 1 - tr(h, 0.75, 1);
        if (!ag) pies(g, u, v);
        g.drawImage(im, R(u - 9 + (mie ? S(t * 50 + i) : 0)), R(v - 17 - sa));
        if (ag) salpica(g, u, v, t + i);
        g.globalAlpha = 1;
      },
    ]);
    if (t < 14.7 && (t - a < 1.8 || i === 0)) L.push([9999, () => aviso(g, 2, R(u), R(v - 27), t * 1000, a * 1000 + 300)]);
  });
  L.sort((a, b) => a[0] - b[0]).forEach((o) => o[1]());
  if (a1 > 1200) humo(g, 73, 1240, t, 8);
  if (t > 17.3 && t < 20) {
    rs(g, '#c8f53c', [[115, 676, 5, 4]]);
    rs(g, '#8fb51f', [[117, 679, 4, 3]]);
  }
  if (capa) g.globalCompositeOperation = 'source-atop';
  g.globalAlpha = 0.26;
  g.fillStyle = '#0c1c3a';
  g.fillRect(-20, 300, W + 40, BH);
  g.globalAlpha = 1;
  const X = t < 2.3 ? 62 : x,
    Y = t < 2.3 ? 1248 : y - 8,
    q = tr(t, 22.7, 26),
    n = g.createRadialGradient(X, Y, 30, X, Y, mez(158, 140, q));
  n.addColorStop(0, '#0a0e1c00');
  n.addColorStop(1, '#0a0e1c94');
  g.fillStyle = n;
  g.fillRect(-20, -100, W + 40, BH + 200);
  g.globalCompositeOperation = 'source-over';
  if (capa) {
    g.restore();
    return cy;
  }
  if (t > 17.7 && t < 21.1) {
    const oy = mez(642, 624, sua(tr(t, 17.7, 18.5))) + S(t * 3) * 2;
    halo(g, 97, oy, 90, '#5fb8e0', luz * 0.55);
    orbe(g, 97, oy, 4, t, luz);
  }
  if (a0 < 40) {
    const u = g.createLinearGradient(0, 0, 0, 24);
    u.addColorStop(0, '#0a1013');
    u.addColorStop(1, '#0a101300');
    g.fillStyle = u;
    g.fillRect(0, -2, W, 26);
  }
  g.restore();
  lluvia(g, t, 0.8 * (1 - tr(t, 23, 25)));
}
const enY = (py) => {
  for (let i = 1; i < YO.length; i++)
    if (YO[i][2] <= py && YO[i - 1][2] > py) {
      const [a, , p] = YO[i - 1],
        [b, , q] = YO[i];
      return a + ((p - py) / (p - q)) * (b - a);
    }
  return 99;
};

const FIN = 31;
/* ---------- sonido ---------- */
let ac = null,
  sal = null;
const RU = {};
const ruido = () =>
  (RU.b ??= (() => {
    const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  })());
const aire = (t, d, f0, f1, v, q = 1.2, tipo = 'bandpass', at = 0.02) => {
  const s = ac.createBufferSource(),
    f = ac.createBiquadFilter(),
    G = ac.createGain();
  s.buffer = ruido();
  s.loop = true;
  f.type = tipo;
  f.Q.value = q;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(f1, t + d);
  G.gain.setValueAtTime(0.0001, t);
  G.gain.linearRampToValueAtTime(v, t + at);
  G.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(f).connect(G).connect(sal);
  s.start(t, Math.random());
  s.stop(t + d + 0.05);
};
const tono = (t, d, L, v, tipo = 'sine', lp = 0, at = 0.02) => {
  const o = ac.createOscillator(),
    G = ac.createGain();
  o.type = tipo;
  o.frequency.setValueAtTime(L[0], t);
  L.slice(1).forEach((h, i) => o.frequency.exponentialRampToValueAtTime(h, t + (d * (i + 1)) / (L.length - 1)));
  G.gain.setValueAtTime(0.0001, t);
  G.gain.linearRampToValueAtTime(v, t + at);
  G.gain.exponentialRampToValueAtTime(0.0001, t + d);
  if (lp) {
    const f = ac.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = lp;
    o.connect(G).connect(f).connect(sal);
  } else o.connect(G).connect(sal);
  o.start(t);
  o.stop(t + d + 0.05);
};
const SO = {
  paso: (t, v = 1) => {
    aire(t, 0.09, 420, 140, 0.5 * v, 0.8, 'lowpass', 0.004);
    aire(t + 0.02, 0.06, 2600, 1500, 0.05 * v, 1);
  },
  chof: (t) => {
    aire(t, 0.4, 1800, 500, 0.5, 0.7);
    aire(t + 0.05, 0.3, 3800, 1800, 0.16, 1);
    tono(t, 0.14, [240, 90], 0.2);
  },
  respira: (t, v = 1) => {
    aire(t, 0.26, 900, 1500, 0.1 * v, 2, 'bandpass', 0.12);
    aire(t + 0.32, 0.36, 1300, 600, 0.13 * v, 2, 'bandpass', 0.05);
  },
  late: (t, v = 1) => {
    tono(t, 0.16, [72, 44], 0.42 * v);
    tono(t + 0.2, 0.16, [64, 40], 0.3 * v);
  },
  grunye: (t, h = 92, v = 1) => {
    tono(t, 0.95, [h, h * 1.3, h * 0.8], 0.15 * v, 'sawtooth', 520, 0.12);
    tono(t, 0.95, [h * 1.02, h * 1.36, h * 0.78], 0.1 * v, 'square', 380, 0.15);
    aire(t, 0.9, 500, 320, 0.12 * v, 3, 'bandpass', 0.15);
  },
  mata: (t) => {
    aire(t, 0.32, 3200, 1400, 0.3, 0.8);
    aire(t + 0.06, 0.2, 900, 400, 0.2, 1);
  },
  golpe: (t) => {
    tono(t, 0.5, [120, 38], 0.5);
    aire(t, 0.22, 700, 160, 0.4, 0.8, 'lowpass', 0.004);
  },
  rasga: (t) => {
    for (let i = 0; i < 9; i++) aire(t + i * 0.024, 0.035, 2200 + i * 330, 2600 + i * 330, 0.32, 1.4, 'bandpass', 0.003);
    aire(t + 0.2, 0.35, 1600, 400, 0.2, 0.8);
  },
  susto: (t) => {
    [311, 330, 466, 494].forEach((h) => tono(t, 1.1, [h, h * 1.03], 0.055, 'sawtooth', 2400, 0.01));
    tono(t, 0.7, [90, 40], 0.35);
  },
  magia: (t) => {
    [523, 659, 784, 988, 1175].forEach((h, i) => {
      tono(t + i * 0.13, 1.7, [h * 0.99, h], 0.06, 'sine', 0, 0.15);
      tono(t + i * 0.13 + 0.02, 1.2, [h * 2.01, h * 2], 0.015, 'sine', 0, 0.1);
    });
    tono(t, 2.6, [180, 262, 196], 0.1, 'triangle', 700, 0.6);
  },
  lamen: (t) => tono(t, 1.7, [760, 520, 640, 330], 0.07, 'sine', 0, 0.4),
  huye: (t) => [120, 104, 138].forEach((h, i) => tono(t + i * 0.16, 0.5, [h * 1.7, h], 0.12, 'sawtooth', 700, 0.03)),
  calma: (t) => [131, 196, 247, 330].forEach((h, i) => tono(t + i * 0.28, 4.2, [h, h], 0.05, 'triangle', 900, 1)),
  tirita: (t) => {
    for (let i = 0; i < 6; i++) aire(t + i * 0.07, 0.03, 3000, 2600, 0.06, 4, 'bandpass', 0.003);
  },
  lobo: (t) => lobo(ac, sal, t, 320, 0.07),
  choque: (t) => {
    aire(t, 0.5, 260, 90, 0.9, 0.7, 'lowpass', 0.004);
    tono(t, 0.4, [90, 34], 0.5);
    for (let i = 0; i < 9; i++) aire(t + 0.05 + i * 0.05 + Math.random() * 0.03, 0.07, 4200 + i * 300, 3600, 0.16, 5, 'bandpass', 0.003);
  },
  vapor: (t) => aire(t, 3.4, 5200, 3000, 0.035, 0.8, 'bandpass', 0.3),
  puerta: (t) => {
    tono(t, 0.3, [420, 260, 520], 0.035, 'sawtooth', 1500);
    aire(t + 0.05, 0.1, 500, 200, 0.3, 0.8, 'lowpass', 0.004);
  },
  tension: (t) => {
    tono(t, 3.4, [55, 58, 65], 0.16, 'sawtooth', 180, 1);
  },
};
const comun = [];
for (let t = 2.6; t < 12; t += 0.27) comun.push([t, 'paso', t < 4.5 ? 0.4 : 1]);
for (let t = 4.8; t < 12.5; t += 0.75) comun.push([t, 'respira', 1]);
for (let t = 8.8; t < 17.4; t += t < 12 ? 0.8 : 0.55) comun.push([t, 'late', 0.8]);
comun.push(
  [0.12, 'choque'],
  [0.6, 'vapor'],
  [1.5, 'lobo'],
  [2.2, 'puerta'],
  [3.1, 'grunye', 88, 0.7],
  [8.6, 'tension'],
  [12.9, 'susto'],
  [14.9, 'grunye', 84, 1.2],
  [15.45, 'golpe'],
  [16.25, 'rasga'],
  [18.3, 'magia'],
  [19, 'lamen'],
  [19.2, 'huye'],
  [25.2, 'calma'],
);
for (const t of [21.6, 22.4, 23.1]) comun.push([t, 'respira', 0.8]);
for (let t = 24.75; t < 28; t += 0.37) comun.push([t, 'paso', 0.5]);
comun.push([29.9, 'tirita'], [30.6, 'tirita']);
const EV = [
  ...comun,
  [enY(790), 'chof'],
  [13.2, 'chof'],
  [5.4, 'mata'],
  [6.1, 'mata'],
  [6.8, 'mata'],
  [6.2, 'grunye', 98, 0.8],
  [7.4, 'mata'],
  [8.4, 'mata'],
  [9, 'grunye', 92],
  [9.4, 'mata'],
  [9.5, 'grunye', 80],
  [9.9, 'mata'],
  [11, 'grunye', 104],
  [16.8, 'golpe'],
  [17, 'grunye', 88],
].concat(
  Array.from({ length: 12 }, (_, i) => [16.95 + i * 0.27 + 0.3, 'paso', 0.8]),
  [
    [23, 'paso', 0.5],
    [23.4, 'paso', 0.5],
    [23.8, 'paso', 0.5],
    [24.2, 'paso', 0.5],
    [24.5, 'paso', 0.5],
  ],
);
EV.sort((a, b) => a[0] - b[0]);

/* un fotograma. t: segundos de pelicula; vivo: los que llevabas en la pantalla de inicio */
function cuadro(c, t, vivo = 0) {
  const g = c.getContext('2d'),
    traje = puesto.traje;
  if (c.width !== W || c.height !== ALTO) {
    c.width = W;
    c.height = ALTO;
  }
  VIVO = vivo;
  puesto.traje = { color: 0, bolsa: 0 };
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.imageSmoothingEnabled = false;
  g.globalAlpha = 1;
  g.fillStyle = K;
  g.fillRect(0, 0, W, ALTO);
  try {
    g.save();
    bosqueB(g, t);
    g.restore();
  } finally {
    puesto.traje = traje;
  }
}
const prepara = () => {
  if (!CL.src) CL.src = 'claro.png';
};
/* el sonido: viento y lluvia de fondo, y cada cosa a su hora. Devuelve como seguirlo y como callarlo */
function banda(audio) {
  ac = audio;
  sal = ac.createGain();
  sal.gain.value = 0.8;
  sal.connect(ac.destination);
  const bucle = (tipo, f, v) => {
    const s = ac.createBufferSource(),
      F = ac.createBiquadFilter(),
      G = ac.createGain();
    s.buffer = ruido();
    s.loop = true;
    F.type = tipo;
    F.frequency.value = f;
    G.gain.value = v;
    s.connect(F).connect(G).connect(sal);
    s.start();
    return [s, G];
  };
  const viento = bucle('lowpass', 420, 0.07),
    agua = bucle('highpass', 5200, 0.022),
    suyo = sal;
  let i = 0;
  return {
    va(t) {
      for (; i < EV.length && EV[i][0] <= t; i++) {
        const [q, k, ...a] = EV[i];
        if (t - q < 0.4) SO[k](ac.currentTime + 0.01, ...a);
      }
      if (t > 23) agua[1].gain.setTargetAtTime(0, ac.currentTime, 0.7);
    },
    calla(d = 0.12) {
      suyo.gain.setTargetAtTime(0, ac.currentTime, d);
      for (const [s] of [viento, agua]) s.stop(ac.currentTime + d * 6);
      setTimeout(() => suyo.disconnect(), d * 7000);
    },
  };
}

export { ALTO, FIN, estira, W, banda, cuadro, prepara };
