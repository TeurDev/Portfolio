// El claro: el terreno, los edificios, como se construyen y como se usan.
import {
  A0,
  A1,
  A2,
  AC,
  AM,
  AZ,
  COLF,
  CZ,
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
  LO,
  M1,
  M2,
  M3,
  MD,
  NEG,
  NG,
  PI,
  PI_,
  R0,
  R1,
  R2,
  RJ,
  S,
  T,
  TAM,
  V1,
  V2,
  VR,
  aro,
  azar,
  bola,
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
  testa4,
  tope,
} from './base.js';
import { MPEQ } from './materiales.js';
import { deLomo, fichaDe, lena, muneco, polvo, tonos } from './personaje.js';
import { siluB } from './paneles.js';

const palo = (g, x0, y0, x1, y1, w = 2) => {
  lin(g, K, x0 - 1, y0 - 1, x1 - 1, y1 - 1, w + 2);
  lin(g, MD[2], x0, y0, x1, y1, w);
  lin(g, MD[0], x0, y0, x1, y1, 1);
};
const caja_ = (g, x, y, w, h, C, d = 0) => {
  p(g, K, x - 1, y - 1, w + 2, h + 2);
  p(g, C[1], x, y, w, h);
  p(g, C[0], x, y, w, 1);
  p(g, C[2], x, y + h - 1, w, 1);
};
const suelo_ = (g, A, B, x = 24, y = 37, a = 21, b = 5) => {
  eli(g, K, x, y + 1, a, b);
  eli(g, B, x, y + 1, a - 1, b - 1);
  eli(g, A, x, y - 1, a - 1, b - 1);
};
const lunaR = (g, x, y, r) => {
  eli(g, K, x, y, r + 1);
  eli(g, '#f2e8b8', x, y, r);
  eli(g, '#cfc38a', x + r * 0.3, y + r * 0.3, r * 0.3);
  p(g, '#cfc38a', x - r * 0.5, y - r * 0.3, 2, 2);
};
const NB = ['#e4ebe0', '#b9c6b8', '#8a9a8c'];
const BIO = {
  i_alambrada: (g) => {
    suelo_(g, '#8a8440', '#55521f');
    for (const [x, d] of [
      [7, 0],
      [24, 0],
      [40, 3],
    ])
      palo(g, x + d, 12, x, 37, 3);
    for (const y of [17, 24, 31])
      for (let x = 5; x < 45; x++) {
        const Y = y + Math.round(S(x / 6) * 1);
        p(g, K, x, Y + 1);
        p(g, AC[0], x, Y);
        if (x % 6 === 1) {
          lin(g, AC[1], x - 1, Y - 2, x + 1, Y + 2);
          lin(g, AC[0], x + 1, Y - 2, x - 1, Y + 2);
        }
      }
    pol(g, K, [
      [14, 17],
      [32, 14],
      [34, 27],
      [16, 30],
    ]);
    pol(g, AM[1], [
      [15, 18],
      [31, 15],
      [33, 26],
      [17, 29],
    ]);
    lin(g, AM[0], 15, 18, 31, 15);
    eli(g, K, 24, 21, 4, 3);
    p(g, K, 22, 24, 5, 2);
    p(g, AM[0], 22, 21, 2, 2);
    p(g, AM[0], 25, 21, 2, 2);
  },
  i_autovia: (g) => {
    pol(g, K, [
      [18, 9],
      [30, 9],
      [47, 43],
      [1, 43],
    ]);
    pol(g, '#50554c', [
      [19, 10],
      [29, 10],
      [45, 42],
      [3, 42],
    ]);
    pol(g, '#6a7064', [
      [19, 10],
      [21, 10],
      [8, 42],
      [3, 42],
    ]);
    for (const [y, h, w] of [
      [13, 3, 1],
      [20, 4, 2],
      [30, 6, 3],
    ])
      p(g, LO[0], 24 - w / 2, y, w, h);
    pol(g, K, [
      [17, 23],
      [21, 16],
      [35, 15],
      [40, 22],
      [43, 24],
      [43, 33],
      [16, 34],
    ]);
    pol(g, RJ[1], [
      [18, 24],
      [42, 24],
      [42, 31],
      [17, 32],
    ]);
    pol(g, RJ[2], [
      [17, 29],
      [42, 28],
      [42, 31],
      [17, 32],
    ]);
    pol(g, AZ[2], [
      [21, 22],
      [23, 17],
      [34, 16],
      [38, 22],
    ]);
    lin(g, AZ[0], 23, 18, 22, 21);
    p(g, RJ[1], 28, 16, 2, 7);
    lin(g, RJ[0], 18, 24, 41, 24);
    p(g, AM[0], 18, 26, 3, 2);
    p(g, K, 38, 26, 4, 2);
    for (const x of [22, 37]) {
      eli(g, K, x, 33, 4);
      eli(g, AC[1], x, 33, 2);
    }
    pol(g, K, [
      [9, 25],
      [12, 25],
      [16, 38],
      [5, 38],
    ]);
    pol(g, '#ff8a2e', [
      [10, 26],
      [11, 26],
      [14, 36],
      [7, 36],
    ]);
    p(g, LO[0], 8, 31, 5, 2);
    p(g, '#ff8a2e', 6, 36, 9, 1);
  },
  i_calle: (g) => {
    suelo_(g, '#7a8072', '#4b5046');
    caja_(g, 7, 14, 13, 22, ['#a89a8a', '#857665', '#5c5044']);
    caja_(g, 28, 9, 14, 27, ['#93a0a0', '#6c7a7c', '#475456']);
    for (let b = 0; b < 3; b++)
      for (let a = 0; a < 2; a++) {
        p(g, K, 9 + a * 5, 17 + b * 6, 4, 4);
        p(g, (a + b) % 3 === 1 ? AM[1] : '#26333a', 10 + a * 5, 18 + b * 6, 2, 2);
      }
    for (let b = 0; b < 4; b++)
      for (let a = 0; a < 2; a++) {
        p(g, K, 31 + a * 5, 12 + b * 6, 4, 4);
        p(g, (a * 2 + b) % 4 === 1 ? AM[1] : '#26333a', 32 + a * 5, 13 + b * 6, 2, 2);
      }
    p(g, K, 22, 14, 5, 26);
    p(g, AC[2], 23, 15, 3, 24);
    p(g, AC[0], 23, 15, 1, 24);
    p(g, K, 19, 3, 11, 18);
    p(g, NG[1], 20, 4, 9, 16);
    for (const [i, c] of [
      [0, '#ff5a3c'],
      [1, AM[1]],
      [2, '#8fd14a'],
    ]) {
      eli(g, K, 24, 7 + i * 5, 2);
      p(g, i ? NG[3] : c, 23, 6 + i * 5, 3, 3);
    }
    p(g, '#ffd0c0', 23, 6, 1, 1);
  },
  i_barrio: (g) => {
    suelo_(g, VR[2], VR[3]);
    const C = (x, y, w, h, P, T_, roto) => {
      caja_(g, x, y, w, h, P);
      pol(g, K, [
        [x - 3, y],
        [x + w / 2, y - 11],
        [x + w + 2, y],
        [x + w + 2, y + 2],
        [x - 3, y + 2],
      ]);
      pol(g, T_[1], [
        [x - 2, y],
        [x + w / 2, y - 9],
        [x + w + 1, y],
      ]);
      lin(g, T_[0], x - 2, y, x + w / 2, y - 9);
      if (roto) {
        pol(g, K, [
          [x + w / 2, y - 5],
          [x + w / 2 + 5, y - 3],
          [x + w / 2 + 3, y - 1],
          [x + w / 2 - 1, y - 1],
        ]);
      }
    };
    p(g, K, 35, 8, 5, 10);
    p(g, RJ[2], 36, 9, 3, 9);
    C(26, 19, 16, 18, LO, RJ, 1);
    C(7, 22, 16, 16, ['#a6c0c4', '#7f9ba4', '#57707a'], [CZ[1], MD[1]], 0);
    p(g, K, 11, 29, 6, 10);
    p(g, MD[2], 12, 30, 4, 8);
    p(g, AM[1], 15, 34);
    p(g, K, 18, 26, 4, 5);
    p(g, AM[1], 19, 27, 2, 3);
    for (const x of [28, 35]) {
      p(g, K, x, 23, 6, 6);
      p(g, '#26333a', x + 1, 24, 4, 4);
      lin(g, CZ[1], x, 23, x + 5, 28);
    }
    p(g, K, 31, 31, 6, 8);
    p(g, '#26333a', 32, 32, 4, 6);
  },
  i_callejon: (g) => {
    p(g, K, 5, 6, 38, 34);
    for (let b = 0; b < 8; b++)
      for (let a = 0; a < 6; a++) {
        const x = Math.max(6, 6 + a * 7 - (b % 2) * 3),
          X = Math.min(42, 6 + a * 7 - (b % 2) * 3 + 6);
        if (X > x) {
          p(g, (a * 3 + b * 5) % 7 ? '#a35540' : '#c47256', x, 7 + b * 4, X - x, 3);
          p(g, '#7a3a2e', x, 9 + b * 4, X - x, 1);
        }
      }
    p(g, K, 5, 4, 38, 4);
    p(g, PI_[1], 6, 5, 36, 2);
    p(g, PI_[0], 6, 5, 36, 1);
    aro(g, '#c8f53c', 16, 18, 5, 5, 2);
    p(g, '#c8f53c', 13, 17, 2, 2);
    p(g, '#c8f53c', 17, 17, 2, 2);
    lin(g, '#c8f53c', 13, 21, 18, 21, 1);
    suelo_(g, '#5a5e52', '#383c34', 24, 38, 22, 4);
    p(g, K, 26, 22, 14, 18);
    p(g, AC[2], 27, 25, 12, 14);
    p(g, AC[1], 27, 25, 4, 14);
    for (const x of [33, 36]) p(g, AC[3], x, 27, 1, 11);
    pol(g, K, [
      [24, 24],
      [26, 20],
      [40, 18],
      [42, 22],
    ]);
    pol(g, AC[1], [
      [26, 23],
      [27, 21],
      [39, 19],
      [40, 21],
    ]);
    pol(g, K, [
      [8, 40],
      [9, 32],
      [13, 29],
      [18, 30],
      [22, 36],
      [22, 40],
    ]);
    pol(g, NG[1], [
      [9, 39],
      [10, 33],
      [13, 31],
      [17, 32],
      [21, 37],
      [21, 39],
    ]);
    lin(g, NG[0], 11, 34, 14, 32);
    p(g, K, 13, 28, 3, 3);
  },
  i_carretera: (g) => {
    lunaR(g, 35, 11, 7);
    pol(g, K, [
      [20, 16],
      [26, 16],
      [45, 43],
      [2, 43],
    ]);
    pol(g, '#3b413c', [
      [21, 17],
      [25, 17],
      [42, 42],
      [4, 42],
    ]);
    for (const [x, y, h, w] of [
      [23, 19, 2, 1],
      [23, 24, 3, 2],
      [23, 31, 5, 2],
    ])
      p(g, AM[1], x, y, w, h);
    palo(g, 9, 14, 9, 36, 2);
    pol(g, K, [
      [2, 8],
      [17, 8],
      [21, 13],
      [17, 18],
      [2, 18],
    ]);
    pol(g, CZ[1], [
      [3, 9],
      [16, 9],
      [20, 13],
      [16, 17],
      [3, 17],
    ]);
    lin(g, CZ[0], 3, 9, 16, 9);
    lin(g, MD[3], 5, 12, 12, 12);
    lin(g, MD[3], 5, 14, 10, 14);
    palo(g, 39, 24, 41, 38, 2);
    p(g, RJ[1], 39, 26, 3, 2);
  },
  i_maizal: (g) => {
    suelo_(g, '#6b5a28', '#463a18');
    const M = (x, h) => {
      lin(g, K, x - 1, 36, x - 1, 36 - h, 4);
      for (const [y, d] of [
        [0.25, 1],
        [0.5, -1],
        [0.7, 1],
        [0.85, -1],
      ]) {
        const Y = Math.round(36 - h * y);
        lin(g, K, x, Y - 1, x + d * 5, Y - 5, 3);
        lin(g, VR[1], x, Y, x + d * 5, Y - 4, 1);
      }
      lin(g, VR[2], x, 36, x, 36 - h, 2);
      lin(g, VR[0], x, 36, x, 36 - h, 1);
      p(g, K, x + 1, 36 - h * 0.6 - 5, 5, 8);
      p(g, AM[1], x + 2, 36 - h * 0.6 - 4, 3, 6);
      p(g, AM[0], x + 2, 36 - h * 0.6 - 4, 1, 5);
    };
    M(6, 25);
    M(38, 26);
    palo(g, 24, 14, 24, 38, 2);
    palo(g, 13, 20, 34, 20, 2);
    pol(g, K, [
      [17, 18],
      [32, 18],
      [33, 32],
      [16, 32],
    ]);
    pol(g, RJ[2], [
      [18, 19],
      [31, 19],
      [32, 31],
      [17, 31],
    ]);
    for (const y of [22, 27]) p(g, RJ[1], 18, y, 14, 2);
    p(g, AM[1], 22, 24, 3, 3);
    eli(g, K, 24, 12, 6);
    eli(g, LO[1], 24, 12, 5);
    eli(g, LO[0], 23, 11, 3);
    p(g, K, 21, 11, 2, 2);
    p(g, K, 26, 11, 2, 2);
    lin(g, K, 22, 15, 27, 15);
    pol(g, K, [
      [14, 8],
      [19, 7],
      [22, 0],
      [28, 1],
      [30, 7],
      [35, 8],
      [34, 10],
      [15, 10],
    ]);
    pol(g, MD[2], [
      [20, 7],
      [23, 1],
      [27, 2],
      [29, 7],
    ]);
    p(g, MD[1], 16, 8, 18, 1);
    p(g, RJ[1], 20, 6, 9, 1);
    M(13, 17);
    M(33, 16);
    for (const x of [12, 35]) lin(g, AM[1], x, 21, x + (x < 20 ? -3 : 3), 24, 1);
  },
  i_aguas: (g) => {
    eli(g, K, 24, 32, 22, 10);
    eli(g, VR[3], 24, 32, 21, 9);
    eli(g, '#14262a', 24, 32, 18, 7);
    eli(g, '#23444a', 24, 31, 16, 5);
    lin(g, '#5f9a9a', 12, 30, 19, 30);
    lin(g, '#5f9a9a', 30, 34, 37, 34);
    aro(g, '#5f9a9a', 25, 32, 7, 2, 1);
    pol(g, K, [
      [21, 32],
      [21, 20],
      [18, 15],
      [19, 10],
      [22, 13],
      [22, 7],
      [25, 7],
      [26, 12],
      [28, 8],
      [30, 9],
      [30, 18],
      [28, 22],
      [28, 32],
    ]);
    pol(g, VR[1], [
      [22, 31],
      [22, 19],
      [20, 14],
      [23, 15],
      [23, 8],
      [24, 8],
      [25, 15],
      [28, 10],
      [29, 10],
      [28, 18],
      [27, 21],
      [27, 31],
    ]);
    lin(g, VR[0], 23, 9, 23, 30);
    lin(g, VR[2], 27, 20, 27, 31);
    for (const [x, h] of [
      [6, 24],
      [11, 17],
      [40, 26],
      [35, 15],
    ]) {
      lin(g, K, x - 1, 34, x - 1, 34 - h, 3);
      lin(g, VR[1], x, 34, x, 34 - h, 1);
      p(g, K, x - 2, 32 - h, 5, 9);
      p(g, MD[1], x - 1, 33 - h, 3, 7);
      p(g, MD[0], x - 1, 33 - h, 1, 7);
    }
    eli(g, K, 14, 36, 4, 2);
    eli(g, VR[1], 14, 36, 3, 1);
    p(g, RJ[0], 14, 34, 2, 2);
  },
  i_fin: (g) => {
    lunaR(g, 24, 15, 13);
    for (const [x, y, h] of [
      [13, 34, 15],
      [35, 35, 17],
      [24, 36, 22],
    ]) {
      pol(g, K, [
        [x - 7, y],
        [x - 6, y - h + 9],
        [x - 2, y - h + 6],
        [x + 2, y - h + 6],
        [x + 6, y - h + 9],
        [x + 7, y],
      ]);
      eli(g, K, x, y - h + 3, 5);
      pol(g, '#2c3d36', [
        [x - 6, y],
        [x - 5, y - h + 10],
        [x - 2, y - h + 7],
        [x + 2, y - h + 7],
        [x + 5, y - h + 10],
        [x + 6, y],
      ]);
      eli(g, '#2c3d36', x, y - h + 3, 4);
      lin(g, '#48604f', x - 4, y - h + 2, x - 2, y - h);
      p(g, '#ff6a3c', x - 2, y - h + 3, 2, 2);
      p(g, '#ff6a3c', x + 1, y - h + 3, 2, 2);
    }
    for (const [x, y, w] of [
      [24, 39, 22],
      [14, 34, 12],
      [36, 35, 11],
      [25, 33, 8],
    ]) {
      eli(g, K, x, y, w, 4);
    }
    for (const [x, y, w] of [
      [24, 39, 21],
      [14, 34, 11],
      [36, 35, 10],
      [25, 33, 7],
    ]) {
      eli(g, NB[2], x, y, w, 3);
      eli(g, NB[1], x - 1, y - 1, w - 2, 2);
      lin(g, NB[0], x - w * 0.6, y - 3, x + w * 0.2, y - 3);
    }
  },
};
Object.assign(DIB, BIO);
for (const k in BIO) TAM[k] = [48, 44];
const NIVEL1 = {
  hoguera: 'f_hog1',
  tienda: 's_tienda1',
  mesa: 's_mesa1',
  banco: 's_banco1',
  lenera: 's_lenera1',
  tendedero: 's_tendedero1',
};
/* Edificios a escala del personaje: 14 x 18 pixeles el, 32 de ancho como mucho lo demas (el coche mide 30). Bloques planos y la paleta del mapa */
const LLAMA = [
  [
    '......o.....',
    '.....oo.....',
    '.....ooo....',
    '..o..oooo...',
    '..oo.ooao...',
    '.ooo.oaao.o.',
    '.ooooaaaooo.',
    '.ooaaaaaoo..',
    'oooaawaaaoo.',
    'ooaaawwaaoo.',
    'ooaawwwwaoo.',
    'ooaawwwwaao.',
    '.oaawwwwao..',
    '..oaawwao...',
  ],
  [
    '.....o......',
    '.....oo.....',
    '....ooo.....',
    '...oooo..o..',
    '...oaoo..oo.',
    '.o.oaaoo.oo.',
    '.oooaaaoooo.',
    '..ooaaaaaoo.',
    '.ooaaawaaooo',
    '.ooaawwaaaoo',
    '.ooawwwwaaoo',
    '.oaawwwwaaoo',
    '..oawwwwaao.',
    '...oawwaao..',
  ],
  [
    '............',
    '......o.....',
    '.....oo..o..',
    '....ooo..o..',
    '.o..oaoo.oo.',
    '.oo.oaao.oo.',
    '.oooaaaaooo.',
    '.ooaaaaaaoo.',
    'ooaaawaaaoo.',
    'ooaawwaaaoo.',
    'ooaawwwwaoo.',
    'ooaawwwwaao.',
    '.oaawwwwao..',
    '..oaawwao...',
  ],
  [
    '....o.......',
    '....oo......',
    '..o.oo......',
    '..o.ooo.....',
    '..ooooao.o..',
    '.oo.oaaooo..',
    '.oooaaaaoo..',
    '.ooaaaaaaoo.',
    '.ooaawaaaoo.',
    'ooaaawwaaoo.',
    'ooaawwwwaoo.',
    'ooaawwwwaao.',
    '.oaawwwwao..',
    '..oaawwao...',
  ],
];
const llama_ = (g, x, y, t, L = LLAMA, e = 1) => {
  const F = L[Math.floor(t / 130) % 4],
    h = F.length,
    w = F[0].length;
  F.forEach((f, b) => [...f].forEach((c, a) => c !== '.' && p(g, COLF[c], x + (a - w / 2) * e, y + (b - h) * e, e, e)));
};
const pi_ = (g, x, y, w, h = 4) => {
  rs(g, G2, [[x, y, w, h]]);
  rs(g, G1, [[x, y, w, h - 2]]);
  rs(g, G0, [[x, y, w - 2, 1]]);
  rs(g, G3, [[x + 1, y + h - 1, w - 1, 1]]);
};
const PEQ = {};
Object.assign(DIB, PEQ);
for (const k in PEQ) TAM[k] = [48, 40];
/* Los seis elegidos, vistos desde arriba: cara de arriba grande y clara, frente corto y oscuro */
Object.assign(DIB, {
  s_tienda1: (g) => {
    const F = 9,
      an = (i) => 2 + Math.round(i * 1.5); // techo a dos aguas que se va hacia atras
    for (let i = 0; i < F; i++) {
      const a = an(i),
        y = 5 + i * 2;
      rs(g, R0, [[24 - a, y, a, 17]]);
      rs(g, R1, [[24, y, a, 17]]);
    }
    for (const q of [4])
      for (let i = 0; i < F; i++) {
        const a = an(i),
          y = 5 + i * 2 + q * 2 - 1;
        rs(g, R1, [[24 - a, y, 2, 2]]);
        rs(g, R2, [[22 + a, y, 2, 2]]);
      }
    rs(g, '#e58a78', [[23, 5, 2, 15]]);
    rs(g, R1, [[10, 21, 1, 16]]);
    rs(g, R2, [[36, 21, 2, 16]]);
    rs(g, L1, [[29, 17, 5, 5]]);
    rs(g, L0, [[29, 17, 5, 1]]);
    rs(g, L2, [[29, 21, 5, 1]]);
    for (let i = 0; i < F; i++) {
      const a = an(i),
        y = 21 + i * 2;
      rs(g, R2, [[24 - a, y, a * 2, 2]]);
      rs(g, L0, [
        [24 - a, y, 3, 1],
        [24 - a, y + 1, 2, 1],
      ]);
      rs(g, L1, [
        [21 + a, y, 3, 1],
        [22 + a, y + 1, 2, 1],
      ]);
    }
    for (let i = 0; i < 7; i++) {
      const a = 1 + Math.round(i * 0.95),
        y = 25 + i * 2;
      rs(g, NEG, [[24 - a, y, a * 2, 2]]);
    }
    rs(g, A1, [[20, 36, 8, 3]]);
    rs(g, A0, [[20, 36, 8, 1]]);
    rs(g, L0, [[20, 36, 3, 2]]);
  },
  s_mesa1: (g) => {
    rs(g, M3, [
      [12, 34, 3, 5],
      [33, 34, 3, 5],
      [14, 31, 3, 5],
      [31, 31, 3, 5],
    ]);
    rs(g, M2, [
      [12, 34, 1, 5],
      [33, 34, 1, 5],
    ]);
    rs(g, NEG, [[17, 34, 14, 2]]);
    rs(g, M2, [[10, 31, 28, 3]]);
    rs(g, M3, [[10, 33, 28, 1]]);
    rs(g, H1, [[10, 19, 28, 12]]);
    rs(g, HF, [
      [10, 19, 28, 1],
      [10, 19, 1, 12],
    ]);
    rs(g, M1, [
      [10, 22, 28, 1],
      [10, 26, 28, 1],
      [10, 30, 28, 1],
      [20, 23, 1, 3],
      [29, 27, 1, 3],
      [16, 20, 1, 2],
    ]);
    rs(g, M2, [[13, 24, 7, 2]]);
    rs(g, G3, [[19, 22, 4, 7]]);
    rs(g, G1, [[19, 22, 3, 6]]);
    rs(g, G0, [[19, 22, 1, 6]]);
    rs(g, R2, [[27, 21, 8, 7]]);
    rs(g, R1, [[27, 21, 8, 5]]);
    rs(g, R0, [[27, 21, 8, 1]]);
    rs(g, G2, [[30, 22, 3, 2]]);
    rs(g, G0, [[30, 22, 3, 1]]);
  },
  s_banco1: (g) => {
    rs(g, M3, [
      [12, 36, 5, 3],
      [30, 36, 5, 3],
    ]);
    rs(g, M3, [[9, 33, 28, 4]]);
    rs(g, M2, [[9, 32, 28, 3]]);
    rs(g, M3, [
      [15, 33, 4, 1],
      [26, 34, 5, 1],
    ]);
    rs(g, H1, [[9, 26, 28, 6]]);
    rs(g, HF, [[10, 25, 27, 2]]);
    rs(g, M1, [
      [9, 31, 28, 1],
      [14, 28, 9, 1],
      [26, 29, 7, 1],
    ]);
    rs(g, HF, [[36, 26, 3, 9]]);
    rs(g, M1, [[37, 29, 1, 4]]);
    rs(g, V2, [
      [9, 25, 6, 4],
      [9, 29, 3, 5],
    ]);
    rs(g, V1, [[9, 25, 4, 2]]);
  },
  s_lenera1: (g) => {
    rs(g, NEG, [[11, 27, 26, 11]]);
    for (let a = 0; a < 4; a++) testa4(g, 12 + a * 6, 34);
    for (let a = 0; a < 3; a++) testa4(g, 15 + a * 6, 29);
    rs(g, M3, [
      [8, 27, 3, 12],
      [37, 27, 3, 12],
    ]);
    rs(g, M2, [
      [8, 27, 1, 12],
      [37, 27, 1, 12],
    ]); // techo entero
    for (let a = 0; a < 6; a++) {
      const x = 7 + a * 6 - (a > 3 ? 1 : 0),
        w = 6;
      rs(g, a % 2 ? M2 : M1, [[x, 9, w, 17]]);
      rs(g, M3, [[x + w - 1, 9, 1, 17]]);
      rs(g, a % 2 ? M1 : H1, [[x, 9, w - 1, 1]]);
      rs(g, M3, [[x + 1, 14 + ((a * 5) % 7), 2, 1]]);
    }
    rs(g, M3, [[7, 26, 34, 3]]);
    rs(g, M2, [[7, 25, 34, 2]]);
    rs(g, V2, [
      [7, 9, 9, 5],
      [7, 14, 5, 3],
      [34, 20, 7, 5],
    ]);
    rs(g, V1, [
      [7, 9, 6, 2],
      [35, 20, 4, 1],
    ]);
  },
  s_tendedero1: (g) => {
    for (const x of [8, 36]) {
      rs(g, M3, [[x + 1, 20, 3, 19]]);
      rs(g, M2, [[x + 1, 20, 2, 19]]);
      rs(g, M2, [[x, 10, 5, 13]]);
      rs(g, M1, [[x, 10, 5, 10]]);
      rs(g, HF, [
        [x, 10, 5, 1],
        [x, 10, 1, 10],
      ]);
      rs(g, M3, [
        [x + 2, 14, 1, 1],
        [x, 22, 5, 1],
      ]);
    }
    rs(g, L1, [[13, 12, 23, 1]]);
    rs(g, L0, [[15, 11, 14, 2]]);
    rs(g, L1, [[15, 13, 14, 5]]);
    rs(g, L2, [
      [15, 17, 14, 1],
      [27, 13, 2, 5],
    ]);
    rs(g, R1, [[15, 15, 14, 1]]);
    rs(g, L1, [[13, 20, 23, 1]]);
    rs(g, R0, [[13, 19, 12, 2]]);
    rs(g, R1, [
      [13, 21, 12, 4],
      [15, 25, 8, 6],
    ]);
    rs(g, R2, [
      [21, 25, 2, 6],
      [15, 30, 8, 1],
      [17, 19, 4, 1],
    ]);
    rs(g, A0, [[27, 19, 8, 2]]);
    rs(g, A1, [[27, 21, 8, 11]]);
    rs(g, A2, [[33, 21, 2, 11]]);
    rs(g, '#28350f', [[30, 26, 2, 6]]);
  },
});
const SOMB = { s_hoguera1: 0, s_tienda1: 16, s_mesa1: 15, s_banco1: 16, s_lenera1: 18, s_tendedero1: 17 };
const caeSombra = (g, k, x, y) => {
  const a = SOMB[k];
  if (!a) return;
  g.globalAlpha = 0.3;
  rs(g, K, [
    [x - a + 2, y - 3, a * 2, 4],
    [x - a + 4, y + 1, a * 2 - 2, 2],
  ]);
  g.globalAlpha = 1;
};
/* Hoguera con piedras pequenas */
TAM.x_fogon = [48, 40];
const ALMA = [
  ['madera', -11, -8],
  ['tela', 1, -8],
  ['piedra', 12, -7],
  ['cuerda', -6, -1],
  ['chatarra', 7, -1],
];
const almacen = (g, x, y, alm) => {
  const X = x + 16,
    Y = y + 15;
  caeSombra(g, 's_lenera1', X, Y);
  rs(g, K, [[X - 19, Y - 23, 38, 24]]);
  rs(g, '#3a2716', [[X - 18, Y - 22, 36, 17]]);
  for (let i = 0; i < 4; i++) rs(g, '#46301b', [[X - 17, Y - 20 + i * 4, 34, 3]]);
  rs(g, M2, [
    [X - 18, Y - 22, 36, 2],
    [X - 18, Y - 22, 2, 18],
    [X + 16, Y - 22, 2, 18],
  ]);
  rs(g, M1, [
    [X - 18, Y - 22, 36, 1],
    [X - 18, Y - 22, 1, 18],
  ]);
  ALMA.forEach(([k, a, b]) => {
    const n = alm[k] || 0,
      L = n ? [[0, 0], ...(n > 3 ? [[1, -4]] : []), ...(n > 8 ? [[-1, -8]] : [])] : [];
    L.forEach(([c, d]) => g.drawImage(cosa(MPEQ[k]), X - 16 + a + c, Y - 39 + b + d));
  });
  rs(g, K, [[X - 19, Y - 6, 38, 1]]);
  rs(g, M2, [[X - 18, Y - 5, 36, 5]]);
  rs(g, M1, [[X - 18, Y - 5, 36, 1]]);
  rs(g, HF, [[X - 18, Y - 5, 8, 1]]);
  rs(g, M3, [
    [X - 18, Y - 1, 36, 1],
    [X - 7, Y - 4, 1, 3],
    [X + 6, Y - 4, 1, 3],
  ]);
  rs(g, G1, [
    [X - 16, Y - 3, 1, 1],
    [X + 15, Y - 3, 1, 1],
  ]);
};
DIB.x_tendal = (g) => {
  for (const x of [8, 36]) {
    rs(g, M3, [[x + 1, 20, 3, 19]]);
    rs(g, M2, [[x + 1, 20, 2, 19]]);
    rs(g, M2, [[x, 10, 5, 13]]);
    rs(g, M1, [[x, 10, 5, 10]]);
    rs(g, HF, [
      [x, 10, 5, 1],
      [x, 10, 1, 10],
    ]);
    rs(g, M3, [
      [x + 2, 14, 1, 1],
      [x, 22, 5, 1],
    ]);
  }
  rs(g, L1, [
    [13, 12, 23, 1],
    [13, 20, 23, 1],
  ]);
  rs(g, R0, [[13, 19, 12, 2]]);
  rs(g, R1, [
    [13, 21, 12, 4],
    [15, 25, 8, 6],
  ]);
  rs(g, R2, [
    [21, 25, 2, 6],
    [15, 30, 8, 1],
    [17, 19, 4, 1],
  ]);
  rs(g, A0, [[27, 19, 8, 2]]);
  rs(g, A1, [[27, 21, 8, 11]]);
  rs(g, A2, [[33, 21, 2, 11]]);
  rs(g, '#28350f', [[30, 26, 2, 6]]);
};
TAM.x_tendal = [48, 40];
/* Lo que hace en cada edificio. X: centro, Y: suelo; o: de donde viene */
const DURA = { hoguera: 3000, tienda: 3900, mesa: 2900, banco: 3000, lenera: 2900, tendedero: 4000 };
const OBRA = 2300;
const brinco = (e, d, a, b, h = 7) => {
  const q = tope(e / d);
  return [mez(a[0], b[0], q), mez(a[1], b[1], q) - S(q * PI) * h];
};
const zeta = (g, x, y) => {
  rs(g, K, [[x - 1, y - 1, 6, 7]]);
  rs(g, '#f3f6df', [
    [x, y, 4, 1],
    [x + 2, y + 1, 1, 1],
    [x + 1, y + 2, 1, 1],
    [x, y + 3, 4, 1],
  ]);
};
const martillo = (g, x, y, F) => {
  // x, y: la mano. F: 0 arriba, 1 a medias, 2 golpe
  if (!F) {
    rs(g, K, [
      [x - 1, y - 6, 3, 7],
      [x - 3, y - 9, 7, 5],
    ]);
    rs(g, M1, [[x, y - 5, 1, 6]]);
    rs(g, G1, [[x - 2, y - 8, 5, 3]]);
    rs(g, G0, [[x - 2, y - 8, 5, 1]]);
    rs(g, G3, [[x - 2, y - 6, 5, 1]]);
  } else if (F === 1) {
    lin(g, K, x - 1, y - 1, x + 3, y - 5, 3);
    lin(g, M1, x, y, x + 3, y - 3);
    rs(g, K, [
      [x + 1, y - 8, 5, 4],
      [x + 3, y - 6, 5, 5],
    ]);
    rs(g, G1, [
      [x + 2, y - 7, 3, 2],
      [x + 4, y - 5, 3, 3],
    ]);
    rs(g, G0, [
      [x + 2, y - 7, 2, 1],
      [x + 4, y - 5, 1, 1],
    ]);
  } else {
    rs(g, K, [
      [x - 1, y - 1, 7, 3],
      [x + 4, y - 3, 5, 7],
    ]);
    rs(g, M1, [[x, y, 5, 1]]);
    rs(g, G1, [[x + 5, y - 2, 3, 5]]);
    rs(g, G0, [[x + 5, y - 2, 1, 4]]);
    rs(g, G3, [[x + 5, y + 2, 3, 1]]);
  }
};
const pon3 = (g, k, X, Y, t, dx = 0, dy = 0) => g.drawImage(cosaT(NIVEL1[k] || k, t), Math.round(X) - 24 + dx, Math.round(Y) - 39 + dy);
function usa(Z, g, k, X, Y, e, t, o) {
  const D = DURA[k],
    yo = (P, x, y, F = 1, ay = 1) => muneco(Z, g, P, x, y, F, 1, ay),
    sal = D - 260,
    fin = (a, F = 1) => {
      const [x, y] = brinco(e - sal, 260, a, o);
      yo('paso1', x, y, o[0] < a[0] ? -1 : 1);
    };
  if (k === 'hoguera') {
    const A = [X - 19, Y + 1],
      ec = tope((e - 700) / 260);
    const G_ = e > 960 && e < 2000;
    pon3(g, G_ ? 'x_fogon' : 'hoguera', X, Y, t);
    if (e < 200) {
      const [x, y] = brinco(e, 200, o, A);
      return yo('paso1', x, y);
    }
    if (e > sal) return fin(A);
    if (e < 700) {
      yo('baja', ...A);
      lena(g, A[0] + 6, A[1] - 3);
      return;
    }
    if (ec < 1) {
      yo('manos2', ...A);
      g.save();
      g.translate(Math.round(mez(A[0] + 6, X, ec)), Math.round(mez(A[1] - 8, Y - 10, ec) - S(ec * PI) * 14));
      g.rotate(ec * 6);
      rs(g, K, [[-5, -2, 10, 4]]);
      rs(g, M1, [[-4, -1, 8, 2]]);
      g.restore();
      return;
    }
    for (let i = 0; i < 9; i++) {
      const q = (e - 960) / 800 - i * 0.03;
      if (q > 0 && q < 1) p(g, i % 2 ? '#ffd08a' : '#ff7a2a', X + S(i * 2.4) * (5 + q * 14), Y - 14 - q * 24, 2, 2);
    }
    if (e < 1500) {
      const q = tope((e - 960) / 240);
      return yo('susto1', A[0] - q * 5, A[1] - S(q * PI) * 8);
    }
    return yo(Math.floor(e / 260) % 2 ? 'manos1' : 'manos2', A[0] - 5 * tope((2000 - e) / 300), A[1]);
  }
  if (k === 'tienda') {
    const A = [X, Y + 9],
      dentro = e > 900 && e < 2900,
      me = dentro ? Math.round(S(e / 190) * 0.7) : 0;
    if (e < 220) {
      pon3(g, k, X, Y, t);
      const [x, y] = brinco(e, 220, o, A);
      return yo('paso1', x, y);
    }
    pon3(g, k, X, Y, t, me);
    if (e < 900) {
      const q = tope((e - 420) / 420);
      g.save();
      g.beginPath();
      g.rect(X - 12, Y - 30, 24, 40);
      g.clip();
      g.globalAlpha = 1 - tope((q - 0.7) / 0.3);
      deLomo(Z, g, Math.floor(e / 110) % 2 && q > 0 ? 'paso1' : 'paso2', X, A[1] - q * 9, 1);
      g.restore();
      g.globalAlpha = 1;
      return;
    }
    const cierra = Math.min(tope((e - 900) / 180), tope((2900 - e) / 180));
    if (cierra > 0)
      for (let i = 0; i < 7; i++) {
        const a = 1 + Math.round(i * 0.95),
          y = Y - 14 + i * 2,
          w = Math.round(a * cierra);
        rs(g, Math.floor(t / 260) % 5 ? '#e0803c' : '#c9643a', [[Math.round(X) - a + me, Math.round(y), w, 2]]);
        rs(g, '#b0522f', [[Math.round(X) + a - w + me, Math.round(y), w, 2]]);
      }
    if (dentro) {
      for (let i = 0; i < 2; i++) {
        const q = (e - 1100) / 1100 - i * 0.5;
        if (q > 0 && q < 1) {
          g.globalAlpha = 1 - q * q;
          zeta(g, Math.round(X + 5 + i * 3 + S(q * 6) * 2), Math.round(Y - 34 - q * 13));
          g.globalAlpha = 1;
        }
      }
      return;
    }
    if (e < 3300) return yo(e < 3080 ? 'base' : 'ojos', X, Y + 3);
    if (e > sal) return fin([X, Y + 5]);
    return yo('manos2', X, Y + 5);
  }
  if (k === 'mesa') {
    const A = [X - 4, Y + 7],
      c = (e - 300) % 460,
      F = c < 60 ? 1 : c < 230 ? 0 : c < 270 ? 1 : 2,
      golpe = F === 2;
    if (e < 220) {
      pon3(g, k, X, Y, t);
      const [x, y] = brinco(e, 220, o, A, 8);
      return yo('paso1', x, y);
    }
    if (e > sal) {
      pon3(g, k, X, Y, t);
      return fin(A);
    }
    pon3(g, k, X, Y, t, 0, golpe && c < 320 && e < 2140 ? 1 : 0);
    if (e < 2140) {
      // de espaldas: el brazo sube y baja; del martillo solo asoma la punta
      const [mano, manga, sombra] = tonos(Z),
        u = Math.round(A[0]) + 5,
        v = Math.round(A[1]),
        h = [19, 14, 0][F],
        cha = (i) => {
          const q = (c - 270) / 190;
          if (golpe && q < 1)
            p(
              g,
              i % 2 ? '#ffd45a' : '#fff6c8',
              A[0] + 3 + (i - 2.5) * (3 + q * 5),
              A[1] - 17 - S(q * PI) * (4 + (i % 3) * 3),
              1 + (i % 2),
              1,
            );
        };
      for (let i = 0; i < 6; i++) cha(i);
      if (h) {
        if (!F) {
          rs(g, K, [[u - 1, v - h - 4, 6, 4]]);
          rs(g, G1, [[u, v - h - 3, 4, 2]]);
          rs(g, G0, [[u, v - h - 3, 4, 1]]);
        }
        rs(g, K, [[u - 1, v - h - 1, 5, h - 5]]);
        rs(g, manga || '#8fb51f', [[u, v - h + 2, 3, h - 9]]);
        rs(g, sombra, [[u + 2, v - h + 2, 1, h - 9]]);
        rs(g, mano, [[u, v - h, 3, 2]]);
      }
      deLomo(Z, g, 'base', A[0], A[1], 1, 1, golpe && c < 330 ? 0.92 : F === 0 ? 1.03 : 1);
      return;
    }
    yo('manos2', A[0], A[1] - S(tope((e - 2140) / 200) * PI) * 4);
    const v = Math.round(A[1] - 25);
    g.save();
    g.beginPath();
    g.rect(A[0] - 9, v - 8, 18, 14);
    g.clip();
    g.drawImage(cosa('hacha'), Math.round(A[0]) - 16, v - 28);
    g.restore();
    for (let i = 0; i < 6; i++) {
      const a = i + e / 300;
      p(g, '#ffe36b', A[0] + Math.cos(a) * 11, v + S(a) * 9, 1, 1);
    }
    return;
  }
  if (k === 'banco') {
    const A = [X - 3, Y - 7];
    pon3(g, k, X, Y, t, 0, e > 260 && e < 340 ? 1 : 0);
    if (e < 260) {
      const [x, y] = brinco(e, 260, o, A, 13);
      return yo('paso1', x, y);
    }
    if (e > sal) return fin(A);
    const b = Math.floor(e / 300) % 2,
      u = Math.round(A[0]),
      v = Math.round(A[1]);
    g.drawImage(Z.elYo(Z.sigue(Z.VIDA_YO, t)), 0, 0, 18, 14, u - 9, v - 14, 18, 14);
    for (const [a, q] of [
      [-4, b],
      [1, 1 - b],
    ]) {
      rs(g, K, [[u + a - 1, v - 1, 5, 5 + q]]);
      rs(g, fichaDe().pant, [[u + a, v - 1, 3, 3 + q]]);
      rs(g, fichaDe().zap, [[u + a, v + 2 + q, 3, 1]]);
    }
    for (let i = 0; i < 2; i++) {
      const q = (e - 500) / 1200 - i * 0.6;
      if (q > 0 && q < 1) {
        const x = Math.round(u + 9 + i * 4 + S(q * 7) * 2),
          y = Math.round(v - 14 - q * 13);
        g.globalAlpha = 1 - q * q;
        rs(g, K, [
          [x - 1, y + 2, 5, 5],
          [x + 1, y - 2, 5, 5],
        ]);
        rs(g, '#c8f53c', [
          [x, y + 3, 3, 3],
          [x + 2, y - 1, 1, 5],
          [x + 2, y - 1, 3, 1],
        ]);
        g.globalAlpha = 1;
      }
    }
    return;
  }
  if (k === 'lenera') {
    const A = [X - 4, Y + 9],
      tira = e > 300 && e < 1150,
      me = tira && Math.floor(e / 70) % 4 === 0 ? 1 : 0;
    pon3(g, k, X, Y, t, me);
    if (e < 220) {
      const [x, y] = brinco(e, 220, o, A);
      return yo('paso1', x, y);
    }
    if (e < 1150)
      return deLomo(
        Z,
        g,
        Math.floor(e / 140) % 2 ? 'manos1' : 'baja',
        A[0] + (tira ? Math.round(S(e / 70)) : 0),
        A[1] + Math.round(tope((e - 300) / 850) * 2),
        1,
      );
    if (e > sal) return fin([A[0] - 3, A[1] + 1]);
    const q = tope((e - 1150) / 260),
      B = [A[0] - 3, A[1] + 1 - S(q * PI) * 6];
    const c = (e - 1450) / 330;
    yo(c > 1 && e < 2350 ? 'ojos' : 'manos2', B[0], B[1], 1, c > 1 && c < 1.4 ? 0.82 : 1);
    if (c < 1 || e > 2350) lena(g, B[0], B[1] - 7);
    if (c > 0 && c < 2) {
      const y = c < 1 ? mez(Y - 34, B[1] - 19, c * c) : B[1] - 19 - S((c - 1) * PI) * 9,
        x = c < 1 ? B[0] : B[0] - (c - 1) * 15;
      rs(g, K, [[Math.round(x) - 6, Math.round(y) - 3, 12, 6]]);
      rs(g, M2, [[Math.round(x) - 5, Math.round(y) - 2, 10, 4]]);
      rs(g, M1, [[Math.round(x) - 5, Math.round(y) - 2, 7, 1]]);
      rs(g, HF, [[Math.round(x) + 2, Math.round(y) - 2, 3, 4]]);
    }
    if (c > 1 && e < 2400)
      for (let i = 0; i < 3; i++) {
        const a = t / 190 + i * 2.1;
        p(g, '#ffe36b', B[0] + Math.cos(a) * 9 - 1, B[1] - 19 + S(a) * 3, 3, 1);
        p(g, '#ffe36b', B[0] + Math.cos(a) * 9, B[1] - 20 + S(a) * 3, 1, 3);
      }
    return;
  }
  {
    // tendedero: al pasar por detras se lleva la sabana, parpadea dos veces y la devuelve a su cuerda
    const A = [X - 20, Y - 4],
      B = [X + 21, Y + 3],
      C = [X - 2, Y - 4],
      ida = tope((e - 220) / 1000),
      vuel = tope((e - 2700) / 560);
    const puesta = ida > 0.5 && vuel < 1;
    if (e < 220) {
      pon3(g, k, X, Y, t);
      const [x, y] = brinco(e, 220, o, A);
      return yo('paso1', x, y);
    }
    const sab = (x, y, cerr, an) => {
      x = Math.round(x);
      y = Math.round(y);
      const l = an ? Math.floor(e / 110) % 2 : 0,
        B_ = [3, 5, 6, 6, 6, 6, 6, 7, 8, 9, 9, 10, 10, 10, 10]; // una manta echada por encima: cabeza, hombros y pliegues que caen
      rs(g, K, [
        [x - 5, y - 2 - (an ? l : 0), 4, 3],
        [x + 1, y - 2 - (an ? 1 - l : 0), 4, 3],
      ]);
      filas(g, K, x, y - 20, [4, 6, 7, 7, 7, 7, 7, 8, 9, 10, 10, 11, 11, 11, 11, 11, 11]);
      filas(g, L1, x, y - 19, B_);
      filas(g, L0, x - 1, y - 19, [2, 4, 5, 5, 5, 5, 5, 6, 7, 7, 7, 7, 7, 7, 7]);
      rs(g, R1, [[x - 10, y - 7, 20, 2]]);
      rs(g, R2, [[x + 6, y - 7, 4, 2]]);
      rs(g, L2, [
        [x - 6, y - 11, 1, 4],
        [x - 7, y - 5, 1, 2],
        [x + 5, y - 12, 1, 5],
        [x + 6, y - 5, 1, 2],
        [x - 1, y - 5, 1, 2],
        [x - 5, y - 13, 2, 1],
        [x + 3, y - 13, 2, 1],
      ]);
      for (let i = -10; i < 10; i += 3) {
        rs(g, K, [[x + i - 1, y - 4, 4, 3 + ((i + 10) % 2)]]);
        rs(g, i > 4 ? L2 : L1, [[x + i, y - 4, 2, 2 + ((i + 10) % 2)]]);
      }
      cerr
        ? rs(g, K, [
            [x - 4, y - 16, 3, 1],
            [x + 1, y - 16, 3, 1],
          ])
        : rs(g, K, [
            [x - 3, y - 17, 2, 3],
            [x + 2, y - 17, 2, 3],
          ]);
    };
    const an =
      ida < 1
        ? [mez(A[0], B[0], ida), mez(A[1], B[1], tope((ida - 0.8) / 0.2))]
        : vuel > 0
          ? [mez(B[0], C[0], vuel), mez(B[1], C[1], tope(vuel / 0.25))]
          : B;
    const anda = ida < 1 || vuel > 0,
      delante = an[0] > X + 17;
    const quien = () =>
      puesta
        ? sab(an[0], an[1], !anda && e % 520 < 130 && e > 1400 && e < 2600, anda)
        : yo(Math.floor(e / 110) % 2 ? 'paso1' : 'paso2', an[0], an[1]);
    if (e < 3260) {
      if (!delante) quien();
      pon3(g, puesta ? 'x_tendal' : k, X, Y, t);
      if (delante) quien();
      return;
    }
    const D_ = [X - 2, Y - 4],
      q = tope((e - 3260) / 360),
      H_ = [X - 21, Y - 1];
    if (e > sal) {
      pon3(g, k, X, Y, t);
      return fin(H_);
    }
    yo(Math.floor(e / 110) % 2 ? 'paso1' : 'paso2', mez(D_[0], H_[0], q), mez(D_[1], H_[1], q), -1);
    pon3(g, k, X, Y, t, 0, 0);
    if (q < 0.6) g.drawImage(cosa(NIVEL1[k]), 14, 10, 17, 9, X - 10, Y - 29 + Math.round(S(q * 16) * (1 - q)), 18, 9);
  }
}
/* Levantarlo: plano en el suelo, tres golpes por piso y rebote */
function obra(Z, g, k, X, Y, e, t) {
  const q = Math.min(3, Math.floor((e - 250) / 480)),
    D = cosa(NIVEL1[k]),
    c = (e - 250) % 480,
    A = [X - 23, Y + 2];
  g.globalAlpha = 0.55 + S(t / 160) * 0.12;
  if (q < 3) g.drawImage(siluB(NIVEL1[k], '#c8f53c'), Math.round(X) - 24, Math.round(Y) - 39);
  g.globalAlpha = 1;
  const al = q < 0 ? 0 : q < 3 ? (q + (c > 240 ? 1 : 0)) * 13 : 40;
  if (al) {
    if (q === 3) {
      const u = tope((e - 1690) / 260),
        s = 1 + S(u * PI) * 0.14;
      g.drawImage(cosaT(NIVEL1[k], t), Math.round(X) - 24, Math.round(Y + 1 - 40 * s), 48, Math.round(40 * s));
    } else g.drawImage(D, 0, 40 - al, 48, al, Math.round(X) - 24, Math.round(Y) + 1 - al, 48, al);
  }
  if (q >= 0 && q < 3 && c > 240) polvo(g, X, Y, (c - 240) / 240, 8);
  if (q === 3) {
    for (let i = 0; i < 10; i++) {
      const u = (e - 1690) / 600,
        a = (i * PI) / 5;
      if (u < 1) p(g, i % 2 ? '#ffe36b' : '#c8f53c', X + Math.cos(a) * (12 + u * 16), Y - 14 + S(a) * (9 + u * 12), 2, 2);
    }
    muneco(Z, g, 'manos2', A[0], A[1] - Math.abs(S(e / 120)) * 5, 1);
  } else {
    const da = c > 240;
    muneco(Z, g, da ? 'manos1' : 'manos2', A[0], A[1], 1);
    martillo(g, Math.round(A[0]) + 6, Math.round(A[1]) - (da ? 6 : 8), da ? 2 : c > 170 ? 1 : 0);
  }
}
/* Aviso de que hay algo que recoger en un edificio */
const listo = (g, X, Y, k, t) => {
  const y = Y - Math.round(Math.abs(S(t / 380)) * 3);
  rs(g, K, [
    [X - 9, y - 15, 18, 14],
    [X - 8, y - 16, 16, 16],
    [X - 2, y, 4, 2],
  ]);
  rs(g, '#c8f53c', [[X - 8, y - 15, 16, 14]]);
  rs(g, '#efffb0', [[X - 8, y - 15, 16, 1]]);
  g.drawImage(cosa(MPEQ[k]), X - 16, y - 41);
};
/* Variantes: hoguera con menos negro */
const anillo = (n, a, b, y0 = 31) =>
  Array.from({ length: n }, (_, i) => {
    const q = (i * PI * 2) / n + 0.2;
    return [Math.round(24 + Math.cos(q) * a), Math.round(y0 + S(q) * b), i];
  });
const lenos = (g) => {
  const tr = (x, y, d) => {
    for (let i = 0; i < 7; i++) {
      rs(g, M3, [[x + i * d, y + (i >> 1) + 2, 2, 1]]);
      rs(g, M2, [[x + i * d, y + (i >> 1), 2, 2]]);
      if (i % 3) p(g, M1, x + i * d, y + (i >> 1));
    }
    rs(g, HF, [[x - (d > 0 ? 1 : 0), y, 2, 2]]);
  };
  tr(17, 29, 1);
  tr(30, 29, -1);
};
const fuegos = (g, t, grande) => {
  if (grande) {
    llama_(g, 20, 33, t + 130);
    llama_(g, 28, 33, t + 260);
    llama_(g, 24, 28, t);
  }
  llama_(g, 24, 33, t);
};
Object.assign(DIB, {
  f_hog1: (g, t, gr) => {
    eli(g, G3, 24, 31, 13, 8);
    eli(g, '#6b4f2a', 24, 31, 9, 5);
    eli(g, '#8a5a2a', 24, 32, 6, 3);
    const L = anillo(14, 11.5, 6.6),
      pd = ([x, y, i]) => {
        rs(g, G2, [[x - 2, y - 1, 4, 3]]);
        rs(g, G1, [[x - 2, y - 2, 4, 2]]);
        rs(g, i % 3 ? G0 : G1, [[x - 2, y - 2, 3, 1]]);
      };
    L.filter((q) => q[1] < 32).forEach(pd);
    lenos(g);
    rs(g, '#ff7a2a', [[20, 33, 8, 1]]);
    fuegos(g, t, gr);
    L.filter((q) => q[1] >= 32).forEach(pd);
  },
  f_hog2: (g, t, gr) => {
    const L = anillo(9, 12, 7),
      pd = ([x, y, i]) => {
        const w = i % 2 ? 5 : 4;
        rs(g, G3, [[x - 2, y + 1, w, 2]]);
        rs(g, G2, [[x - 2, y - 1, w, 2]]);
        rs(g, G1, [[x - 2, y - 2, w - 1, 2]]);
        rs(g, G0, [[x - 1, y - 2, 2, 1]]);
      };
    eli(g, '#6b4f2a', 24, 31, 12, 7);
    L.filter((q) => q[1] < 32).forEach(pd);
    lenos(g);
    rs(g, '#ff7a2a', [[20, 33, 8, 1]]);
    fuegos(g, t, gr);
    L.filter((q) => q[1] >= 32).forEach(pd);
  },
  f_hog3: (g, t, gr) => {
    eli(g, '#8b8f78', 24, 31, 13, 8);
    eli(g, G0, 24, 30, 12, 7);
    eli(g, G1, 24, 31, 12, 7);
    eli(g, '#7a5530', 24, 31, 9, 5);
    eli(g, '#5e4023', 24, 30, 9, 4);
    for (const [x, y] of [
      [13, 27],
      [18, 24],
      [24, 24],
      [30, 24],
      [35, 27],
      [12, 32],
      [36, 32],
      [16, 36],
      [21, 38],
      [27, 38],
      [32, 36],
    ])
      rs(g, G2, [[x, y, 1, 2]]);
    rs(g, G2, [
      [15, 37, 5, 1],
      [21, 39, 7, 1],
      [29, 37, 5, 1],
    ]);
    lenos(g);
    rs(g, '#ff7a2a', [[20, 33, 8, 1]]);
    fuegos(g, t, gr);
  },
});
for (const k of ['f_hog1', 'f_hog2', 'f_hog3']) TAM[k] = [48, 40];
/* Biomas del bosque, en bloque como los de la ciudad */
const pino = (g, x, y, h, C) => {
  const w = Math.round(h * 0.3),
    T3 = Math.round(h / 3.4);
  p(g, K, x - 2, y - 5, 5, 7);
  p(g, MD[2], x - 1, y - 5, 3, 6);
  for (let i = 0; i < 3; i++) {
    const Y = y - 4 - i * T3,
      W = w - i * 2;
    pol(g, K, [
      [x - W - 1, Y + 1],
      [x, Y - T3 - 4],
      [x + W + 1, Y + 1],
    ]);
    pol(g, C[2], [
      [x - W, Y],
      [x, Y - T3 - 2],
      [x + W, Y],
    ]);
    pol(g, C[1], [
      [x - W, Y],
      [x, Y - T3 - 2],
      [x + 1, Y],
    ]);
    lin(g, C[0], x - W + 1, Y, x - 1, Y - T3);
  }
};
const pared_ = (g, x, w, y, h) => {
  pol(g, K, [
    [x - 1, y - 1],
    [x + w, y - 1],
    [x + w - 2, y + h],
    [x + 1, y + h],
  ]);
  pol(g, MD[2], [
    [x, y + 5],
    [x + w - 1, y + 5],
    [x + w - 3, y + h - 1],
    [x + 2, y + h - 1],
  ]);
  p(g, MD[1], x + 2, y + 7, 4, h - 12);
  p(g, MD[1], x + 9, y + 12, 3, h - 18);
  p(g, MD[3], x + 6, y + 9, 2, 8);
  p(g, MD[3], x + w - 6, y + 14, 2, 9);
  p(g, VR[1], x, y, w, 5);
  p(g, VR[0], x, y, w, 2);
  for (let a = 1; a < w - 2; a += 4) p(g, VR[2], x + a, y + 5, 2, 1 + (a % 3));
};
const BIO2 = {
  i_bosque1: (g) => {
    suelo_(g, VR[2], VR[3]);
    pino(g, 10, 36, 24, VR);
    pino(g, 38, 36, 24, VR);
    pino(g, 24, 38, 33, VR);
  },
  i_espinas1: (g) => {
    suelo_(g, VR[2], VR[3]);
    for (const [c, d] of [
      [K, 1],
      [LO[0], 0],
    ])
      for (let i = 0; i < 9; i++) {
        const a = PI * (1.04 + i * 0.115),
          n = a + PI / 2,
          X = 24 + Math.cos(a) * 14,
          Y = 32 + S(a) * 14,
          w = 2 + d;
        pol(g, c, [
          [X + Math.cos(n) * w, Y + S(n) * w],
          [24 + Math.cos(a) * (21 + d * 2), 32 + S(a) * (22 + d * 2)],
          [X - Math.cos(n) * w, Y - S(n) * w],
        ]);
      }
    eli(g, K, 24, 29, 16, 13);
    p(g, K, 8, 29, 33, 10);
    eli(g, VR[2], 24, 29, 15, 12);
    p(g, VR[2], 9, 29, 31, 9);
    eli(g, VR[1], 21, 26, 11, 8);
    eli(g, VR[0], 18, 22, 5, 2);
    p(g, VR[3], 9, 35, 31, 3);
    for (const [x, y] of [
      [14, 31],
      [25, 25],
      [33, 30],
      [22, 33],
    ])
      bola(g, RJ, x, y, 2);
  },
  i_precipicio2: (g) => {
    pared_(g, 1, 14, 12, 30);
    pared_(g, 33, 14, 12, 30);
    for (const x of [11, 34]) {
      p(g, K, x - 1, 3, 5, 14);
      p(g, MD[1], x, 4, 3, 12);
      p(g, MD[0], x, 4, 1, 12);
    }
    for (let i = 0; i < 5; i++) {
      const y = 16 + [1, 3, 4, 3, 1][i];
      p(g, K, 13 + i * 4, y - 1, 5, 5);
      p(g, CZ[1], 14 + i * 4, y, 3, 3);
      p(g, CZ[0], 14 + i * 4, y, 3, 1);
    }
    for (let i = 0; i <= 20; i++) {
      p(g, K, 14 + i, 7 + Math.round(S((i / 20) * PI) * 4), 1, 3);
      p(g, LO[1], 14 + i, 8 + Math.round(S((i / 20) * PI) * 4));
    }
  },
};
Object.assign(DIB, BIO2);
for (const k in BIO2) TAM[k] = [48, 44];
DIB.x_fogon = (g, t) => DIB.f_hog1(g, t, 1);
/* Caminos por casillas, con los suelos que ya usa el juego. 1 tierra, 2 tablas, 3 losas, 4 cada edificio el suyo */
const RUTA = {
  salida: [
    [4, 4],
    [5, 4],
    [6, 4],
    [7, 4],
    [8, 4],
  ],
  tienda: [
    [1, 2],
    [2, 2],
    [2, 3],
    [2, 4],
  ],
  lenera: [
    [1, 6],
    [2, 6],
    [2, 5],
    [2, 4],
  ],
  mesa: [[6, 5]],
  banco: [[4, 3]],
  almacen: [
    [3, 5],
    [3, 6],
  ],
  tendedero: [[7, 3]],
};
const SUYO = { salida: 1, almacen: 1, tienda: 1, lenera: 2, mesa: 2, banco: 1, tendedero: 3 };
const campos = {};
const SITIOS = { tienda: 1, lenera: 1, mesa: 1, banco: 1, tendedero: 1 };
const campo = (n) => {
  const H_ = n.pt.hecho,
    L = Object.keys(SITIOS).filter((k) => H_[k]),
    op = n.pt.camino || 1,
    id = op + (H_.hoguera ? 'f' : '') + L.join();
  return (campos[id] ??= (() => {
    const c = lienzo(176, 176),
      g = c.getContext('2d'),
      R = azar(5);
    if (!H_.hoguera) return c;
    const M = new Map(),
      mete = (i, j, q) => M.set(i + ',' + j, q);
    for (const k of ['salida', 'almacen', ...L]) for (const [i, j] of RUTA[k]) if (!M.has(i + ',' + j)) mete(i, j, op === 4 ? SUYO[k] : op);
    const es = (i, j) => M.has(i + ',' + j) || (i === 3 && j === 4) || (i === 9 && j === 4);
    const tierra = (x, y, w, h, bo) => {
      for (let b = 0; b < h; b += 2)
        for (let a = 0; a < w; a += 2) {
          const X = x + a,
            Y = y + b,
            borde = (bo[0] && b < 2) || (bo[1] && b >= h - 2) || (bo[2] && a < 2) || (bo[3] && a >= w - 2),
            r = R();
          if (borde && r < 0.38) continue;
          p(g, borde ? '#4e4a24' : r < 0.05 ? '#6d5630' : r > 0.95 ? '#48391e' : '#584524', X, Y, 2, 2);
        }
    };
    eli(g, '#4e4a24', 88, 71, 21, 13);
    eli(g, '#584524', 88, 71, 19, 11);
    for (let i = 0; i < 16; i++) p(g, i % 2 ? '#6d5630' : '#48391e', 72 + R() * 32, 63 + R() * 17, 2, 1);
    for (const [q, op] of M) {
      const [i, j] = q.split(',').map(Number),
        x = (j + 1) * T,
        y = (i + 1) * T,
        ar = es(i - 1, j),
        ab = es(i + 1, j),
        iz = es(i, j - 1),
        de = es(i, j + 1),
        x0 = iz ? 0 : 3,
        x1 = de ? 16 : 13,
        y0 = ar ? 0 : 3,
        y1 = ab ? 16 : 13;
      if (op === 1)
        tierra(x + x0 - (iz ? 0 : 1), y + y0 - (ar ? 0 : 1), x1 - x0 + (iz ? 0 : 1) + (de ? 0 : 1), y1 - y0 + (ar ? 0 : 1) + (ab ? 0 : 1), [
          !ar,
          !ab,
          !iz,
          !de,
        ]);
      if (op === 2) {
        const ve = ar || ab;
        for (let v = 0; v < 16; v += 4) {
          if (ve) {
            if (v < y0 - 1 || v >= y1) continue;
            const d = R() < 0.3 ? 1 : 0;
            p(g, '#2c3512', x + 1, y + v + 3, 14, 1);
            p(g, '#6d5833', x + 1 + d, y + v, 14 - d, 3);
            p(g, '#8c7040', x + 1 + d, y + v, 14 - d, 1);
            p(g, '#46371f', x + 3, y + v + 1);
            p(g, '#46371f', x + 12, y + v + 1);
          } else {
            p(g, '#2c3512', x + v + 3, y + 1, 1, 14);
            p(g, '#6d5833', x + v, y + 1, 3, 14);
            p(g, '#8c7040', x + v, y + 1, 1, 14);
            p(g, '#46371f', x + v + 1, y + 3);
            p(g, '#46371f', x + v + 1, y + 12);
          }
        }
      }
      if (op === 3)
        for (const [a, b, w, h] of (i + j) % 2
          ? [
              [2, 1, 7, 6],
              [10, 2, 4, 5],
              [2, 9, 5, 6],
              [8, 8, 6, 7],
            ]
          : [
              [2, 1, 5, 6],
              [8, 1, 6, 6],
              [2, 8, 7, 7],
              [10, 9, 4, 6],
            ]) {
          p(g, '#30371c', x + a, y + b + 1, w, h);
          p(g, '#676b57', x + a, y + b, w, h);
          p(g, '#7d826c', x + a, y + b, w, 1);
          p(g, '#50543f', x + a, y + b + h - 1, w, 1);
        }
    }
    return c;
  })());
};
const MALEZA = [
  [2, 1, 'mata1'],
  [1, 6, 'mata4'],
  [2, 8, 'tocon'],
  [0, 4, 'mata3'],
  [5, 0, 'mata5'],
  [7, 6, 'mata2'],
  [3, 1, 'tocon'],
  [5, 5, 'mata1'],
  [6, 8, 'mata4'],
];
const luces = () => {};

export { DURA, MALEZA, NIVEL1, OBRA, SITIOS, almacen, caeSombra, campo, listo, luces, obra, pi_, usa };
