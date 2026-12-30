// Los mapas sin fin: tramos que se inventan delante de ti y se cierran detras.
import { D, S, T, cosa, lienzo, p, tope } from './base.js';
import { sueloDe } from './bordes.js';
import { DE_K, PILA_DE, catDe } from './materiales.js';
import { MISION } from './partida.js';
import { CASAS, casaMundo, firme, olvida } from './casas.js';
import { DESP, dormido } from './dormidos.js';
import { mata, tembleque } from './escondites.js';
import { inventa } from './inventa.js';
import { GENERAL, NUMEROS, PRUEBA } from './numeros.js';
import { reparte } from './reparto.js';
import { espesura } from './zarzas.js';
import { suena } from './sonido.js';

const FI = 16,
  CO = 20; // un tramo: 16 filas por 20 columnas, tanto a lo largo como a lo ancho
const VENTANA = 4,
  ATRAS = 2; // el juego ve cuatro tramos: dos por detras del tuyo, el tuyo y el siguiente
const MG = 80,
  NOCHE = '#0a0f0a',
  K = '#12150a',
  R = Math.round,
  PI = Math.PI,
  LEJOS = 160000; // LEJOS: para que las variantes de dibujo no salgan de numeros negativos
/* Casillas nuevas. ▓ pared de casa, ▢ ventana entera, ▣ ventana rota, ▤ mueble o cosa baja, ▦ cosa alta, ▥ puerta cerrada, ✱ zarza que se cruza, ◉ tocon hueco, █ lo que se cerro detras */
const az = (a, b = 0) => {
  const v = S(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const cl = (i, j) => i * 4096 + j,
  dcl = (k) => {
    const i = Math.floor(k / 4096);
    return [i, k - i * 4096];
  };
const ARB = ['arbol3', 'seco2', 'seco4', 'seco3', 'seco6', 'seco8', 'seco5'],
  MT = ['mata1', 'mata2', 'mata6'],
  ZZ = ['zarza3', 'zarza1', 'zarza3', 'zarza2'];
/* la cara de cada bioma: suelo, orillas, cierre y las recetas que se van turnando */
const CARA = {
  1.1: {
    sue: 9,
    orilla: 'bosque',
    caras: [
      [
        [['arbol3', 'seco2', 'seco4', 'seco5'], 7],
        [MT, 5],
        ['e_hojas', 1],
        ['e_acebo', 1],
        ['tocon', 2],
        ['caido', 2],
        ['pie2', 1],
        ['mata5', 5],
        ['zarza3', 1],
      ],
      [
        ['ZARZA', 3],
        [ZZ, 4],
        [MT, 4],
        ['e_retama', 1],
        ['e_acebo', 1],
        [['arbol3', 'seco5'], 3],
        ['mata5', 4],
        ['tocon', 1],
        ['caido', 1],
      ],
      [
        [MT, 5],
        ['e_hojas', 2],
        ['e_retama', 1],
        ['mata5', 9],
        ['caido', 3],
        ['tocon', 4],
        [['arbol3', 'seco4'], 3],
        ['pie1', 2],
      ],
      [
        ['pie2', 5],
        ['pie1', 4],
        [['seco3', 'seco7', 'arbol3'], 4],
        [MT, 3],
        ['e_hojas', 1],
        ['e_acebo', 1],
        ['mata5', 5],
        ['CERCA', 1],
        ['zarza3', 2],
      ],
    ],
  },
  1.2: {
    sue: 1,
    orilla: 'zarzas',
    caras: [
      [
        ['ZARZA', 5],
        ['zarza3', 8],
        ['zarza1', 3],
        ['zarza2', 3],
        [MT, 4],
        ['e_retama', 2],
        ['e_acebo', 1],
        ['mata5', 3],
        ['tocon', 2],
        ['caido', 1],
        ['pie2', 1],
        ['seco5', 1],
      ],
      [
        ['ZARZA', 3],
        [ZZ, 6],
        [MT, 5],
        ['e_retama', 1],
        ['e_acebo', 2],
        ['mata5', 7],
        ['tocon', 2],
        ['caido', 1],
      ],
      [
        ['ZARZA', 4],
        [ZZ, 7],
        ['pie1', 3],
        ['pie2', 3],
        [MT, 3],
        ['e_retama', 1],
        ['e_acebo', 1],
        ['mata5', 4],
        ['seco2', 1],
      ],
    ],
  },
};
/* arboles de las orillas: [hondo, cada cuanto, piezas, alto, oscuridad] */
const ORILLA = {
  bosque: [
    [46, 13, ARB, 24, 0.78],
    [31, 17, ARB, 22, 0.5],
    [17, 23, ARB, 20, 0.12],
    [8, 34, ['mata1', 'mata3', 'mata4', 'mata5', 'tocon'], 8, 0],
  ],
  zarzas: [
    [43, 20, ['seco8', 'zarza1', 'seco2'], 20, 0.7],
    [30, 26, ['zarza1', 'zarza3', 'arbol3', 'seco2'], 14, 0.4],
    [13, 25, ['zarza2', 'zarza3', 'zarza1', 'zarza3', 'tocon', 'mata4'], 9, 0.06],
  ],
};
const CIERRE = {
  bosque: [
    [40, 14, ARB, 0.74],
    [25, 17, ARB, 0.42],
    [11, 22, ARB, 0.1],
    [3, 13, ['mata2', 'mata1', 'zarza3', 'mata6', 'mata4', 'zarza1'], 0],
  ],
  zarzas: [
    [42, 16, ['seco8', 'zarza1', 'seco2'], 0.65],
    [26, 18, ['zarza1', 'zarza2', 'seco2'], 0.35],
    [2, 34, ['zarza3', 'zarza1', 'zarza2'], 0],
  ],
};
const TIN = {},
  oscuro = (k, a) =>
    a
      ? (TIN[k + a] ??= (() => {
          const c = lienzo(48, 40),
            g = c.getContext('2d');
          g.drawImage(cosa(k), 0, 0);
          g.globalCompositeOperation = 'source-atop';
          g.globalAlpha = a;
          g.fillStyle = NOCHE;
          g.fillRect(0, 0, 48, 40);
          return c;
        })())
      : cosa(k);
const onda = (x, y) => S((x + y * 0.7) / 11) * 2.4 + S((x - y) / 5.3) * 1.3;
function borde(g, x, y, d, camino, zarza) {
  const q = d + onda(x, y),
    z = az(x / 2 + 99, y / 2 + 99);
  let s = d > 14 ? (d + z * 7 - 14) / 38 : 0,
    c = null;
  if (camino) {
    c = z < 0.14 ? '#6d5833' : z < 0.24 ? '#46371f' : '#5b4a2c';
    s *= 0.55;
  } else if (zarza) {
    if (q > 4) c = z < 0.12 ? '#5a4c26' : z < 0.3 ? '#3f4a1c' : q > 12 ? '#343d16' : null;
  } else if (q > 5) c = z < 0.16 ? '#5a4c26' : z < 0.3 ? '#3f4a1c' : q > 15 ? '#2f3816' : null;
  if (c) p(g, c, x, y, 2, 2);
  if (s > 0) {
    g.globalAlpha = Math.min(0.92, Math.floor(s * 4 + 0.5) / 4);
    p(g, NOCHE, x, y, 2, 2);
    g.globalAlpha = 1;
  }
}
/* una pieza que se mueve por arriba y no por el pie */
const flota = (g, d, w, x, y) => {
  for (let b = 0; b < 40; b += 2) g.drawImage(d, 0, b, 48, 2, x + R(w * tope((38 - b) / 13)), y + b, 48, 2);
};
/* elige segun los % de una lista [[que, %], ...] */
const elige = (L, r) => {
  let q = r * L.reduce((a, b) => a + b[1], 0);
  for (const [k, v] of L) if ((q -= v) < 0) return k;
  return L[L.length - 1][0];
};

class Sinfin {
  constructor(n, id) {
    olvida();
    Object.assign(this, {
      n,
      id,
      an: Math.random() * 100 < GENERAL.ancho,
      sem: 1 + Math.floor(Math.random() * 99999),
      ch: new Map(),
      sal: {},
      tipos: [],
      b: 1,
      t: 1,
      muro: 0,
      muros: [],
      dor: [],
      ho: [],
      fuera: { dentro: new Map(), tirado: new Map(), vac: [] },
      llegan: 0,
    });
    this.N = NUMEROS[id];
    this.C = CARA[id];
    // lo que pide la mision sale en los dos primeros tramos
    const mi = MISION[n.pt.mis];
    this.pide = [];
    if (mi) for (const [k, v] of Object.entries(mi.pide)) for (let i = n.pt.alm[k] || 0; i < v; i++) if (DE_K[k]) this.pide.push(k);
    this.muros.push({ a: 0, t0: -9e9 });
    this.W = this.an ? CO * VENTANA : CO;
    this.H = this.an ? FI : FI * VENTANA;
    this.origen();
    const [i, j] = this.cel(2, Math.floor(this.Anc / 2));
    this.yo0 = [i, j];
    this.tramo(1);
    this.tramo(2);
    // si justo ahi hay algo, la casilla libre mas cercana
    if (this.ocupada(i, j)) {
      let m = 99;
      for (let a = -5; a <= 5; a++)
        for (let b = -6; b <= 6; b++) {
          const u = i + a,
            v = j + b,
            d = Math.hypot(a, b);
          if (
            d < m &&
            this.alo(u, v) >= 1 &&
            this.alo(u, v) < 7 &&
            this.tra(u, v) >= 0 &&
            this.tra(u, v) < this.Anc &&
            !this.ocupada(u, v)
          ) {
            m = d;
            this.yo0 = [u, v];
          }
        }
    }
    n.zs = this.nuevos;
    this.nuevos = null;
    n.dentro = new Map();
    this.llena();
    n.yo = { i: this.yo0[0] - this.i0, j: this.yo0[1] - this.j0 };
  }
  /* medidas: a, cuanto has avanzado; c, a lo ancho del camino */
  get Lar() {
    return this.an ? CO : FI;
  }
  get Anc() {
    return this.an ? FI : CO;
  }
  alo(i, j) {
    return this.an ? j : -i - 1;
  }
  tra(i, j) {
    return this.an ? i : j;
  }
  cel(a, c) {
    return this.an ? [c, a] : [-a - 1, c];
  }
  deT(i, j) {
    return Math.max(1, Math.floor(this.alo(i, j) / this.Lar) + 1);
  }
  /* grupos: lo que hay entre dos salidas */
  finB(b) {
    const x = GENERAL.salidaCada,
      y = GENERAL.salidaLejos,
      c = Math.ceil(8 / x);
    return b <= c ? b * x : c * x + (b - c) * y;
  }
  iniB(b) {
    return b <= 1 ? 1 : this.finB(b - 1) + 1;
  }
  bloque(t) {
    let b = 1;
    while (this.finB(b) < t) b++;
    return b;
  }
  salida(b) {
    return (this.sal[b] ??= {
      t: this.finB(b),
      lado: az(this.sem, b * 7) < 0.5 ? 0 : 1,
      a: (this.finB(b) - 1) * this.Lar + 5 + Math.floor(az(this.sem + 3, b) * (this.Lar - 10)),
    });
  }
  /* donde empieza la ventana que ve el juego, en casillas del mundo */
  origen() {
    this.i0 = this.an ? 0 : -FI * (this.t + VENTANA - ATRAS - 1);
    this.j0 = this.an ? CO * (this.t - ATRAS - 1) : 0;
  }
  get oi() {
    return this.i0 + LEJOS;
  }
  get oj() {
    return this.j0 + LEJOS;
  }
  ocupada(i, j) {
    const c = this.ch.get(this.deT(i, j));
    return (c?.m.get(cl(i, j)) || '.') !== '.' || this.bajoTecho(c, i, j);
  }
  bajoTecho(c, i, j) {
    const h = c?.casa,
      f = h && h.c.pl[i - h.i]?.[j - h.j];
    return !!f && f !== ' ';
  }
  hayCasa(t) {
    const k = Math.max(1, this.N.casaCada + PRUEBA.casaCada),
      q = Math.floor((t - 1) / k),
      r = Math.floor(az(this.sem * 3, q) * k) + 1;
    return ((t - 1) % k) + 1 === (q ? r : Math.max(Math.min(2, k), r));
  }
  /* el tipo de cada casa sale por %, y nunca dos seguidas iguales */
  tipo(q) {
    for (let n = this.tipos.length; n <= q; n++) {
      const L = Object.entries(this.N.casas).filter(([k]) => k !== this.tipos[n - 1]);
      this.tipos.push(elige(L, az(this.sem + 5, n * 3)));
    }
    return this.tipos[q];
  }
  /* un material: el de la mision, si aun falta; si no, por % */
  material(r, b) {
    if (this.pide.length) return this.pide.shift();
    const L = Object.entries(this.N.mat),
      p0 = L[0][1],
      p1 = Math.max(p0, Math.min(GENERAL.buenoTope, p0 + GENERAL.bueno * (b - 1)));
    return elige(
      L.map(([k, v], i) => [k, i ? (v * (100 - p1)) / (100 - p0) : p1]),
      r,
    );
  }

  tramo(t) {
    if (this.ch.has(t)) return this.ch.get(t);
    const an = this.an,
      i0 = an ? 0 : -t * FI,
      j0 = an ? (t - 1) * CO : 0,
      b = this.bloque(t),
      ex = this.salida(b),
      sale = ex.t === t ? ex : null,
      { Lar, Anc } = this,
      c = { t, i0, j0, b, m: new Map(), ob: [], casa: null, esp: null, den: new Map() };
    this.nuevos ??= [];
    const num = Math.floor((t - 1) / Math.max(1, this.N.casaCada + PRUEBA.casaCada)),
      ti = this.hayCasa(t) ? this.tipo(num) : '';
    let sitios = [],
      z0 = null,
      s = 0;
    for (let vez = 0; vez < 30; vez++) {
      s = Math.floor(az(this.sem + t * 13, vez) * 1e6) + 7;
      const rs = Array.from({ length: FI }, () => Array(CO).fill('.')),
        pega = (i, j) => {
          if (rs[i]?.[j]) rs[i][j] = '#';
        };
      c.m.clear();
      c.ob = [];
      c.casa = c.esp = null;
      sitios = [];
      z0 = null;
      if (sale)
        for (let a = -1; a <= 1; a++)
          for (let d = 0; d < 3; d++) {
            const [i, j] = this.cel(sale.a + a, sale.lado ? Anc - 1 - d : d);
            pega(i - i0, j - j0);
          }
      for (let d = 0; d < Anc; d++)
        for (const a of [(t - 1) * Lar, t * Lar - 1]) {
          const [i, j] = this.cel(a, d);
          pega(i - i0, j - j0);
        } // las dos lineas de union, libres
      if (ti) {
        const mano = az(this.sem + 1, num * 5) * 100 < GENERAL.aMano,
          dor = az(this.sem + 2, num * 7) * 100 < GENERAL.dormido,
          sm = s - (s % 4) + (dor ? 3 : s % 3),
          k = '~' + ti + '#' + sm; // en inventa, uno de cada cuatro numeros trae dormido
        CASAS[k] ??= mano ? { ...CASAS[ti], pl: [...CASAS[ti].pl], c: CASAS[ti].c.map((o) => [...o]), z: null } : inventa(ti, sm);
        const hi = sale && an ? (sale.lado ? 1 : 6) : 2 + Math.floor(az(s, 3) * 5),
          hj = sale && !an ? (sale.lado ? 1 : 8) : 1 + Math.floor(az(s, 4) * 8),
          f = firme(k),
          h = f.c,
          I = i0 + hi,
          J = j0 + hj;
        for (let i = 0; i < 9; i++) for (let j = 0; j < 11; j++) pega(hi + i, hj + j);
        for (const [q, v] of f.F) {
          const [i, j] = q.split(',').map(Number),
            roto = h.pl[i][j] === 'v';
          c.m.set(cl(I + i, J + j), v === 'V' ? (roto ? '▣' : '▢') : { '#': '▓', T: '▦', o: '▤' }[v]);
        }
        for (const [q, v] of f.W) {
          const [i, j] = q.split(',').map(Number);
          c.m.set(cl(I + i, J + j), v === 's' ? 's' : '✱');
        }
        const e = h.pu?.[3];
        c.casa = {
          k,
          i: I,
          j: J,
          c: h,
          pu: h.pu ? { i: I + h.pu[0], j: J + h.pu[1], w: h.pu[2] } : null,
          puerta: Array.isArray(e) ? 'cerrada' : e || 'abierta',
        };
        if (c.casa.pu && c.casa.puerta === 'cerrada') for (let w = 0; w < c.casa.pu.w; w++) c.m.set(cl(c.casa.pu.i, c.casa.pu.j + w), '▥');
        for (const [, i, j] of h.it || []) if (!sitios.some((q) => q[0] === I + i && q[1] === J + j)) sitios.push([I + i, J + j, 1]);
        if (h.z?.[0][3] === 'duerme') z0 = { i: I + R(h.z[0][1]), j: J + R(h.z[0][2]), zt: h.zt ?? 2, zdy: h.zdy || 0, k: h.zk ?? 1 };
      }
      const [q0, q1] = this.N.cosas,
        cu = q0 + Math.floor(az(s, 71) * (q1 - q0 + 1)),
        cara = this.C.caras[(Math.floor(az(this.sem, 7) * 4) + t) % this.C.caras.length],
        f = c.casa ? 0.55 : 1,
        W = new Set();
      const L = reparte(
        [
          ...cara.map(([q, v]) => [q, Math.max(1, R(v * f))]),
          ['p_lena', Math.max(0, cu - sitios.length)],
          ...(az(s, 33) * 100 < GENERAL.tocon ? [['e_tocon', 1]] : []),
        ],
        rs,
        s,
      );
      for (const o of L)
        for (const [q, [i, j]] of o.P.entries()) {
          const I = i0 + i,
            J = j0 + j,
            id = cl(I, J),
            k = o.tipo;
          if (k === 'p_lena') {
            sitios.push([I, J, 0]);
            continue;
          }
          if (k === 'ZARZA') {
            W.add(id);
            c.m.set(id, '✱');
            continue;
          }
          if (k === 'CERCA') {
            c.m.set(id, '▤');
            c.ob.push({
              k: q % 2 === 0 || q === o.P.length - 1 ? (az(o.sem * 99, q) < 0.35 ? 'poste2' : 'poste1') : '',
              cab: q + 1 < o.P.length && az(o.sem * 50, q) > 0.25,
              i: I,
              j: J,
              dx: 0,
            });
            continue;
          }
          if (k === 'caido') {
            c.m.set(id, 'L');
            continue;
          } // el tronco lo pinta el juego: se puede cortar con el hacha
          const v =
            k === 'e_tocon'
              ? '◉'
              : /^(mata[126]|e_)/.test(k)
                ? 's'
                : /^zarza/.test(k)
                  ? '✱'
                  : /^(arbol|seco)/.test(k)
                    ? '▦'
                    : /^(mata5|rastrojo|pie1)/.test(k)
                      ? ''
                      : '▤';
          if (v) c.m.set(id, v);
          c.ob.push({ k, i: I, j: J, dx: 's◉'.includes(v || '-') ? 0 : R((o.sem - 0.5) * 4), c: v });
        }
      if (W.size) c.esp = espesura(CO, FI, (i, j) => i >= 0 && j >= 0 && i < FI && j < CO && W.has(cl(i0 + i, j0 + j)), 1);
      // se puede cruzar de punta a punta y llegar a la salida y a todo lo que hay
      const vis = new Set(),
        Q = [],
        pasa = (i, j) => !'▓▢▤▦L'.includes(c.m.get(cl(i, j)) || '.'),
        libre = (a) => {
          const o = [];
          for (let d = 0; d < Anc; d++) o.push(this.cel(a, d));
          return o;
        };
      for (const e of libre((t - 1) * Lar))
        if (pasa(...e)) {
          Q.push(e);
          vis.add(cl(...e));
        }
      while (Q.length) {
        const [i, j] = Q.pop();
        for (const [a, d] of D) {
          const u = i + a,
            v = j + d,
            id = cl(u, v);
          if (u < i0 || v < j0 || u >= i0 + FI || v >= j0 + CO || vis.has(id) || !pasa(u, v)) continue;
          vis.add(id);
          Q.push([u, v]);
        }
      }
      const fin = libre(t * Lar - 1).filter((e) => vis.has(cl(...e))).length;
      if (
        fin > Anc * 0.7 &&
        sitios.length >= Math.min(2, q0) &&
        (!sale || vis.has(cl(...this.cel(sale.a, sale.lado ? Anc - 1 : 0)))) &&
        sitios.every(([i, j]) => vis.has(cl(i, j)))
      )
        break;
    }
    // lo que se coge: a veces suelto y a veces dentro de un monton. En las casas, siempre suelto
    const hay = Object.keys(this.N.mat);
    for (const [n, [i, j, casa]] of sitios.entries()) {
      const k = this.material(az(s, n + 90), b),
        cs = catDe(k, hay);
      if (!casa && cs.length && az(s, n + 50) < 0.5) {
        c.m.set(cl(i, j), PILA_DE[cs[Math.floor(az(s, n) * cs.length)]]);
        c.den.set(cl(i, j), k);
      } else c.m.set(cl(i, j), DE_K[k]);
    }
    if (sale) c.m.set(cl(...this.cel(sale.a, sale.lado ? Anc - 1 : 0)), 'X');
    if (z0 && !'▓▤▦'.includes(c.m.get(cl(z0.i, z0.j)) || '.')) this.dor.push(z0);
    // zombis del tramo: por %, uno mas por cada salida que has dejado pasar, y sin pasar del tope
    const ya = this.nuevos.length + (this.n.sf === this ? this.n.zs.length : 0),
      y = this.yo0 || [0, 0],
      yo = this.n.sf === this ? [this.n.yo.i + this.i0, this.n.yo.j + this.j0] : y;
    const cu = Math.max(
      0,
      Math.min(elige(this.N.zombis, az(this.sem + 9, t)) + (b - 1) * GENERAL.zombiMas + PRUEBA.zombis, GENERAL.tope - ya),
    );
    for (let q = 0, w = 0; q < cu && w < 300; w++) {
      const i = i0 + Math.floor(az(this.sem + w, t * 3) * FI),
        j = j0 + Math.floor(az(t * 5 + w, this.sem) * CO);
      if (
        c.m.has(cl(i, j)) ||
        Math.hypot(i - yo[0], j - yo[1]) < 9 ||
        this.bajoTecho(c, i, j) ||
        this.nuevos.some((z) => Math.hypot(z.i - i, z.j - j) < 3)
      )
        continue;
      this.nuevos.push(this.zombi(i, j));
      q++;
    }
    this.suelo(c, sale);
    this.orilla(c, sale);
    this.ch.set(t, c);
    return c;
  }
  /* un zombi, en casillas de la ventana */
  zombi(i, j, mas) {
    const z = { i: i - this.i0, j: j - this.j0, e: 'vaga', n: this.llegan++, v: 0, p: 0, ...mas };
    z.a = { i: z.i, j: z.j };
    return z;
  }

  suelo(c, sale) {
    const an = this.an,
      zz = this.C.orilla === 'zarzas',
      w = CO * T + (an ? 0 : MG * 2),
      h = FI * T + (an ? MG * 2 : 0),
      o = lienzo(w, h),
      g = o.getContext('2d'),
      X0 = c.j0 * T - (an ? 0 : MG),
      Y0 = c.i0 * T - (an ? MG : 0),
      lim = this.Anc * T,
      f = (this.base ??= sueloDe(this.C.sue, 62, 60));
    g.drawImage(f, 32 * Math.floor(1 + az(c.t, 5) * 5), 32 * Math.floor(1 + az(c.t, 8) * 5), w, h, 0, 0, w, h);
    g.translate(-X0, -Y0);
    for (let y = Y0; y < Y0 + h; y += 2)
      for (let x = X0; x < X0 + w; x += 2) {
        const v = an ? y : x,
          d = Math.max(-v, v - lim + 1);
        if (d <= 0) {
          x = !an && x < 0 ? -2 : x;
          if (!an && x >= 0 && x < lim - 2) x = lim - 2;
          continue;
        }
        const u = an ? x : -y,
          m = sale && Math.abs(u - (sale.a + 0.5) * T) < 11 + onda(x, y) * 0.6 && (sale.lado ? v >= lim : v < 0);
        borde(g, x, y, d, m, zz);
      }
    if (c.esp) g.drawImage(c.esp.suelo, c.esp.sx + (c.j0 - 1) * T, c.esp.sy + (c.i0 - 1) * T);
    Object.assign(c, { fondo: o, sx: X0, sy: Y0 });
  }
  /* las filas de arboles de fuera. Junto a la salida se abre un hueco */
  orilla(c, sale) {
    c.orla = [];
    const an = this.an,
      lim = this.Anc * T,
      L0 = (an ? c.j0 : c.i0) * T,
      L1 = L0 + this.Lar * T;
    for (const [d, paso, L, alto, os] of ORILLA[this.C.orilla])
      for (const l of [0, 1]) {
        const ps = an ? paso : paso * 0.75;
        for (let n = Math.ceil(L0 / ps); n * ps < L1; n++) {
          const r = az(n + d * 7, l + (this.sem % 97)),
            u = n * ps + r * ps * 0.5,
            e = (az(n, d + l * 3) - 0.5) * 5,
            x = an ? u : l ? lim + d + e : -d + e,
            y = an ? (l ? lim + d + alto + e * 0.4 : -d + 4 + e * 0.4) : u;
          if (
            sale &&
            l === sale.lado &&
            Math.abs(an ? x - (sale.a + 0.5) * T : y + (sale.a + 0.5) * T - (d < 14 ? 8 : 17)) < (an ? 19 : d < 14 ? 20 : 32)
          )
            continue;
          c.orla.push({ k: L[Math.floor(az(n * 3, d + l) * L.length)], x: R(x), y: R(y), os });
        }
      }
  }

  /* pasa los tramos cercanos a la rejilla del juego, y al reves: lo que has cogido, roto o abierto se queda asi */
  guarda() {
    const n = this.n;
    n.m.forEach((f, i) =>
      f.forEach((v, j) => {
        if (v === '█') return;
        const c = this.ch.get(this.deT(i + this.i0, j + this.j0));
        if (!c) return;
        const k = cl(i + this.i0, j + this.j0);
        if (v === '.') c.m.delete(k);
        else c.m.set(k, v);
      }),
    );
  }
  llena() {
    const n = this.n;
    Object.assign(n, { H: this.H, W: this.W });
    n.m = Array.from({ length: this.H }, () => Array(this.W).fill('█'));
    for (let t = this.t - ATRAS; t < this.t - ATRAS + VENTANA; t++) {
      if (t < 1 || (t < this.t && !this.ch.has(t))) continue;
      const c = this.tramo(t);
      for (let i = 0; i < FI; i++)
        for (let j = 0; j < CO; j++) {
          const a = c.i0 + i,
            b = c.j0 + j;
          if (this.alo(a, b) >= this.muro) n.m[a - this.i0][b - this.j0] = c.m.get(cl(a, b)) || '.';
        }
      for (const [k, v] of c.den) {
        const [i, j] = dcl(k);
        n.dentro.set((i - this.i0) * 99 + j - this.j0, v);
      }
      c.den.clear();
    }
    if (this.nuevos?.length && n.sf === this) {
      n.zs.push(...this.nuevos);
      this.nuevos = [];
    }
  }
  /* al cambiar de tramo la ventana se mueve: todo lo que tiene casilla se mueve con ella */
  corre(t) {
    const n = this.n,
      a0 = this.i0,
      b0 = this.j0;
    this.guarda();
    this.t = t;
    this.origen();
    const di = a0 - this.i0,
      dj = b0 - this.j0,
      en = (i, j) => i >= 0 && j >= 0 && i < this.H && j < this.W;
    const mapa = (M, F) => {
      const L = [...F];
      F.clear();
      for (const [k, v] of M) L.push([cl(Math.floor(k / 99) + a0, (k % 99) + b0), v]);
      M.clear();
      for (const [k, v] of L) {
        const [i, j] = dcl(k),
          u = i - this.i0,
          w = j - this.j0;
        if (en(u, w)) M.set(u * 99 + w, v);
        else F.set(k, v);
      }
    };
    mapa(n.dentro, this.fuera.dentro);
    mapa(n.tirado, this.fuera.tirado);
    mapa(n.ag, new Map());
    const V = [...this.fuera.vac, ...n.vac.map(([i, j, k]) => [i + a0, j + b0, k])];
    n.vac = [];
    this.fuera.vac = [];
    for (const [i, j, k] of V)
      if (en(i - this.i0, j - this.j0)) n.vac.push([i - this.i0, j - this.j0, k]);
      else this.fuera.vac.push([i, j, k]);
    const mu = (o) => {
      if (o) {
        o.i += di;
        o.j += dj;
      }
    };
    mu(n.yo);
    mu(n.a);
    for (const z of n.zs) {
      mu(z);
      mu(z.a);
      if (z.o) z.o = { i: z.o.i + di, j: z.o.j + dj };
    }
    n.ondas.forEach(mu);
    n.bum.forEach(mu);
    mu(n.vibra);
    mu(n.choque);
    for (const q of [n.escon, n.sal])
      if (q) {
        mu(q);
        mu(q.de);
      }
    n.vuela.forEach(mu);
    n.sube.forEach((q) => {
      q[0] += dj * T;
      q[1] += di * T;
    });
    n.hoyos = n.hoyos.map(([i, j]) => [i + di, j + dj]);
    n.polvo.forEach((o) => {
      o.x += dj * T;
      o.y += di * T;
    });
    for (const o of [n.toque])
      if (o) {
        o.x += dj * T;
        o.y += di * T;
      }
    if (n.cam) n.cam = [n.cam[0] + dj * T, n.cam[1] + di * T];
    this.llena();
    n.paredes = null;
  }

  /* que planta hay en esa casilla */
  quien(i, j) {
    const a = i + this.i0,
      b = j + this.j0,
      c = this.ch.get(this.deT(a, b)),
      h = c?.casa;
    return (
      c?.ob.find((o) => o.i === a && o.j === b && o.c === 's')?.k ||
      h?.c.c.find((o) => o[1] === a - h.i && o[2] === b - h.j)?.[0] ||
      'mata1'
    );
  }
  /* ---- reglas ---- */
  casaEn(i, j) {
    return this.ch.get(this.deT(i + this.i0, j + this.j0))?.casa;
  }
  casaDe(i, j) {
    const h = this.casaEn(i, j),
      q = h?.pu;
    return q && i + this.i0 === q.i && j + this.j0 >= q.j && j + this.j0 < q.j + q.w ? h : null;
  }
  pon(h, e) {
    h.puerta = e;
    for (let w = 0; w < h.pu.w; w++) this.n.m[h.pu.i - this.i0][h.pu.j + w - this.j0] = e === 'cerrada' ? '▥' : '.';
  }
  /* abrir al pasar: suena, pero no cuesta turno */
  abre(i, j) {
    if (this.n.en(i, j) !== '▥') return;
    const h = this.casaDe(i, j);
    this.pon(h, 'abierta');
    this.n.ruido(i, j, GENERAL.oye.puerta);
    suena(this.n, 'muro');
  }
  /* la puerta que tienes al lado, para el boton de accion */
  puerta() {
    const y = this.n.yo;
    for (const [a, b] of D) {
      const h = this.casaDe(y.i + a, y.j + b);
      if (!h || h.puerta === 'rota') continue;
      const q = h.pu,
        lleno = [y, ...this.n.zs].some((o) => o.i + this.i0 === q.i && o.j + this.j0 >= q.j && o.j + this.j0 < q.j + q.w);
      if (h.puerta === 'cerrada' || !lleno) return h;
    }
  }
  usaPuerta() {
    const h = this.puerta();
    if (!h) return;
    this.pon(h, h.puerta === 'cerrada' ? 'abierta' : 'cerrada');
    this.n.ruido(h.pu.i - this.i0, h.pu.j - this.j0, GENERAL.oye.puerta);
    suena(this.n, 'muro');
    this.n.pinta2();
  }
  /* ventana entera: el golpe la rompe */
  cristal(i, j) {
    const n = this.n;
    if (n.en(i, j) !== '▢') return;
    n.m[i][j] = '▣';
    const h = this.casaEn(i, j),
      a = i + this.i0 - h.i,
      b = j + this.j0 - h.j;
    h.c.pl[a] = h.c.pl[a].slice(0, b) + 'v' + h.c.pl[a].slice(b + 1);
    n.ruido(i, j, 6);
    suena(n, 'cristal');
  }
  /* lo que pasa al entrar en una casilla */
  pisa(t) {
    const n = this.n,
      { i, j } = n.yo;
    if (n.en(i, j) === '✱') {
      n.ruido(i, j, GENERAL.oye.zarza);
      suena(n, 'hojas');
      n.ag.set(i * 99 + j, t);
      this.ho.push({ i: i + this.i0, j: j + this.j0, t });
    }
    if (this.dor.some((z) => !z.t0 && z.i === i + this.i0 && z.j === j + this.j0)) {
      n.avisa('¡Lo has pisado!');
      n.estre = t + 900;
      n.ruido(i, j, GENERAL.oye.tropiezo);
    }
  }
  /* el ruido despierta a los dormidos: tardan un turno en levantarse */
  oye(i, j, r) {
    for (const z of this.dor)
      if (!z.t0 && Math.hypot(z.i - this.i0 - i, z.j - this.j0 - j) <= r) {
        z.t0 = performance.now();
        this.n.zs.push(this.zombi(z.i, z.j, { e: 'busca', o: { i, j }, esp: 1, n: z.k, des: z }));
        this.n.avisa('Se ha despertado');
      }
    this.dor = this.dor.filter((z) => !z.t0);
  }
  /* lo que un zombi hace distinto aqui. true: ya ha gastado su turno */
  manda(z) {
    const n = this.n,
      a = this.alo(z.i + this.i0, z.j + this.j0);
    if (z.esp > 0) {
      z.esp--;
      return true;
    }
    if (z.i === n.yo.i && z.j === n.yo.j && !n.dev.invencible) {
      n.fin = 'pillado'; // lo pisaste y te has quedado encima
      return true;
    }
    if (a >= this.muro) {
      z.sigue = 0;
      return false;
    }
    if (!this.seVe(z)) {
      z.x = 1;
      if (z.sigue && z.vio) {
        n.desp++;
        n.avisa('Lo has despistado');
      }
      return true;
    }
    if (!z.sigue) return true; // no te habia visto: se queda detras
    // te seguia: atraviesa lo que se ha cerrado, en linea recta
    const [u, v] = this.cel(a + 1, tope(this.tra(z.i + this.i0, z.j + this.j0), 0, this.Anc - 1)),
      i = u - this.i0,
      j = v - this.j0;
    if ((n.tapa(i, j) && n.en(i, j) !== '█') || n.en(i, j) === '◉' || n.zs.some((o) => o !== z && o.i === i && o.j === j)) return true;
    if (++z.p % 4 === 0) return true;
    z.i = i;
    z.j = j;
    if (i === n.yo.i && j === n.yo.j && n.en(i, j) !== '◉' && !n.dev.invencible) n.fin = 'pillado';
    return true;
  }
  /* un zombi se topa con una puerta cerrada: un turno para llegar y otro para romperla */
  topa(z, i, j) {
    const n = this.n;
    if (n.en(i, j) !== '▥') return false;
    if (!z.golpe) {
      z.golpe = 1;
      this.casaDe(i, j).sac = performance.now();
      suena(n, 'muro');
      return true;
    }
    z.golpe = 0;
    this.pon(this.casaDe(i, j), 'rota');
    n.ruido(i, j, GENERAL.oye.rompe);
    suena(n, 'cristal');
    return true;
  }
  seVe(o) {
    const n = this.n;
    if (!n.cam) return true;
    const x = (o.j + 1.5) * T - n.cam[0],
      y = (o.i + 1.5) * T - n.cam[1];
    return x > -14 && y > -14 && x < +n.cv.dataset.w + 14 && y < +n.cv.dataset.h + 20;
  }
  /* al final de cada turno */
  turno() {
    const n = this.n;
    if (n.fin) return;
    const y = n.yo,
      i = y.i + this.i0,
      j = y.j + this.j0,
      a = this.alo(i, j),
      t = this.deT(i, j),
      b = this.bloque(t);
    if (b > this.b && a >= (this.iniB(b) - 1) * this.Lar + 2) {
      this.b = b;
      this.muro = (this.iniB(b) - 1) * this.Lar;
      this.muros.push({ a: this.muro, t0: performance.now() });
      for (const z of n.zs) if (this.alo(z.i + this.i0, z.j + this.j0) < this.muro && z.e !== 'vaga') z.sigue = 1;
      this.dor = this.dor.filter((z) => this.alo(z.i, z.j) >= this.muro);
      n.avisa('Se ha cerrado detrás de ti');
      suena(n, 'hojas');
      n.m.forEach((f, u) =>
        f.forEach((_, v) => {
          if (this.alo(u + this.i0, v + this.j0) < this.muro) f[v] = '█';
        }),
      ); // y con ello la salida que habia
      for (const k of [...this.ch.keys()]) if (k < t - 5) this.ch.delete(k);
    }
    if (t !== this.t) {
      this.corre(t);
      const s = this.salida(this.bloque(t));
      if (s.t === t && this.dicho !== t) {
        this.dicho = t;
        n.avisa('Salida ' + (this.an ? ['arriba', 'abajo'] : ['a la izquierda', 'a la derecha'])[s.lado]);
      }
    }
    const cada = Math.max(3, this.N.cada + PRUEBA.cada);
    if (n.turno % cada === 0 && n.zs.length < GENERAL.tope) this.llega();
  }
  /* con el tiempo llega otro, por delante, sin que lo veas aparecer y buscandote */
  llega() {
    const n = this.n,
      y = n.yo,
      a0 = this.alo(y.i + this.i0, y.j + this.j0);
    for (let q = 0; q < 80; q++) {
      const [u, v] = this.cel(a0 + 6 + Math.floor(Math.random() * 10), Math.floor(Math.random() * this.Anc)),
        i = u - this.i0,
        j = v - this.j0;
      if (
        n.en(i, j) !== '.' ||
        this.seVe({ i, j }) ||
        Math.hypot(i - y.i, j - y.j) < 8 ||
        this.bajoTecho(this.ch.get(this.deT(u, v)), u, v) ||
        n.zs.some((z) => z.i === i && z.j === j)
      )
        continue;
      n.zs.push(this.zombi(u, v, { e: 'busca', o: { ...y } }));
      n.avisa('Llega otro zombi');
      suena(n, 'visto');
      return;
    }
  }

  /* ---- dibujo ---- */
  /* la camara: mira un poco hacia delante y no enseña lo que se cerro */
  camara(X, Y, w, h, VE) {
    const lim = (this.Anc + 2) * T,
      cl_ = (v, l) => (lim + VE * 2 <= l ? (lim - l) / 2 : tope(v, -VE, lim - l + VE));
    if (this.an) return [Math.max(X - w / 2 + 14, (this.muro - this.j0 + 1) * T - VE), cl_(Y - h / 2, h)];
    return [cl_(X - w / 2, w), Math.min(Y - h / 2 - 18, (-this.muro - this.i0 + 1) * T + VE - h)];
  }
  mundo(g, f) {
    g.save();
    g.translate((1 - this.j0) * T, (1 - this.i0) * T);
    f();
    g.restore();
  }
  cerca(x, y, m = 40) {
    const n = this.n,
      X = x + (1 - this.j0) * T - n.cam[0],
      Y = y + (1 - this.i0) * T - n.cam[1];
    return X > -m && X < +n.cv.dataset.w + m && Y > -m && Y < +n.cv.dataset.h + m + 10;
  }
  get cercanos() {
    const L = [];
    for (let t = this.t - ATRAS; t < this.t - ATRAS + VENTANA; t++) if (this.ch.has(t)) L.push(this.ch.get(t));
    return L;
  }
  tinta(g, x, y) {
    const o = lienzo(x, y),
      q = o.getContext('2d');
    for (let b = 0; b < y; b += 2) for (let a = 0; a < x; a += 2) borde(q, a, b, this.an ? MG - a : b + 1, 0, this.C.orilla === 'zarzas');
    return o;
  }
  fondo(g, t, dibujaFlecha) {
    this.mundo(g, () => {
      for (const c of this.cercanos) g.drawImage(c.fondo, c.sx, c.sy);
      const lar = this.Anc * T + MG * 2;
      for (const m of this.muros.slice(-2)) {
        g.globalAlpha = tope((t - m.t0) / 1100);
        const o = (m.im ??= this.an ? this.tinta(g, MG, lar) : this.tinta(g, lar, MG));
        if (this.an) {
          g.drawImage(o, m.a * T - MG, -MG);
          p(g, NOCHE, m.a * T - MG - 500, -MG, 500, lar);
        } else {
          g.drawImage(o, -MG, -m.a * T);
          p(g, NOCHE, -MG, -m.a * T + MG, lar, 500);
        }
        g.globalAlpha = 1;
      }
      const s = this.salida(this.b),
        [i, j] = this.cel(s.a, s.lado ? this.Anc - 1 : 0);
      if (this.ch.has(s.t)) {
        g.save();
        g.translate(j * T + 8, i * T + 8);
        g.rotate(this.an ? (s.lado ? 0 : PI) : s.lado ? -PI / 2 : PI / 2);
        dibujaFlecha(g);
        g.restore();
      }
    });
  }
  /* mete en L, con su orden, todo lo que no pinta el juego */
  cosas(g, t, L) {
    const n = this.n,
      ia = this.i0,
      mete = (z, f) => L.push([z - ia, () => this.mundo(g, f)]),
      ag = (i, j) => {
        const q = t - (n.ag.get((i - ia) * 99 + j - this.j0) ?? -9e9);
        return q > 0 && q < 620 ? S(q / 36) * 3 * (1 - q / 620) : 0;
      };
    for (const c of this.cercanos) {
      for (const o of c.orla)
        if (this.cerca(o.x, o.y - 16)) {
          const v = /^(arb|sec|mat)/.test(o.k) ? S(t / 990 - o.x * 0.045 - o.y * 0.03) * (o.k[0] === 'm' ? 1 : 0.9) : 0;
          mete(o.y / T - 1, () => {
            const s = oscuro(o.k, o.os),
              X = o.x - 16,
              Y = o.y - 39;
            if (Math.abs(v) < 0.4) return g.drawImage(s, X, Y);
            for (let b = 0; b < 5; b++) g.drawImage(s, 0, b * 8, 48, 8, X + R(v * [1, 0.75, 0.45, 0.2, 0][b]), Y + b * 8, 48, 8);
          });
        }
      for (const o of c.ob) {
        const x = o.j * T,
          y = o.i * T;
        if (!this.cerca(x + 8, y)) continue;
        const w = 's✱'.includes(o.c || '-')
          ? ag(o.i, o.j) ||
            (o.c === 's' && (t + o.i * 2310 + o.j * 1370) % 6200 < 2000 && o.i
              ? S((((t + o.i * 2310 + o.j * 1370) % 6200) / 2000) * PI * 4) * 1.4
              : 0)
          : 0;
        const te = 's◉'.includes(o.c || '-') && tembleque(n, o.i - ia, o.j - this.j0, t);
        if (o.k)
          mete(o.i + ('s✱◉'.includes(o.c || '-') ? 0.3 : 0), () => {
            if (te) return mata(g, o.k, x + 8, y + 16, te[0], te[1]);
            if (o.c === '▦' && n.yo.i + ia < o.i && n.yo.i + ia > o.i - 3 && Math.abs(n.yo.j + this.j0 - o.j) < 2) g.globalAlpha = 0.55;
            if (w) flota(g, cosa(o.k), w, x - 8 + o.dx, y - 23);
            else g.drawImage(cosa(o.k), x - 8 + o.dx, y - 23);
            g.globalAlpha = 1;
          });
        if (o.cab)
          mete(o.i + 0.01, () => {
            for (const e of [-7, -1])
              for (let q = 0; q < 16; q++) {
                const Y = y + 8 + e + R(S((q / 16) * PI) * 1.5);
                p(g, K, x + 8 + q, Y + 1);
                p(g, '#a9ad95', x + 8 + q, Y);
              }
          });
      }
      if (c.esp)
        for (const [i, q, x, y] of c.esp.filas) {
          const I = i + c.i0;
          if (!this.cerca(this.an ? c.j0 * T + 160 : n.cam[0] + (this.j0 - 1) * T, I * T, 200)) continue;
          mete(I + 0.3, () => {
            const X = x + (c.j0 - 1) * T,
              Y = y + (c.i0 - 1) * T;
            g.drawImage(q, X, Y);
            for (let j = 0; j < CO; j++) {
              const w = ag(I, j + c.j0);
              if (w && c.m.get(cl(I, j + c.j0)) === '✱') {
                const sx = (j + 1) * T - x - 4;
                g.drawImage(q, sx, 0, 24, 64, X + sx + R(w), Y, 24, 64);
              }
            }
          });
        }
      const h = c.casa;
      if (h && this.cerca(h.j * T + 88, h.i * T + 64, 130)) {
        const l = casaMundo(g, h.k, t, { puerta: h.puerta, sac: h.sac && t - h.sac < 300 && Math.floor((t - h.sac) / 60) % 2 ? 1 : 0 }),
          en = (f) => {
            g.save();
            g.translate(h.j * T + 1, h.i * T - l.oy);
            f();
            g.restore();
          };
        this.mundo(g, () => {
          en(l.suelo);
          l.forEach(([z, f]) => z < 0 && en(f));
        });
        l.forEach(([z, f]) => {
          if (z >= 0) mete(z + h.i, () => en(f));
        });
        h.luz = () => this.mundo(g, () => en(l.luz));
      } else if (h) h.luz = null;
    }
    for (const z of this.dor)
      if (this.cerca(z.j * T + 8, z.i * T)) mete(z.i + 0.05, () => dormido(g, z.zt, z.j * T + 8, z.i * T + 15 + z.zdy, t, -1, z.k));
    const ult = this.muros[this.muros.length - 1];
    for (const m of this.muros.slice(-2)) if (m === ult || t - ult.t0 < 1500) this.cierra(g, t, m, mete);
  }
  /* lo que crece detras de ti */
  cierra(g, t, m, mete) {
    const an = this.an,
      lar = this.Anc * T,
      ti = this.C.orilla;
    m.L ??= CIERRE[ti].flatMap(([d, paso, F, os]) => {
      const o = [],
        ps = an ? paso * 0.8 : paso;
      for (let n = -3; n * ps < lar + 44; n++) {
        const u = n * ps + az(n, d) * 5,
          e = (az(d, n) - 0.5) * 4,
          r = az(n * 5, m.a + d) * 380 + Math.abs(u - lar / 2) * 0.7,
          k = F[Math.floor(az(n * 7, m.a + d) * F.length)];
        o.push(an ? { k, x: R(m.a * T - d + e), y: R(u + 14), os, r } : { k, x: R(u), y: R(-m.a * T + d + 12 + e), os, r });
      }
      return o;
    });
    for (const o of m.L) {
      if (!this.cerca(o.x, o.y - 12)) continue;
      const v = tope((t - m.t0 - o.r) / 420);
      if (v <= 0) continue;
      const h = Math.min(40, R(40 * (v + S(v * PI) * 0.18))),
        q = this.n.zs.some((z) => z.sigue && Math.abs((z.j + this.j0) * T + 8 - o.x) < 14 && Math.abs((z.i + this.i0) * T + 14 - o.y) < 16)
          ? R(S(t / 40) * 1.5)
          : v < 1
            ? R(S(t / 28 + o.x) * 1.2)
            : 0;
      mete(o.y / T - 1 + 0.15, () => g.drawImage(oscuro(o.k, o.os), 0, 0, 48, h, o.x - 16 + q, o.y - h + 1, 48, h));
    }
    if (ti !== 'zarzas') return; // en Las Espinas, ademas, una pared de zarza seguida
    m.e ??= an
      ? espesura(2, FI, (i, j) => j >= 0 && j < 2 && i >= -2 && i < FI + 2, 3)
      : espesura(CO, 2, (i, j) => i >= 0 && i < 2 && j >= -2 && j < CO + 2, 3);
    const I = an ? 0 : -m.a,
      J = an ? m.a - 2 : 0;
    for (const [i, c, x, y] of m.e.filas) {
      const X = x + (J - 1) * T,
        Y = y + (I - 1) * T;
      for (let a = 0; a < c.width; a += 16) {
        const n = Math.floor((X + a) / T),
          v = tope((t - m.t0 - az(n, i + I) * 420 - 80) / 420);
        if (v <= 0 || !this.cerca(X + a + 8, Y + 40)) continue;
        const h = R(64 * v);
        mete(i + I + 0.16, () => g.drawImage(c, a, 0, 16, h, X + a, Y + 64 - h, 16, h));
      }
    }
  }
  /* el que se despierta, mientras se levanta. false: ya anda */
  levanta(g, z, x, y, t) {
    const d = (t - z.des.t0) * 1.5,
      quieto = z.i === z.a.i && z.j === z.a.j;
    if (z.andado || d > DESP) return false;
    if (!quieto) {
      z.andado = 1;
      return false;
    }
    dormido(g, z.des.zt, x, y + 7 + z.des.zdy, t, d, z.des.k);
    return true;
  }
  encima(g, t) {
    for (const c of this.cercanos) c.casa?.luz?.();
    this.ho = this.ho.filter((o) => t - o.t < 700);
    this.mundo(g, () => {
      for (const o of this.ho) {
        const e = (t - o.t) / 650;
        if (e <= 0 || e >= 1) continue;
        g.globalAlpha = 1 - e * e;
        for (let k = 0; k < 9; k++)
          p(
            g,
            ['#6b6a2c', '#93903f', '#7a5530', '#d6c27a'][k % 4],
            R(o.j * T + 8 + (az(k, o.i) - 0.5) * 34 * e),
            R(o.i * T + 6 + (az(k, o.j) - 0.8) * 24 * e + 20 * e * e),
            2,
            2,
          );
        g.globalAlpha = 1;
      }
    });
  }
  /* para probar: te deja al lado de la salida */
  aLaSalida() {
    const s = this.salida(this.b),
      n = this.n,
      d = this.deT(...this.cel(s.a, 1));
    if (d !== this.t) this.corre(d);
    const [i, j] = this.cel(s.a, s.lado ? this.Anc - 2 : 1);
    n.yo = { i: i - this.i0, j: j - this.j0 };
    n.a = { ...n.yo };
    n.cam = null;
  }
}

export { Sinfin };
