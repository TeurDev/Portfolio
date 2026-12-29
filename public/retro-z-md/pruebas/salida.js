// Como se marca la salida: farol en el claro; flecha dorada y luciernagas en el bosque.
import { G1, G2, G3, K, M1, M2, M3, S, mez, rs, tope } from './base.js';

const R = Math.round;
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
/* x: centro del poste; y: su pie. v: 0 apagado, 1 encendido */
const vaiven = (v, t) => (v > 0 ? R(S(t / 620) * 1.2) : 0);
const luzFarol = (g, x, y, v, t) => halo(g, x - 16, y - 2, 50, '#ffb84d', v * (0.46 + S(t / 130) * 0.02));
function farol(g, x, y, v, t) {
  const h = 40,
    u = x - 14 + vaiven(v, t),
    w = y - h + 8;
  rs(g, K, [
    [x - 3, y - h - 1, 6, h + 1],
    [x - 2, y - h - 2, 4, 1],
  ]);
  // la misma madera de los postes de la valla; de noche se oscurece con ellos
  const [a, b, c] = [M1, M2, M3];
  rs(g, b, [[x - 2, y - h, 4, h - 1]]);
  rs(g, a, [[x - 2, y - h, 1, h - 1]]);
  rs(g, c, [[x + 1, y - h, 1, h - 1]]);
  rs(g, K, [
    [x - 14, y - h + 1, 12, 5],
    [x - 7, y - h + 6, 4, 2],
    [x - 5, y - h + 8, 2, 2],
  ]);
  rs(g, b, [
    [x - 13, y - h + 2, 12, 3],
    [x - 6, y - h + 5, 3, 2],
    [x - 4, y - h + 7, 1, 2],
  ]);
  rs(g, a, [[x - 13, y - h + 2, 12, 1]]);
  rs(g, K, [
    [x - 11, y - h + 6, 1, 2],
    [u + 1, w - 1, 5, 2],
    [u - 1, w + 1, 9, 11],
  ]);
  rs(g, G3, [
    [u, w + 1, 7, 2],
    [u, w + 10, 7, 1],
    [u + 2, w, 3, 1],
  ]);
  rs(g, v > 0.3 ? G1 : G2, [
    [u, w + 1, 6, 1],
    [u, w + 10, 3, 1],
  ]);
  rs(g, '#3b4334', [[u + 1, w + 3, 5, 7]]);
  rs(g, '#59634e', [
    [u + 1, w + 4, 1, 4],
    [u + 2, w + 4, 1, 2],
  ]);
  rs(g, '#1a1d14', [[u + 3, w + 7, 1, 3]]);
  rs(g, G2, [[u + 2, w + 9, 3, 1]]);
}
/* La llama va aparte: se pinta encima de la noche */
function llama(g, x, y, v, t) {
  if (v <= 0.3) return;
  const u = x - 14 + vaiven(v, t),
    w = y - 32;
  rs(g, '#d9822b', [[u + 1, w + 3, 5, 7]]);
  rs(g, '#ffd45a', [[u + 2, w + 4, 3, 6]]);
  rs(g, '#fff6c8', [[u + 3, w + 5 + (Math.floor(t / 120) % 2), 1, 4]]);
  halo(g, u + 3, w + 6, 15, '#ffd45a', v * 0.55);
  for (let i = 0; i < 2; i++) {
    const q = t / (300 + i * 90) + i * 2;
    rs(g, '#f3e9b8', [[R(u + 3 + Math.cos(q) * (9 + i * 2)), R(w + 6 + S(q * 1.7) * 6), 1, 1]]);
  }
}
/* Al encenderse parpadea dos veces antes de quedarse */
const prende = (e) => (e < 90 ? 0.9 : e < 190 ? 0 : e < 260 ? 0.8 : e < 380 ? 0.1 : 1);
/* Flecha tumbada en el suelo. v: 0 de lejos, 1 estas encima */
function flecha(g, x, y, v, t) {
  halo(g, x, y + 1, 18, '#ffd45a', mez(0.16, 0.34, v));
  const F = (c, d, a) => {
    g.globalAlpha = a;
    rs(g, c, [[x - 2 - d, y - 7 - d, 5 + 2 * d, 8 + d]]);
    for (let i = 0; i < 6; i++) rs(g, c, [[x - 6 + i - d, y + 1 + i, 13 - 2 * i + 2 * d, 1]]);
    if (d) rs(g, c, [[x - 1, y + 7, 3, 1]]);
    g.globalAlpha = 1;
  };
  F('#3a2508', 1, 0.28);
  F('#ffd45a', 0, mez(0.42 + S(t / 700) * 0.08, 0.66, v));
}
const azar = (a, b) => {
  const q = S(a * 127.1 + b * 311.7) * 43758.5453;
  return q - Math.floor(q);
};
/* Sueltas alrededor; al pisar la salida tiran hacia fuera, cada una a su aire */
function luciernagas(g, X, Y, v, t) {
  for (let i = 0; i < 14; i++) {
    const a = t / (700 + i * 60) + i * 1.9,
      lx = X + Math.cos(a) * (10 + (i % 4) * 5),
      ly = Y - 4 + S(a * 1.4 + i) * (9 + (i % 3) * 4),
      n = t / (1250 + azar(i, 1) * 1300) + azar(i, 2),
      c = Math.floor(n), // cada viaje sale de otro sitio y con otro rumbo
      q = n - c,
      x0 = (azar(i, c) - 0.5) * 24,
      fx = X + x0 * (0.6 + q * 0.5) + S(t / (190 + i * 17) + i * 2.3) * (2 + azar(c, i) * 3.5) + S(q * 7 + c * 1.7) * 3,
      fy = Y - 26 + (q + S(q * 6.28 + i) * 0.07) * 60 + S(t / (260 + i * 11) + i) * 2.6,
      x = R(mez(lx, fx, v)),
      y = R(mez(ly, fy, v)),
      nace = mez(1, tope(Math.min(q * 6, (1 - q) * 5)), v),
      b = tope(S(t / 240 + i * 1.3) * 0.6 + 0.5 + v * 0.25, 0.12) * nace;
    halo(g, x, y, 7, '#ffc23d', b * 0.5);
    g.globalAlpha = b;
    rs(g, i % 3 ? '#ffe08a' : '#fff6c8', [[x, y, 2, 2]]);
    g.globalAlpha = 1;
  }
}

export { farol, flecha, llama, luciernagas, luzFarol, prende };
