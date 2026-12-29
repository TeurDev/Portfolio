// Lo que hay mas alla del mapa: suelos, ciudad, carreteras, bosque, niebla... y las combinaciones.
import { K, M1, M2, M3, O0, PI, S, T, V1, V2, azar, cosa, filas, i_, lienzo, mez, p, rs, tope } from './base.js';
import { PARED, sombraMz, vidrio } from './piezas.js';
import { sirena, suena } from './sonido.js';

const FUERA = 56;
const VE = 34;
const NOCHE = '#0a0f0a';
const tinte = {};
const oscuro = (k, a) =>
  (tinte[k + a] ??= (() => {
    const o = cosa(k),
      c = lienzo(48, 40),
      g = c.getContext('2d');
    g.drawImage(o, 0, 0);
    g.globalCompositeOperation = 'source-atop';
    g.globalAlpha = a;
    g.fillStyle = NOCHE;
    g.fillRect(0, 0, 48, 40);
    return c;
  })());
const ladoDe = (n, x, y) => {
  const a = T - y,
    b = y - (n.H + 1) * T,
    c = T - x,
    d = x - (n.W + 1) * T,
    m = Math.max(a, b, c, d);
  return m === a ? 0 : m === b ? 1 : m === c ? 2 : 3;
};
const estiloEn = (n, x, y) => (n.op.borde === 11 ? n.lados[ladoDe(n, x, y)] : n.op.borde);
const CAMPO = [2, 3, 4, 5, 10];
const ENCHUFE = (n, l) => (n.op.borde === 11 ? n.lados[l] : n.op.borde);
const fueraDe = (n, x, y) => Math.hypot(Math.max(T - x, 0, x - (n.W + 1) * T), Math.max(T - y, 0, y - (n.H + 1) * T));
/* Suelos: 1 cesped, 2 campo arado, 3 pasto seco, 4 tierra y hierba, 5 adoquin, 6 asfalto roto, 7 baldosas, 8 barro, 9 hojarasca */
const pisos = {};
const GAMA = {
  2: ['#a47743', '#7a5530', '#2a1d0e', '#3a2a16', '#8c6a40'],
  4: ['#a47743', '#6d4a28', '#2a1d0e', '#40331a', '#7a5a34'],
  8: ['#8c6a40', '#6b4a2a', '#22190d', '#33301a', '#5a4c26'],
  5: ['#a9ad94', '#7d826c', '#262a1f', '#3a3e30', '#5b4a2c'],
  6: ['#7d826c', '#5a5e4e', '#16180f', '#262a1f', '#5b4a2c'],
  7: ['#b9bda6', '#8a8f78', '#2a2e22', '#40442f', '#5b4a2c'],
};
const tierra = { gama: null };
function sueloDe(id, W, H) {
  const Z = window.ZMD;
  if (id === 1) return Z.suelo(W, H, false);
  const q = id + ':' + W + 'x' + H;
  if (pisos[q]) return pisos[q];
  const w = (W + 2) * T,
    h = (H + 2) * T,
    c = lienzo(w, h),
    g = c.getContext('2d'),
    R = azar(W * 31 + H + id * 7),
    n = (k) => Math.floor(R() * k),
    el = (L) => L[n(L.length)];
  const B = {
    2: ['#56431f', '#503e1d'],
    3: ['#6f6b30', '#68642c'],
    4: ['#526426', '#4b5c22'],
    5: ['#5c604d', '#565a48'],
    6: ['#41453a', '#3c4035'],
    7: ['#6c705e', '#656957'],
    8: ['#504d28', '#4a4824'],
    9: ['#4c5a24', '#465320'],
  }[id];
  const mata = (x, y, a, b) => {
    p(g, a, x, y, 1, 3);
    p(g, b, x + 2, y - 1, 1, 4);
    p(g, a, x + 4, y + 1, 1, 2);
  };
  for (let r = 0; r < H + 2; r++)
    for (let k = 0; k < W + 2; k++) {
      const x = k * T,
        y = r * T,
        z = R();
      p(g, B[(r + k) % 2], x, y, T, T);
      if (id === 2) {
        for (const v of [2, 10]) {
          p(g, '#66502a', x, y + v, T, 1);
          p(g, '#453418', x, y + v + 1, T, 2);
        }
        if (z < 0.1) {
          p(g, '#8a7a2c', x + 5, y + 6, 1, 4);
          p(g, '#a8923a', x + 8, y + 7, 1, 3);
        } else if (z < 0.17) mata(x + 5, y + 6, '#6b7a34', '#7f9a3f');
        else if (z < 0.23) p(g, '#8c6a40', x + 4 + n(6), y + 6, 2, 1);
      }
      if (id === 3) {
        for (let i = 0; i < 4; i++) p(g, el(['#7f7a3a', '#5c5826']), x + n(14), y + n(14), 1 + n(2), 1);
        if (z < 0.2) mata(x + 4 + n(5), y + 5 + n(6), '#93894a', '#b0a258');
        else if (z < 0.25) mata(x + 5, y + 7, '#6b7a34', '#7f9a3f');
      }
      if (id === 5) {
        for (let v = 0; v < 3; v++) {
          const Y = y + v * 5 + (v ? 1 : 0),
            o = ((r * 3 + v) % 2) * 4;
          p(g, '#484c3c', x, Y, T, 1);
          for (let a = o; a < T; a += 8) {
            p(g, '#484c3c', x + a, Y, 1, 5);
            if (R() < 0.16) p(g, el(['#676b57', '#50543f']), x + a + 1, Y + 1, Math.min(7, T - a - 1), v === 2 ? 5 : 4);
          }
        }
        if (z < 0.09) {
          p(g, V2, x + 4, y + 5, 5, 1);
          p(g, '#7f9a3f', x + 5, y + 3, 1, 3);
          p(g, '#93b04a', x + 7, y + 2, 1, 4);
        }
      }
      if (id === 6) {
        for (let i = 0; i < 2; i++) p(g, el(['#4b4f43', '#33372c']), x + n(14), y + n(14), 1 + n(2), 1);
      }
      if (id === 7) {
        p(g, '#50543f', x, y, T, 1);
        p(g, '#50543f', x, y, 1, T);
        p(g, '#777b68', x + 1, y + 1, T - 1, 1);
        if (z < 0.1) {
          let a = 3 + n(4);
          for (let v = 1; v < 15; v++) {
            p(g, '#50543f', x + a, y + v);
            if (R() < 0.6) a = tope(a + 1, 1, 14);
          }
        } else if (z < 0.15) {
          p(g, '#50543f', x + 1, y + 1, 15, 15);
          p(g, '#5b4a2c', x + 2, y + 2, 14, 14);
          p(g, '#46371f', x + 2, y + 2, 14, 2);
          mata(x + 6, y + 8, '#6b7a34', '#7f9a3f');
        }
      }
      if (id === 8) {
        for (let i = 0; i < 3; i++) p(g, el(['#5c582e', '#3f3d1e']), x + n(13), y + n(14), 2 + n(2), 1);
        if (z < 0.12) mata(x + 4 + n(5), y + 6, '#6b7a34', '#7f9a3f');
      }
      if (id === 9) {
        for (let i = 0; i < 3; i++) p(g, el(['#58682b', '#3d4a1b']), x + n(14), y + n(14), 1 + n(2), 1);
        for (let i = 0; i < 3; i++)
          if (R() < 0.75) {
            const a = x + n(13),
              b = y + n(14),
              t = el([
                ['#8a6a2c', '#a8843a'],
                ['#7a4a28', '#94603a'],
                ['#85782e', '#a8944a'],
              ]);
            p(g, t[0], a, b, 3, 2);
            p(g, t[1], a, b, 2, 1);
          }
        if (z < 0.07) mata(x + 5, y + 6, '#7f9a3f', '#93b04a');
      }
    }
  if (id === 4 || id === 8)
    for (let y = 0; y < h; y += 2)
      for (let x = 0; x < w; x += 2) {
        const f = S(x / 21 + 1.3) + S(y / 17 + x / 41) + S((x + y) / 29) * 0.8;
        if (id === 4) {
          if (f > 0.55) {
            p(g, (Math.floor(x / T) + Math.floor(y / T)) % 2 ? '#5e4a28' : '#584524', x, y, 2, 2);
            if (R() < 0.035) p(g, el(['#75603a', '#48371b']), x, y, 2, 1);
          } else if (f > 0.4) p(g, '#4c4c22', x, y, 2, 2);
          else if (R() < 0.03) p(g, el(['#5f7330', '#435219']), x, y, 2, 1);
        } else if (f > 2.05) p(g, f > 2.3 ? '#2f5048' : '#3a3a1e', x, y, 2, 2);
      }
  if (id === 4 || id === 8)
    for (let i = 0; i < (W * H) / 9; i++) {
      const x = n(w - 8),
        y = n(h - 8),
        f = S(x / 21 + 1.3) + S(y / 17 + x / 41) + S((x + y) / 29) * 0.8;
      if (id === 4 && f < 0.3) mata(x, y, '#7f9a3f', '#93b04a');
      if (id === 8 && f > 2.45) p(g, '#5f9a86', x, y, 4, 1);
    }
  if (id === 6)
    for (let i = 0; i < (W * H) / 7; i++) {
      let x = n(w),
        y = n(h),
        d = R() * 6.3;
      for (let k = 0; k < 16 + n(22); k++) {
        p(g, '#23261d', x, y, 2, 1);
        if (k % 3 === 0) p(g, '#4b4f43', x, y + 1);
        d += (R() - 0.5) * 0.9;
        x += Math.cos(d);
        y += S(d) * 0.8;
        if (k % 13 === 9 && R() < 0.6) {
          p(g, V2, x - 1, y, 4, 1);
          p(g, '#7f9a3f', x, y - 2, 1, 2);
          p(g, '#93b04a', x + 2, y - 3, 1, 3);
        }
      }
    }
  return (pisos[q] = c);
}
const AZOTEA = { 1: ['#6b4438', '#5a372d'], 2: ['#6d5833', '#5b4a2c'], 3: ['#63684f', '#565a49'] };
function hueco(g, X, Y, A, c, n, luz) {
  p(g, K, X + 1, Y, 14, 12);
  p(g, A.marco, X + 2, Y + 1, 12, 10);
  p(g, luz ? '#c9862e' : '#12150a', X + 3, Y + 2, 10, 8);
  if (luz) p(g, '#ffd45a', X + 3, Y + 6, 10, 4);
  vidrio(g, c, n, X + 3, Y + 2, A);
  p(g, A.marco, X + 1, Y + 10, 14, 1);
}
const pared = (g, A, x, y, w, h) => {
  for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) p(g, A.pinta(a, b), x + a, y + b);
};
function edificio_(g, R, x, y, w, h, mat, abierto, frente) {
  // y..y+h es lo que se ve desde arriba; debajo, la fachada
  const A = PARED[mat],
    [c1, c2] = AZOTEA[mat];
  x = Math.round(x);
  y = Math.round(y);
  w = Math.round(w);
  h = Math.round(h);
  p(g, K, x - 1, y - 1, w + 2, h + 2 + (frente ? 16 : 0));
  p(g, A.tapa[1], x, y, w, h);
  p(g, A.tapa[0], x, y, w, 1);
  p(g, A.tapa[0], x, y, 1, h);
  const X = x + 5,
    Y = y + 5,
    W = w - 10,
    H = h - 10;
  p(g, K, X - 1, Y - 1, W + 2, H + 2);
  if (abierto) {
    for (let b = 0; b < H; b++) p(g, b % 4 === 0 ? '#6d5833' : b % 4 === 3 ? '#46371f' : '#5b4a2c', X, Y + b, W, 1);
    for (let b = 0; b < H; b += 4) p(g, '#46371f', X + ((b * 7 + 5) % Math.max(4, W)), Y + b, 1, 4);
    if (H > 20) {
      pared(g, A, X, Y, W, 13);
      p(g, K, X, Y + 13, W, 1);
      for (let a = 5; a + 15 < W; a += 22) hueco(g, X + a, Y, A, R() < 0.4 ? 'V' : 'v', Math.floor(R() * 5));
      if (H > 34 && W > 26) g.drawImage(cosa(R() < 0.5 ? 'caja' : 'madera'), X + W / 2 - 16, Y + H - 41);
    }
    if (R() < 0.6)
      rs(g, V2, [
        [X, Y + H - 5, 6, 5],
        [X + 6, Y + H - 2, 4, 2],
      ]);
  } else {
    p(g, c1, X, Y, W, H);
    for (let b = 4; b < H; b += 6) p(g, c2, X, Y + b, W, 1);
    p(g, '#00000030', X, Y, W, 3);
    p(g, '#00000030', X, Y, 3, H);
    const q = R(),
      a = X + 5 + R() * Math.max(0, W - 26),
      b = Y + 5 + R() * Math.max(0, H - 24);
    if (q < 0.3 && H > 16) {
      p(g, K, a, b, 14, 11);
      p(g, A.marco, a + 1, b + 1, 12, 9);
      p(g, '#35507a', a + 2, b + 2, 10, 7);
      rs(g, '#a9c6e8', [
        [Math.round(a) + 3, Math.round(b) + 3, 3, 1],
        [Math.round(a) + 3, Math.round(b) + 4, 1, 2],
      ]);
      p(g, A.marco, a + 6, b + 1, 1, 9);
    } else if (q < 0.62 && H > 14) {
      p(g, K, a, b, 9, 13);
      p(g, A.tapa[1], a + 1, b + 1, 7, 5);
      p(g, '#0c0f08', a + 3, b + 2, 3, 3);
      for (let e = 0; e < 5; e++) for (let f = 0; f < 7; f++) p(g, A.pinta(f, e), Math.round(a) + 1 + f, Math.round(b) + 7 + e);
      p(g, '#00000030', a + 9, b + 3, 3, 10);
    } else if (H > 16) {
      const o = [4, 6, 8, 8, 9, 8, 7, 5];
      filas(
        g,
        K,
        Math.round(a) + 9,
        Math.round(b),
        o.map((v) => v + 1),
      );
      filas(g, '#0c0f08', Math.round(a) + 9, Math.round(b) + 1, o.slice(0, 7));
      p(g, M2, a + 3, b + 4, 12, 2);
      p(g, M1, a + 3, b + 4, 12, 1);
    }
    if (R() < 0.5)
      (rs(g, V2, [
        [X, Y + H - 4, 7, 4],
        [X + 7, Y + H - 2, 3, 2],
      ]),
        rs(g, V1, [[X, Y + H - 4, 3, 1]]));
  }
  if (frente) {
    const F = y + h;
    p(g, K, x, F, w, 1);
    pared(g, A, x, F + 1, w, 14);
    const pu = Math.floor(R() * Math.max(1, Math.floor(w / 20)));
    for (let a = 3, i = 0; a + 16 <= w; a += 20, i++) {
      if (i === pu && w > 30) {
        p(g, K, x + a + 2, F + 2, 12, 13);
        p(g, M3, x + a + 3, F + 3, 10, 12);
        p(g, M2, x + a + 3, F + 3, 4, 12);
        p(g, '#ffd08a', x + a + 10, F + 9, 1, 1);
      } else hueco(g, x + a, F + 2, A, R() < 0.35 ? 'V' : 'v', Math.floor(R() * 5), R() < 0.12);
    }
    if (A.hiedra || R() < 0.3)
      rs(g, V2, [
        [x + w - 4, F + 1, 3, 9],
        [x + w - 6, F + 1, 2, 5],
      ]);
  }
}
function ciudad(n, a, sx, { x0, x1, y0, y1 }, w, h, casas) {
  const edificio = (g, R, x, y, w, h, m, ab, fr) => {
    casas.push([Math.round(x), Math.round(y), Math.round(w), Math.round(h) + (fr ? 15 : 0)]);
    edificio_(g, R, x, y, w, h, m, ab, fr);
  };
  const c = lienzo(w, h),
    g = c.getContext('2d'),
    R = azar(31 + n.lados?.join('') * 1 || 31),
    F = FUERA,
    es = (l) => [9, 12, 13].includes(ENCHUFE(n, l)),
    e = (l) => ENCHUFE(n, l),
    mats = [1, 3, 1, 2, 3],
    mat = () => mats[Math.floor(R() * 5)];
  g.translate(F, F);
  const calle = (d, l) => {
    const L = l ? 14 : 12;
    return d + L;
  };
  if (es(0) && e(0) !== 13)
    for (let x = es(2) ? x0 - F : x0 - 8; x < x1 + (es(3) ? F : 0);) {
      const an = 44 + Math.floor(R() * 3) * 20,
        fin = Math.min(x + an, x1 + (es(3) ? F : 10));
      if (fin - x > 24) edificio(g, R, x, y0 - F - 20, fin - x, F + 20 - 24 - Math.floor(R() * 2) * 4, mat(), e(0) === 12, 1);
      x += an + (R() < 0.5 ? 3 : 10);
    }
  for (const l of [2, 3])
    if (es(l) && e(l) !== 13)
      for (let y = y0 - 4; y < y1 + (es(1) ? 0 : 20);) {
        const al = 38 + Math.floor(R() * 3) * 12,
          an = 46 + R() * 4;
        edificio(g, R, l === 2 ? x0 - 9 - an : x1 + 9, y, an, al, mat(), e(l) === 12, 1);
        y += al + 16 + (R() < 0.5 ? 4 : 12);
      }
  if (es(1) && e(1) !== 13)
    for (let x = es(2) ? x0 - F : x0 - 8; x < x1 + (es(3) ? F : 0);) {
      let an = 44 + Math.floor(R() * 3) * 14;
      if (sx !== null && x < sx + 13 && x + an > sx - 13) {
        an = sx - 13 - x;
        if (an < 26) {
          x = sx + 13;
          continue;
        }
      }
      edificio(g, R, x, y1 + 12, an, F + 10, mat(), e(1) === 12, 0);
      x += an + (R() < 0.5 ? 3 : 9);
      if (sx !== null && x > sx - 13 && x < sx + 13) x = sx + 13;
    }
  // tapia de ladrillo, con algun boquete
  const A = PARED[1],
    tapa = (x, y, w, h) => {
      p(g, K, x - 1, y - 1, w + 2, h + 2);
      p(g, A.tapa[1], x, y, w, h);
      p(g, A.tapa[0], x, y, w, 1);
      p(g, A.tapa[0], x, y, 1, h);
    };
  for (const l of [2, 3])
    if (e(l) === 13) {
      const x = l === 2 ? x0 - 16 : x1 + 8;
      for (let y = y0 - 14; y < y1 + 8;) {
        const al = Math.min(46 + R() * 40, y1 + 18 - y);
        casas.push([Math.round(x), Math.round(y), 8, Math.round(al) + 15]);
        tapa(x, y, 8, Math.round(al));
        p(g, K, x - 1, y + al, 10, 15);
        pared(g, A, x, Math.round(y + al) + 1, 8, 13);
        y += al + 26;
      }
    }
  for (const l of [0, 1])
    if (e(l) === 13) {
      const y = l ? y1 + 10 : y0 - 26;
      for (let x = es(2) ? x0 - 16 : x0 - 8; x < x1 + 8;) {
        let an = Math.min(50 + R() * 46, x1 + 16 - x);
        if (l && sx !== null && x < sx + 14 && x + an > sx - 14) an = sx - 14 - x;
        if (an > 12) {
          an = Math.round(an);
          casas.push([Math.round(x), y, an, 21]);
          tapa(Math.round(x), y, an, 6);
          p(g, K, x - 1, y + 6, an + 2, 16);
          pared(g, A, Math.round(x), y + 7, an, 14);
          for (let q = 14; q + 20 < an; q += 34)
            if (R() < 0.5) {
              p(g, K, x + q, y + 8, 14, 12);
              p(g, '#12150a', x + q + 1, y + 9, 12, 10);
              for (let b = 0; b < 4; b++) p(g, '#7d826c', x + q + 2 + b * 3, y + 9, 1, 10);
            }
          rs(g, V2, [
            [Math.round(x) + an - 6, y + 2, 5, 11],
            [Math.round(x) + an - 9, y + 2, 3, 6],
          ]);
          rs(g, V1, [[Math.round(x) + an - 6, y + 2, 2, 5]]);
        }
        x += Math.max(an, 0) + (l && sx !== null && x < sx + 14 && x + Math.max(an, 0) >= sx - 15 ? 28 : 20);
      }
    }
  g.globalCompositeOperation = 'source-atop';
  for (let y = -F; y < h - F; y += 2)
    for (let x = -F; x < w - F; x += 2) {
      const d = fueraDe(n, x + 1, y + 1),
        q = Math.floor(tope((d + S((x + y) / 9) * 2 - 20) / 34) * 4 + 0.3) / 5;
      if (q > 0) {
        g.globalAlpha = q;
        p(g, NOCHE, x, y, 2, 2);
      }
    }
  g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
  for (const [x, y, w, h] of casas) {
    p(a, '#00000050', x, y + h, w + 3, 4);
    p(a, '#00000050', x + w, y + 5, 3, h);
  } // sombra en la acera: da profundidad
  a.drawImage(c, -F, -F);
}
// Vias: 8 autovia, 14 calle, 15 comarcal. v: distancia al campo de juego; u: a lo largo
const VIA = [8, 14, 15];
function asfalto(e, v, u, z, o, az, uc) {
  const U = u + 800,
    base = z < 0.04 ? '#4a4e43' : z < 0.08 ? '#373b31' : az(Math.floor(U / 26), Math.floor(v / 12) + 3) < 0.13 ? '#393d33' : '#41453a';
  if (e === 8) {
    const q = v + o * 0.6;
    if (q < 3) return null;
    if (v < 9) return q < 5 ? '#5b4a2c' : z < 0.3 ? '#7d826c' : z < 0.6 ? '#565a49' : '#686c58';
    if (v < 11) return '#2f332a';
    if (v >= 13 && v < 15) return z < 0.12 ? '#6c705e' : '#c3c6ae';
    if (v >= 30 && v < 32 && U % 24 < 12) return z < 0.15 ? '#6c705e' : '#c3c6ae';
    if (v >= 47 && v < 49) return '#c9a63a';
    return Math.abs(v - 19) < 1 || Math.abs(v - 26) < 1 ? '#3a3e34' : base;
  }
  if (e === 14) {
    if (v < 2) return null;
    if (v < 4) return '#8a8f78';
    if (v < 11) return U % 12 < 2 || (v > 9 && v < 10) ? '#50543f' : z < 0.06 ? '#5b5f4d' : '#6c705e';
    if (v < 13) return U % 16 < 2 ? '#7d826c' : '#b4b89e';
    if (v < 15) return '#2b2e25';
    const m = Math.abs(u + 1 - uc);
    if (m < 11 && v > 16 && v < 48) return Math.floor(v / 4) % 2 ? (z < 0.1 ? '#7d826c' : '#c3c6ae') : base;
    if (m > 14 && m < 17 && v < 31) return '#a9ad94';
    if (v >= 31 && v < 33 && m > 16 && U % 18 < 10) return z < 0.15 ? '#7d6b2c' : '#c9a63a';
    return base;
  }
  const q = v + o;
  if (q < 4) return null;
  if (q < 10) return z < 0.25 ? '#6b6a2c' : z < 0.5 ? '#5b4a2c' : '#4e4a26';
  if (v > 42 - o) return v > 46 - o ? '#2f3816' : '#46541f';
  const h = S(U / 9) + S(v / 4 + U / 23) + S(U / 31) * 0.5;
  if (h > 1.85) return h > 2.05 ? '#3a2a16' : '#5b4a2c';
  if (v >= 25 && v < 27 && U % 20 < 10 && z > 0.3) return '#a8924a';
  return z < 0.06 ? '#5a5a4c' : z < 0.12 ? '#3c3c32' : z < 0.15 ? '#6b6a2c' : '#4a4a3e';
}
const LUCES = {
  coche3: [
    [10, 30],
    [37, 30],
  ],
  coche4: [
    [10, 30],
    [37, 30],
  ],
  coche5: [
    [10, 32],
    [37, 32],
  ],
  cocheH1: [
    [6, 30],
    [41, 29],
  ],
  cocheH2: [
    [5, 31],
    [42, 31],
  ],
  bus: [
    [3, 30],
    [44, 30],
  ],
  volcado: [
    [9, 32],
    [38, 32],
  ],
  V: [
    [17, 33],
    [30, 33],
    [17, 7],
    [30, 7],
  ],
};
// donde lleva las luces cada coche
const VEGE = { mata: 1.3, maiz: 2.6, zarz: 1.5, junc: 2.3, arbo: 1.1, seco: 1.1 };
const vaiven = (k) => VEGE[k.slice(0, 4)] || 0;
const CUADROS = 12;
const LENTO = 520;
const bulto = (k) =>
  k.startsWith('coche') || k === 'bus' || k === 'volcado'
    ? k.startsWith('cocheV')
      ? [11, 35]
      : [20, 23]
    : k === 'barrera'
      ? [17, 15]
      : k.startsWith('quita')
        ? [22, 12]
        : k === 'caido'
          ? [16, 13]
          : k.startsWith('arbol') || k.startsWith('seco')
            ? [10, 36]
            : k.startsWith('zarza')
              ? [13, 22]
              : k.startsWith('maiz')
                ? [8, 32]
                : k.startsWith('poste')
                  ? [3, 20]
                  : k === 'junco'
                    ? [8, 27]
                    : ['senal', 'semaforo', 'espanta'].includes(k)
                      ? [8, 34]
                      : [10, 15];
function haceOrla(n) {
  const Z = window.ZMD,
    w = (n.W + 2) * T + FUERA * 2,
    h = (n.H + 2) * T + FUERA * 2,
    atras = lienzo(w, h),
    del = lienzo(w, h),
    a = atras.getContext('2d'),
    f = del.getContext('2d'),
    R = azar(77 + n.op.borde),
    ruido = azar(5),
    Rd = Array.from({ length: 4096 }, ruido),
    az = (x, y) => Rd[(x * 31 + y * 57 + ((x * y) % 19)) & 4095],
    on = (x, y) => S((x + y * 0.7) / 11) * 2.4 + S((x - y) / 5.3) * 1.3;
  for (const g of [a, f]) g.translate(FUERA, FUERA);
  const s = sueloDe(n.sue || 1, n.W + 8, n.H + 8);
  a.drawImage(s, -4 * T, -4 * T);
  let sx = null;
  n.m.forEach((q, i) =>
    q.forEach((c, j) => {
      if (c === 'X' && i === n.H - 1) sx = (j + 1.5) * T;
    }),
  );
  const x0 = T,
    x1 = (n.W + 1) * T,
    y0 = T,
    y1 = (n.H + 1) * T,
    by = y1,
    camino = (x, y) => sx !== null && y >= by - 2 && Math.abs(x - sx) < 9 + on(x, y) * 0.6;
  for (let y = -FUERA; y < h - FUERA; y += 2)
    for (let x = -FUERA; x < w - FUERA; x += 2) {
      const d = fueraDe(n, x + 1, y + 1);
      if (!d) continue;
      const e = estiloEn(n, x + 1, y + 1),
        q = d + on(x, y),
        z = az(x / 2 + 99, y / 2 + 99),
        puente = e === 6 || e === 7;
      let c = null,
        sombra = d > 14 ? (d + z * 7 - 14) / 38 : 0;
      if (camino(x, y) && !(VIA.includes(e) && d > 7)) {
        c = puente ? (y % 6 < 2 ? '#46371f' : y % 6 < 4 ? '#7a5530' : '#6d5833') : z < 0.14 ? '#6d5833' : z < 0.24 ? '#46371f' : '#5b4a2c';
        sombra *= 0.55;
      } else if (e === 2 || e === 10) {
        if (q > 5) c = z < 0.16 ? '#5a4c26' : z < 0.3 ? '#3f4a1c' : q > 15 ? '#2f3816' : null;
      } else if (e === 3) {
        if (q > 6 && z < 0.1) c = '#46541f';
      } else if (e === 4) {
        if (q > 3) c = q < 5 ? '#46371f' : (y + 800) % 12 < 2 ? '#43341a' : '#4c3b1e';
        sombra *= 0.8;
      } else if (e === 5) {
        if (q > 4) c = z < 0.12 ? '#5a4c26' : z < 0.3 ? '#3f4a1c' : q > 12 ? '#343d16' : null;
      } else if (e === 6) {
        if (q > 2)
          c =
            q < 4
              ? '#a8a44a'
              : q < 6
                ? '#6b6a2c'
                : q < 9
                  ? '#7a5530'
                  : q < 15
                    ? z < 0.16
                      ? '#8c6a40'
                      : '#5b3f22'
                    : q < 17
                      ? '#7a5530'
                      : q < 25
                        ? z < 0.14
                          ? '#5b3f22'
                          : '#3a2a16'
                        : q < 27
                          ? '#46301b'
                          : q < 35
                            ? '#1f170d'
                            : '#0b0b08';
        if (q > 14) sombra = 0;
      } else if (e === 7) {
        if (q > 2)
          c =
            q < 5
              ? '#6d5833'
              : q < 9
                ? z < 0.2
                  ? '#5b4a2c'
                  : '#46371f'
                : q < 11
                  ? '#7f9a5c'
                  : q < 22
                    ? z < 0.07
                      ? '#3d6a5a'
                      : '#2a5148'
                    : z < 0.05
                      ? '#2a5148'
                      : '#1e3d38';
        sombra *= 0.7;
      } else if (VIA.includes(e)) {
        const l = ladoDe(n, x + 1, y + 1),
          v = l === 0 ? y0 - y : l === 1 ? y - y1 : l === 2 ? x0 - x : x - x1,
          u = l < 2 ? x : y;
        c = asfalto(e, v, u, z, on(x, y), az, l < 2 ? (x0 + x1) / 2 + 22 : (y0 + y1) / 2 + 10);
        sombra *= 0.62;
      } else if (e === 9 || e === 12 || e === 13) {
        if (q > 3)
          c =
            q < 5
              ? '#8a8f78'
              : q < 6.5
                ? '#4a4e40'
                : (x + 800) % 16 < 2 || (y + 800) % 16 < 2
                  ? '#50543f'
                  : az(Math.floor((x + 800) / 16), Math.floor((y + 800) / 16) + 7) < 0.1
                    ? '#46541f'
                    : '#5f6350';
        sombra *= 0.8;
      }
      if (c) p(a, c, x, y, 2, 2);
      if (sombra > 0) {
        a.globalAlpha = Math.min(0.92, Math.floor(sombra * 4 + 0.5) / 4);
        p(a, NOCHE, x, y, 2, 2);
        a.globalAlpha = 1;
      }
    }
  const O = [],
    ojos = []; // cosas: x, y del pie
  const casas = [],
    mete = (k, x, y, o = 0, ancho = 16) => {
      {
        const [bw, bh] = bulto(k);
        if (casas.some(([a, b, c, d]) => x + bw > a - 1 && x - bw < a + c + 1 && y > b && y - bh < b + d + 2)) return;
      }
      if (sx !== null && y > y1 && Math.abs(x - sx) < ancho + 6) return;
      O.push([y, k, x, !o && k.startsWith('mata') ? 0.38 : o]);
    };
  if ([0, 1, 2, 3].some((l) => [9, 12, 13].includes(ENCHUFE(n, l)))) ciudad(n, a, sx, { x0, x1, y0, y1 }, w, h, casas);
  const hilera = (d, paso, elige, alto, o, solo) => {
    // pone cosas alrededor a distancia d; abajo, mas lejos cuanto mas altas
    for (let x = x0 - FUERA; x < x1 + FUERA; x += paso * (0.8 + R() * 0.4)) {
      for (const [y, l] of [
        [y0 - d + 4, 0],
        [y1 + d + alto, 1],
      ]) {
        const px = x + R() * 4,
          py = y + R() * 5 - 2;
        if (px > x0 - d + 4 && px < x1 + d - 4 && solo(estiloEn(n, px, l ? y1 + 20 : y0 - 20))) mete(elige(), px, py, o);
      }
    }
    for (let y = y0 - d + 10; y < y1 + d + alto; y += paso * (0.6 + R() * 0.3))
      for (const [x, l] of [
        [x0 - d, 2],
        [x1 + d, 3],
      ])
        if (solo(estiloEn(n, l === 2 ? x0 - 40 : x1 + 40, tope(y, y0 + 1, y1 - 1)))) mete(elige(), x + (l === 2 ? -1 : 1) * R() * 5, y, o);
  };
  const de = (L) => () => L[Math.floor(R() * L.length)],
    ARB = ['arbol3', 'seco2', 'seco4', 'seco3', 'seco6', 'seco8', 'seco5'],
    es =
      (...L) =>
      (e) =>
        L.includes(e);
  hilera(46, 13, de(ARB), 24, 0.78, es(2, 10));
  hilera(31, 17, de(ARB), 22, 0.5, es(2, 10));
  hilera(17, 23, de(ARB), 20, 0.12, es(2));
  hilera(8, 34, de(['mata1', 'mata3', 'mata4', 'mata5', 'tocon']), 8, 0, es(2));
  hilera(40, 40, de(ARB), 18, 0.7, es(3));
  hilera(22, 60, de(ARB), 22, 0.35, es(3));
  hilera(10, 60, de(['mata1', 'mata5', 'tocon']), 8, 0, es(3));
  // maizal: un muro. La primera fila, a color; las de detras, siluetas planas. Todo alineado
  const f_ = {},
    MZF = ['maiz1', 'maiz3', 'maiz2', 'maiz4', 'maiz1', 'maiz5', 'maiz3', 'maiz6'],
    planta = (g, x, y, f, i) => {
      if (sx !== null && y > y1 && Math.abs(x - sx) < 16) return;
      const k = MZF[Math.floor(az(i + 40, f + 11) * 8)],
        c = f ? sombraMz(k === 'maiz6' || k === 'maiz5' ? 'maiz1' : k, Math.min(2, f - 1)) : cosa(k);
      O.push([y, k, x, 0, c, g === f_]);
    };
  const maizal = () => {
    const es4 = (l) => ENCHUFE(n, l) === 4;
    if (es4(0))
      for (let f = 4; f >= 0; f--)
        for (let i = 0, x = x0 - (es4(2) ? FUERA : -2) + (f % 2) * 6; x < x1 + (es4(3) ? FUERA : -2); x += 12, i++)
          planta(a, x, y0 - 9 - f * 9, f, i);
    for (const l of [2, 3])
      if (es4(l))
        for (let j = 0, y = y0 - (es4(0) ? 2 : -8); y < y1 + (es4(1) ? 14 : 2); y += 15, j++)
          for (let f = 3; f >= 0; f--)
            planta(a, l === 2 ? x0 - 11 - f * 12 - (j % 2) * 5 : x1 + 11 + f * 12 + (j % 2) * 5, y + (f % 2) * 5, f, j + l * 9);
    if (es4(1))
      for (let f = 0; f < 4; f++)
        for (let i = 0, x = x0 - (es4(2) ? FUERA : -2) + (f % 2) * 6; x < x1 + (es4(3) ? FUERA : -2); x += 12, i++)
          planta(f_, x, y1 + 38 + f * 9, f, i + 60);
  };
  maizal();
  let espanta = 0;
  for (const l of [0, 2, 3, 1])
    if (ENCHUFE(n, l) === 4) {
      const q = 0.2 + R() * 0.3,
        u = 0.62 + R() * 0.2,
        cal = l === 0 ? [mez(x0, x1, q), y0 - 3] : l === 1 ? [mez(x0, x1, q), y1 + 13] : [l === 2 ? x0 - 7 : x1 + 7, mez(y0 + 20, y1, q)];
      if (l < 2 || R() < 0.6) mete('calabaza', ...cal);
      if (!espanta && l < 3) {
        espanta = 1;
        mete('espanta', ...(l ? [x0 - 16, mez(y0 + 34, y1, u)] : [mez(x0, x1, u), y0 - 5]));
      }
    }
  hilera(43, 34, de(['seco8', 'zarza1', 'seco2']), 20, 0.7, es(5));
  hilera(30, 50, de(['zarza1', 'zarza3', 'arbol3', 'seco2']), 14, 0.4, es(5));
  hilera(13, 46, de(['zarza2', 'zarza3', 'zarza1', 'zarza3', 'tocon', 'mata4']), 9, 0.06, es(5));
  hilera(11, 26, de(['junco', 'junco', 'mata5']), 10, 0, es(7));
  hilera(30, 70, de(['junco', 'caido']), 8, 0.3, es(7));
  let puesta = 0;
  for (const l of [0, 2, 3, 1]) {
    const e = ENCHUFE(n, l);
    if (!VIA.includes(e)) continue;
    const hz = l < 2,
      u0 = hz ? x0 : y0,
      u1 = hz ? x1 : y1,
      uc = hz ? (x0 + x1) / 2 + 22 : (y0 + y1) / 2 + 10,
      en = (k, u, v, o = 0) => (hz ? mete(k, u, l ? y1 + v + 9 : y0 - v + 9, o) : mete(k, l === 2 ? x0 - v : x1 + v, u, o));
    const H =
        e === 15
          ? ['coche5', 'volcado', 'coche3', 'cocheH1']
          : e === 14
            ? ['cocheH1', 'coche4', 'bus', 'coche3', 'cocheH2']
            : ['coche3', 'cocheH1', 'coche4', 'volcado', 'cocheH2', 'coche5'],
      V = ['cocheV1', 'cocheV2', 'cocheV3', 'cocheV4', 'cocheV5'];
    let c = Math.floor(R() * 5);
    [{ 8: 22, 14: 22, 15: 19 }[e], { 8: 39, 14: 41, 15: 36 }[e]].forEach((v, q) => {
      for (let u = u0 - (q ? 30 : 8) + R() * 20; u < u1 + 26; u += (hz ? 60 : 54) + R() * (e === 15 ? 80 : 44)) {
        if (e === 14 && Math.abs(u - uc - (hz ? 0 : 16)) < (hz ? 31 : 28)) continue;
        en((hz ? H : V)[c++ % (hz ? H : V).length], u, v + (R() - 0.5) * 3, q ? 0.34 : 0);
      }
    });
    if (e === 8) {
      if (hz)
        for (let x = u0 - 8, i = 0; x < u1 + 30; x += 48, i++) {
          if (!(l && sx !== null && Math.abs(x - sx) < 34)) mete(R() < 0.3 ? 'quitaH2' : 'quitaH', x + 16, l ? y1 + 12 : y0 - 2, 0, 16);
        }
      else
        for (let y = u0; y < u1; y += 8) {
          const X = l === 2 ? x0 - 9 : x1 + 5,
            h = Math.min(8, u1 - y);
          if (Math.floor(y / 8) % 9 === 4) continue;
          p(a, K, X - 1, y, 6, h + 1);
          p(a, '#a9ad94', X, y, 4, h);
          p(a, '#d3d6c2', X, y, 1, h);
          p(a, '#7d826c', X + 2, y, 1, h);
          if (Math.floor(y / 8) % 3 === 0) p(a, '#565a49', X + 1, y + 2, 2, 3);
        }
      if (!puesta++ && l !== 1) en('senal', u0 + (u1 - u0) * 0.3, 14);
      for (const u of [0.55, 0.63, 0.71]) en('cono', u0 + (u1 - u0) * u, 15);
    }
    if (e === 14) {
      if (l !== 1) en('semaforo', hz ? uc - 20 : uc - 6, 12);
    }
    if (e === 15) {
      if (!puesta++ && l !== 1) en('senal', u0 + (u1 - u0) * 0.75, 13);
      for (let u = u0 + 6; u < u1; u += 40 + R() * 40) en(['mata5', 'mata4', 'tocon'][Math.floor(R() * 3)], u, hz ? 11 : 5);
      for (let u = u0 - 20; u < u1 + 30; u += 20 + R() * 10) if (l !== 1) en(ARB[Math.floor(R() * 7)], u, 52, 0.72);
    }
  }
  hilera(36, 22, de(ARB), 22, 0.62, es(13));
  hilera(18, 30, de(['mata3', 'mata4', 'mata1']), 8, 0.2, es(10));
  const cerca10 = (l) => ENCHUFE(n, l) === 10 || (n.valla && CAMPO.includes(ENCHUFE(n, l)));
  if ([0, 1, 2, 3].some(cerca10)) {
    // la valla de siempre, pero rendida
    const cable = (g, xa, ya, xb, yb, roto) => {
      for (let q = 0; q <= 1; q += 1 / Math.max(Math.abs(xb - xa), Math.abs(yb - ya))) {
        if (roto && q > 0.3 && q < 0.75) continue;
        const x = mez(xa, xb, q),
          y = mez(ya, yb, q) + S(q * PI) * (roto ? 6 : 2);
        p(g, K, x, y + 1);
        p(g, '#a9ad95', x, y);
        if (Math.round(q * 40) % 9 === 0) p(g, '#d7dac8', x, y - 1, 1, 3);
      }
    };
    const P = [];
    for (let x = x0 - 6; x <= x1 + 7; x += (x1 - x0 + 12) / Math.round((x1 - x0) / 30))
      for (const y of [y0 - 4, y1 + 9]) P.push([x, y, R() < 0.3]);
    for (let y = y0 + 22; y < y1; y += 30) P.push([x0 - 6, y, R() < 0.3], [x1 + 6, y, R() < 0.3]);
    // en el claro, el primer poste a la derecha de la salida es el farol
    if (n.casa) {
      const q = P.filter((q) => q[1] === y1 + 9 && q[0] > sx).sort((a, b) => a[0] - b[0])[0];
      q[0] = sx + 20;
      q[2] = false;
      q.farol = 1;
    }
    n.vallas = (g) => {
      const fila = (y) => P.filter((q) => q[1] === y).sort((a, b) => a[0] - b[0]),
        col = (s) => P.filter((q) => Math.abs(q[0] - (s ? x1 + 6 : x0 - 6)) < 2).sort((a, b) => a[1] - b[1]);
      for (const [l, L] of [fila(y0 - 4), fila(y1 + 9), col(0), col(1)].entries())
        if (cerca10(l))
          for (let i = 1; i < L.length; i++) {
            const [a, b, r1] = L[i - 1],
              [c, d, r2] = L[i],
              ro = r1 || (r2 && i % 2);
            if (sx !== null && b > y1 && Math.abs((a + c) / 2 - sx) < 22) continue;
            for (const o of [-13, -6]) cable(g, a, b + o, c, d + o, ro);
          }
    };
    n.vallas(f);
    P.filter((q) => !q.farol).forEach(
      ([x, y, v]) =>
        (y === y0 - 4 ? [0] : y === y1 + 9 ? [1] : [x < x0 ? 2 : 3])
          .concat(y === y0 - 4 || y === y1 + 9 ? (x < x0 ? [2] : x > x1 ? [3] : []) : [])
          .some(cerca10) && mete(v ? 'poste2' : 'poste1', x, y, 0, 4),
    );
  }
  // lo que crece se mece: doce cuadros que se preparan solo cuando hacen falta
  O.sort((q, r) => q[0] - r[0]);
  const capa = [
      O.filter((o) => (o[5] === undefined ? o[0] <= y0 + 6 : !o[5])),
      O.filter((o) => (o[5] === undefined ? o[0] > y0 + 6 : o[5])),
    ],
    hechos = [[], []];
  const cuadro = (q, t) => {
    const nF = Math.floor(t / LENTO) % CUADROS;
    return (hechos[q][nF] ??= (() => {
      const c = lienzo(w, h),
        g = c.getContext('2d');
      g.translate(FUERA, FUERA);
      for (const [y, k, x, o, hecho] of capa[q]) {
        const D = hecho || (o ? oscuro(k, o) : cosa(k)),
          an = /^(coche|caido|barrera|bus|volcado|quita)/.test(k) ? 24 : 16,
          X = Math.round(x) - an,
          Y = Math.round(y) - 39,
          A = vaiven(k);
        if (!A) {
          g.drawImage(D, X, Y);
          continue;
        }
        const v = S((nF / CUADROS) * PI * 2 - x * 0.045 - y * 0.03) * A;
        for (let b = 0; b < 5; b++) g.drawImage(D, 0, b * 8, 48, 8, X + Math.round(v * [1, 0.75, 0.45, 0.2, 0][b]), Y + b * 8, 48, 8);
      }
      return c;
    })());
  };
  for (let i = 0; i < 26; i++) {
    const l = i % 4,
      v = 26 + R() * 16,
      x = l === 0 || l === 1 ? mez(x0, x1, R()) : l === 2 ? x0 - v : x1 + v,
      y = l === 0 ? y0 - v : l === 1 ? y1 + v : mez(y0, y1, R()),
      e = estiloEn(n, x, y);
    if ([2, 4, 5, 10].includes(e)) ojos.push([Math.round(x), Math.round(y), R() * 9000, R() < 0.3 ? '#ff5a3c' : '#ffe36b']);
  }
  return {
    atras,
    del,
    cuadro,
    coches: O.filter((o) => /^(coche|bus|volcado)/.test(o[1])).map(([y, k, x]) => [k, x, y]),
    ojos,
    x0,
    x1,
    y0,
    y1,
  };
}
const silueta = {};
const somb = (Z, k) =>
  (silueta[k] ??= (() => {
    const o = Z.zombi(k, 0),
      c = lienzo(o.width, o.height),
      g = c.getContext('2d');
    g.drawImage(o, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = '#1c241c';
    g.fillRect(0, 0, c.width, c.height);
    return c;
  })());
function vidaOrla(n, g, t, delante) {
  // lo que se mueve ahi fuera
  const { x0, x1, y0, y1, ojos } = n.orla,
    b = n.op.borde,
    Z = window.ZMD,
    W = x1 - x0;
  if (!delante) {
    if (CAMPO.includes(ENCHUFE(n, 0)) && ENCHUFE(n, 0) !== 5) {
      const v = 26000,
        q = ((t + 9000) % v) / v,
        x = mez(x0 - 30, x1 + 30, q),
        an = Math.floor(t / 420) % 2;
      g.globalAlpha = ENCHUFE(n, 0) === 3 ? 0.75 : 0.85;
      g.drawImage(somb(Z, an ? 'paso1' : 'paso2'), Math.round(x) - 9, y0 - (ENCHUFE(n, 0) === 3 ? 34 : 30) - an);
      g.globalAlpha = 1;
    }
    for (let i = 0; i < 80; i++) {
      const l = i % 4;
      if (ENCHUFE(n, l) !== 7) continue;
      const R = ((i * 73) % 97) / 97,
        v = 14 + ((i * 41) % 31),
        x = l < 2 ? mez(x0 - 40, x1 + 40, R) : l === 2 ? x0 - v : x1 + v,
        y = l === 0 ? y0 - v : l === 1 ? y1 + v : mez(y0, y1, R),
        f = (t / 1400 + i * 0.37) % 1;
      if (l === 1 && y < y1 + 12) continue;
      g.globalAlpha = S(f * PI) * 0.8;
      p(g, i % 3 ? '#5f9a86' : '#a9d6b8', x + f * 5, y, 3 + (i % 4), 1);
      g.globalAlpha = 1;
    }
    return;
  }
  for (const [x, y, o, c] of ojos) {
    const f = (t + o) % 9000;
    if (f > 2600 || (f > 1200 && f < 1330)) continue;
    p(g, c, x - 2, y, 2, 1);
    p(g, c, x + 2, y, 2, 1);
  }
  for (let i = 0; i < 60; i++) {
    // niebla en bancos planos, de tres pasos
    const l = i % 4,
      es3 = ENCHUFE(n, l) === 3;
    if (!es3 && (ENCHUFE(n, l) !== 2 || i > 15)) continue;
    const R = ((i * 61) % 101) / 101,
      v = es3 ? 6 + ((i * 37) % 46) : 24 + ((i * 37) % 26),
      an = 30 + ((i * 17) % 34),
      de_ = ((t / (90 + ((i * 7) % 60)) + i * 53) % (W + 160)) - 80,
      x = l < 2 ? x0 + de_ : l === 2 ? x0 - v - an / 2 + S(t / 2600 + i) * 5 : x1 + v - an / 2 + S(t / 2600 + i) * 5,
      y = l === 0 ? y0 - v : l === 1 ? y1 + v : mez(y0, y1, R);
    g.globalAlpha = (es3 ? 0.2 : 0.1) + tope(v / 60) * (es3 ? 0.2 : 0.07);
    const c = '#aebb9f';
    p(g, c, x, y, an, 5);
    p(g, c, x + 5, y - 3, an - 12, 3);
    p(g, c, x + 8, y + 5, an - 14, 3);
    g.globalAlpha = 1;
  }
}
function echaOrla(n, g, c, t, fondo) {
  // y tiembla justo donde te das, como la valla del clasico
  const v = n.vibra,
    F = FUERA,
    o = n.orla;
  if (!v || (v.i + v.di >= 0 && v.j + v.dj >= 0 && v.i + v.di < n.H && v.j + v.dj < n.W)) return g.drawImage(c, -F, -F);
  const w = c.width,
    h = c.height,
    r =
      v.dj > 0
        ? [o.x1 - 3 + F, 0, w, h]
        : v.dj < 0
          ? [0, 0, o.x0 + 3 + F, h]
          : v.di > 0
            ? [0, o.y1 - 10 + F, w, h]
            : [0, 0, w, o.y0 + 6 + F],
    am = (v.f ?? 5) * Math.exp(-(t - v.t0) / 130) * Math.cos((t - v.t0) / 28),
    cen = (v.dj ? v.i + 1.5 : v.j + 1.5) * T + F;
  if (fondo) g.drawImage(c, -F, -F);
  else {
    if (v.dj) {
      const a = v.dj > 0 ? 0 : r[2],
        b = v.dj > 0 ? r[0] : w;
      g.drawImage(c, a, 0, b - a, h, a - F, -F, b - a, h);
    } else {
      const a = v.di > 0 ? 0 : r[3],
        b = v.di > 0 ? r[1] : h;
      g.drawImage(c, 0, a, w, b - a, -F, a - F, w, b - a);
    }
  }
  for (let q = v.dj ? r[1] : r[0]; q < (v.dj ? r[3] : r[2]); q += 4) {
    const e = Math.round(am * Math.exp(-(((q + 2 - cen) / 18) ** 2)));
    if (v.dj) g.drawImage(c, r[0], q, r[2] - r[0], 4, r[0] - F + e * v.dj, q - F, r[2] - r[0], 4);
    else g.drawImage(c, q, r[1], 4, r[3] - r[1], q - F, r[1] - F + e * v.di, 4, r[3] - r[1]);
  }
}
// combinaciones fijas: [arriba, abajo, izquierda, derecha]
const COMBOS = [
  ['La granja', [4, 10, 4, 2], 4],
  ['Linde del bosque', [2, 5, 2, 10], 9],
  ['Maizal perdido', [4, 4, 3, 4], 2],
  ['El zarzal', [2, 5, 5, 5], 1],
  ['Cerca vieja', [10, 10, 2, 10], 3],
  ['Orilla del pantano', [2, 7, 7, 3], 8],
  ['El acantilado', [2, 6, 5, 6], 3],
  ['Fin del mundo', [3, 6, 6, 3], 1],
  ['El barrio', [9, 9, 9, 9], 5],
  ['La avenida', [9, 14, 9, 9], 6],
  ['Las afueras', [2, 8, 9, 2], 4],
  ['Carretera comarcal', [4, 15, 4, 10], 3],
  ['Tras la tapia', [13, 14, 13, 9], 7],
  ['El solar', [9, 13, 2, 13], 4],
  ['El claro', [2, 2, 2, 2], 9],
];
function choca(n, ch, e, t, o) {
  // devuelve cuanto se mete (px) hacia el borde y rellena el gesto
  const { di, dj, e: b } = ch,
    X = (ch.j + 1.5 + dj * 0.8) * T,
    Y = (ch.i + 1.6 + di * 0.7) * T,
    una = (k, f) => {
      if (!ch[k]) {
        ch[k] = 1;
        f();
      }
    },
    bits = (m, C, v, g, h) => {
      for (let i = 0; i < m; i++)
        n.polvo.push({
          x: X + (Math.random() - 0.5) * 10,
          y: Y - 6 + Math.random() * 8,
          vx: (Math.random() - 0.5) * v - dj * v * 0.3,
          vy: -Math.random() * v - di * v * 0.2,
          l: 380 + Math.random() * 380,
          c: C[i % C.length],
          g,
          h,
        });
    };
  if (b === 3) {
    // niebla: entra, desaparece, algo le mira y sale corriendo. "por ahi no paso"
    if (e < 380) {
      const q = e / 380;
      o.alfa = 1 - q;
      o.pose = Math.floor(e / 95) % 2 ? 'paso1' : 'paso2';
      return 17 * q;
    }
    una('a', () => {
      n.miron = t + 900;
      n.miX = [(ch.j + 1.5 + dj * 2.1) * T, (ch.i + 1.2 + di * 1.7) * T];
    });
    if (e < 620) {
      o.alfa = 0;
      return 17;
    }
    if (e < 800) {
      const q = (e - 620) / 180;
      una('b', () => suena(n, 'visto'));
      o.alfa = tope(q * 2);
      o.pose = 'susto1';
      o.salto = S(q * PI) * 5;
      return 17 * (1 - q);
    }
    if (e < 1500) {
      const q = (e - 800) / 700,
        v = S(q * PI * 6);
      o.pose = v < 0 ? 'izq' : 'der';
      o.giro = v * 0.13;
      o.lado = v * 2;
      o.ay = 1 - Math.abs(v) * 0.04;
      return 0;
    } // que no, que no
    {
      const q = e - 1500,
        f = Math.floor(q / 130) % 2;
      o.pose = f ? 'gorro2' : 'gorro1';
      o.giro = -0.06;
      o.ay = f ? 0.96 : 1;
      o.gota = q;
    }
    return 0;
  } // se toca la cabeza
  if (b === 4) {
    // maizal: se mete, se agita todo y sale con paja en la cabeza
    if (e < 220) {
      o.pose = Math.floor(e / 70) % 2 ? 'paso1' : 'paso2';
      o.alfa = di < 0 ? 1 - e / 300 : 1;
      return (15 * e) / 220;
    }
    if (e < 600) {
      const k = 'v' + Math.floor(e / 95);
      una(k, () => {
        n.vibra = { ...ch, t0: t, f: 3 };
        bits(3, [O0, '#b9a23f', '#8a7a2c'], 0.07, 0.00025, 1);
        suena(n, 'hojas');
      });
      o.alfa = di < 0 ? 0.27 : 1;
      o.pose = 'baja';
      return 15 + S(e / 28) * 1.5;
    }
    const q = tope((e - 600) / 170);
    una('s', () => {
      n.paja = t + 3800;
      bits(12, [O0, '#b9a23f'], 0.08, 0.0003, 1);
    });
    o.salto = S(q * PI) * 5;
    o.pose = q < 1 ? 'susto1' : Math.floor(e / 90) % 2 ? 'izq' : 'der';
    if (q >= 1) {
      o.lado = Math.floor(e / 90) % 2 ? -1 : 1;
      if (e < 1150)
        una('q' + Math.floor(e / 90), () =>
          n.polvo.push({
            x: (ch.j + 1.5) * T + (Math.random() - 0.5) * 14,
            y: (ch.i + 0.9) * T,
            vx: (Math.random() - 0.5) * 0.08,
            vy: -0.02,
            l: 500,
            c: i_(O0, '#b9a23f'),
            g: 0.0002,
            h: 1,
          }),
        );
    }
    return 15 * (1 - q);
  }
  if (b === 5) {
    // zarzas: se pincha, bote atras y se sopla la mano
    if (e < 90) {
      o.pose = 'paso1';
      return (7 * e) / 90;
    }
    una('g', () => {
      n.vibra = { ...ch, t0: t, f: 2 };
      bits(5, ['#e2504a', O0, M2], 0.09, 0.0004);
      suena(n, 'muro');
    });
    const q = tope((e - 90) / 240);
    o.salto = S(q * PI) * 10;
    o.pose = q < 1 ? 'susto1' : Math.floor(e / 70) % 2 ? 'manos1' : 'manos2';
    o.ax = q < 0.3 ? 0.85 : 1;
    o.ay = q < 0.3 ? 1.14 : 1;
    return mez(7, 0, q) - S(q * PI) * 4;
  }
  if (b === 6) {
    // barranco: se asoma, se tambalea en el borde y recula
    if (e < 150) {
      o.pose = 'paso1';
      return (8 * e) / 150;
    }
    if (e < 700) {
      const q = (e - 150) / 550;
      for (let i = 0; i < 3; i++)
        if (q > i * 0.28)
          una('p' + i, () => {
            for (let m = 0; m < 3; m++)
              n.polvo.push({
                x: X + dj * 5 + (Math.random() - 0.5) * 8,
                y: Y + 2 + di * 5,
                vx: dj * 0.03,
                vy: di < 0 ? -0.03 : 0.02,
                l: 520,
                c: m % 2 ? '#7a5530' : '#a47743',
                g: di < 0 ? 0 : 0.0002,
              });
          });
      o.giro = S(e / 62) * 0.3 * (1 - q * 0.3) + (dj ? dj * 0.16 : 0);
      o.pose = Math.floor(e / 90) % 2 ? 'manos1' : 'susto1';
      return 8 + S(e / 62) * 1.5;
    }
    const q = tope((e - 700) / 180);
    una('b', () => suena(n, 'paso'));
    o.salto = S(q * PI) * 6;
    o.pose = q < 1 ? 'susto1' : 'baja';
    return 8 * (1 - q);
  }
  if (b === 7) {
    // pantano: se hunde hasta la cintura, tira y sale chorreando
    if (e < 160) {
      o.pose = 'paso2';
      return (14 * e) / 160;
    }
    una('g', () => {
      bits(9, ['#a9d6b8', '#5f9a86', '#7f9a5c'], 0.1, 0.0004);
      suena(n, 'hojas');
    });
    if (e < 600) {
      const q = (e - 160) / 440;
      o.hunde = Math.round(3 + tope(q * 2) * 5 - (Math.floor(e / 110) % 2));
      o.pose = q < 0.5 ? 'susto1' : 'manos1';
      return 14;
    }
    const q = tope((e - 600) / 200);
    una('s', () => bits(9, ['#a9d6b8', '#5f9a86', '#7a5530'], 0.1, 0.0004));
    o.salto = S(q * PI) * 9;
    o.pose = q < 1 ? 'susto1' : Math.floor(e / 60) % 2 ? 'izq' : 'der';
    if (q >= 1 && e < 900)
      una('c' + Math.floor(e / 60), () =>
        n.polvo.push({
          x: X - dj * 13 + (Math.random() - 0.5) * 14,
          y: Y - 8 - di * 11,
          vx: (Math.random() - 0.5) * 0.1,
          vy: -0.03,
          l: 300,
          c: '#5f9a86',
          g: 0.0004,
        }),
      );
    return 14 * (1 - q);
  }
  // los demas: el porrazo del clasico. En el bosque caen hojas y en la carretera salta la alarma de un coche
  if (e < 110) {
    o.pose = e < 55 ? 'paso1' : 'paso2';
    return 11 * (e / 110) ** 2;
  }
  una('g', () => {
    n.vibra = { ...ch, t0: t };
    suena(n, 'muro');
    n.estre = t + 1500;
    for (let i = 0; i < 12; i++)
      n.polvo.push({
        x: X,
        y: Y - 4 + Math.random() * 10,
        vx: -dj * (0.01 + Math.random() * 0.04) + (Math.random() - 0.5) * 0.04,
        vy: -di * 0.03 - Math.random() * 0.03,
        l: 200 + Math.random() * 220,
      });
    if (b === 2)
      for (let i = 0; i < 10; i++)
        n.polvo.push({
          x: X - dj * 6 + (Math.random() - 0.5) * 34,
          y: Y - 34 - Math.random() * 14,
          vx: (Math.random() - 0.5) * 0.025,
          vy: 0.015 + Math.random() * 0.02,
          l: 900 + Math.random() * 700,
          c: [O0, '#8a7a2c', '#b9a23f', M2][i % 4],
          h: 1,
        });
    if (VIA.includes(b)) {
      let c = null,
        m = 1e9;
      for (const o of n.orla.coches) {
        const d = Math.hypot(o[1] - X, o[2] - 12 - Y);
        if (d < m) {
          m = d;
          c = o;
        }
      }
      if (c && !(n.alarma > t)) {
        n.alarma = t + 2600;
        n.alCoche = c;
        sirena(n);
        n.llama(c[1], c[2] - 12);
      }
    }
  });
  const q = (e - 110) / 300,
    pl = q < 0.28,
    v = tope((q - 0.28) / 0.5);
  if (pl) {
    o.ax = dj ? 0.7 : 1.12;
    o.ay = di ? 0.72 : 1.08;
  }
  o.salto = pl ? 0 : S(v * PI) * 6;
  o.pose = 'ojos';
  return pl ? 11 : mez(11, 0, v);
}

export { COMBOS, ENCHUFE, GAMA, LUCES, VE, choca, echaOrla, haceOrla, sueloDe, tierra, vidaOrla };
