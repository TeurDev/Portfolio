// Todo lo que se dibuja: plantas, coches, escondites, muros, ventanas, minas y la animacion de recoger.
import { DIB, K, M1, M2, M3, O0, O1, O2, O3, PI, S, T, V1, V2, brillo, filas, lienzo, mez, p, rs, tope, tronco1 } from './base.js';
import { zona } from './nivel-prueba.js';

const CRISTAL = [
  [10, 28, 2, 2],
  [15, 30, 3, 1],
  [20, 28, 2, 1],
  [12, 33, 1, 2],
  [18, 34, 2, 2],
  [22, 32, 1, 1],
];
function enterrada(g, e, x, y, t, cerca = 0) {
  // cerca: 0 lejos, 1 pegado
  const luz = (t / [1000, 860, 700, 540, 400][Math.min(4, Math.floor(cerca * 5))]) % 1 < 0.45,
    q = (L) => L.forEach(([c, a, b, w, h]) => p(g, c, x + a, y + b, w, h));
  const b1 = tierra.gama?.[3] || '#4d4a20',
    b2 = tierra.gama?.[4] || '#5a4c26',
    [a1, a2, a3] = tierra.gama || ['#7a5530', '#5b3f22', '#3a2a16'];
  if (e === 3)
    q([
      [b1, 4, 9, 9, 3],
      [b1, 6, 8, 5, 5],
      [b2, 5, 10, 3, 1],
      [b2, 9, 11, 2, 1],
      [K, 7, 3, 3, 7],
      ['#b9bda6', 8, 4, 1, 6],
      [luz ? '#ff5a3c' : '#7d2a20', 8, 3, 1, 1],
    ]);
  if (e === 3 && luz) {
    brillo(g, x + 8, y + 3, 1 + cerca * 3.6, 0.1 + cerca * 0.2);
    p(g, cerca > 0.6 ? '#ffb27a' : '#ff5a3c', x + 8, y + 3, 1, 1);
  }
  if (e === 4)
    q([
      [b1, 0, 5, 7, 5],
      [b1, 8, 3, 7, 5],
      [b1, 5, 11, 9, 4],
      [a2, 1, 6, 5, 3],
      [a2, 9, 4, 5, 3],
      [a2, 6, 12, 7, 2],
      [a1, 1, 6, 2, 1],
      [a1, 9, 4, 3, 1],
      [a1, 7, 12, 2, 1],
      [a3, 3, 8, 3, 1],
      [a3, 11, 6, 3, 1],
      [a3, 9, 13, 4, 1],
      [a2, -3, 11, 2, 2],
      [a3, -2, 12, 1, 1],
      [a2, 17, 9, 2, 2],
      [a2, 4, 1, 2, 1],
      [a2, 16, 14, 2, 1],
      [a2, 1, 15, 2, 1],
      [b1, 6, 8, 3, 2],
    ]);
  if (e === 5)
    q([
      [b1, 3, 6, 5, 2],
      [b1, 9, 5, 4, 2],
      [b1, 5, 9, 7, 2],
      [b1, 4, 12, 4, 1],
      [a2, 3, 6, 4, 1],
      [a2, 10, 5, 3, 1],
      [a2, 6, 9, 5, 1],
      [a2, 11, 11, 2, 1],
      [a2, 4, 12, 3, 1],
      [a3, 6, 10, 5, 1],
      [a3, 4, 7, 2, 1],
      [a1, 4, 6, 1, 1],
      [a1, 8, 9, 1, 1],
    ]);
  if ((e === 4 || e === 5) && luz) {
    const m = e === 4 ? 0.16 + cerca * 0.5 : cerca * 0.42;
    if (m > 0.08) {
      brillo(g, x + 8, y + 9, 2 + m * 4, m * 0.32);
      g.globalAlpha = Math.min(1, m + 0.15);
      q(
        e === 4
          ? [
              ['#ff5a3c', 6, 9, 5, 1],
              ['#ffb27a', 8, 8, 2, 1],
              ['#ff5a3c', 8, 10, 1, 1],
              ['#d8261c', 4, 10, 2, 1],
              ['#d8261c', 11, 8, 2, 1],
            ]
          : [
              ['#ff5a3c', 7, 8, 3, 1],
              ['#d8261c', 9, 11, 2, 1],
            ],
      );
      g.globalAlpha = 1;
    }
  }
  if (e === 6) {
    q([
      ['#435219', 4, 6, 8, 6],
      ['#435219', 6, 5, 4, 8],
      ['#3a4716', 5, 9, 2, 1],
      ['#3a4716', 9, 7, 2, 1],
    ]);
    const f = (t + x * 97 + y * 41) % 4200;
    if (f < 260) {
      p(g, '#f6ffd0', x + 8, y + 8, 1, 1);
      if (f > 70 && f < 190)
        for (const [a, b] of [
          [7, 8],
          [9, 8],
          [8, 7],
          [8, 9],
        ])
          p(g, '#d7e29a', x + a, y + b, 1, 1);
    }
  }
}
/* Muros: la mascara se calcula para todo el mapa de una vez, asi no hay juntas entre casillas */
const cualV = (i, j) => (i * 3 + j) % 5;
function vidrio(g, c, n, X, Y, A) {
  // encima del hueco: 10 x 8 pixeles, ya se ve lo de detras
  if (c === 'V') {
    p(g, '#5b82b838', X, Y, 10, 8);
    rs(g, '#c6f7ffcc', [
      [X + 1, Y + 4, 1, 2],
      [X + 2, Y + 2, 1, 2],
      [X + 3, Y + 1, 1, 1],
      [X + 7, Y + 4, 1, 2],
      [X + 8, Y + 2, 1, 2],
    ]);
    p(g, A.marco, X + 5, Y, 1, 8);
    p(g, A.marco, X, Y + 4, 10, 1);
    return;
  }
  const v = '#a9c6e8',
    V = '#e8fbff';
  if (n === 0) {
    rs(g, v, [
      [X, Y + 6, 3, 2],
      [X, Y + 4, 1, 2],
      [X + 4, Y + 7, 2, 1],
      [X + 7, Y + 5, 3, 3],
      [X + 9, Y + 3, 1, 2],
    ]);
    rs(g, V, [
      [X, Y + 4, 1, 1],
      [X + 1, Y + 6, 1, 1],
      [X + 9, Y + 3, 1, 1],
      [X + 7, Y + 5, 1, 1],
    ]);
  }
  if (n === 1) {
    rs(g, '#5b82b838', [[X, Y, 10, 8]]);
    rs(g, '#0c0f08', [
      [X + 4, Y + 2, 3, 3],
      [X + 3, Y + 3, 5, 1],
      [X + 5, Y + 1, 1, 5],
    ]);
    rs(g, V, [
      [X + 3, Y + 1, 1, 1],
      [X + 2, Y, 1, 1],
      [X + 7, Y + 1, 1, 1],
      [X + 8, Y, 1, 1],
      [X + 2, Y + 4, 1, 1],
      [X + 1, Y + 5, 1, 1],
      [X, Y + 6, 1, 1],
      [X + 7, Y + 5, 1, 1],
      [X + 8, Y + 6, 1, 1],
      [X + 9, Y + 7, 1, 1],
      [X + 5, Y + 6, 1, 2],
    ]);
  }
  if (n === 2) {
    rs(g, '#5b82b848', [[X, Y, 5, 8]]);
    rs(g, V, [
      [X + 1, Y + 3, 1, 2],
      [X + 2, Y + 1, 1, 2],
      [X + 4, Y, 1, 2],
      [X + 3, Y + 5, 1, 2],
    ]);
    p(g, A.marco, X + 5, Y, 1, 8);
    rs(g, v, [
      [X + 6, Y + 7, 4, 1],
      [X + 9, Y + 5, 1, 2],
      [X + 6, Y, 2, 1],
    ]);
  }
  if (n === 3) {
    rs(g, '#9c2b2e', [
      [X, Y, 10, 1],
      [X, Y + 1, 3, 5],
      [X + 1, Y + 6, 1, 1],
      [X + 8, Y + 1, 2, 3],
      [X + 9, Y + 4, 1, 2],
    ]);
    rs(g, '#e2504a', [
      [X, Y + 1, 1, 4],
      [X + 8, Y + 1, 1, 2],
    ]);
    rs(g, v, [
      [X + 4, Y + 7, 2, 1],
      [X + 7, Y + 6, 3, 2],
    ]);
    rs(g, V, [[X + 7, Y + 6, 1, 1]]);
  }
  if (n === 4) {
    rs(g, v, [
      [X, Y, 3, 2],
      [X, Y + 2, 1, 2],
      [X + 7, Y, 3, 1],
      [X + 9, Y + 1, 1, 2],
      [X + 2, Y + 7, 5, 1],
      [X + 3, Y + 6, 2, 1],
    ]);
    rs(g, V, [
      [X + 2, Y + 1, 1, 1],
      [X + 3, Y + 6, 1, 1],
      [X + 9, Y + 2, 1, 1],
    ]);
  }
}
const PARED = {
  1: {
    tapa: ['#c98f6b', '#a86a4c'],
    pinta: (x, y) => {
      const f = Math.floor((y + 400) / 4),
        q = (y + 400) % 4,
        d = (x + (f % 2) * 4 + 800) % 8;
      return q === 3 || d === 7 ? '#5f2f29' : q === 0 ? '#b0604a' : '#94493a';
    },
    marco: '#efe6c6',
  },
  2: {
    tapa: ['#d9a566', '#a47743'],
    pinta: (x, y) => {
      const q = (y + 400) % 5,
        f = Math.floor((y + 400) / 5),
        d = (x + f * 13 + 800) % 30;
      return q === 4 ? M3 : d === 0 ? M3 : q === 0 ? M1 : M2;
    },
    marco: '#ffd08a',
  },
  3: {
    tapa: ['#d8dbc6', '#a9ad94'],
    pinta: (x, y) => {
      const f = Math.floor((y + 400) / 7),
        q = (y + 400) % 7,
        d = (x + (f % 2) * 7 + 700) % 14;
      return q === 6 || d === 13 ? '#565a49' : q === 0 ? '#a9ad94' : '#7d826c';
    },
    marco: '#565a49',
    hiedra: 1,
  },
};
const TAPA = 5;
const FRENTE = 14;
function muros(m, k) {
  // devuelve un lienzo por fila, para que lo que esta delante tape
  const H = m.length,
    W = m[0].length,
    w = W * T,
    h = H * T + 16,
    mat = (i, j) => PARED[zona(k, i, j)],
    es = (i, j) => '#Vv'.includes(m[i]?.[j] ?? '.'),
    Q = new Uint8Array(w * h),
    fil = new Uint8Array(w * h);
  const mar = (x, y, v, i) => {
    if (x >= 0 && x < w && y + 10 >= 0 && y + 10 < h) {
      Q[(y + 10) * w + x] = v;
      fil[(y + 10) * w + x] = i + 1;
    }
  };
  for (let i = 0; i < H; i++)
    for (let j = 0; j < W; j++)
      if (es(i, j)) {
        const X = j * T,
          Y = i * T,
          a = es(i, j - 1),
          b = es(i, j + 1),
          c = es(i + 1, j);
        for (let x = 0; x < T; x++) {
          const med = (x > 3 && x < 12) || m[i][j] !== '#';
          if (!med && !(x < 4 ? a : b)) continue;
          for (let y = -TAPA; y < 0; y++) mar(X + x, Y + y, 1, i);
          for (let y = 0; y < (x > 3 && x < 12 && c ? T - TAPA : FRENTE); y++) mar(X + x, Y + y, x > 3 && x < 12 && c ? 1 : 2, i);
        }
      }
  const L = m.map(() => lienzo(w + 2, 40)),
    v = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : Q[y * w + x]);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const q = v(x, y);
      if (!q) {
        const i = Math.max(fil[y * w + x - 1] || 0, fil[y * w + x + 1] || 0, fil[(y - 1) * w + x] || 0, fil[(y + 1) * w + x] || 0);
        if (i && (v(x - 1, y) || v(x + 1, y) || v(x, y - 1) || v(x, y + 1)))
          p(L[i - 1].getContext('2d'), K, x + 1, y - 10 - (i - 1) * T + 12);
        continue;
      }
      const i = fil[y * w + x] - 1,
        g = L[i].getContext('2d'),
        Y = y - 10 - i * T + 12,
        A = mat(i, Math.floor(x / T));
      p(
        g,
        q === 1 ? (v(x, y - 1) !== 1 || v(x - 1, y) !== 1 ? A.tapa[0] : A.tapa[1]) : v(x, y - 1) === 1 ? '#00000000' : A.pinta(x, y),
        x + 1,
        Y,
      );
      if (q === 2 && v(x, y - 1) === 1) p(g, K, x + 1, Y);
    }
  m.forEach((f, i) =>
    [...f].forEach((c, j) => {
      const g = L[i].getContext('2d'),
        X = j * T + 1,
        Y = 12,
        A = mat(i, j);
      if (c === 'V' || c === 'v') {
        p(g, K, X + 1, Y, 14, 12);
        p(g, A.marco, X + 2, Y + 1, 12, 10);
        g.clearRect(X + 3, Y + 2, 10, 8);
        p(g, A.marco, X + 1, Y + 10, 14, 1);
      } else if (A.hiedra && c === '#' && !es(i + 1, j) && (i * 7 + j * 5) % 3 === 0)
        (rs(g, V2, [
          [X + 5, Y - 3, 5, 3],
          [X + 6, Y, 3, 5],
          [X + 8, Y + 4, 2, 4],
        ]),
          rs(g, V1, [
            [X + 5, Y - 3, 2, 1],
            [X + 6, Y + 2, 1, 1],
          ]));
    }),
  );
  return L;
}
/* Avisos, sin recuadro. v: 1 te busca, 2 te ve */
function sello(g, L, x, y, col) {
  const P = new Set(),
    f = [];
  L.forEach((l, b) =>
    [...l].forEach((c, a) => {
      if (c !== '.') {
        P.add(a + ',' + b);
        f.push([a, b, c]);
      }
    }),
  );
  f.forEach(([a, b]) => {
    for (const [i, j] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ])
      if (!P.has(a + i + ',' + (b + j))) p(g, K, x + a + i, y + b + j);
  });
  f.forEach(([a, b, c]) => p(g, col[c] || c, x + a, y + b));
}
function aviso(g, v, x, y, t, desde) {
  const f = Math.floor(t / 150),
    sube = tope((t - desde) / 160),
    Y = Math.round(y - (1 - (1 - sube) ** 2) * 4 + 4);
  return v === 2
    ? sello(g, ['..#####..', '.#wwwww#.', '#wwrrrww#', '#wwrkrww#', '.#wrrrw#.', '..#####..'], x - 4, Y - 7 - (f % 2), {
        '#': '#ff5a3c',
        w: '#fff6d8',
        r: '#d8261c',
        k: K,
      })
    : sello(g, ['..#####..', '#########', f % 12 < 6 ? '#wrrwwww#' : '#wwwwrrw#', '.#wwwww#.', '..#####..'], x - 4, Y - 6, {
        '#': '#ffd45a',
        w: '#fff6d8',
        r: '#7a5530',
      });
}
const URB = [1, 3, 4, 2, 6, 9, 12, 10];
const vario = (L, i, j) => L[(i * 7 + j * 13 + ((i * j) % 5)) % L.length];
const SECOS = ['arbol3', 'seco2', 'seco4', 'seco5', 'seco3', 'seco7', 'seco6', 'seco8'];
const cual_ = (c, i, j) =>
  c === 'T' ? vario(SECOS, i, j) : c === 's' ? 'mata' + vario([1, 5, 3, 2, 4, 6], i, j) : 'coche' + vario([3, 4, 5], i, j);
/* Recoger. ct: milisegundos desde que empieza (dura 1150). El ruido suena al terminar */
const muneco = (Z, g, pose, x, y, F, ax = 1, ay = 1, giro = 0) => {
  g.save();
  g.translate(Math.round(x), Math.round(y));
  g.rotate(giro);
  g.scale(F * ax, ay);
  g.drawImage(Z.elYo(pose), -9, -17);
  g.restore();
};
const lena = (g, x, y) => {
  p(g, K, x - 6, y - 3, 13, 6);
  tronco1(g, x - 5, y - 2);
};
const polvo = (g, x, y, q, n = 6) => {
  if (q <= 0 || q >= 1) return;
  for (let i = 0; i < n; i++) {
    const a = ((i / (n - 1)) * 2 - 1) * (6 + q * 11),
      r = q < 0.5 ? 3 : 2;
    p(g, i % 2 ? '#d9cfa0' : '#a59a6c', x + a, y - S((i + 1) * 1.7) * 2 - q * 5, r, r);
  }
};
const tono = {};
const tonos = (Z) =>
  (tono[Z.actual()] ??= (() => {
    const g = Z.elYo('manos1').getContext('2d'),
      c = (x, y) => {
        const [r, v, b] = g.getImageData(x, y, 1, 1).data;
        return `rgb(${r},${v},${b})`;
      };
    return [c(7, 7), c(6, 10)];
  })());
const recoge = {
  rebusca(Z, g, X, Y, ct, F, t) {
    // rebusca entre las hojas con las dos manos, lo encuentra y lo saca
    const [mano, manga] = tonos(Z),
      monton = (h, d) => {
        filas(
          g,
          K,
          X,
          Y - h,
          Array.from({ length: h + 2 }, (_, i) => 6 + Math.min(4, i + 1) + d),
        );
        filas(
          g,
          '#6d5530',
          X,
          Y - h + 1,
          Array.from({ length: h }, (_, i) => 5 + Math.min(4, i + 1) + d),
        );
        rs(g, O1, [
          [X - 6, Y - h + 2, 3, 1],
          [X + 2, Y - h + 1, 3, 1],
        ]);
        rs(g, O2, [
          [X - 2, Y - 1, 4, 1],
          [X + 5, Y - 1, 3, 1],
        ]);
      },
      m = (x, y) => {
        p(g, K, x - 2, y - 2, 5, 5);
        p(g, mano, x - 1, y - 1, 3, 3);
      };
    if (ct < 1000) {
      const b = tope(ct / 160),
        f = Math.floor(ct / 85),
        h = ct > 850,
        z = h ? 0 : f % 2 ? 1 : -1;
      muneco(Z, g, h ? 'ojos' : f % 6 < 3 ? 'baja' : 'base', X + (h ? 0 : z), Y - 2, F, 1 + 0.06 * b, 1 - 0.14 * b);
      monton(4, h ? 1 : f % 2);
      if (ct > 160) {
        m(X - 4 - (z > 0 ? 2 : 0), Y - 4 + (z > 0 ? 2 : -1));
        m(X + 4 + (z < 0 ? 2 : 0), Y - 4 + (z < 0 ? 2 : -1));
        if (!h)
          for (let i = 0; i < 6; i++) {
            const e = (ct / 340 + i * 0.29) % 1,
              l = i % 2 ? 1 : -1;
            p(g, i % 3 ? O1 : '#7a5530', X + l * (4 + e * 12), Y - 5 - S(e * PI) * (8 + i) + e * 4, 2, i % 3 ? 1 : 2);
          }
      }
      return;
    }
    const q = tope((ct - 1000) / 180),
      e = 1 - (1 - q) ** 2,
      bote = q >= 1 ? S(tope((ct - 1180) / 160) * PI) * 1.5 : 0,
      oy = Math.round(mez(Y - 4, Y - 21, e) + bote);
    monton(3, 1);
    muneco(Z, g, q < 1 ? 'ojos' : 'base', X, Y - 2 - S(q * PI) * 2, F, 1 - 0.04 * S(q * PI), 1 + 0.08 * S(q * PI));
    for (const l of [-1, 1]) {
      const x = X + l * 5;
      p(g, K, x - 2, oy + 3, 4, Math.max(3, Y - 8 - oy));
      p(g, manga, x - 1, oy + 4, 2, Math.max(1, Y - 10 - oy));
    }
    lena(g, X, oy);
    for (const l of [-1, 1]) {
      p(g, K, X + l * 5 - 2, oy + 1, 4, 4);
      p(g, mano, X + l * 5 - 1, oy + 2, 2, 2);
    }
    if (q >= 1)
      for (const [a, b] of [
        [-11, -2],
        [11, -3],
        [0, -9],
      ]) {
        const f = Math.floor(t / 110) % 2;
        rs(g, '#fff3a0', [
          [X + a, oy + b, 1, 1 + f],
          [X + a - f, oy + b + f, 1 + f * 2, 1],
        ]);
      }
  },
  tiron(Z, g, X, Y, ct, F) {
    // el tiron: dos intentos, sale de golpe y se cae de culo
    const s = ct < 260 ? tramo2(ct, 0, 260) : ct < 520 ? tramo2(ct, 260, 520) : 0,
      tira = S(s * PI);
    if (ct < 700) {
      const q = ct < 520 ? tira : 1 + tope((ct - 520) / 180) * 0.5;
      lena(g, X + 7 * F - q * 2 * F, Y - 2 - q * 2);
      muneco(Z, g, 'manos2', X - 3 * F - q * 2 * F, Y, F, 1, 1 - 0.06 * q, -0.22 * q * F);
      polvo(g, X + 8 * F, Y, (ct % 260) / 260, 4);
      return;
    }
    const q = tope((ct - 700) / 200),
      sube = S(q * PI) * 7;
    muneco(
      Z,
      g,
      q < 1 ? 'susto1' : 'ojos',
      X - (3 + q * 3) * F,
      Y - sube + (q >= 1 ? 2 : 0),
      F,
      q >= 1 ? 1.12 : 1,
      q >= 1 ? 0.84 : 1.05,
      q < 1 ? -0.35 * F : 0,
    );
    lena(g, X - (4 - q * 1) * F, Y - 16 - S(tope((ct - 700) / 330) * PI) * 13 + tope((ct - 860) / 170) * 7);
    polvo(g, X - 6 * F, Y, tope((ct - 900) / 250), 7);
  },
  hombro(Z, g, X, Y, ct, F) {
    // al hombro: se agacha, coge aire y se la echa encima
    if (ct < 380) {
      const q = tope(ct / 200);
      lena(g, X + 6 * F, Y - 2);
      muneco(Z, g, 'manos2', X, Y, F, 1 + 0.1 * q, 1 - 0.16 * q);
      return;
    }
    const q = tope((ct - 380) / 260),
      e = 1 - (1 - q) ** 2,
      cae = ct > 640 && ct < 780;
    muneco(Z, g, q < 1 ? 'gorro2' : cae ? 'ojos' : 'gorro1', X, Y, F, cae ? 1.1 : 1 - 0.05 * S(q * PI), cae ? 0.86 : 1 + 0.12 * S(q * PI));
    g.save();
    g.translate(Math.round(mez(X + 6 * F, X + 5 * F, e)), Math.round(mez(Y - 3, Y - 10 + (cae ? 2 : 0), e) - S(q * PI) * 10));
    g.rotate((mez(0, -0.35, e) - S(q * PI) * 0.8) * F);
    lena(g, 0, 0);
    g.restore();
    polvo(g, X, Y, tope((ct - 640) / 300), 6);
  },
};
const tramo2 = (t, a, b) => tope((t - a) / (b - a));
/* El borde: el mundo sigue mas alla del mapa y se pierde en la oscuridad.
   d: pixeles desde la zona de juego. 2 bosque 3 niebla 4 maizal 5 zarzas 6 barranco 7 pantano 8 carretera 9 escombros 10 valla vencida 11 mezcla */
const MZ = { seco: ['#7d6d28', '#a8923a'], verde: ['#5a6a2a', '#7a8f3a'], viejo: ['#5f5226', '#7d6d28'] };
function milpa(g, tono, alto, hojas, maz, x = 15) {
  // una cana recta, hojas en arco y mazorca pegada
  const [o, c] = MZ[tono],
    y0 = 39 - alto;
  for (const [y, d, l] of hojas)
    for (let i = 0; i < l; i++) {
      const u = i / l,
        Y = Math.round(39 - y - S(u * PI * 0.72) * l * 0.55 + u * u * l * 0.5),
        X = d > 0 ? x + 2 + i : x - 1 - i;
      p(g, o, X, Y, 1, u < 0.7 ? 3 : 2);
      p(g, c, X, Y);
    }
  p(g, o, x, y0, 2, alto);
  p(g, c, x, y0, 1, alto);
  p(g, '#8a7a2c', x - 1, y0 - 4, 1, 4);
  p(g, '#8a7a2c', x + 1, y0 - 5, 1, 5);
  p(g, '#8a7a2c', x + 3, y0 - 3, 1, 3);
  for (const [y, d] of maz) {
    const X = d > 0 ? x + 2 : x - 4;
    p(g, o, X, 39 - y, 4, 8);
    p(g, '#d9992f', X, 37 - y, 3, 7);
    p(g, '#ffd08a', X, 37 - y, 1, 5);
  }
}
Object.assign(DIB, {
  maiz1: (g) =>
    milpa(
      g,
      'seco',
      28,
      [
        [9, 1, 9],
        [16, -1, 9],
        [23, 1, 7],
      ],
      [[17, 1]],
    ),
  maiz2: (g) =>
    milpa(
      g,
      'verde',
      29,
      [
        [8, -1, 9],
        [15, 1, 10],
        [23, -1, 7],
      ],
      [[16, -1]],
    ),
  maiz3: (g) =>
    milpa(
      g,
      'seco',
      27,
      [
        [8, -1, 8],
        [14, 1, 9],
        [21, -1, 8],
      ],
      [
        [18, 1],
        [13, -1],
      ],
    ),
  maiz4: (g) =>
    milpa(
      g,
      'viejo',
      30,
      [
        [12, 1, 8],
        [22, -1, 7],
      ],
      [],
    ),
  maiz5: (g) =>
    milpa(
      g,
      'verde',
      22,
      [
        [7, 1, 8],
        [14, -1, 8],
      ],
      [],
    ),
  maiz6: (g) => {
    rs(g, '#7d6d28', [
      [15, 23, 2, 16],
      [17, 22, 4, 2],
      [20, 24, 2, 3],
      [21, 27, 2, 5],
    ]);
    rs(g, '#a8923a', [
      [15, 23, 1, 15],
      [16, 22, 4, 1],
      [20, 24, 1, 3],
    ]);
    rs(g, '#8a7a2c', [
      [20, 32, 1, 4],
      [22, 32, 1, 5],
      [24, 31, 1, 3],
    ]);
    for (let i = 0; i < 8; i++) {
      const Y = Math.round(32 - S((i / 8) * PI * 0.72) * 5 + i * i * 0.06);
      p(g, '#7d6d28', 14 - i, Y, 1, i < 6 ? 3 : 2);
      p(g, '#a8923a', 14 - i, Y);
    }
  },
});
const cocheV = (g, [c, l, o], ex = '') => {
  // coche visto desde detras y arriba
  rs(g, '#1a1d12', [
    [13, 11, 3, 6],
    [32, 11, 3, 6],
    [13, 30, 4, 9],
    [31, 30, 4, 9],
  ]);
  rs(g, c, [[15, 5, 18, 31]]);
  rs(g, l, [
    [15, 5, 18, 1],
    [15, 5, 1, 28],
    [17, 16, 14, 1],
  ]);
  rs(g, o, [
    [32, 6, 1, 29],
    [18, 7, 1, 5],
    [29, 7, 1, 5],
    [15, 30, 18, 1],
    [15, 35, 18, 2],
  ]);
  rs(g, '#1a1d12', [
    [17, 11, 14, 5],
    [17, 26, 14, 4],
  ]);
  rs(g, '#8fb0dd', [
    [18, 12, 3, 1],
    [18, 13, 1, 2],
    [27, 27, 3, 1],
  ]);
  rs(g, l, [[17, 17, 14, 2]]);
  rs(g, o, [[17, 25, 14, 1]]);
  rs(g, '#a03228', [
    [16, 32, 4, 2],
    [28, 32, 4, 2],
  ]);
  rs(g, '#b9bda6', [[22, 32, 4, 2]]);
  rs(g, l, [
    [13, 14, 2, 2],
    [33, 14, 2, 2],
  ]);
  if (ex.includes('m')) {
    rs(g, V2, [
      [15, 5, 7, 4],
      [15, 9, 3, 6],
      [28, 20, 5, 6],
    ]);
    rs(g, V1, [
      [16, 5, 3, 1],
      [29, 20, 2, 1],
    ]);
  }
  if (ex.includes('o'))
    rs(g, '#9a4d17', [
      [24, 19, 4, 3],
      [16, 27, 2, 4],
    ]);
  if (ex.includes('r'))
    rs(g, '#c6f7ff', [
      [23, 12, 1, 3],
      [22, 13, 4, 1],
      [21, 27, 1, 2],
    ]);
  if (ex.includes('a')) {
    rs(g, '#c23b30', [[17, 21, 14, 2]]);
    rs(g, '#4a5f9a', [[19, 18, 4, 2]]);
    rs(g, '#e2504a', [[25, 18, 4, 2]]);
  }
};
Object.assign(DIB, {
  cocheV1: (g) => cocheV(g, ['#7d826c', '#a9ad94', '#565a49'], 'mo'),
  cocheV2: (g) => cocheV(g, ['#8a5a3a', '#b0784c', '#5b3a28'], 'r'),
  cocheV3: (g) => cocheV(g, ['#4b6a72', '#7f9ea3', '#33494f'], 'or'),
  cocheV4: (g) => cocheV(g, ['#94493a', '#b0604a', '#5f2f29'], 'm'),
  cocheV5: (g) => cocheV(g, ['#a9ad94', '#d3d6c2', '#7d826c'], 'a'),
  cocheH1: (g) => {
    rs(g, '#1a1d12', [
      [9, 33, 6, 5],
      [32, 33, 6, 5],
    ]);
    rs(g, '#94493a', [
      [5, 26, 38, 9],
      [12, 19, 21, 8],
    ]);
    rs(g, '#b0604a', [
      [5, 26, 38, 1],
      [12, 19, 21, 2],
    ]);
    rs(g, '#5f2f29', [
      [5, 33, 38, 2],
      [22, 27, 1, 6],
      [33, 27, 1, 5],
    ]);
    rs(g, '#1a1d12', [
      [14, 22, 7, 4],
      [23, 22, 8, 4],
    ]);
    rs(g, '#8fb0dd', [
      [14, 22, 2, 1],
      [28, 24, 2, 2],
    ]);
    rs(g, '#ffd08a', [[41, 28, 2, 2]]);
    rs(g, '#9a4d17', [[8, 29, 4, 2]]);
  },
  cocheH2: (g) => {
    rs(g, '#1a1d12', [
      [8, 33, 6, 5],
      [33, 33, 6, 5],
    ]);
    rs(g, '#a9ad94', [
      [4, 16, 28, 19],
      [32, 23, 12, 12],
    ]);
    rs(g, '#d3d6c2', [
      [4, 16, 28, 2],
      [32, 23, 12, 1],
    ]);
    rs(g, '#7d826c', [
      [4, 33, 40, 2],
      [31, 18, 1, 15],
      [18, 18, 1, 15],
    ]);
    rs(g, '#c23b30', [
      [4, 27, 40, 2],
      [9, 20, 2, 6],
      [7, 22, 6, 2],
    ]);
    rs(g, '#1a1d12', [[33, 25, 7, 5]]);
    rs(g, '#8fb0dd', [[34, 25, 2, 1]]);
    rs(g, '#4a5f9a', [[24, 14, 4, 2]]);
    rs(g, '#e2504a', [[20, 14, 4, 2]]);
    rs(g, V2, [
      [4, 30, 4, 6],
      [20, 31, 6, 4],
    ]);
  },
  volcado: (g) => {
    rs(g, '#33494f', [[7, 27, 34, 9]]);
    rs(g, '#4b6a72', [
      [7, 34, 34, 4],
      [13, 36, 20, 3],
    ]);
    rs(g, '#2a2e22', [[9, 24, 30, 5]]);
    rs(g, '#565a49', [
      [9, 24, 30, 1],
      [22, 25, 2, 4],
      [14, 26, 18, 1],
    ]);
    for (const x of [10, 31]) {
      rs(g, '#1a1d12', [[x, 17, 7, 8]]);
      rs(g, '#7d826c', [[x + 2, 20, 3, 3]]);
    }
    rs(g, '#1a1d12', [
      [15, 35, 7, 3],
      [25, 35, 7, 3],
    ]);
    rs(g, '#9a4d17', [[26, 29, 5, 2]]);
  },
  bus: (g) => {
    rs(g, '#1a1d12', [
      [8, 33, 7, 6],
      [33, 33, 7, 6],
    ]);
    rs(g, '#b08a35', [[2, 13, 44, 22]]);
    rs(g, '#d1ab4f', [[2, 13, 44, 2]]);
    rs(g, '#7d6126', [
      [2, 27, 44, 1],
      [2, 33, 44, 2],
      [45, 14, 1, 20],
    ]);
    for (let i = 0; i < 6; i++) {
      rs(g, '#1a1d12', [[4 + i * 6, 17, 5, 6]]);
      rs(g, i % 2 ? '#8fb0dd' : '#33494f', [[4 + i * 6, 17, 2, 1]]);
    }
    rs(g, '#1a1d12', [[40, 17, 5, 13]]);
    rs(g, '#4e3019', [[16, 18, 6, 2]]);
    rs(g, '#a47743', [[16, 18, 6, 1]]);
    rs(g, V2, [
      [2, 13, 6, 3],
      [2, 16, 3, 10],
      [26, 12, 8, 2],
    ]);
    rs(g, V1, [[2, 13, 3, 1]]);
    rs(g, '#9a4d17', [[22, 29, 7, 3]]);
  },
  cono: (g) => {
    rs(g, '#c9702f', [
      [12, 36, 9, 3],
      [14, 31, 5, 5],
      [15, 27, 3, 4],
    ]);
    rs(g, '#e8965a', [
      [14, 31, 1, 5],
      [15, 27, 1, 4],
    ]);
    rs(g, '#d9dcc8', [[14, 32, 5, 2]]);
  },
  senal: (g) => {
    rs(g, '#7d826c', [[15, 21, 2, 18]]);
    rs(g, '#a9ad94', [[15, 21, 1, 18]]);
    filas(g, '#c23b30', 16, 10, [1, 2, 3, 4, 5, 6, 7, 8, 8, 8]);
    filas(g, '#d9d3b4', 16, 13, [1, 2, 3, 4, 5]);
    rs(g, '#1a1d12', [
      [15, 14, 2, 3],
      [15, 18, 2, 1],
    ]);
  },
  semaforo: (g) => {
    rs(g, '#4a4e40', [
      [14, 14, 3, 25],
      [12, 36, 7, 3],
    ]);
    rs(g, '#7d826c', [[14, 14, 1, 23]]);
    rs(g, '#2a2e22', [[11, 3, 9, 17]]);
    rs(g, '#4a4e40', [[11, 3, 1, 17]]);
    rs(g, '#7d2a20', [[14, 5, 3, 3]]);
    rs(g, '#ffb03b', [[14, 10, 3, 3]]);
    rs(g, '#35503d', [[14, 15, 3, 3]]);
  },
  quitaH: (g) => {
    rs(g, '#565a49', [
      [10, 32, 3, 7],
      [35, 32, 3, 7],
    ]);
    rs(g, '#a9ad94', [[0, 27, 48, 6]]);
    rs(g, '#d3d6c2', [[0, 27, 48, 1]]);
    rs(g, '#7d826c', [
      [0, 29, 48, 1],
      [0, 32, 48, 1],
    ]);
    rs(g, '#9a4d17', [[20, 30, 4, 2]]);
  },
  quitaH2: (g) => {
    rs(g, '#565a49', [
      [10, 32, 3, 7],
      [34, 35, 3, 4],
    ]);
    rs(g, '#a9ad94', [[0, 27, 16, 6]]);
    rs(g, '#d3d6c2', [[0, 27, 16, 1]]);
    rs(g, '#7d826c', [
      [0, 29, 16, 1],
      [0, 32, 16, 1],
    ]);
    for (let i = 0; i < 16; i++) {
      const y = 28 + Math.floor(i / 2.4);
      p(g, '#a9ad94', 16 + i, y, 1, 5);
      p(g, '#d3d6c2', 16 + i, y);
    }
    rs(g, '#a9ad94', [[42, 27, 6, 6]]);
    rs(g, '#d3d6c2', [[42, 27, 6, 1]]);
  },
  hidrante: (g) => {
    rs(g, '#94493a', [
      [12, 27, 8, 12],
      [10, 30, 12, 4],
      [13, 24, 6, 3],
    ]);
    rs(g, '#c0604a', [
      [12, 27, 2, 12],
      [13, 24, 5, 1],
      [10, 30, 2, 3],
    ]);
    rs(g, '#5f2f29', [
      [18, 28, 2, 11],
      [11, 37, 10, 2],
    ]);
    rs(g, '#d9d3b4', [[15, 31, 2, 2]]);
  },
  // escondites de ciudad: hasta el pecho, como los arbustos
  esc1: (g) => {
    rs(g, '#1a1d12', [
      [7, 36, 4, 3],
      [21, 36, 4, 3],
    ]);
    rs(g, '#4b6a52', [[5, 27, 22, 10]]);
    rs(g, '#6d8f6c', [
      [5, 27, 22, 2],
      [5, 27, 2, 10],
    ]);
    rs(g, '#35503d', [
      [25, 29, 2, 8],
      [12, 30, 1, 6],
      [19, 30, 1, 6],
    ]);
    rs(g, '#565a49', [
      [6, 25, 6, 2],
      [14, 24, 4, 3],
      [20, 25, 5, 2],
    ]);
    rs(g, '#9a4d17', [[8, 33, 3, 2]]);
  },
  esc2: (g) => {
    filas(g, '#363a30', 11, 28, [2, 4, 5, 6, 6, 7, 7, 7, 7, 6, 6]);
    filas(g, '#454a3d', 21, 27, [2, 4, 5, 6, 6, 6, 6, 6, 6, 6, 6, 5]);
    filas(g, '#3f4d5c', 16, 32, [3, 5, 6, 6, 6, 5, 5]);
    rs(g, '#6b705e', [
      [8, 31, 2, 4],
      [18, 30, 2, 4],
    ]);
    rs(g, '#6a8296', [[12, 34, 2, 3]]);
    rs(g, '#a47743', [
      [10, 26, 3, 2],
      [20, 25, 3, 2],
      [15, 31, 3, 1],
    ]);
  },
  esc3: (g) => {
    rs(g, '#a47743', [
      [5, 30, 12, 9],
      [16, 28, 11, 11],
      [8, 24, 9, 7],
    ]);
    rs(g, '#c49560', [
      [5, 30, 12, 2],
      [16, 28, 11, 2],
      [8, 24, 9, 1],
    ]);
    rs(g, '#7a5530', [
      [15, 32, 2, 7],
      [25, 30, 2, 9],
      [16, 25, 1, 5],
    ]);
    rs(g, '#d9d3b4', [
      [10, 30, 2, 5],
      [21, 28, 2, 5],
    ]);
    rs(g, '#4e3019', [[18, 34, 4, 2]]);
  },
  esc4: (g) => {
    rs(g, '#7d826c', [[5, 35, 22, 4]]);
    rs(g, '#a9ad94', [[5, 35, 22, 1]]);
    rs(g, '#4d6b2c', [[6, 25, 20, 10]]);
    rs(g, '#6d8f3a', [
      [6, 25, 20, 2],
      [9, 29, 3, 1],
      [16, 28, 4, 1],
      [21, 31, 3, 1],
    ]);
    rs(g, '#35491e', [
      [24, 27, 2, 8],
      [7, 33, 18, 2],
      [12, 31, 3, 1],
      [18, 30, 2, 1],
    ]);
  },
  esc6: (g) => {
    rs(g, '#7a4a52', [[5, 26, 22, 12]]);
    rs(g, '#9a666d', [
      [5, 26, 22, 2],
      [5, 28, 4, 9],
      [23, 28, 4, 9],
    ]);
    rs(g, '#5a343b', [
      [9, 33, 14, 1],
      [16, 28, 1, 5],
      [9, 37, 14, 1],
    ]);
    rs(g, '#d9d3b4', [
      [18, 29, 4, 2],
      [11, 35, 3, 1],
    ]);
    rs(g, M3, [
      [6, 38, 2, 1],
      [24, 38, 2, 1],
    ]);
  },
  esc9: (g) => {
    rs(g, '#4b6a72', [[5, 24, 11, 15]]);
    rs(g, '#7f9ea3', [
      [5, 24, 11, 2],
      [5, 24, 2, 15],
    ]);
    rs(g, '#33494f', [
      [14, 26, 2, 13],
      [5, 30, 11, 1],
      [5, 35, 11, 1],
    ]);
    rs(g, '#94493a', [[17, 26, 10, 13]]);
    rs(g, '#c0604a', [
      [17, 26, 10, 2],
      [17, 26, 2, 13],
    ]);
    rs(g, '#5f2f29', [
      [25, 28, 2, 11],
      [17, 32, 10, 1],
      [17, 36, 10, 1],
    ]);
    rs(g, '#9a4d17', [[8, 32, 3, 2]]);
    rs(g, '#d9d3b4', [[21, 29, 3, 2]]);
  },
  esc10: (g) => {
    rs(g, '#7d826c', [
      [5, 23, 2, 16],
      [25, 23, 2, 16],
      [15, 23, 2, 16],
    ]);
    for (let y = 25; y < 37; y += 1) for (let x = 7; x < 25; x++) if ((x + y) % 3 !== 0) p(g, y < 27 ? '#e8965a' : '#c9702f', x, y);
    rs(g, '#d9dcc8', [[5, 27, 22, 1]]);
    rs(g, '#565a49', [
      [3, 37, 6, 2],
      [23, 37, 6, 2],
    ]);
  },
  esc12: (g) => {
    const ru = (x, y) => {
      rs(g, '#2a2e22', [[x, y, 12, 5]]);
      rs(g, '#4a4e40', [
        [x, y, 12, 1],
        [x + 2, y + 2, 2, 1],
        [x + 7, y + 2, 2, 1],
      ]);
    };
    ru(4, 34);
    ru(16, 34);
    ru(5, 29);
    ru(15, 29);
    ru(10, 24);
    rs(g, '#12150a', [[13, 24, 6, 2]]);
    rs(g, V2, [
      [4, 32, 3, 3],
      [24, 31, 2, 4],
    ]);
  },
});
const BIT_ESC = {
  1: ['#7d826c', '#565a49'],
  2: ['#6b705e', '#d9d3b4'],
  3: ['#c49560', '#a47743'],
  4: ['#6d8f3a', '#4d6b2c'],
  5: [O0, O1],
  6: ['#d9d3b4', '#9a666d'],
  7: ['#6f889c', '#a9ad94'],
  8: ['#c49560', M2],
  9: ['#9a4d17', '#a9ad94'],
  10: ['#c9702f', '#d9dcc8'],
  11: ['#d9d3b4', '#a9443a'],
  12: ['#4a4e40', '#7d826c'],
};
const siluMz = {};
const sombraMz = (k, a) =>
  (siluMz[k + a] ??= (() => {
    const c = lienzo(48, 40),
      g = c.getContext('2d');
    DIB[k](g);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = ['#4a4419', '#33310f', '#1f200b'][a];
    g.fillRect(0, 0, 48, 40);
    return c;
  })());
Object.assign(DIB, {
  zarza1: (g) => {
    filas(g, O3, 16, 17, [5, 8, 10, 11, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 12, 12, 12, 11]);
    rs(g, O2, [
      [7, 21, 8, 2],
      [16, 19, 7, 2],
      [5, 28, 7, 2],
      [18, 27, 8, 2],
      [11, 33, 8, 2],
    ]);
    rs(g, O1, [
      [8, 21, 3, 1],
      [17, 19, 3, 1],
      [19, 27, 3, 1],
    ]);
    for (let i = 0; i < 20; i++) {
      p(g, M3, 5 + i, 25 - S(i / 3) * 4, 2, 2);
      p(g, M3, 25 - i, 32 - S(i / 4) * 3, 2, 2);
    }
    rs(g, O0, [
      [8, 24, 1, 1],
      [14, 21, 1, 1],
      [20, 27, 1, 1],
      [11, 30, 1, 1],
      [23, 31, 1, 1],
    ]);
  },
  junco: (g) => {
    rs(g, V2, [
      [10, 18, 1, 21],
      [13, 14, 1, 25],
      [17, 16, 1, 23],
      [20, 20, 1, 19],
      [8, 26, 1, 13],
      [22, 27, 1, 12],
    ]);
    rs(g, V1, [
      [11, 24, 1, 15],
      [18, 22, 1, 17],
    ]);
    rs(g, M3, [
      [12, 12, 3, 7],
      [16, 14, 3, 7],
      [9, 17, 3, 5],
    ]);
    rs(g, M2, [
      [12, 12, 1, 6],
      [16, 14, 1, 6],
    ]);
  },
  rastrojo: (g) => {
    rs(g, '#8a7a2c', [
      [9, 33, 2, 6],
      [14, 31, 2, 8],
      [19, 34, 2, 5],
      [23, 32, 2, 7],
    ]);
    rs(g, O0, [
      [9, 33, 1, 1],
      [14, 31, 1, 1],
      [19, 34, 1, 1],
      [23, 32, 1, 1],
    ]);
  },
  calabaza: (g) => {
    filas(g, '#b5602a', 16, 30, [4, 6, 7, 7, 7, 7, 7, 6, 5]);
    rs(g, '#e08a3c', [
      [11, 31, 3, 6],
      [16, 30, 2, 8],
    ]);
    rs(g, '#7d3d1a', [
      [14, 31, 1, 7],
      [19, 31, 1, 7],
    ]);
    rs(g, V2, [[15, 27, 3, 3]]);
    rs(g, V1, [[15, 27, 1, 2]]);
  },
  espanta: (g) => {
    rs(g, M2, [
      [15, 12, 2, 27],
      [5, 17, 22, 2],
    ]);
    rs(g, M1, [
      [15, 12, 1, 27],
      [5, 17, 22, 1],
    ]);
    rs(g, '#5a5240', [
      [10, 16, 12, 12],
      [6, 16, 5, 5],
      [21, 16, 5, 5],
    ]);
    rs(g, '#7a705a', [
      [10, 16, 3, 11],
      [6, 16, 4, 1],
    ]);
    rs(g, '#3a3428', [
      [13, 28, 2, 3],
      [18, 28, 3, 2],
      [16, 20, 3, 3],
    ]);
    rs(g, O0, [
      [4, 18, 2, 4],
      [26, 18, 2, 4],
      [11, 28, 2, 2],
    ]);
    rs(g, '#c9b27a', [[11, 7, 10, 9]]);
    rs(g, '#e3cf98', [[11, 7, 3, 8]]);
    rs(g, K, [
      [13, 10, 2, 2],
      [17, 10, 2, 2],
      [13, 13, 6, 1],
    ]);
    rs(g, M3, [
      [8, 6, 16, 2],
      [12, 1, 8, 5],
    ]);
    rs(g, M2, [
      [12, 1, 2, 5],
      [8, 6, 5, 1],
    ]);
  },
  zarza2: (g) => {
    const arco = (x, an, al) => {
      for (let q = 0; q <= 30; q++) {
        const a = (q / 30) * PI,
          X = x - Math.cos(a) * an,
          Y = 38 - S(a) * al;
        p(g, M3, X, Y, 2, 2);
        p(g, M2, X, Y);
        if (q % 6 === 3) p(g, O0, X, Y - 1);
        if (q % 5 === 2) {
          p(g, O2, X - 1, Y - 2, 4, 2);
          p(g, O1, X - 1, Y - 2, 2, 1);
        }
      }
    };
    arco(13, 9, 17);
    arco(21, 7, 10);
    rs(g, O3, [[5, 36, 22, 3]]);
    rs(g, O2, [
      [7, 35, 6, 2],
      [17, 35, 7, 2],
    ]);
  },
  zarza3: (g) => {
    filas(g, O3, 16, 25, [4, 7, 9, 10, 11, 11, 11, 11, 11, 11, 11, 11, 10, 9]);
    rs(g, O2, [
      [8, 27, 6, 3],
      [16, 26, 6, 3],
      [7, 32, 5, 3],
      [15, 32, 7, 3],
    ]);
    rs(g, O1, [
      [8, 27, 3, 1],
      [16, 26, 3, 1],
      [15, 32, 3, 1],
    ]);
    for (const [x, y] of [
      [12, 30],
      [20, 30],
      [9, 35],
      [18, 36],
      [23, 33],
    ]) {
      rs(g, '#5c2342', [[x, y, 3, 3]]);
      p(g, '#a8527c', x, y);
    }
    rs(g, M3, [
      [13, 36, 1, 3],
      [22, 35, 1, 4],
    ]);
  },
  barrera: (g) => {
    rs(g, '#b9bda6', [[8, 28, 32, 7]]);
    for (let i = 0; i < 4; i++) rs(g, '#c23b30', [[9 + i * 8, 28, 4, 7]]);
    rs(g, '#7d826c', [
      [8, 34, 32, 1],
      [11, 35, 3, 4],
      [34, 35, 3, 4],
    ]);
    rs(g, '#ffb03b', [
      [10, 24, 3, 4],
      [35, 24, 3, 4],
    ]);
  },
  poste1: (g) => {
    rs(g, M2, [[14, 20, 4, 19]]);
    rs(g, M1, [[14, 20, 1, 18]]);
    rs(g, M3, [[17, 21, 1, 18]]);
  },
  poste2: (g) => {
    for (let i = 0; i < 17; i++) {
      p(g, M2, 11 + Math.floor(i / 3), 38 - i, 4, 1);
      p(g, M1, 11 + Math.floor(i / 3), 38 - i, 1, 1);
    }
  },
});
const tierra = { gama: null };

export { BIT_ESC, CRISTAL, PARED, URB, aviso, cualV, cual_, enterrada, muros, recoge, sombraMz, tierra, vario, vidrio };
