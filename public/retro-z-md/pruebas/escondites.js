// Los escondites: como son, como entras, los ojos que asoman y como sales. Y las luciernagas de los montones.
import { DIB, K, M1, M2, M3, cosa, filas, mez, p, rs, tope } from './base.js';
import { muneco } from './personaje.js';

const S = Math.sin,
  C = Math.cos,
  R = Math.round,
  PI = Math.PI;
const az = (a, b = 0) => {
  const v = S(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const O1 = '#93903f',
  O2 = '#6b6a2c',
  O3 = '#45431d',
  V0 = '#8fa04a',
  V1 = '#5f7330',
  NEG = '#1a130a';
/* los colores de las hojas sueltas del suelo del bosque, y uno rojizo para dar volumen */
const GAMA = {
  e_hojas: {
    h: [
      ['#a45d38', '#c98257', '#653518'],
      ['#a8843a', '#cda85c', '#6e5522'],
      ['#98492f', '#bc6c4a', '#5a2917'],
    ],
    m: ['#7a4527', '#925632', '#60341a', '#4a2712'],
  },
};
let G_ = null;
const HF_ = [
  ['.####..', '######.', '.####.#'],
  ['..####.', '.######', '#.####.'],
  ['...###', '..####', '.####.', '####..', '#.....'],
  ['###...', '####..', '.####.', '..####', '.....#'],
];
/* la masa de debajo: tambien es de hojas, no un hueco oscuro */
function pila(g, x, y, an) {
  const [b, c, o, f] = G_.m;
  filas(g, b, x, y, an);
  an.forEach((a, i) => {
    for (let q = -a; q < a; q++) {
      const z = az(q + 40, i + a);
      if (z > 0.82) p(g, c, x + q, y + i, 2, 1);
      else if (z < 0.13) p(g, o, x + q, y + i, 2, 1);
    }
  });
  filas(g, f, x, y + an.length - 1, [an[an.length - 1]]);
}
function hojaG(g, x, y, d, c) {
  const F = HF_[d],
    [a, l, o] = G_.h[c % 3],
    so = G_.m[3];
  F.forEach((f, i) =>
    [...f].forEach((q, j) => {
      if (q === '#') p(g, so, x + j, y + i + 1, 1, 1);
    }),
  );
  F.forEach((f, i) =>
    [...f].forEach((q, j) => {
      if (q === '#') p(g, (d < 2 ? i === 0 : f[j + (d === 2 ? -1 : 1)] !== '#') ? l : a, x + j, y + i, 1, 1);
    }),
  );
  if (d < 2) p(g, o, x + (d ? 2 : 1), y + 1, 4, 1);
  else
    F.forEach((f, i) => {
      const j = d === 2 ? 4 - i : i + 1;
      if (i && i < 4 && f[j] === '#') p(g, o, x + j, y + i, 1, 1);
    });
}
Object.assign(DIB, {
  e_acebo: (g) => {
    const an = [3, 5, 6, 8, 8, 9, 10, 10, 11, 11, 11, 11, 11, 11, 11, 10, 9];
    filas(g, '#2f471c', 16, 22, an);
    const hoja = (x, y, c, l) => {
      rs(g, c, [
        [x, y, 1, 1],
        [x + 2, y, 1, 1],
        [x + 4, y, 1, 1],
        [x, y + 1, 5, 1],
        [x + 1, y + 2, 3, 1],
      ]);
      rs(g, l, [[x + 1, y + 1, 2, 1]]);
    };
    [
      [14, 22, 1],
      [11, 25, 1],
      [17, 25, 0],
      [8, 28, 1],
      [14, 28, 1],
      [20, 28, 0],
      [6, 31, 1],
      [12, 31, 1],
      [18, 31, 0],
      [22, 32, 0],
      [9, 34, 0],
      [15, 34, 0],
      [20, 35, 0],
    ].forEach(([x, y, l]) => hoja(x, y, l ? '#6f963c' : '#4f7329', l ? '#a9c65a' : '#7da046'));
    for (const [x, y] of [
      [12, 28],
      [20, 26],
      [8, 35],
      [18, 34],
    ]) {
      rs(g, '#8f241f', [[x, y, 4, 3]]);
      rs(g, '#c9372c', [
        [x, y, 2, 2],
        [x + 2, y + 1, 2, 2],
      ]);
      rs(g, '#ff9a7d', [
        [x, y, 1, 1],
        [x + 2, y + 1, 1, 1],
      ]);
    }
  },
  e_retama: (g) => {
    filas(g, O3, 16, 29, [5, 7, 8, 9, 9, 9, 9, 9, 8, 7]);
    const v = [
      [7, -4, 9],
      [9, -3, 13],
      [11, -2, 16],
      [13, -1, 14],
      [15, 0, 19],
      [17, 1, 15],
      [19, 2, 18],
      [21, 3, 13],
      [23, 4, 10],
    ];
    for (const [x, l, h] of v)
      for (let q = 0; q < h; q++) p(g, q > h - 3 ? O1 : x % 4 === 1 ? V1 : O2, x + R(l * Math.pow(q / 16, 1.6)), 37 - q, 2, 1);
    for (const [n, [x, l, h]] of v.entries())
      for (let q = 5 + ((n * 5) % 4); q < h + 1; q += 4 + (n % 2)) {
        const X = x + R(l * Math.pow(q / 16, 1.6)) + (n & 1),
          Y = 36 - q;
        p(g, '#d9b04c', X, Y, 2, 2);
        p(g, '#f7e08a', X, Y, 1, 1);
      }
    rs(g, O3, [[9, 37, 14, 2]]);
  },
  e_hojas: (g) => {
    G_ = GAMA.e_hojas;
    pila(g, 16, 25, [3, 6, 8, 10, 11, 12, 13, 13, 13, 13, 12, 11, 10]);
    for (const [x, y, d, c] of [
      [4, 34, 0, 0],
      [9, 35, 1, 2],
      [15, 35, 0, 1],
      [21, 34, 1, 0],
      [2, 31, 2, 1],
      [7, 31, 0, 2],
      [13, 32, 1, 0],
      [19, 31, 0, 2],
      [25, 31, 3, 1],
      [5, 28, 1, 0],
      [11, 28, 2, 1],
      [16, 29, 0, 0],
      [22, 28, 1, 1],
      [8, 25, 0, 1],
      [14, 25, 3, 2],
      [19, 25, 0, 0],
      [12, 22, 1, 0],
    ])
      hojaG(g, x, y, d, c);
    G_ = null;
  },
  e_tocon: (g) => {
    const T = [M1, '#8f6538', M2, M2, '#69472a', M3, '#3d2513'];
    for (let x = 0; x < 22; x++) {
      const c = T[Math.min(6, Math.floor((x / 22) * 7))],
        y0 = 17 - R(Math.sqrt(Math.max(0, 1 - ((x - 10.5) / 11.5) ** 2)) * -2),
        h = 36 - y0 + R(Math.sqrt(Math.max(0, 1 - ((x - 10.5) / 12) ** 2)) * 2);
      p(g, c, 5 + x, y0, 1, h);
      if (x % 4 === 1)
        for (let y = y0 + 3 + ((x * 5) % 4); y < 36; y += 7) p(g, T[Math.min(6, Math.floor((x / 22) * 7) + 1)], 5 + x, y, 1, 4);
    }
    rs(g, M3, [
      [2, 35, 5, 3],
      [24, 34, 6, 4],
      [9, 37, 4, 2],
    ]);
    rs(g, M1, [[2, 35, 4, 1]]);
    rs(g, '#69472a', [[24, 34, 5, 1]]);
    filas(g, '#c99a5e', 16, 13, [6, 9, 10, 11, 10, 9, 6]);
    filas(g, '#a47743', 16, 14, [5, 7, 8, 7, 5]);
    filas(g, '#c99a5e', 16, 15, [4, 5, 4]);
    filas(g, '#e8c48a', 16, 13, [6, 0, 0]);
    rs(g, '#7a5530', [[15, 16, 3, 1]]);
    rs(g, M3, [
      [22, 14, 2, 3],
      [7, 17, 2, 1],
    ]);
    // la boca: borde claro a la izquierda, canto en sombra y el fondo negro
    filas(g, '#3d2513', 15, 22, [3, 5, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7]);
    filas(g, '#1f130a', 16, 23, [2, 4, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6]);
    filas(g, '#0c0805', 16, 25, [3, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5]);
    rs(g, '#c99a5e', [
      [9, 25, 1, 9],
      [10, 23, 1, 2],
      [12, 22, 2, 1],
    ]);
    rs(g, '#2a1b0e', [[11, 36, 10, 2]]);
    rs(g, '#46301b', [[12, 36, 5, 1]]);
    rs(g, V1, [
      [22, 18, 5, 2],
      [24, 20, 3, 3],
      [3, 33, 3, 2],
      [5, 18, 2, 3],
    ]);
    rs(g, V0, [
      [22, 18, 3, 1],
      [3, 33, 2, 1],
      [5, 18, 1, 2],
    ]);
    rs(g, '#eddcae', [
      [25, 29, 3, 1],
      [24, 30, 5, 1],
    ]);
    rs(g, '#a9443a', [[24, 28, 5, 2]]);
    rs(g, '#f3f6df', [
      [25, 28, 1, 1],
      [27, 29, 1, 1],
    ]);
    rs(g, '#c9b27a', [[26, 30, 1, 3]]);
  },
});
/* a que altura asoman los ojos en cada uno */
const ALTO = { e_hojas: 11, e_retama: 12, e_acebo: 13, mata1: 13, mata2: 13, mata6: 13, mata3: 11, mata4: 9, mata5: 10 };
const MATA = [O1, O2, O3, O1],
  HJ = {
    e_hojas: [...GAMA.e_hojas.h.map((q) => q[0]), GAMA.e_hojas.h[2][1]],
    e_retama: ['#d9b04c', '#f7e08a', V1, O2],
    e_acebo: ['#6f963c', '#4f7329', '#a9c65a', '#c9372c'],
  };
const color = (k, i) => (HJ[k] || MATA)[i % 4];
/* LOS OJOS. m: hacia donde miran; miedo: muy abiertos. Parpadean solos, a veces dos veces seguidas. capucha: asoma tambien el borde */
function ojos(g, x, y, t, { m = 0, miedo = 0, cerrados = 0, capucha = 1 } = {}) {
  x = R(x);
  y = R(y);
  const b = t % 3300,
    pes = cerrados || (!miedo && (b < 110 || (b > 230 && b < 330 && Math.floor(t / 3300) % 2)));
  if (capucha) {
    rs(g, K, [
      [x - 3, y - 5, 7, 1],
      [x - 5, y - 4, 11, 2],
      [x - 6, y - 2, 13, 5],
    ]);
    rs(g, '#8ab82a', [
      [x - 3, y - 4, 7, 1],
      [x - 4, y - 3, 9, 2],
      [x - 5, y - 1, 11, 4],
    ]);
    rs(g, '#c8f53c', [
      [x - 3, y - 4, 5, 1],
      [x - 4, y - 3, 3, 1],
      [x - 5, y - 1, 1, 2],
    ]);
    rs(g, NEG, [
      [x - 3, y - 2, 7, 1],
      [x - 4, y - 1, 9, 4],
    ]);
  }
  const o = (q) => {
    if (pes) return p(g, '#a9b181', x + q, y + 1, 2, 1);
    p(g, '#f3f6df', x + q, y - (miedo ? 1 : 0), 2, miedo ? 3 : 2);
    p(g, '#14180a', x + q + (m > 0 ? 1 : m < 0 ? 0 : q < 0 ? 1 : 0), y + (miedo ? 0 : 1), 1, 1);
  };
  o(-3 + (miedo ? 0 : Math.sign(m)));
  o(2 + (miedo ? 0 : Math.sign(m)));
}
/* hojas que saltan y caen meciendose */
function vuelan(g, k, e, x, y, n, fu = 1) {
  if (e < 0 || e > 1500) return;
  for (let i = 0; i < n; i++) {
    const v = tope(e / (900 + az(i, 5) * 600));
    if (v >= 1) continue;
    const a = (az(i, 1) - 0.5) * 2,
      X = x + a * 24 * fu * Math.sqrt(v) + S(v * 9 + i) * 2.5 * v,
      Y = y - 8 - S(Math.min(1, v * 1.5) * PI * 0.5) * (9 + az(i, 2) * 13) * fu + v * v * 26;
    g.globalAlpha = tope((1 - v) * 4);
    p(g, color(k, i), R(X), R(Y), 2 + ((i + Math.floor(e / 160)) & 1), 1);
    if (i % 3 === 0) p(g, color(k, i + 1), R(X), R(Y) + 1, 2, 1);
  }
  g.globalAlpha = 1;
}
/* las del monton caen de verdad: vuelan, se mecen, aterrizan y se quedan un rato en el suelo */
function caen(g, k, e, x, y, n, fu, vida = 5200) {
  const HC = GAMA[k].h;
  if (e < 0 || e > vida) return;
  for (let i = 0; i < n; i++) {
    const du = 900 + az(i, 5) * 900,
      v = tope(e / du),
      l = i % 2 ? 1 : -1,
      X1 = x + l * (15 + az(i, 1) * 24) * fu,
      Y1 = y + 3 + az(i, 8) * 9,
      X = mez(x + l * 5, X1, Math.sqrt(v)) + S(v * 11 + i) * 3 * (1 - v),
      Y = mez(y - 8, Y1, v * v) - S(Math.sqrt(v) * PI) * (14 + az(i, 2) * 12) * fu;
    g.globalAlpha = tope((vida - e) / 700);
    const c = HC[i % 3],
      pl = v < 1 && Math.floor(e / 120 + i) % 3 === 0;
    if (pl) {
      p(g, c[0], R(X) + 1, R(Y), 2, 3);
      p(g, c[1], R(X) + 1, R(Y), 1, 1);
    } else {
      p(g, '#2a170a66', R(X), R(Y) + 2, 5, 1);
      p(g, c[0], R(X), R(Y), 4, 2);
      p(g, c[1], R(X) + 1, R(Y), 2, 1);
      p(g, c[2], R(X) - 1, R(Y) + 1, 1, 1);
    }
  }
  g.globalAlpha = 1;
}
/* la planta, que se aplasta, se estira y se menea por arriba */
function mata(g, k, x, y, sy = 1, w = 0) {
  const d = cosa(k),
    h = R(40 * sy);
  for (let b = 0; b < h; b += 1)
    g.drawImage(d, 0, Math.min(39, Math.floor(b / sy)), 48, 1, x - 16 + R(w * tope((h - b) / 22)), y - h + 1 + b, 48, 1);
}
const elas = (e, d = 700) => (e < 0 || e > d ? 1 : 1 + Math.exp(-e / 190) * S(e / 52) * -0.26),
  mene = (e, d = 700) => (e < 0 || e > d ? 0 : S(e / 34) * 3 * (1 - e / d));
const halo = (g, x, y, r, a) => {
  const f = g.createRadialGradient(x, y, 0, x, y, r);
  f.addColorStop(0, '#ffc23dff');
  f.addColorStop(1, '#ffc23d00');
  g.globalAlpha = a;
  g.fillStyle = f;
  g.fillRect(x - r, y - r, 2 * r, 2 * r);
  g.globalAlpha = 1;
};
/* dos por objeto, muy lentas: una vuelta cada ocho segundos. va: 0 quietas en su sitio, a 1 suben y se apagan */
function gusanos(g, x, y, t, sem, va = 0) {
  for (let i = 0; i < 2; i++) {
    const f = az(sem, i) * 6.28,
      a = t / (1300 + i * 330) + f,
      X = x + C(a) * (8 + i * 2),
      Y = y - 6 + S(a * 1.6 + f) * 5 - i * 3 - va * 16,
      b = tope(S(t / (700 + i * 160) + f) * 0.5 + 0.55, 0.1) * (1 - va);
    if (b <= 0) continue;
    halo(g, X, Y, 6, b * 0.42);
    g.globalAlpha = b;
    p(g, i ? '#ffe08a' : '#fff6c8', R(X), R(Y), 1, 1);
    g.globalAlpha = 1;
  }
}

const sombra = (g, x, y, a = 12) => p(g, '#0a0c0660', R(x - a / 2), R(y) - 1, a, 2);
const gira = (Z, g, po, x, y, an) => {
  g.save();
  g.translate(R(x), R(y) - 8);
  g.rotate(an);
  muneco(Z, g, po, 0, 8, 1);
  g.restore();
};
const IN = 380,
  OJ = 800,
  OUT = 330; // lo que tardas en entrar, cuando asoman los ojos y lo que tardas en salir
const pie = (q) => [(q.j + 1.5) * 16, (q.i + 2) * 16];
/* Pinta al muñeco mientras entra, esta dentro o sale. Mete en L lo suyo con su orden. false: que lo pinte el juego como siempre */
function escondido(n, Z, g, t, L) {
  const y = n.yo,
    en = n.escon,
    sa = n.sal,
    aqui = (q) => q && q.i === y.i && q.j === y.j;
  if (aqui(en)) {
    const e = t - en.t,
      [x, b] = pie(y),
      [x0, b0] = pie(en.de),
      toc = en.k === 'e_tocon',
      hj = en.k === 'e_hojas';
    if (e < IN) {
      const u = tope(e / IN);
      if (toc) {
        // te agachas y te metes por la boca
        const v = tope(u / 0.5),
          w = tope((u - 0.5) / 0.5);
        L.push([
          y.i + 0.35,
          () => {
            g.save();
            if (w > 0.3) {
              g.beginPath();
              g.rect(x - 6, b - 16, 12, 14);
              g.clip();
            } else sombra(g, mez(x0, x, v), mez(b0, b + 6, v));
            muneco(
              Z,
              g,
              Math.floor(t / 80) % 2 ? 'paso1' : 'paso2',
              mez(x0, x, v),
              w ? mez(b + 6, b - 1, w) : mez(b0, b + 6, v),
              1,
              1 - 0.16 * w,
              1 - 0.34 * w,
            );
            if (w > 0.3) {
              g.globalAlpha = (w - 0.3) * 1.3;
              p(g, '#0c0805', x - 6, b - 16, 12, 14);
              g.globalAlpha = 1;
            }
            g.restore();
          },
        ]);
        return true;
      }
      const X = mez(x0, x, u),
        B = mez(b0, b, u) - S(u * PI * 0.86) * 20;
      L.push([
        u > 0.62 ? y.i + 0.25 : Math.max(y.i, en.de.i) + 0.4,
        () => {
          sombra(g, X, mez(b0, b, u), 10);
          if (hj) gira(Z, g, 'manos1', X, B + u * 6, u * 2.2 * (en.de.j > y.j ? -1 : 1));
          else muneco(Z, g, 'manos1', X, B, n.mira);
        },
      ]);
      return true;
    }
    if (e < OJ - 250) return true;
    let c = 9,
      m = 0,
      s = 7;
    for (const z of n.zs) {
      const d = Math.hypot(z.i - y.i, z.j - y.j);
      c = Math.min(c, d);
      if (d < s) {
        s = d;
        m = Math.sign(z.j - y.j);
      }
    }
    if (!m && s === 7) m = S(t / 1500) > 0.4 ? 1 : S(t / 1500) < -0.4 ? -1 : 0;
    const as = tope((e - OJ + 250) / 250),
      cerca = c < 2.6;
    en.baja = mez(en.baja ?? 0, cerca ? 4 : 0, 0.12);
    if (toc) {
      L.push([y.i + 0.33, () => ojos(g, x, b - 11, t, { m, capucha: 0, cerrados: c < 1.6 })]);
      return true;
    }
    const al = ALTO[en.k] || 11,
      baja = en.baja + (1 - as) * 8;
    L.push([
      y.i + 0.33,
      () => {
        g.save();
        g.beginPath();
        g.rect(x - 14, b - 60, 28, 60 - al + 4);
        g.clip();
        ojos(g, x, b - al + baja, t, { m, miedo: cerca });
        g.restore();
        const Y = R(b - al);
        if (hj) {
          G_ = GAMA.e_hojas;
          hojaG(g, R(x) - 3, Y - 5 + R(baja), 0, 0);
          G_ = null;
        } else
          for (const [a, d] of [
            [-7, 2],
            [5, 3],
            [-2, 3],
            [-5, 4],
            [2, 4],
          ])
            p(g, color(en.k, Math.abs(a) % 2), R(x) + a, Y + d, 3, 2);
      },
    ]);
    return true;
  }
  if (aqui(sa) && !n.choque) {
    const e = t - sa.t,
      [x, b] = pie(y),
      [x0, b0] = pie(sa.de),
      u = tope(e / OUT);
    if (e < OUT) {
      const toc = sa.k === 'e_tocon',
        X = mez(x0, x, u),
        B = mez(b0, b, u) - (toc ? 0 : S(u * PI) * 17),
        q = toc ? 0.66 + 0.34 * u : 1;
      L.push([
        u < 0.4 && !toc ? sa.de.i + 0.25 : Math.max(y.i, sa.de.i) + 0.4,
        () => {
          sombra(g, X, mez(b0, b, u), 10);
          muneco(Z, g, toc ? 'base' : 'manos1', X, B, n.mira, 1, q);
        },
      ]);
      return true;
    }
    if (sa.k === 'e_hojas' && e < OUT + 620 && !n.cog) {
      L.push([
        y.i + 0.06,
        () => {
          sombra(g, x, b);
          muneco(Z, g, Math.floor(e / 90) % 2 ? 'izq' : 'der', x + S(e / 30) * 1.4, b, n.mira);
        },
      ]);
      return true;
    }
  }
  return false;
}
/* las hojas que han saltado: las del monton se quedan un rato en el suelo */
function hojarasca(n, g, t) {
  n.vuela = n.vuela.filter((h) => t - h.t < 5200);
  for (const h of n.vuela) {
    const [x, y] = pie(h),
      e = t - h.t;
    if (h.k === 'e_hojas') caen(g, h.k, e, x, y - 2, h.sale ? 11 : 15, h.sale ? 0.9 : 1, h.sale ? 3000 : 5200);
    else if (h.k !== 'e_tocon') vuelan(g, h.k, e, x, y - 4, h.sale ? 9 : 12, h.sale ? 0.8 : 0.9);
  }
}
/* el tembleque de la planta al entrar o salir: [estira, menea] */
function tembleque(n, i, j, t) {
  const h = n.vuela.filter((q) => q.i === i && q.j === j).at(-1),
    e = h ? t - h.t : -1;
  return h && h.k !== 'e_tocon' && e > 0 && e < 700 ? [elas(e), mene(e)] : null;
}

export { escondido, gusanos, hojarasca, mata, tembleque };
