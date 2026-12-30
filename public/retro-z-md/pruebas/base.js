// Medidas, colores y utilidades de dibujo.

// Parte 1 (sigilo), decima vuelta. Opciones en [data-sg]: data-muro, data-arte, data-alerta, data-radio, data-coger (1 a 3).
const T = 16;
const VISTA = 5;
const OIDO = { alarma: 9, coger: 4, cristal: 5, bum: 8 };
const S = Math.sin;
const PI = Math.PI;
const tope = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mez = (a, b, q) => a + (b - a) * q;
const lienzo = (w, h) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};
const p = (g, c, x, y, w = 1, h = 1) => {
  g.fillStyle = c;
  g.fillRect(Math.round(x), Math.round(y), w, h);
};
const azar = (s) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const D = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];
const DER = [0, 1];
const IZQ = [0, -1];
const ARR = [-1, 0];
const ABA = [1, 0];
const NO = [0, 0];
/* Dibujos: colores planos de la paleta del juego (tres tonos por cosa, sin ruido) y el contorno negro puesto al final, como en los personajes */
const K = '#12150a';
const hecho = {};
function contorno(c) {
  const g = c.getContext('2d'),
    W = c.width,
    H = c.height,
    d = g.getImageData(0, 0, W, H).data,
    o = (x, y) => x >= 0 && y >= 0 && x < W && y < H && d[(y * W + x) * 4 + 3] > 0;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) if (!o(x, y) && (o(x - 1, y) || o(x + 1, y) || o(x, y - 1) || o(x, y + 1))) p(g, K, x, y);
  return c;
}
const TAM = {};
const traza = (k, f) => {
  const c = lienzo(...(TAM[k] || [48, 40]));
  f(c.getContext('2d'), 0);
  return (NUEVA.test(k) ? filo : contorno)(c);
};
const cosa = (k) => (hecho[k] ??= traza(k, DIB[k]));
const filas = (g, c, x, y, an) => an.forEach((a, i) => p(g, c, x - a, y + i, a * 2, 1));
const rs = (g, c, L) => L.forEach((q) => p(g, c, ...q));
const V1 = '#93b04a';
const V2 = '#5f7330';
const M1 = '#a47743';
const M2 = '#7a5530';
const M3 = '#4e3019';
const tronco1 = (g, x, y) => {
  rs(g, M3, [
    [x, y, 9, 3],
    [x, y + 3, 9, 1],
  ]);
  p(g, M2, x, y, 9, 3);
  p(g, M1, x, y, 9, 1);
  p(g, M3, x, y + 3, 9, 1);
  p(g, '#ffd08a', x + 7, y, 3, 4);
  p(g, M1, x + 8, y + 1, 1, 2);
};
const O0 = '#d6c27a';
const O1 = '#93903f';
const O2 = '#6b6a2c';
const O3 = '#45431b';
const DIB = {
  arbol3: (g) => {
    rs(g, M3, [
      [13, 18, 6, 21],
      [10, 37, 3, 2],
      [19, 37, 3, 2],
      [18, 20, 5, 2],
      [22, 14, 2, 7],
      [24, 11, 2, 4],
      [20, 10, 2, 5],
      [8, 16, 5, 2],
      [6, 10, 2, 7],
      [3, 8, 3, 2],
      [9, 7, 2, 5],
      [14, 6, 3, 13],
      [16, 3, 2, 4],
    ]);
    rs(g, M2, [
      [13, 18, 3, 20],
      [18, 20, 4, 1],
      [22, 14, 1, 6],
      [8, 16, 5, 1],
      [6, 10, 1, 6],
      [14, 6, 1, 12],
    ]);
    rs(g, '#1a130a', [
      [15, 24, 2, 3],
      [16, 31, 1, 2],
    ]);
  },
  coche3: (g) => {
    rs(g, '#565a49', [
      [9, 28, 30, 9],
      [15, 21, 17, 7],
    ]);
    rs(g, '#7d826c', [
      [9, 28, 30, 2],
      [15, 21, 17, 1],
    ]);
    rs(g, '#3a3d30', [
      [9, 35, 30, 2],
      [23, 28, 1, 7],
    ]);
    rs(g, '#1a1d12', [
      [17, 23, 6, 5],
      [25, 23, 6, 5],
      [13, 34, 6, 3],
      [30, 34, 6, 3],
    ]);
    rs(g, '#9a4d17', [
      [11, 30, 5, 2],
      [33, 31, 4, 3],
      [19, 32, 3, 1],
    ]);
    rs(g, V2, [
      [8, 36, 3, 3],
      [36, 35, 3, 4],
      [22, 37, 4, 2],
    ]);
  },
  // arbustos: cubren hasta el pecho. Todos con los mismos cinco colores
  mata1: (g) => {
    filas(g, O2, 16, 25, [4, 6, 7, 8, 8, 9, 9, 9, 9, 9, 9, 9, 8, 7]);
    rs(g, O1, [
      [11, 27, 5, 2],
      [8, 30, 4, 2],
      [17, 28, 4, 1],
      [13, 33, 3, 1],
    ]);
    rs(g, O3, [
      [21, 30, 4, 7],
      [9, 36, 14, 3],
      [16, 34, 4, 1],
    ]);
  },
  mata2: (g) => {
    filas(g, O2, 11, 28, [3, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5]);
    filas(g, O2, 20, 25, [3, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 5]);
    rs(g, O1, [
      [8, 29, 4, 2],
      [16, 26, 5, 2],
      [15, 29, 2, 2],
      [21, 30, 3, 1],
    ]);
    rs(g, O3, [
      [14, 32, 2, 7],
      [23, 29, 3, 9],
      [7, 37, 18, 2],
    ]);
  },
  mata3: (g) => {
    rs(g, M3, [
      [10, 22, 1, 8],
      [8, 24, 2, 1],
      [16, 20, 2, 8],
      [18, 22, 2, 1],
      [22, 23, 1, 6],
      [23, 22, 2, 1],
    ]);
    filas(g, O2, 16, 27, [5, 7, 8, 9, 9, 9, 9, 9, 9, 9, 8, 8]);
    rs(g, O1, [
      [10, 29, 5, 2],
      [17, 28, 4, 1],
      [8, 33, 3, 1],
    ]);
    rs(g, O3, [
      [21, 31, 4, 6],
      [9, 37, 14, 2],
    ]);
    rs(g, M3, [
      [13, 32, 1, 5],
      [18, 33, 1, 4],
    ]);
  },
  mata4: (g) => {
    rs(g, M3, [
      [8, 27, 2, 12],
      [12, 23, 2, 16],
      [16, 26, 2, 13],
      [20, 22, 2, 17],
      [23, 28, 2, 11],
      [6, 30, 3, 1],
      [10, 26, 3, 1],
      [14, 29, 3, 1],
      [18, 25, 3, 1],
      [22, 31, 3, 1],
    ]);
    rs(g, M2, [
      [8, 27, 1, 11],
      [12, 23, 1, 15],
      [16, 26, 1, 12],
      [20, 22, 1, 16],
    ]);
    filas(g, O3, 16, 32, [8, 9, 9, 9, 9, 9, 9]);
    rs(g, O2, [
      [8, 31, 5, 3],
      [15, 30, 5, 4],
      [21, 33, 4, 3],
      [10, 35, 6, 2],
    ]);
    rs(g, O1, [
      [8, 31, 3, 1],
      [15, 30, 3, 1],
      [21, 33, 2, 1],
    ]);
  },
  mata5: (g) => {
    [
      [7, 32],
      [9, 28],
      [11, 30],
      [13, 26],
      [15, 28],
      [17, 25],
      [19, 28],
      [21, 29],
      [23, 32],
    ].forEach(([x, y], i) => {
      p(g, i % 2 ? O2 : O1, x, y, 2, 39 - y);
      p(g, O0, x, y, 1, 3);
    });
    rs(g, O3, [[7, 36, 18, 3]]);
  },
  mata6: (g) => {
    DIB.mata1(g);
    for (const [x, y] of [
      [10, 26],
      [16, 24],
      [21, 27],
      [8, 32],
      [14, 31],
      [20, 33],
    ])
      (rs(g, O0, [[x, y, 2, 2]]), rs(g, M1, [[x + 1, y + 1, 1, 1]]));
  },
  // familia de arboles secos
  seco2: (g) => {
    rs(g, M3, [
      [13, 20, 6, 19],
      [10, 37, 3, 2],
      [19, 37, 3, 2],
      [10, 15, 4, 6],
      [18, 15, 4, 6],
      [7, 8, 4, 8],
      [21, 6, 4, 10],
      [4, 4, 3, 5],
      [10, 5, 2, 4],
      [25, 3, 2, 5],
      [19, 4, 2, 4],
    ]);
    rs(g, M2, [
      [13, 21, 3, 17],
      [10, 15, 2, 6],
      [18, 15, 2, 5],
      [7, 8, 2, 8],
      [21, 6, 2, 9],
      [4, 4, 1, 4],
    ]);
    rs(g, '#1a130a', [
      [16, 26, 1, 3],
      [15, 32, 2, 2],
    ]);
  },
  seco3: (g) => {
    rs(g, M3, [
      [12, 17, 8, 22],
      [9, 37, 3, 2],
      [20, 37, 3, 2],
      [12, 14, 2, 3],
      [15, 11, 2, 6],
      [18, 15, 2, 2],
      [20, 22, 5, 2],
      [24, 24, 2, 6],
    ]);
    rs(g, M2, [
      [12, 18, 4, 20],
      [15, 12, 1, 5],
      [20, 22, 4, 1],
    ]);
    rs(g, '#ffd08a', [
      [13, 17, 6, 2],
      [15, 14, 2, 3],
    ]);
    rs(g, M1, [[14, 18, 1, 5]]);
    rs(g, '#1a130a', [[17, 25, 1, 5]]);
  },
  seco4: (g) => {
    DIB.arbol3(g);
    rs(g, '#8a7a2c', [
      [4, 6, 6, 4],
      [21, 8, 7, 4],
      [12, 2, 7, 4],
      [9, 13, 4, 3],
    ]);
    rs(g, '#b9a23f', [
      [4, 6, 4, 1],
      [21, 8, 4, 1],
      [12, 2, 4, 1],
      [6, 8, 2, 1],
    ]);
    rs(g, '#5c501c', [
      [7, 9, 3, 1],
      [25, 11, 3, 1],
      [16, 5, 3, 1],
    ]);
    rs(g, '#b9a23f', [
      [24, 36, 2, 1],
      [6, 38, 2, 1],
    ]);
  },
  seco5: (g) => {
    rs(g, M3, [
      [10, 12, 12, 27],
      [7, 36, 3, 3],
      [22, 36, 3, 3],
      [8, 7, 3, 7],
      [20, 5, 3, 9],
      [5, 5, 3, 4],
      [23, 3, 2, 4],
      [13, 8, 3, 5],
    ]);
    rs(g, M2, [
      [10, 13, 5, 25],
      [8, 7, 1, 6],
      [20, 5, 1, 8],
    ]);
    rs(g, M1, [
      [11, 16, 1, 8],
      [11, 28, 1, 5],
    ]);
    rs(g, '#0c0f08', [
      [12, 20, 8, 7],
      [13, 19, 6, 9],
    ]);
    rs(g, '#ffe36b', [
      [13, 22, 2, 2],
      [17, 22, 2, 2],
    ]);
  },
  seco6: (g) => {
    for (let i = 0; i < 22; i++) {
      p(g, M3, 9 + Math.floor(i / 3), 17 + (21 - i), 6, 1);
      p(g, M2, 9 + Math.floor(i / 3), 17 + (21 - i), 3, 1);
    }
    rs(g, M3, [
      [7, 37, 3, 2],
      [15, 37, 3, 2],
      [17, 12, 4, 6],
      [21, 9, 6, 3],
      [26, 6, 3, 4],
      [15, 8, 3, 5],
      [11, 6, 4, 3],
      [23, 12, 2, 3],
    ]);
    rs(g, M2, [
      [17, 12, 2, 6],
      [21, 9, 5, 1],
      [15, 8, 1, 5],
    ]);
    rs(g, V2, [
      [22, 12, 1, 6],
      [25, 12, 1, 9],
      [12, 9, 1, 7],
      [28, 10, 1, 5],
    ]);
    rs(g, V1, [
      [25, 12, 1, 3],
      [12, 9, 1, 2],
    ]);
  },
  seco7: (g) => {
    rs(g, '#b9bda6', [
      [10, 9, 4, 30],
      [19, 5, 4, 34],
      [6, 12, 4, 2],
      [5, 8, 2, 5],
      [14, 15, 3, 2],
      [23, 10, 4, 2],
      [26, 6, 2, 5],
      [16, 8, 3, 2],
    ]);
    rs(g, '#eceedd', [
      [10, 9, 1, 30],
      [19, 5, 1, 34],
    ]);
    rs(g, '#7d826c', [
      [13, 9, 1, 30],
      [22, 5, 1, 34],
    ]);
    rs(g, '#30341f', [
      [10, 14, 3, 1],
      [11, 20, 3, 2],
      [10, 27, 2, 1],
      [11, 33, 3, 1],
      [19, 11, 3, 1],
      [20, 17, 3, 2],
      [19, 24, 2, 1],
      [20, 30, 3, 1],
    ]);
  },
  seco8: (g) => {
    rs(g, '#2a2620', [
      [13, 16, 6, 23],
      [10, 37, 3, 2],
      [19, 37, 3, 2],
      [18, 20, 6, 2],
      [23, 14, 2, 7],
      [8, 23, 5, 2],
      [7, 18, 2, 6],
      [14, 8, 3, 9],
      [17, 11, 2, 5],
    ]);
    rs(g, '#454036', [
      [13, 17, 2, 20],
      [14, 8, 1, 9],
      [23, 14, 1, 5],
    ]);
    rs(g, '#e8612b', [
      [16, 26, 1, 3],
      [15, 32, 2, 1],
      [17, 20, 1, 2],
      [8, 23, 1, 1],
    ]);
    rs(g, '#ffd08a', [[16, 27, 1, 1]]);
  },
  tocon: (g) => {
    rs(g, M3, [
      [10, 31, 12, 8],
      [8, 36, 2, 3],
      [22, 36, 2, 3],
    ]);
    rs(g, M2, [[10, 33, 6, 6]]);
    rs(g, '#ffd08a', [[11, 29, 10, 4]]);
    rs(g, M1, [[13, 30, 6, 2]]);
    rs(g, '#ffd08a', [[15, 30, 2, 1]]);
    rs(g, V2, [[20, 34, 2, 4]]);
  },
  caido: (g) => {
    rs(g, M3, [
      [9, 30, 29, 9],
      [18, 26, 3, 4],
      [29, 25, 2, 5],
      [31, 24, 3, 2],
    ]);
    rs(g, M2, [
      [9, 30, 27, 4],
      [18, 26, 1, 4],
    ]);
    rs(g, M1, [
      [12, 31, 8, 1],
      [24, 31, 6, 1],
    ]);
    rs(g, '#ffd08a', [[35, 30, 4, 9]]);
    rs(g, M1, [[36, 32, 2, 5]]);
    rs(g, V2, [
      [10, 29, 6, 2],
      [13, 31, 2, 3],
      [23, 29, 3, 2],
    ]);
    rs(g, V1, [[10, 29, 3, 1]]);
  },
  coche4: (g) => {
    rs(g, '#8a5a3a', [[9, 17, 30, 19]]);
    rs(g, '#b0784c', [
      [9, 17, 30, 2],
      [9, 26, 30, 1],
    ]);
    rs(g, '#5b3a28', [
      [9, 33, 30, 3],
      [27, 19, 1, 14],
      [14, 28, 7, 3],
      [31, 29, 5, 2],
    ]);
    rs(g, '#1a1d12', [
      [12, 20, 6, 5],
      [20, 20, 5, 5],
      [30, 20, 7, 6],
      [13, 34, 6, 4],
      [30, 35, 6, 3],
    ]);
    rs(g, '#8fb0dd', [
      [12, 23, 2, 2],
      [35, 20, 2, 2],
    ]);
    rs(g, V2, [
      [8, 34, 3, 5],
      [24, 36, 5, 3],
      [37, 33, 2, 6],
    ]);
    rs(g, V1, [
      [8, 34, 1, 2],
      [25, 36, 1, 1],
    ]);
  },
  coche5: (g) => {
    rs(g, '#4b6a72', [
      [9, 29, 30, 8],
      [26, 21, 9, 8],
    ]);
    rs(g, '#7f9ea3', [
      [9, 29, 30, 1],
      [26, 21, 9, 1],
    ]);
    rs(g, '#33494f', [
      [9, 35, 30, 2],
      [25, 29, 1, 6],
    ]);
    rs(g, '#1a1d12', [
      [28, 23, 5, 5],
      [13, 34, 6, 4],
      [31, 34, 6, 4],
    ]);
    rs(g, '#9a4d17', [
      [11, 31, 6, 2],
      [28, 31, 4, 2],
    ]);
    rs(g, V2, [
      [10, 23, 3, 6],
      [14, 20, 3, 9],
      [18, 24, 3, 5],
      [21, 27, 3, 2],
    ]);
    rs(g, V1, [
      [10, 23, 1, 2],
      [14, 20, 1, 3],
      [18, 24, 1, 2],
    ]);
  },
  basura: (g) => {
    rs(g, '#7d826c', [[10, 24, 12, 15]]);
    rs(g, '#b9bda6', [
      [10, 24, 2, 15],
      [9, 21, 14, 3],
      [14, 19, 4, 2],
    ]);
    rs(g, '#565a49', [
      [14, 27, 1, 9],
      [17, 27, 1, 9],
      [20, 24, 2, 15],
    ]);
  },
  puesto: (g) => {
    rs(g, '#5b4a2c', [[7, 34, 18, 5]]);
    rs(g, '#46371f', [
      [7, 34, 18, 1],
      [7, 38, 18, 1],
    ]);
    rs(g, M2, [
      [6, 32, 2, 7],
      [24, 32, 2, 7],
    ]);
  },
  caja: (g) => {
    rs(g, M2, [[9, 25, 14, 14]]);
    rs(g, M1, [
      [9, 25, 14, 3],
      [9, 28, 2, 11],
      [21, 28, 2, 11],
    ]);
    rs(g, M3, [
      [11, 31, 10, 1],
      [11, 35, 10, 1],
      [9, 38, 14, 1],
    ]);
    rs(g, '#ffd08a', [[9, 25, 14, 1]]);
  },
  madera: (g) => {
    tronco1(g, 7, 34);
    tronco1(g, 15, 34);
    tronco1(g, 11, 29);
  },
  chatarra: (g) => {
    rs(g, '#7d826c', [
      [8, 32, 9, 7],
      [17, 34, 7, 5],
    ]);
    rs(g, '#b9bda6', [
      [8, 32, 9, 2],
      [17, 34, 7, 1],
    ]);
    rs(g, '#565a49', [
      [10, 35, 5, 2],
      [19, 36, 3, 3],
    ]);
    rs(g, '#9a4d17', [
      [13, 28, 3, 4],
      [13, 28, 6, 2],
    ]);
  },
  tela: (g) => {
    rs(g, '#5b82b8', [[8, 31, 16, 7]]);
    rs(g, '#8fb0dd', [[8, 31, 16, 2]]);
    rs(g, '#35507a', [
      [8, 36, 16, 2],
      [15, 33, 1, 3],
    ]);
  },
  piedra: (g) => {
    filas(g, '#7d826c', 16, 30, [4, 6, 7, 8, 8, 8, 8, 7]);
    rs(g, '#b9bda6', [
      [12, 31, 5, 2],
      [10, 33, 3, 2],
    ]);
    rs(g, '#565a49', [
      [19, 34, 4, 3],
      [11, 36, 10, 2],
    ]);
  },
  hacha: (g) => {
    rs(g, M2, [[15, 24, 3, 14]]);
    rs(g, M1, [[15, 24, 1, 14]]);
    rs(g, '#b9bda6', [
      [18, 24, 5, 7],
      [13, 25, 2, 4],
    ]);
    rs(g, '#eceedd', [[22, 23, 2, 9]]);
  },
};
// Minas enterradas, de la mas descarada (1) a la que casi no se ve (6)
function brillo(g, x, y, r, a, C = ['#ff3b20', '#ff6a3c', '#ffb27a']) {
  // resplandor plano en tres pasos
  for (const [q, c] of [
    [1, C[0]],
    [0.66, C[1]],
    [0.33, C[2]],
  ]) {
    const R = Math.round(r * q);
    if (R < 1) continue;
    g.globalAlpha = a * (0.5 + (1 - q) * 0.5);
    for (let v = -R; v <= R; v++) {
      const an = Math.round(Math.sqrt(R * R - v * v + R * 0.6));
      p(g, c, x - an, y + v, an * 2 + 1, 1);
    }
  }
  g.globalAlpha = 1;
}
const pon = (g, k, x, y) => g.drawImage(cosa(k), x - 8, y - 24);
/* Parte 2: materiales. a-d, cuatro ideas de cada uno. Pie en y=39, centro en x=16 */
const H1 = '#c49560';
const H2 = '#a47743';
const H3 = '#7a5530';
const H4 = '#4e3019';
const HF = '#ffd08a';
const G0 = '#d3d6c2';
const G1 = '#a9ad94';
const G2 = '#7d826c';
const G3 = '#565a49';
const G4 = '#363a30';
const testa = (g, x, y) => {
  rs(g, H4, [
    [x + 1, y, 4, 6],
    [x, y + 1, 6, 4],
  ]);
  rs(g, HF, [[x + 1, y + 1, 4, 4]]);
  rs(g, H2, [[x + 2, y + 2, 2, 2]]);
};
const mano = { que: 'madera', var: 0 };
/* Formas para dibujar con volumen: poligono, elipse, linea, bola y tronco. Luz arriba a la izquierda */
const pol = (g, c, P) => {
  const ys = P.map((q) => q[1]);
  for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const X = [];
    P.forEach(([x0, y0], i) => {
      const [x1, y1] = P[(i + 1) % P.length],
        a = Math.min(y0, y1),
        b = Math.max(y0, y1);
      if (y + 0.01 >= a && y + 0.01 < b) X.push(x0 + ((x1 - x0) * (y + 0.01 - y0)) / (y1 - y0));
    });
    X.sort((a, b) => a - b);
    for (let i = 0; i + 1 < X.length; i += 2) {
      const a = Math.round(X[i]),
        b = Math.round(X[i + 1]);
      p(g, c, a, y, b - a + 1, 1);
    }
  }
  P.forEach((q, i) => {
    const r = P[(i + 1) % P.length];
    lin(g, c, Math.round(q[0]), Math.round(q[1]), Math.round(r[0]), Math.round(r[1]));
  });
};
const eli = (g, c, x, y, a, b = a) => {
  for (let v = -Math.ceil(b); v <= Math.ceil(b); v++) {
    const q = 1 - (v / (b + 0.35)) ** 2;
    if (q <= 0) continue;
    const m = Math.round((a + 0.35) * Math.sqrt(q));
    p(g, c, x - m, y + v, m * 2 + 1, 1);
  }
};
const lin = (g, c, x0, y0, x1, y1, w = 1, h = w) => {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let i = 0; i <= n; i++) p(g, c, x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, w, h);
};
const aro = (g, c, x, y, a, b, w = 2, d = 0, h = PI * 2) => {
  for (let q = d; q <= h; q += 0.04) p(g, c, x + Math.cos(q) * a - w / 2, y + S(q) * b - w / 2, w, w);
};
const bola = (g, [a, b, c], x, y, r, s = r) => {
  eli(g, K, x, y, r + 1, s + 1);
  eli(g, c, x, y, r, s);
  eli(g, b, x - 1, y - 1, r - 1, s - 1);
  eli(g, a, x - r * 0.35, y - s * 0.4, r * 0.4, s * 0.3);
};
const MD = ['#d9a066', '#a8713c', '#74481f', '#4a2b12'];
const CZ = ['#f2d6a0', '#d3a261', '#9c6a35'];
const AC = ['#e6ebdc', '#a7b0a3', '#6c766e', '#434b47'];
const PI_ = ['#d5d8c6', '#a0a590', '#6e7362', '#464a3d'];
const RJ = ['#f08a6a', '#cc4a3a', '#8f2c2a', '#5c1a1e'];
const AZ = ['#a6d3e8', '#5b95c4', '#35608f', '#213e63'];
const LO = ['#fff0c4', '#e2c587', '#b08f52', '#775c2f'];
const NG = ['#6e7a72', '#454e4a', '#2b312f', '#191d1c'];
const VR = ['#c3d668', '#87a23c', '#55702a', '#324718'];
const AM = ['#fff0a0', '#f5c63c', '#bd8420', '#7a5012'];
const NUEVA = /^[nemi]_/;
const filo = (c) => {
  const g = c.getContext('2d'),
    W = c.width,
    H = c.height,
    d = g.getImageData(0, 0, W, H).data,
    o = (x, y) => {
      const i = (y * W + x) * 4;
      return x >= 0 && y >= 0 && x < W && y < H && d[i + 3] > 200 && !(d[i] === 18 && d[i + 1] === 21 && d[i + 2] === 10);
    },
    L = [];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      if (d[(y * W + x) * 4 + 3] < 100 && (o(x - 1, y) || o(x + 1, y) || o(x, y - 1) || o(x, y + 1))) L.push([x, y]);
  L.forEach(([x, y]) => p(g, K, x, y));
  return c;
};
const cosaT = (k, t) => {
  if (!DIB[k] || DIB[k].length < 2) return cosa(k);
  const f = Math.floor(t / 130) % 8,
    q = k + '@' + f;
  return (hecho[q] ??= (() => {
    const c = lienzo(...(TAM[k] || [48, 40]));
    DIB[k](c.getContext('2d'), f * 130);
    return (NUEVA.test(k) ? filo : contorno)(c);
  })());
};
const COLF = { o: '#ff7a2a', a: '#ffb03b', w: '#fff0b0' };
const testa4 = (g, x, y) => {
  rs(g, M2, [[x, y, 5, 5]]);
  rs(g, HF, [
    [x + 1, y, 3, 5],
    [x, y + 1, 5, 3],
  ]);
  rs(g, M1, [
    [x + 2, y + 2, 1, 1],
    [x + 1, y + 4, 3, 1],
  ]);
};
const R1 = '#a9443a';
const R0 = '#d0695c';
const R2 = '#7d2f29';
const A1 = '#5b82b8';
const A0 = '#8fb0dd';
const A2 = '#35507a';
const L1 = '#c9b27a';
const L0 = '#eddcae';
const L2 = '#97834f';
const NEG = '#1a130a';
/* Los doce materiales. k_: menus (24 x 22, al mismo pixel que el juego). m_: en el suelo, 12 pixeles de ancho. Cara de arriba clara, frente corto y oscuro */
const T_AM = ['#fff0b0', '#ffd45a', '#c9862e', '#7a4e18'];
const BLA = ['#f3f6df', '#d3d6c2', '#a9ad94', '#7d826c'];
const NEU = ['#5d6354', '#454a3e', '#2f332a', '#1f221c'];
const i_ = (...L) => L[Math.floor(Math.random() * L.length)];

export {
  traza,
  A0,
  A1,
  A2,
  ABA,
  AC,
  AM,
  ARR,
  AZ,
  BLA,
  COLF,
  CZ,
  D,
  DER,
  DIB,
  G0,
  G1,
  G2,
  G3,
  G4,
  H1,
  H2,
  H3,
  H4,
  HF,
  IZQ,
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
  NEU,
  NG,
  NO,
  O0,
  O1,
  O2,
  O3,
  OIDO,
  PI,
  PI_,
  R0,
  R1,
  R2,
  RJ,
  S,
  T,
  TAM,
  T_AM,
  V1,
  V2,
  VISTA,
  VR,
  aro,
  azar,
  bola,
  brillo,
  cosa,
  cosaT,
  eli,
  filas,
  i_,
  lienzo,
  lin,
  mano,
  mez,
  p,
  pol,
  pon,
  rs,
  testa,
  testa4,
  tope,
};
