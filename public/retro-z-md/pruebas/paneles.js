// Lo que se dibuja dentro de los paneles: mapa, planos, taller, probador, diario y mis objetos.
import {
  A0,
  A1,
  A2,
  BLA,
  DIB,
  G0,
  G1,
  G2,
  G3,
  H1,
  HF,
  K,
  L0,
  L1,
  L2,
  M1,
  M2,
  M3,
  NEG,
  NEU,
  O0,
  O1,
  O2,
  O3,
  PI,
  R0,
  R1,
  R2,
  S,
  TAM,
  T_AM,
  V1,
  V2,
  azar,
  cosa,
  cosaT,
  eli,
  filas,
  lienzo,
  lin,
  mez,
  p,
  pol,
  rs,
  tope,
} from './base.js';
import { BIOMAS, EDIFICIO, HACE, bolsaDe, puede, puedeEd, puedeH } from './partida.js';
import { NIVEL1 } from './claro.js';
import { CU, dibDe } from './materiales.js';
import { puesto } from './personaje.js';
import { sueloDe } from './bordes.js';

const planos = {};
const planoEd = (k) =>
  (planos[k] ??= (() => {
    const o = cosa(k),
      c = lienzo(48, 40),
      g = c.getContext('2d');
    g.drawImage(o, 0, 0);
    const d = g.getImageData(0, 0, 48, 40),
      P = [
        [74, 56, 28],
        [138, 115, 64],
        [176, 152, 98],
        [206, 184, 132],
      ];
    for (let i = 0; i < d.data.length; i += 4)
      if (d.data[i + 3]) {
        const l = d.data[i] * 0.3 + d.data[i + 1] * 0.6 + d.data[i + 2] * 0.1,
          q = P[l < 24 ? 0 : l < 75 ? 1 : l < 135 ? 2 : 3];
        d.data[i] = q[0];
        d.data[i + 1] = q[1];
        d.data[i + 2] = q[2];
      }
    g.putImageData(d, 0, 0);
    return c;
  })());
function tablon(g, W, H, pt, sel, t) {
  g.drawImage(
    fondoMapa('tablon', W, H, (g, R) => {
      p(g, K, 0, 0, W, H);
      for (let y = 1, i = 0; y < H - 1; y += 15, i++) {
        const h = Math.min(14, H - 1 - y);
        p(g, i % 2 ? '#6d4a28' : M2, 1, y, W - 2, h);
        p(g, M1, 1, y, W - 2, 1);
        p(g, M3, 1, y + h - 1, W - 2, 1);
        const x = 20 + R() * (W - 60);
        p(g, M3, x, y + 6, 14, 1);
        p(g, M3, x + 5, y + 8, 7, 1);
        p(g, M3, 30 + ((i * 47) % (W - 50)), y, 1, h);
      }
    }),
    0,
    0,
  );
  const cw = 56,
    ch = Math.floor((H - 15) / 2);
  return EDIFICIO.map((b, i) => {
    const x = 5 + (i % 3) * 59,
      y = 5 + Math.floor(i / 3) * (ch + 5),
      ya = pt.hecho[b.k],
      ab = b.k === 'hoguera' || pt.hecho.hoguera,
      ok = puedeEd(pt, b);
    p(g, K, x - 1, y - 1, cw + 2, ch + 2);
    p(g, L1, x, y, cw, ch);
    p(g, L0, x, y, cw, 1);
    p(g, L2, x, y + ch - 2, cw, 2);
    for (let q = 1; q < 4; q++) p(g, '#bfa66e', x + 3, y + q * Math.floor(ch / 4), cw - 6, 1);
    pol(g, L2, [
      [x + cw - 8, y + ch - 1],
      [x + cw - 1, y + ch - 8],
      [x + cw - 1, y + ch - 1],
    ]);
    rs(g, K, [[x + cw / 2 - 2, y - 2, 5, 5]]);
    rs(g, R1, [[x + cw / 2 - 1, y - 1, 3, 3]]);
    p(g, R0, x + cw / 2 - 1, y - 1, 2, 1);
    if (ya) {
      eli(g, '#a08a55', x + 28, y + ch - 21, 20, 4);
      g.drawImage(cosaT(NIVEL1[b.k], t), x + 4, y + ch - 60);
    } else g.drawImage(planoEd(NIVEL1[b.k]), x + 4, y + ch - 60);
    if (ya) {
      const u = x + 5,
        v = y + 7;
      rs(g, K, [[u - 2, v - 2, 13, 11]]);
      rs(g, '#6f8f1c', [[u - 1, v - 1, 11, 9]]);
      lin(g, '#f3f6df', u + 1, v + 3, u + 3, v + 5, 2, 1);
      lin(g, '#f3f6df', u + 3, v + 5, u + 7, v + 1, 2, 1);
    } else if (!ab) cand(g, x + 10, y + 13, 0, t);
    else if (ok) {
      const v = y + 5 + (Math.floor(t / 350) % 2);
      rs(g, K, [[x + 4, v, 9, 9]]);
      rs(g, '#c8f53c', [[x + 5, v + 1, 7, 7]]);
      rs(g, K, [
        [x + 8, v + 2, 1, 5],
        [x + 6, v + 4, 5, 1],
      ]);
    }
    if (sel === b.k) esquinas(g, x - 1, y - 1, cw + 1, ch + 1, t);
    return [b.k, x, y, cw, ch];
  });
}
const ICO_ = {};
Object.assign(DIB, ICO_);
for (const k in ICO_) TAM[k] = [18, 18];
const OBJ = {
  o_hacha: (g) => {
    for (let i = 0; i < 13; i++) {
      rs(g, M3, [[4 + i, 18 - i, 3, 2]]);
      rs(g, M1, [[4 + i, 17 - i, 2, 2]]);
    }
    rs(g, HF, [[4, 18, 2, 2]]);
    rs(g, G3, [
      [10, 2, 7, 9],
      [8, 4, 3, 8],
    ]);
    rs(g, G1, [
      [10, 2, 6, 7],
      [8, 4, 3, 6],
    ]);
    rs(g, G0, [
      [7, 4, 2, 7],
      [8, 3, 3, 2],
    ]);
    rs(g, R1, [[15, 3, 4, 5]]);
    rs(g, R0, [[15, 3, 4, 1]]);
    rs(g, R2, [[15, 7, 4, 1]]);
  },
  o_tirachinas: (g) => {
    rs(g, M3, [[10, 11, 5, 9]]);
    rs(g, M2, [[10, 11, 3, 9]]);
    rs(g, M1, [[10, 11, 1, 9]]);
    for (const [x, d] of [
      [5, 1],
      [17, -1],
    ]) {
      rs(g, M2, [
        [x, 3, 3, 6],
        [x + d * 2, 8, 3, 3],
        [x + d * 3, 10, 3, 3],
      ]);
      rs(g, M1, [[x, 3, 1, 6]]);
      rs(g, HF, [[x, 2, 3, 2]]);
    }
    rs(g, NEU[1], [
      [4, 4, 5, 2],
      [16, 4, 5, 2],
    ]);
    lin(g, '#c9463a', 8, 5, 11, 8, 1);
    lin(g, '#c9463a', 17, 5, 14, 8, 1);
    rs(g, M3, [[10, 7, 5, 3]]);
    rs(g, G1, [[11, 6, 3, 3]]);
    rs(g, G0, [[11, 6, 2, 1]]);
    rs(g, L1, [
      [10, 15, 5, 1],
      [10, 17, 5, 1],
    ]);
  },
  o_gancho: (g) => {
    rs(g, G2, [[11, 2, 3, 10]]);
    rs(g, G0, [[11, 2, 1, 10]]);
    rs(g, G2, [
      [5, 9, 3, 3],
      [6, 11, 5, 3],
      [17, 9, 3, 3],
      [14, 11, 5, 3],
    ]);
    rs(g, G1, [
      [5, 7, 2, 4],
      [18, 7, 2, 4],
      [7, 11, 11, 2],
    ]);
    rs(g, G0, [
      [4, 6, 2, 2],
      [19, 6, 2, 2],
    ]);
    eli(g, L2, 12, 17, 8, 3);
    eli(g, L1, 12, 16, 8, 3);
    eli(g, L0, 11, 15, 5, 1);
    eli(g, '#5a4a28', 12, 16, 3, 1);
    rs(g, L1, [[11, 11, 3, 3]]);
  },
  o_palanca: (g) => {
    for (let i = 0; i < 13; i++) {
      rs(g, R2, [[5 + i, 17 - i, 3, 3]]);
      rs(g, R1, [[5 + i, 16 - i, 3, 2]]);
      p(g, R0, 5 + i, 16 - i);
    }
    rs(g, R1, [
      [17, 2, 4, 3],
      [19, 4, 3, 3],
    ]);
    rs(g, R0, [[17, 2, 4, 1]]);
    rs(g, G0, [[20, 6, 2, 2]]);
    rs(g, R1, [[3, 17, 4, 3]]);
    rs(g, G0, [[2, 18, 2, 2]]);
  },
  o_alicates: (g) => {
    rs(g, G2, [
      [7, 2, 4, 6],
      [13, 2, 4, 6],
    ]);
    rs(g, G0, [
      [7, 2, 1, 6],
      [13, 2, 1, 6],
    ]);
    rs(g, G1, [[8, 7, 8, 5]]);
    rs(g, G3, [[8, 11, 8, 1]]);
    eli(g, G3, 12, 9, 1, 1);
    for (const [x, d] of [
      [8, -1],
      [14, 1],
    ]) {
      rs(g, A2, [
        [x + d, 12, 3, 3],
        [x + d * 2, 14, 3, 6],
      ]);
      rs(g, A1, [
        [x + d, 12, 2, 3],
        [x + d * 2, 14, 2, 6],
      ]);
      rs(g, A0, [[x + d * 2, 14, 1, 5]]);
    }
  },
  o_linterna: (g) => {
    rs(g, NEU[3], [[3, 10, 13, 6]]);
    rs(g, NEU[1], [[3, 8, 13, 5]]);
    rs(g, NEU[0], [[3, 8, 13, 1]]);
    rs(g, NEU[3], [[15, 7, 4, 11]]);
    rs(g, NEU[1], [[15, 5, 4, 9]]);
    rs(g, NEU[0], [[15, 5, 4, 1]]);
    rs(g, T_AM[1], [[19, 6, 2, 10]]);
    rs(g, T_AM[0], [[19, 6, 2, 4]]);
    rs(g, R1, [[8, 7, 3, 2]]);
    rs(g, R0, [[8, 7, 3, 1]]);
    rs(g, NEU[2], [
      [4, 11, 1, 4],
      [6, 11, 1, 4],
      [12, 11, 1, 4],
    ]);
  },
  o_detector: (g) => {
    eli(g, G3, 7, 17, 6, 3);
    eli(g, G1, 7, 15, 6, 3);
    eli(g, G0, 6, 14, 3, 1);
    eli(g, NEG, 7, 15, 3, 1);
    for (let i = 0; i < 10; i++) {
      rs(g, G2, [[8 + i, 14 - i, 2, 2]]);
      p(g, G0, 8 + i, 14 - i);
    }
    rs(g, V2, [[15, 4, 6, 6]]);
    rs(g, V1, [[15, 3, 6, 5]]);
    rs(g, NEG, [[16, 4, 4, 2]]);
    rs(g, '#ff6a3c', [[17, 4, 1, 1]]);
    rs(g, NEU[1], [[18, 9, 3, 5]]);
  },
  o_escudo: (g) => {
    filas(g, R2, 12, 3, [4, 6, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 8, 7, 6, 4]);
    filas(g, R1, 12, 2, [4, 6, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 8, 6, 4]);
    filas(g, R0, 11, 3, [3, 5, 6, 3]);
    rs(g, BLA[0], [[6, 8, 13, 4]]);
    rs(g, BLA[2], [[6, 11, 13, 1]]);
    rs(g, G2, [
      [4, 5, 1, 1],
      [19, 13, 1, 1],
    ]);
    rs(g, CU[1], [[15, 14, 3, 2]]);
  },
  o_despertador: (g) => {
    rs(g, T_AM[1], [
      [4, 3, 5, 4],
      [15, 3, 5, 4],
    ]);
    rs(g, T_AM[0], [
      [4, 3, 4, 1],
      [15, 3, 4, 1],
    ]);
    rs(g, G2, [[11, 1, 2, 4]]);
    eli(g, R2, 12, 12, 8, 7);
    eli(g, R1, 12, 11, 8, 7);
    eli(g, BLA[1], 12, 11, 6, 5);
    eli(g, BLA[0], 11, 10, 5, 4);
    rs(g, NEG, [
      [12, 8, 1, 4],
      [12, 11, 4, 1],
    ]);
    rs(g, R2, [
      [5, 18, 3, 2],
      [16, 18, 3, 2],
    ]);
  },
  o_prismaticos: (g) => {
    for (const x of [3, 13]) {
      rs(g, NEU[3], [[x, 10, 8, 9]]);
      rs(g, NEU[1], [[x, 8, 8, 8]]);
      rs(g, NEU[0], [[x, 8, 2, 8]]);
      rs(g, NEU[2], [[x + 1, 3, 5, 6]]);
      rs(g, NEU[0], [[x + 1, 3, 5, 1]]);
      eli(g, A2, x + 4, 16, 3, 2);
      eli(g, A1, x + 3, 16, 2, 1);
      p(g, A0, x + 2, 15, 2, 1);
    }
    rs(g, NEU[2], [[11, 9, 2, 5]]);
    rs(g, T_AM[2], [
      [3, 13, 8, 1],
      [13, 13, 8, 1],
    ]);
  },
  o_botas: (g) => {
    for (const [x, y] of [
      [12, 3],
      [3, 6],
    ]) {
      rs(g, CU[2], [[x, y + 10, 9, 3]]);
      rs(g, CU[1], [
        [x, y + 1, 6, 10],
        [x + 4, y + 7, 5, 4],
      ]);
      rs(g, CU[0], [
        [x, y + 1, 2, 9],
        [x + 5, y + 7, 4, 1],
      ]);
      rs(g, L0, [[x - 1, y, 8, 3]]);
      rs(g, L1, [[x - 1, y + 2, 8, 1]]);
      rs(g, NEU[2], [[x, y + 12, 9, 1]]);
      rs(g, L1, [
        [x + 3, y + 5, 2, 1],
        [x + 3, y + 7, 2, 1],
      ]);
    }
  },
  o_guantes: (g) => {
    for (const [x, y, d] of [
      [2, 3, 1],
      [13, 5, -1],
    ]) {
      rs(g, L2, [[x + 1, y + 4, 8, 7]]);
      rs(g, L1, [[x + 1, y + 1, 7, 9]]);
      for (let i = 0; i < 4; i++) {
        rs(g, L1, [[x + 1 + i * 2, y, 1, 4]]);
        rs(g, L2, [[x + 2 + i * 2, y + 1, 1, 3]]);
      }
      rs(g, L1, [[d > 0 ? x + 8 : x - 1, y + 5, 2, 4]]);
      rs(g, L0, [[x + 1, y + 4, 3, 2]]);
      rs(g, R1, [[x + 1, y + 10, 8, 4]]);
      rs(g, R0, [[x + 1, y + 10, 8, 1]]);
      rs(g, R2, [[x + 1, y + 13, 8, 1]]);
    }
  },
  o_chubasquero: (g) => {
    rs(g, T_AM[2], [
      [6, 6, 13, 14],
      [2, 8, 4, 9],
      [19, 8, 3, 9],
    ]);
    rs(g, T_AM[1], [
      [6, 6, 11, 13],
      [2, 7, 4, 8],
      [18, 7, 4, 8],
    ]);
    rs(g, T_AM[0], [
      [6, 6, 2, 12],
      [2, 7, 1, 7],
    ]);
    eli(g, T_AM[1], 12, 5, 5, 3);
    eli(g, T_AM[3], 12, 6, 3, 2);
    rs(g, T_AM[3], [[12, 8, 1, 11]]);
    rs(g, BLA[0], [
      [14, 10, 1, 1],
      [14, 13, 1, 1],
      [14, 16, 1, 1],
    ]);
    rs(g, T_AM[2], [[7, 14, 4, 1]]);
  },
  o_gorra: (g) => {
    eli(g, A2, 11, 11, 8, 7);
    eli(g, A1, 11, 10, 8, 6);
    eli(g, A0, 9, 7, 4, 2);
    rs(g, '#4b5c22', [[2, 14, 20, 6]]);
    g.clearRect(0, 15, 24, 7);
    rs(g, A2, [[3, 13, 19, 3]]);
    rs(g, A1, [[3, 13, 19, 1]]);
    rs(g, NEU[1], [[3, 10, 16, 2]]);
    rs(g, NEU[2], [[9, 7, 7, 7]]);
    eli(g, T_AM[1], 12, 10, 2, 2);
    eli(g, T_AM[0], 12, 10, 1, 1);
  },
  o_zurron: (g) => {
    for (let i = 0; i < 17; i++) rs(g, L2, [[4 + i, 8 - Math.round(S((i / 16) * PI) * 6), 1, 2]]);
    rs(g, L2, [[3, 8, 18, 12]]);
    rs(g, L1, [[3, 7, 18, 9]]);
    rs(g, L0, [
      [3, 7, 18, 1],
      [3, 7, 1, 8],
    ]);
    rs(g, '#6d5833', [[3, 14, 18, 1]]);
    rs(g, R1, [[15, 9, 4, 4]]);
    rs(g, R0, [[15, 9, 4, 1]]);
    rs(g, M3, [[10, 13, 4, 4]]);
    rs(g, T_AM[1], [[11, 14, 2, 2]]);
  },
  o_mochila: (g) => {
    rs(g, R2, [[4, 2, 16, 5]]);
    rs(g, R1, [[4, 2, 16, 3]]);
    rs(g, R0, [[4, 2, 16, 1]]);
    rs(g, L1, [
      [7, 2, 1, 5],
      [16, 2, 1, 5],
    ]);
    rs(g, M3, [[4, 7, 16, 13]]);
    rs(g, M2, [[4, 7, 14, 12]]);
    rs(g, M1, [
      [4, 7, 16, 6],
      [4, 7, 2, 11],
    ]);
    rs(g, H1, [[4, 7, 16, 1]]);
    rs(g, M3, [[4, 12, 16, 1]]);
    rs(g, M1, [[7, 14, 10, 5]]);
    rs(g, M3, [[7, 15, 10, 1]]);
    rs(g, T_AM[1], [[11, 11, 2, 3]]);
    rs(g, M3, [
      [2, 13, 2, 6],
      [20, 13, 2, 6],
    ]);
  },
  o_monte: (g) => {
    rs(g, A2, [[3, 1, 18, 4]]);
    rs(g, A1, [[3, 1, 18, 2]]);
    rs(g, A0, [[3, 1, 18, 1]]);
    rs(g, O3, [[4, 5, 16, 15]]);
    rs(g, O2, [[4, 5, 14, 15]]);
    rs(g, O1, [
      [4, 5, 16, 5],
      [4, 5, 2, 14],
    ]);
    rs(g, O0, [[4, 5, 16, 1]]);
    rs(g, O3, [
      [4, 10, 16, 1],
      [7, 14, 10, 1],
    ]);
    rs(g, O1, [
      [7, 12, 10, 2],
      [7, 15, 10, 3],
    ]);
    rs(g, L1, [
      [7, 1, 1, 10],
      [16, 1, 1, 10],
    ]);
    rs(g, O3, [
      [1, 11, 3, 8],
      [20, 11, 3, 8],
    ]);
    rs(g, O2, [
      [1, 11, 3, 2],
      [20, 11, 3, 2],
    ]);
    rs(g, G1, [[21, 7, 1, 4]]);
  },
  o_mochilon: (g) => {
    rs(g, R2, [[2, 0, 20, 4]]);
    rs(g, R1, [[2, 0, 20, 2]]);
    rs(g, L1, [
      [6, 0, 1, 4],
      [17, 0, 1, 4],
    ]);
    rs(g, NEU[3], [[3, 4, 18, 14]]);
    rs(g, NEU[1], [[3, 4, 16, 13]]);
    rs(g, NEU[0], [
      [3, 4, 18, 2],
      [3, 4, 2, 13],
    ]);
    rs(g, CU[1], [[3, 9, 18, 2]]);
    rs(g, CU[0], [[3, 9, 18, 1]]);
    rs(g, NEU[2], [[6, 12, 12, 5]]);
    rs(g, NEU[0], [[6, 12, 12, 1]]);
    rs(g, T_AM[1], [[11, 8, 2, 4]]);
    eli(g, NEG, 5, 18, 3, 2);
    eli(g, NEG, 19, 18, 3, 2);
    eli(g, G1, 5, 18, 1, 1);
    eli(g, G1, 19, 18, 1, 1);
    rs(g, A1, [
      [0, 8, 3, 7],
      [21, 8, 3, 7],
    ]);
    rs(g, A0, [
      [0, 8, 3, 1],
      [21, 8, 3, 1],
    ]);
  },
};
Object.assign(DIB, OBJ);
for (const k in OBJ) TAM[k] = [24, 22];
{
  const f = DIB.o_mochilon;
  DIB.o_mochilon = (g) => {
    g.save();
    g.translate(1, 1);
    f(g);
    g.restore();
  };
  TAM.o_mochilon = [26, 24];
}
/* La pared del taller: cada cosa tiene pintada su silueta; al hacerla, se cuelga encima */
function taller(g, W, H, pt, sel, t, tab) {
  g.drawImage(
    fondoMapa('taller', W, H, (g, R) => {
      p(g, K, 0, 0, W, H);
      p(g, M3, 1, 1, W - 2, H - 2);
      p(g, M1, 1, 1, W - 2, 3);
      p(g, H1, 1, 1, W - 2, 1);
      p(g, M2, 1, 4, 4, H - 5);
      p(g, M2, W - 5, 4, 4, H - 5);
      p(g, M2, 1, H - 5, W - 2, 4);
      p(g, K, 5, 5, W - 10, H - 11);
      p(g, '#93703c', 6, 6, W - 12, H - 13);
      p(g, '#a88046', 6, 6, W - 12, 1);
      p(g, '#6d5226', 6, 6, W - 12, 0);
      for (let y = 11; y < H - 9; y += 8) for (let x = 11; x < W - 8; x += 8) p(g, '#7a5c2e', x, y);
      for (const [x, y] of [
        [8, 8],
        [W - 10, 8],
        [8, H - 11],
        [W - 10, H - 11],
      ]) {
        p(g, G3, x, y, 2, 2);
        p(g, G0, x, y);
      }
    }),
    0,
    0,
  );
  const L = HACE.filter((h) => h.t === tab),
    cols = tab ? 2 : 4,
    cw = Math.floor((W - 16) / cols),
    fi = Math.ceil(L.length / cols),
    ch = Math.floor((H - 18) / fi);
  return L.map((o, i) => {
    const e = tab ? 2 : 1,
      x = 8 + (i % cols) * cw,
      y = 7 + Math.floor(i / cols) * ch,
      cx = x + cw / 2,
      cy = y + ch / 2,
      D = cosa('o_' + o.k),
      w = D.width * e,
      h = D.height * e,
      X = Math.round(cx - w / 2),
      Y = Math.round(cy - h / 2) + 1,
      ya = pt.hecho[o.k],
      ok = puedeH(pt, o),
      pinta = (I, a = 0, b = 0) => g.drawImage(I, X + a, Y + b, w, h);
    if (ya) {
      g.globalAlpha = 0.4;
      pinta(siluB('o_' + o.k, '#3a2a12'), 2, 2);
      g.globalAlpha = 1;
      pinta(D);
      p(g, K, cx - 2, Y - 3, 4, 4);
      p(g, G1, cx - 1, Y - 2, 2, 2);
      p(g, G0, cx - 1, Y - 2);
    } else {
      pinta(siluB('o_' + o.k, o.z ? '#735627' : '#47310f'));
      if (ok) {
        g.globalAlpha = 0.5 + S(t / 260) * 0.25;
        pinta(siluB('o_' + o.k, '#c8f53c'));
        g.globalAlpha = 1;
      } else if (o.z) cand(g, Math.round(cx + w / 2 - 3), Math.round(cy + h / 2 - 5), 0, t);
    }
    if (pt.mano === o.k) {
      const u = X + w - 5,
        v = Y + h - 5;
      rs(g, K, [[u - 1, v - 1, 9, 9]]);
      rs(g, '#c8f53c', [[u, v, 7, 7]]);
      rs(g, K, [
        [u + 2, v + 1, 1, 3],
        [u + 4, v + 1, 1, 3],
        [u + 1, v + 3, 5, 3],
      ]);
    }
    if (sel === o.k) esquinas(g, Math.round(x + 2), Math.round(y + 2), cw - 5, ch - 4, t);
    return [o.k, x, y, cw, ch];
  });
}
/* El probador: dentro de la tienda, con el farol */
function probador(g, W, H, pt, t) {
  g.drawImage(
    fondoMapa('probador', W, H, (g) => {
      p(g, K, 0, 0, W, H);
      const m = W / 2,
        su = H - 34;
      for (let y = 1; y < su; y++) {
        const a = Math.min(m - 1, 14 + y * 0.92);
        p(g, '#4a1c1a', 1, y, W - 2, 1);
        p(g, R1, m - a, y, a, 1);
        p(g, R2, m, y, a, 1);
      }
      for (const q of [0.3, 0.62])
        for (let y = 1; y < su; y++) {
          const a = Math.min(m - 1, 14 + y * 0.92) * q;
          p(g, '#b9503f', m - a - 1, y, 2, 1);
          p(g, '#6b2622', m + a, y, 2, 1);
        }
      rs(g, M3, [[0, 6, W, 5]]);
      rs(g, M2, [[0, 6, W, 3]]);
      rs(g, M1, [[0, 6, W, 1]]);
      for (let y = su; y < H - 1; y++) p(g, (y - su) % 8 < 7 ? '#5b4a2c' : '#46371f', 1, y, W - 2, 1);
      for (let i = 0; i < 9; i++) p(g, '#46371f', 10 + i * 21, su + ((i * 5) % 4) * 8, 1, 7);
      eli(g, K, m, H - 15, 39, 10);
      eli(g, A2, m, H - 15, 38, 9);
      eli(g, A1, m, H - 16, 38, 9);
      eli(g, L0, m, H - 16, 33, 7);
      eli(g, A1, m, H - 16, 31, 6);
      rs(g, K, [
        [9, 38, 40, 4],
        [W - 49, 38, 40, 4],
      ]);
      rs(g, M1, [
        [10, 39, 38, 1],
        [W - 48, 39, 38, 1],
      ]);
      rs(g, M2, [
        [10, 40, 38, 1],
        [W - 48, 40, 38, 1],
      ]);
    }),
    0,
    0,
  );
  const m = W / 2,
    f = Math.floor(t / 200) % 2;
  for (const [r, a] of [
    [60 + f, 0.07],
    [40 + f, 0.09],
    [22, 0.12],
  ]) {
    g.globalAlpha = a;
    eli(g, '#ffb84a', m, 26, r, r * 0.9);
  }
  g.globalAlpha = 1;
  rs(g, K, [
    [m - 1, 9, 2, 9],
    [m - 7, 16, 14, 17],
  ]);
  rs(g, NEU[1], [
    [m - 6, 17, 12, 3],
    [m - 6, 30, 12, 2],
  ]);
  rs(g, T_AM[1], [[m - 5, 20, 10, 10]]);
  rs(g, T_AM[0], [[m - 3, 21, 4, 7 + f]]);
  rs(g, NEU[2], [
    [m - 5, 20, 1, 10],
    [m + 4, 20, 1, 10],
  ]);
  const R_ = [
      ['botas', 29, 43],
      ['guantes', 29, 74],
      ['chubasquero', W - 29, 43],
      ['gorra', W - 29, 74],
    ],
    TR = { botas: 'botas', guantes: 'guantes', chubasquero: 'lluvia', gorra: 'gorra' };
  const toca = R_.map(([k, x, y]) => {
    const tiene = pt.hecho[k],
      puesta = pt.traje[TR[k]],
      D = cosa('o_' + k),
      X = Math.round(x - 12),
      Y = y;
    if (tiene && !puesta) {
      g.drawImage(D, X, Y);
    } else {
      g.globalAlpha = tiene ? 0.55 : 0.4;
      g.drawImage(siluB('o_' + k, tiene ? '#c8f53c' : '#2a0f0e'), X, Y);
      g.globalAlpha = 1;
    }
    return [k, x - 18, y - 3, 36, 29];
  });
  const Z = window.ZMD,
    a = puesto.traje;
  puesto.traje = { ...pt.traje, bolsa: bolsaDe(pt) };
  const u = Math.floor(t / 2600) % 4,
    P = pt._pose > t ? 'manos2' : Z.sigue(Z.VIDA_YO, t);
  g.globalAlpha = 0.35;
  eli(g, K, m, H - 16, 26, 5);
  g.globalAlpha = 1;
  const salto = pt._pose > t ? Math.round(S(tope((pt._pose - t) / 500) * PI) * 6) : 0;
  g.drawImage(Z.elYo(P), Math.round(m - 36), H - 16 - 68 - salto, 72, 72);
  puesto.traje = a;
  return toca;
}
/* El diario, a la luz del fuego */
const aTintaC = (o) => {
  const c = lienzo(o.width, o.height),
    g = c.getContext('2d');
  g.drawImage(o, 0, 0);
  const d = g.getImageData(0, 0, c.width, c.height),
    P = [
      [94, 72, 40],
      [150, 126, 78],
      [190, 166, 112],
      [217, 196, 143],
    ];
  for (let i = 0; i < d.data.length; i += 4)
    if (d.data[i + 3]) {
      const l = d.data[i] * 0.3 + d.data[i + 1] * 0.6 + d.data[i + 2] * 0.1,
        q = P[l < 24 ? 0 : l < 75 ? 1 : l < 135 ? 2 : 3];
      d.data[i] = q[0];
      d.data[i + 1] = q[1];
      d.data[i + 2] = q[2];
    }
  g.putImageData(d, 0, 0);
  return c;
};
const planoEd2 = (k) => aTintaC(cosa(k));
function diario(g, W, H, pt, t) {
  g.drawImage(
    fondoMapa('diario', W, H, (g) => {
      p(g, K, 0, 0, W, H);
      p(g, '#5e2b22', 1, 1, W - 2, H - 2);
      p(g, '#7d3a2e', 1, 1, W - 2, 2);
      for (const [x, y] of [
        [2, 2],
        [W - 9, 2],
        [2, H - 9],
        [W - 9, H - 9],
      ]) {
        rs(g, T_AM[2], [[x, y, 7, 7]]);
        rs(g, T_AM[1], [
          [x, y, 7, 1],
          [x, y, 1, 7],
        ]);
      }
      const m = Math.floor(W / 2);
      for (let q = 3; q > 0; q--) {
        p(g, K, 5 - q + 2, 5, W - 14 + q * 2, H - 10 + q);
        p(g, L2, 6 - q + 2, 5, W - 16 + q * 2, H - 11 + q);
      }
      p(g, L0, 7, 5, W - 14, H - 11);
      p(g, L1, m - 6, 5, 12, H - 11);
      p(g, L2, m - 2, 5, 4, H - 11);
      p(g, '#6d5833', m, 5, 1, H - 11);
      for (let y = 24; y < H - 12; y += 11) {
        p(g, '#d9c48f', 11, y, m - 22, 1);
        p(g, '#d9c48f', m + 11, y, m - 22, 1);
      }
      rs(g, R2, [[m + 20, 0, 7, H - 3]].slice(1));
      rs(g, R1, [[W - 26, 0, 7, 17]]);
      rs(g, R2, [[W - 21, 0, 2, 17]]);
      rs(g, L0, [[W - 24, 14, 3, 3]]);
      const X = Math.round(W / 4) + 1,
        Y = H - 26;
      for (const [k, x] of [
        ['f_hog1', X + 14],
        ['arbol3', X - 26],
      ]) {
        const D = planoEd2(k);
        g.drawImage(D, x - (k === 'arbol3' ? 16 : 24), Y - 38);
      }
      const c = lienzo(18, 18),
        q = c.getContext('2d');
      q.drawImage(window.ZMD.elYo('manos1'), 0, 0);
      g.drawImage(aTintaC(c), X - 17, Y - 16);
      for (let i = 0; i < 56; i += 3) p(g, '#b09866', X - 32 + i, Y + 3 + (i % 2), 2, 1);
    }),
    0,
    0,
  );
  const f = Math.floor(t / 130);
  g.globalAlpha = 0.05 + ((f * 7) % 5) * 0.012;
  p(g, '#ff9a2e', 5, 5, W - 10, H - 10);
  g.globalAlpha = 1;
}
/* Mis objetos: el rollo de tela con lo que ya tienes. Aqui solo se elige; fabricar y mejorar, en la mesa */
function rollo(g, W, H, pt, sel, t) {
  g.drawImage(
    fondoMapa('rollo' + H, W, H, (g) => {
      p(g, K, 2, 6, W - 4, H - 12);
      p(g, L2, 3, 7, W - 6, H - 14);
      p(g, L1, 3, 7, W - 6, H - 17);
      p(g, L0, 3, 7, W - 6, 1);
      for (let y = 11; y < H - 12; y += 4) p(g, '#bfa66e', 4, y, W - 8, 1);
      for (const x of [0, W - 9]) {
        rs(g, K, [[x, 2, 9, H - 4]]);
        rs(g, R2, [[x + 1, 3, 7, H - 6]]);
        rs(g, R1, [[x + 1, 3, 5, H - 6]]);
        rs(g, R0, [[x + 1, 3, 2, H - 6]]);
        for (let y = 14; y < H - 10; y += 26) rs(g, L0, [[x + 1, y, 7, 2]]);
      }
      for (let x = 12; x < W - 12; x += 6) {
        p(g, '#a9443a', x, 10, 3, 1);
        p(g, '#a9443a', x, H - 13, 3, 1);
      }
    }),
    0,
    0,
  );
  const L = HACE.filter((h) => h.t === 0 && pt.hecho[h.k]),
    cw = 40,
    ch = 42;
  return L.map((o, i) => {
    const x = 12 + (i % 4) * cw,
      y = 13 + Math.floor(i / 4) * ch,
      X = x + 8,
      Y = y + 5;
    rs(g, '#97834f', [[x + 4, y + 19, cw - 8, 16]]);
    g.drawImage(siluB('o_' + o.k, '#97834f'), X + 1, Y + 2);
    g.drawImage(cosa('o_' + o.k), X, Y);
    rs(g, '#b39b62', [[x + 4, y + 23, cw - 8, 12]]);
    rs(g, L0, [[x + 4, y + 23, cw - 8, 1]]);
    rs(g, '#8a7340', [[x + 4, y + 34, cw - 8, 1]]);
    if (pt.mano === o.k) {
      const u = x + cw - 13,
        v = y + 25;
      rs(g, K, [[u - 1, v - 1, 9, 9]]);
      rs(g, '#c8f53c', [[u, v, 7, 7]]);
      rs(g, K, [
        [u + 2, v + 1, 1, 3],
        [u + 4, v + 1, 1, 3],
        [u + 1, v + 3, 5, 3],
      ]);
    }
    if (sel === o.k) esquinas(g, x + 1, y, cw - 3, ch - 4, t);
    return [o.k, x, y, cw, ch];
  });
}
const lona = {};
const fondoMapa = (id, W, H, hace) =>
  (lona[id + W + 'x' + H] ??= (() => {
    const c = lienzo(W, H);
    hace(c.getContext('2d'), azar(77));
    return c;
  })());
const plana = {};
const siluB = (k, c) =>
  (plana[k + c] ??= (() => {
    const o = cosa(k),
      a = lienzo(48, 40),
      g = a.getContext('2d');
    g.drawImage(o, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = c;
    g.fillRect(0, 0, 48, 40);
    return a;
  })());
const NODO1 = [0, 1, 2, 3].map((i) => [26 + i * 42, i % 2 ? 41 : 57]);
const tinta = {};
const aTinta = (k, z) =>
  (tinta[k + z] ??= (() => {
    const o = cosa(k),
      c = lienzo(o.width, o.height),
      g = c.getContext('2d');
    g.drawImage(o, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height),
      h = (q) => [1, 3, 5].map((i) => parseInt(q.substr(i, 2), 16)),
      P = [ZN[z][4], ZN[z][3], ZN[z][1]].map(h);
    for (let i = 0; i < d.data.length; i += 4)
      if (d.data[i + 3]) {
        const l = d.data[i] * 0.3 + d.data[i + 1] * 0.6 + d.data[i + 2] * 0.1,
          q = P[l < 40 ? 0 : l < 125 ? 1 : 2];
        d.data[i] = q[0];
        d.data[i + 1] = q[1];
        d.data[i + 2] = q[2];
      }
    g.putImageData(d, 0, 0);
    return c;
  })());
const ZN = [
  ['#c9b27a', '#b8a069', '#ddc890', '#8a7340', '#6d5833'],
  ['#a9ad94', '#989c84', '#c0c4ab', '#6b705e', '#50543f'],
  ['#4e5a52', '#46514a', '#5f6c62', '#343d37', '#262d29'],
];
const cand = (g, x, y, ok, t) => {
  const s = ok && Math.floor(t / 350) % 2 ? 1 : 0;
  p(g, K, x - 5, y - 1 - s, 11, 9);
  p(g, K, x - 3, y - 6 - s, 7, 6);
  rs(g, G1, [
    [x - 2, y - 5 - s, 5, 1],
    [x - 2, y - 5 - s, 1, 5],
    [x + 2, y - 5 - s, 1, 5],
  ]);
  p(g, ok ? '#c8f53c' : '#d9a63a', x - 4, y - s, 9, 7);
  p(g, ok ? '#efffb0' : '#ffd45a', x - 4, y - s, 9, 1);
  p(g, K, x, y + 2 - s, 1, 3);
};
const esquinas = (g, x, y, w, h, t) => {
  const d = Math.floor(t / 300) % 2;
  for (const [a, b, u, v] of [
    [x - d, y - d, 1, 1],
    [x + w + d, y - d, -1, 1],
    [x - d, y + h + d, 1, -1],
    [x + w + d, y + h + d, -1, -1],
  ]) {
    p(g, K, a - 1, b - 1, 4, 4);
    p(g, K, u > 0 ? a - 1 : a - 6, b - 1, 9, 4);
    p(g, K, a - 1, v > 0 ? b - 1 : b - 6, 4, 9);
  }
  for (const [a, b, u, v] of [
    [x - d, y - d, 1, 1],
    [x + w + d, y - d, -1, 1],
    [x - d, y + h + d, 1, -1],
    [x + w + d, y + h + d, -1, -1],
  ]) {
    p(g, '#c8f53c', u > 0 ? a : a - 5, b, 7, 2);
    p(g, '#c8f53c', a, v > 0 ? b : b - 5, 2, 7);
  }
};
const nubes = (g, x, y, w, h, t, s) => {
  const L = [];
  for (let b = 0; b < 4; b++)
    for (let a = 0; a < 4; a++)
      L.push([
        x + ((a + 0.5 + (b % 2) * 0.4 - 0.2) * w) / 4 + S(t / 1900 + a * 2 + b + s) * 2,
        y + ((b + 0.6) * h) / 4 + S(t / 2600 + b * 2 + a) * 1,
        15 + ((a * 5 + b * 3 + s) % 5),
      ]);
  const disco = (c, X, Y, r, q = 0.72) => {
    for (let v = -r; v <= r; v += 2) {
      const m = Math.round(Math.sqrt(Math.max(0, r * r - v * v)) / 2) * 2;
      if (m) p(g, c, Math.round(X) - m, Math.round(Y + v * q), m * 2, 2);
    }
  };
  for (const [X, Y, r] of L) disco(K, X, Y, r + 2);
  for (const [X, Y, r] of L) disco('#33422f', X, Y, r);
  for (const [X, Y, r] of L) {
    disco('#42543b', X - 1, Y - 3, r - 4, 0.55);
    p(g, '#5a6e4f', X - r * 0.45, Y - r * 0.5, Math.round(r * 0.6), 1);
  }
};
/* devuelve las zonas tocables: [id, x, y, w, h] */
const MAPAS = {
  1(g, W, H, pt, sel, t) {
    // cosido en tela: las tres zonas en una hoja
    const hz = Math.floor((H - 16) / 3),
      dado = (id) => pt.abiertos.includes(id),
      toca = [];
    g.drawImage(
      fondoMapa('tela', W, H, (g, R) => {
        ZN.forEach(([c, c2, c3, s, s2], q) => {
          const y = 8 + q * hz,
            h = q < 2 ? hz : H - 8 - y;
          p(g, K, 3, y - 1, W - 6, h + 2);
          p(g, c, 4, y, W - 8, h);
          for (let b = 0; b < h; b += 4) p(g, c2, 4, y + b, W - 8, 1);
          p(g, c3, 4, y, 2, h);
          p(g, s, W - 6, y, 2, h);
          for (let i = 0; i < 3; i++) {
            const x = 14 + R() * (W - 40),
              Y = y + 20 + R() * (h - 32);
            p(g, c2, x, Y, 12, 7);
          }
          if (q) {
            p(g, s2, 4, y, W - 8, 2);
            for (let x = 8; x < W - 8; x += 7) {
              p(g, '#a9443a', x, y - 2, 2, 6);
              p(g, '#d0695c', x, y - 2, 1, 5);
            }
          }
        });
        for (const y of [1, H - 9]) {
          p(g, K, 0, y - 1, W, 10);
          p(g, M2, 1, y, W - 2, 8);
          p(g, M1, 1, y, W - 2, 3);
          p(g, '#c49560', 1, y, W - 2, 1);
          for (let x = 12; x < W; x += 31) p(g, M3, x, y + 4, 9, 1);
        }
      }),
      0,
      0,
    );
    let prev = null;
    BIOMAS.forEach((b, i) => {
      const q = Math.floor(i / 4),
        [nx, ny] = NODO1[i % 4],
        x = nx,
        y = 8 + q * hz + ny + 4,
        c = dado(b.id);
      if (prev) {
        const [a, d] = prev,
          L = Math.hypot(x - a, y - d);
        for (let e = 6; e < L - 4; e += 5)
          p(g, c ? '#7d2f29' : ZN[q][3], mez(a, x, e / L), mez(d, y, e / L) + 6 + S((e / L) * PI) * 5, 3, 2);
      }
      prev = i % 4 === 3 ? null : [x, y];
      const D = c ? cosa(b.ic) : aTinta(b.ic, q);
      g.drawImage(D, x - 24, y - 36);
      if (!c) cand(g, x + 13, y - 1, puede(pt, b), t);
      toca.push([b.id, x - 22, y - 38, 44, 50]);
      if (sel === b.id) esquinas(g, x - 22, y - 37, 44, 46, t);
    });
    return toca;
  },
  2(g, W, H, pt, sel, t, zo) {
    // maqueta: una zona cada vez, vista desde arriba, con nubes en lo que falta
    const B = BIOMAS.slice(zo * 4, zo * 4 + 4),
      N = [
        [46, H - 62],
        [W - 44, H - 98],
        [46, 104],
        [W - 46, 66],
      ],
      S_ = [
        [9, 1, 3, 4],
        [6, 5, 7, 4],
        [6, 2, 8, 3],
      ][zo],
      dado = (id) => pt.abiertos.includes(id);
    const cerca = (x, y) => {
      let m = 1e9,
        k = 0;
      N.forEach(([a, b], i) => {
        const d = Math.hypot(a - x, (b - y) * 1.15) + S(x / 9 + i * 2) * 5 + S(y / 7 + i) * 5;
        if (d < m) {
          m = d;
          k = i;
        }
      });
      return k;
    };
    g.drawImage(
      fondoMapa('maq' + zo, W, H, (g, R) => {
        p(g, K, 0, 0, W, H);
        const f = S_.map((i) => sueloDe(i, 14, 16));
        for (let y = 0; y < H; y += 2)
          for (let x = 0; x < W; x += 2) {
            const k = cerca(x, y),
              bo = cerca(x + 3, y) !== k || cerca(x, y + 3) !== k;
            bo ? p(g, '#2c3a14', x, y, 2, 2) : g.drawImage(f[k], x, y, 2, 2, x, y, 2, 2);
          }
        const ca = (a, b) => {
          const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
          for (let e = 0; e < L; e += 1) {
            const q = e / L,
              x = mez(a[0], b[0], q) + S(q * PI * 2) * 7,
              y = mez(a[1], b[1], q);
            p(g, '#7a5a34', x - 4, y - 2, 8, 4);
          }
          for (let e = 0; e < L; e += 1) {
            const q = e / L,
              x = mez(a[0], b[0], q) + S(q * PI * 2) * 7,
              y = mez(a[1], b[1], q);
            p(g, '#a47743', x - 3, y - 2, 6, 3);
          }
        };
        ca([W / 2, H], N[0]);
        for (let i = 1; i < 4; i++) ca(N[i - 1], N[i]);
        const PR = [
            [
              ['seco2', 'seco4', 'arbol3', 'seco5', 'mata1', 'tocon'],
              ['zarza1', 'zarza2', 'zarza3', 'mata3'],
              ['bBarranco', 'pie2', 'pie1', 'mata4'],
              ['bValla', 'poste2', 'mata2', 'bValla'],
            ],
            [
              ['cono', 'cocheV1', 'seco3'],
              ['semaforo', 'hidrante', 'coche3'],
              ['bTejado', 'bTejado', 'hidrante'],
              ['bTapia', 'bTapia', 'mata1'],
            ],
            [
              ['senal', 'poste1', 'mata3'],
              ['maiz1', 'maiz2', 'maiz3', 'espanta'],
              ['junco', 'bPantano', 'junco'],
              ['bNiebla', 'seco7', 'seco8'],
            ],
          ][zo],
          O = [];
        N.forEach(([a, b], k) => {
          for (let i = 0; i < 60; i++) {
            const x = Math.round(a + (R() - 0.5) * 100),
              y = Math.round(b + (R() - 0.5) * 110);
            if (
              x < 8 ||
              x > W - 8 ||
              y < 24 ||
              y > H - 2 ||
              cerca(x, y) !== k ||
              (Math.abs(x - a) < 23 && y > b - 14 && y < b + 34) ||
              O.some((o) => Math.abs(o[1] - x) < 19 && Math.abs(o[0] - y) < 13)
            )
              continue;
            let ok = 1;
            for (let e = 0; e <= 20 && ok; e++)
              for (const [u, v] of [
                [[W / 2, H], N[0]],
                [N[0], N[1]],
                [N[1], N[2]],
                [N[2], N[3]],
              ])
                if (Math.hypot(mez(u[0], v[0], e / 20) - x, mez(u[1], v[1], e / 20) - y + 4) < 14) ok = 0;
            if (ok) O.push([y, x, PR[k][Math.floor(R() * PR[k].length)]]);
          }
        });
        O.sort((a, b) => a[0] - b[0]).forEach(([y, x, k]) => g.drawImage(cosa(k), x - 16, y - 38));
      }),
      0,
      0,
    );
    g.save();
    g.beginPath();
    const c0 = B.map((b) => dado(b.id));
    B.forEach((b, i) => {
      if (!c0[i]) nubes(g, N[i][0] - 46, N[i][1] - 50, 92, 88, t, i);
    });
    g.restore();
    return B.map((b, i) => {
      const [x, y] = N[i],
        c = c0[i];
      p(g, K, x - 13, y - 13, 27, 25);
      p(g, c ? '#c9b27a' : '#3a4319', x - 12, y - 12, 25, 23);
      p(g, c ? '#eddcae' : '#55612a', x - 12, y - 12, 25, 1);
      if (c) {
        g.save();
        g.beginPath();
        g.rect(x - 12, y - 28, 25, 38);
        g.clip();
        g.drawImage(cosa(dibDe(b.m)), x - 16, y - 30);
        g.restore();
      } else cand(g, x, y - 1, puede(pt, b), t);
      if (sel === b.id) esquinas(g, x - 16, y - 17, 32, 32, t);
      return [b.id, x - 24, y - 26, 48, 52];
    });
  },
  3(g, W, H, pt, sel, t, zo) {
    // fichas: una por bioma
    const B = BIOMAS.slice(zo * 4, zo * 4 + 4),
      h = Math.floor(H / 4),
      S_ = [
        [9, 1, 3, 4],
        [6, 5, 7, 4],
        [6, 2, 8, 3],
      ][zo],
      PR = [
        [
          ['seco2', 'seco4', 'arbol3'],
          ['zarza1', 'zarza3', 'zarza2'],
          ['bBarranco', 'pie1', 'bBarranco'],
          ['bValla', 'poste2', 'bValla'],
        ],
        [
          ['cono', 'cocheV1', 'cono'],
          ['semaforo', 'hidrante', 'semaforo'],
          ['bTejado', 'bTejado', 'bTejado'],
          ['bTapia', 'mata1', 'bTapia'],
        ],
        [
          ['bCarretera', 'senal', 'poste1'],
          ['maiz1', 'espanta', 'maiz3'],
          ['junco', 'bPantano', 'junco'],
          ['bNiebla', 'seco7', 'bNiebla'],
        ],
      ][zo];
    return B.map((b, i) => {
      const y = i * h,
        c = pt.abiertos.includes(b.id);
      p(g, K, 0, y, W, h - 4);
      g.save();
      g.beginPath();
      g.rect(1, y + 1, W - 2, h - 6);
      g.clip();
      g.drawImage(sueloDe(S_[i], 14, 4), -4, y - 6);
      PR[i].forEach((k, q) => g.drawImage(cosa(k), W - 104 + q * 33, y + h - 48 + (q % 2) * 3));
      if (!c) {
        g.globalAlpha = 0.72;
        p(g, '#14180a', 1, y + 1, W - 2, h - 6);
        g.globalAlpha = 1;
        cand(g, W - 18, y + h / 2 - 2, puede(pt, b), t);
      }
      g.restore();
      if (sel === b.id) esquinas(g, 1, y + 1, W - 3, h - 7, t);
      return [b.id, 0, y, W, h - 4];
    });
  },
};
const nodoHtml = (e, ...h) => {
  const d = document.createElement(e[0]);
  if (e[1]) d.className = e[1];
  if (e[2]) d.style.cssText = e[2];
  d.append(...h);
  return d;
};
const pieza = (k, w) => {
  const c = nodoHtml([
    'canvas',
    '',
    k[0] === 'k' && k[1] === '_' ? 'width:48px;height:44px' : `width:${w}px;height:${TAM[k] ? (w * TAM[k][1]) / TAM[k][0] : w * 1.25}px`,
  ]);
  c.dataset.pieza = k;
  return c;
};

export { MAPAS, diario, nodoHtml, pieza, probador, rollo, siluB, tablon, taller };
