// El inventario. Fuera del claro, la manta con lo que llevas; en el claro, tu personaje con sus objetos y su ropa.
import { K, L0, L1, PI, R1, S, cosa, eli, rs } from './base.js';
import { dibDe } from './materiales.js';
import { puesto } from './personaje.js';
import { fondoMapa, marco, siluB } from './paneles.js';
import { HACE, bolsaDe } from './partida.js';

const V = '#c8f53c';
const NOMBRE = {
  madera: 'Madera',
  tela: 'Tela',
  piedra: 'Piedra',
  chatarra: 'Chatarra',
  cuerda: 'Cuerda',
  plastico: 'Plástico',
  cable: 'Cable',
  goma: 'Goma',
  gasolina: 'Gasolina',
  acero: 'Acero',
  tornillos: 'Tornillos',
  baterias: 'Baterías',
};
const BOLSAS = [null, 'o_zurron', 'o_mochila', 'o_monte', 'o_mochilon'];
/* La ropa se guarda en pt.traje; el chubasquero, con el nombre corto */
const PRENDA = { botas: 'botas', guantes: 'guantes', chubasquero: 'lluvia', gorra: 'gorra' };
const puestoYa = (pt, k) => (PRENDA[k] ? !!pt.traje[PRENDA[k]] : pt.mano === k);

const caja = (g, c, x, y, w, h, r = 2) => {
  for (let i = 0; i < r; i++)
    rs(g, c, [
      [x + r - i, y + i, w - 2 * (r - i), 1],
      [x + r - i, y + h - 1 - i, w - 2 * (r - i), 1],
    ]);
  rs(g, c, [[x, y + r, w, h - 2 * r]]);
};
/* Una casilla por unidad: verdes las que llevas, amarillas si esta al tope */
const casillas = (g, x, y, n, max) => {
  const w = max * 6 + 1,
    a = x - (w >> 1);
  rs(g, K, [[a, y, w, 7]]);
  for (let i = 0; i < max; i++) rs(g, i < n ? (n === max ? '#ffd45a' : V) : '#4a5226', [[a + 1 + i * 6, y + 1, 5, 5]]);
};
const sombra = (g, x, y, a, b, v) => {
  g.globalAlpha = v;
  eli(g, K, x, y, a, b);
  g.globalAlpha = 1;
};

const fondoManta = (W, H) =>
  fondoMapa('manta', W, H, (g) => {
    for (let i = 0; i < H / 16; i++)
      for (let j = 0; j < W / 16; j++) {
        rs(g, (i + j) % 2 ? '#2f3b1c' : '#344120', [[j * 16, i * 16, 16, 16]]);
        const n = (i * 7 + j * 13) % 11;
        if (n < 3)
          rs(g, '#465628', [
            [j * 16 + 4 + n, i * 16 + 6, 1, 3],
            [j * 16 + 6 + n, i * 16 + 5, 1, 4],
          ]);
        else if (n === 6) rs(g, '#7a5530', [[j * 16 + 9, i * 16 + 9, 2, 1]]);
      }
    const x0 = 7,
      y0 = 26,
      w = W - 14,
      h = H - 34,
      borde = (y) => [Math.round(S(y / 13) * 1.4), Math.round(S(y / 17 + 1) * 1.4)];
    for (let y = 0; y < h; y++) {
      const [a, b] = borde(y);
      rs(g, '#1a2110', [[x0 + a - 1, y0 + y + 3, w - a + b + 3, 1]]);
    }
    for (let y = 0; y < h; y++) {
      const [a, b] = borde(y),
        x = x0 + a,
        l = w - a + b;
      rs(g, K, [[x - 1, y0 + y, l + 2, 1]]);
      if (y < 1 || y > h - 2) continue;
      const franja = (y > 5 && y < 11) || (y > h - 12 && y < h - 6) || y === 13 || y === h - 14;
      rs(g, franja ? R1 : L1, [[x, y0 + y, l, 1]]);
      if (!franja && y % 6 === 3) rs(g, '#bda56c', [[x + 2, y0 + y, l - 4, 1]]);
    }
    for (let x = 0; x < w; x += 5)
      rs(g, L0, [
        [x0 + x, y0 - 3, 2, 3],
        [x0 + x + 1, y0 + h, 2, 3],
      ]);
    rs(g, '#bda56c', [
      [x0 + 58, y0 + 16, 1, h - 32],
      [x0 + 114, y0 + 16, 1, h - 32],
    ]);
  });
/* donde cae cada monton, segun los huecos de la bolsa, y como se apilan las unidades */
const SITIO_ = [
  [[91, 128]],
  [
    [52, 128],
    [131, 128],
  ],
  [
    [52, 94],
    [131, 94],
    [91, 168],
  ],
  [
    [52, 92],
    [131, 92],
    [52, 162],
    [131, 162],
  ],
  [
    [36, 90],
    [91, 90],
    [146, 90],
    [58, 160],
    [125, 160],
  ],
];
const PILA_ = [
  [0, 0],
  [-13, 11],
  [13, 12],
  [0, 21],
  [-1, -11],
];
/* n: la partida. sel: que monton esta elegido. Devuelve las zonas que se tocan */
function manta(g, W, H, n, sel) {
  const N = n.plazas,
    C = n.porHueco,
    hu = n.huecos(),
    toca = [],
    b = BOLSAS[bolsaDe(n.pt)],
    junto = N > 4;
  g.drawImage(fondoManta(W, H), 0, 0);
  if (b) {
    sombra(g, W / 2, 43, 26, 5, 0.4);
    g.drawImage(cosa(b), Math.round(W / 2 - 24), 1, 48, 44);
  }
  const orden = PILA_.slice(0, C)
    .map((q, i) => i)
    .sort((a, b) => PILA_[a][1] - PILA_[b][1]);
  SITIO_[N - 1].forEach(([x, y], i) => {
    const q = hu[i],
      r = junto ? 24 : 30;
    if (!q) {
      // hueco libre: un cerco marcado en la tela, con un mas en medio
      eli(g, '#b59c60', x, y + 14, r - 1, Math.round(r * 0.72) - 1);
      for (let a = 0; a < 36; a++)
        if (a % 3)
          rs(g, '#6e5528', [[Math.round(x - 1 + Math.cos((a / 18) * PI) * r), Math.round(y + 13 + S((a / 18) * PI) * r * 0.72), 3, 2]]);
      rs(g, '#6e5528', [
        [x - 6, y + 13, 13, 3],
        [x - 1, y + 8, 3, 13],
      ]);
      casillas(g, x, y + 43, 0, C);
      return;
    }
    sombra(g, x, y + 32, junto ? 22 : 28, 6, 0.22);
    for (const u of orden)
      if (u < q[1]) g.drawImage(cosa(dibDe(q[0])), Math.round(x - 12 + PILA_[u][0] * (junto ? 0.75 : 1)), y - 1 + PILA_[u][1]);
    casillas(g, x, y + 43, q[1], C);
    toca.push([i, x - 27, y - 14, 54, 66]);
    if (sel === i) marco(g, x - 27, y - 14, 53, 66);
  });
  return toca;
}
/* Lo que aun no llevas puesto ni en la mano */
const guardados = (pt) => HACE.filter((h) => h.t < 2 && !h.fijo && pt.hecho[h.k] && !puestoYa(pt, h.k));
function equipo(g, W, H, pt, sel, t) {
  const Z = window.ZMD,
    toca = [],
    n = bolsaDe(pt);
  rs(g, '#1b200d', [[0, 0, W, H]]);
  caja(g, K, 0, 0, 76, H, 4);
  caja(g, '#2f3a17', 1, 1, 74, H - 2, 4);
  rs(g, '#3a4720', [[5, 1, 66, 2]]);
  sombra(g, 38, 82, 25, 5, 0.4);
  const antes = puesto.traje,
    alegre = pt._pose > t;
  puesto.traje = { ...pt.traje, bolsa: n };
  const bote = alegre ? Math.round(S(Math.min(1, (pt._pose - t) / 500) * PI) * 6) : 0;
  g.drawImage(Z.elYo(alegre ? 'manos2' : Z.sigue(Z.VIDA_YO, t)), 2, 14 - bote, 72, 72);
  puesto.traje = antes;
  const hueco = (k, x, y, dib, sin) => {
    caja(g, K, x - 1, y - 1, 34, 34, 3);
    caja(g, '#14180a', x, y, 32, 32, 2);
    if (k) {
      g.drawImage(cosa(dib), x + 4, y + 5);
      toca.push([k, x, y, 32, 32]);
      if (sel === k) marco(g, x, y, 32, 32);
    } else {
      g.globalAlpha = 0.25;
      g.drawImage(siluB(sin, '#cfd6a8'), x + 4, y + 5);
      g.globalAlpha = 1;
    }
  };
  const lleva = (k) => (puestoYa(pt, k) ? k : null);
  hueco(pt.mano || null, 4, 100, 'o_' + pt.mano, 'o_hacha');
  hueco(n ? BOLSAS[n].slice(2) : null, 40, 100, BOLSAS[n], 'o_zurron');
  [
    ['botas', 4, 142],
    ['guantes', 40, 142],
    ['chubasquero', 4, 184],
    ['gorra', 40, 184],
  ].forEach(([k, x, y]) => hueco(lleva(k), x, y, 'o_' + k, 'o_' + k));
  const L = guardados(pt),
    cols = L.length > 8 ? 3 : 2,
    filas = cols > 2 ? 5 : 4,
    w = Math.floor(98 / cols),
    h = Math.floor((H + 2) / filas);
  for (let i = 0; i < cols * filas; i++) {
    const x = 84 + (i % cols) * (w + 1),
      y = 1 + Math.floor(i / cols) * h,
      k = L[i]?.k,
      a = w - 1,
      b = h - 3;
    caja(g, K, x, y, a, b, 3);
    caja(g, k ? '#2f3a17' : '#20260f', x + 1, y + 1, a - 2, b - 2, 3);
    if (!k) continue;
    g.drawImage(cosa('o_' + k), x + ((a - 24) >> 1), y + ((b - 22) >> 1));
    toca.push([k, x, y, a, b]);
    if (sel === k) marco(g, x + 1, y + 1, a - 2, b - 2);
  }
  return toca;
}

export { NOMBRE, PRENDA, equipo, manta, puestoYa };
