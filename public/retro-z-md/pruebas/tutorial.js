// El tutorial: el espiritu, lo que dice en cada mapa y el brillo de lo que hay que coger.
import { MISION, faltan } from './partida.js';
import { PI, S, T, eli, lienzo, mez, rs, tope } from './base.js';
import { CAT, PILA, RECO } from './materiales.js';
import { nodoHtml } from './paneles.js';
import { suena } from './sonido.js';

const R = Math.round;
/* ---- el dibujo: tu mismo personaje, en azul palido y sin piernas ---- */
const tonos_ = {};
const palido = (pose) =>
  (tonos_[pose] ??= (() => {
    const t = window.ZMD.elYo(pose),
      c = lienzo(t.width, t.height),
      g = c.getContext('2d');
    g.drawImage(t, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height),
      q = d.data;
    for (let i = 0; i < q.length; i += 4)
      if (q[i + 3]) {
        const l = (q[i] * 0.35 + q[i + 1] * 0.5 + q[i + 2] * 0.15) / 255;
        [q[i], q[i + 1], q[i + 2]] =
          l < 0.12 ? [38, 62, 92] : l < 0.32 ? [92, 132, 168] : l < 0.6 ? [142, 188, 212] : l < 0.8 ? [186, 222, 234] : [236, 250, 252];
      }
    g.putImageData(d, 0, 0);
    return c;
  })());
let hoja = null;
function espiritu(pose, t) {
  hoja ??= lienzo(18, 22);
  const g = hoja.getContext('2d');
  g.clearRect(0, 0, 18, 22);
  g.drawImage(palido(pose), 0, 0, 18, 14, 0, 0, 18, 14);
  for (let y = 14; y < 22; y++) {
    const a = Math.floor(11 - (y - 13) * 1.3),
      x = 9 - a / 2 + S(t / 260 + y / 1.6) * 1.5;
    if (a > 0 && !(y > 17 && (y + Math.floor(t / 200)) % 3 === 0)) rs(g, y % 2 ? '#8ebcd4' : '#badeea', [[R(x), y, a, 1]]);
  }
  return hoja;
}
function pintaEspiritu(g, x, y, t) {
  const X = R(x),
    Y = R(y + S(t / 520) * 2.5);
  g.globalAlpha = 0.13;
  eli(g, '#badeea', X, Y + 2, 17, 15);
  eli(g, '#badeea', X, Y + 2, 12, 11);
  g.globalAlpha = 0.9;
  g.drawImage(espiritu('base', t), X - 9, Y - 10);
  g.globalAlpha = 1;
}
/* ---- el reflejo dorado: un barrido corto cada pocos segundos ---- */
const CADA = 3600;
let brillo_ = null;
function reflejo(g, d, x, y, t) {
  const q = t % CADA;
  if (q > 900) return;
  if (brillo_?.width !== d.width || brillo_.height !== d.height) brillo_ = lienzo(d.width, d.height);
  const h = brillo_.getContext('2d'),
    a = (q / 900) * (d.width + 12) - 8;
  h.globalCompositeOperation = 'copy';
  h.drawImage(d, 0, 0);
  h.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < d.height; i++) {
    const u = Math.floor(a - (i - d.height / 2) * 0.6);
    h.fillStyle = '#ffd45a';
    h.fillRect(u - 2, i, 7, 1);
    h.fillStyle = '#fff6c8';
    h.fillRect(u, i, 3, 1);
  }
  g.drawImage(brillo_, x, y);
}
const plural = (k, v) => `${v} ${k}${v > 1 ? 's' : ''}`;
const junta = (F) =>
  F.map(([k, v]) => plural(k, v))
    .join(', ')
    .replace(/, ([^,]*)$/, ' y $1');
/* ---- lo que dice. [texto, casilla a la que se acerca] ---- */
const PILLADO = [
  'Justo así morí yo. Venga, otra vez.',
  'Solo quería un abrazo. Con dientes.',
  'Vas mejorando. Yo aquí ya iba por la quinta.',
  'Llevo la cuenta, pero no te la digo.',
];
const MINA = 'La encontraste. Con el pie, pero la encontraste.';
const SALUDO = 'Tranquilo, ya no muerdo. Dormí aquí antes que tú.';
const cerca = (n, i, j, d = 1) => Math.abs(n.yo.i - i) + Math.abs(n.yo.j - j) <= d;
/* id, evento (o '' en cualquier paso), condicion, frases */
const GUION = {
  1: [
    ['ini', 'ini', null, [['Ese no te ve: lo tapa la pared. Mira el ojo de arriba, cerrado.', [1, 3]]]],
    ['pila', '', (n) => cerca(n, 7, 4) && n.en(7, 4) === 'Σ', [['Rebusca ahí. Hace ruido, así que después corre.', [6.2, 3]]]],
    [
      'ruido',
      'coge',
      (n) => n.lista.includes('piedra'),
      [['¿Ves? Todo el que esté en ese círculo te oye. Ojo amarillo: te busca.', [6.2, 3]]],
    ],
    ['corre', '', (n) => n.yo.i >= 9 && n.lista.includes('piedra'), [['No mires atrás. Yo miré.', [9.6, 2.6]]]],
  ],
  2: [
    ['ini', 'ini', null, [['Coge esa madera. Lo que está suelto no hace ruido.', [1, 3.4]]]],
    [
      'mata',
      '',
      (n) => n.lista.length > 0 && n.yo.i >= 2 && n.yo.i <= 5 && n.en(n.yo.i, n.yo.j) !== 's',
      [['Al arbusto. Ahí dentro no te ven, salvo que te pisen.', [3.6, 6.6]]],
    ],
    [
      'ahora',
      '',
      (n, h) =>
        h.has('mata') &&
        n.yo.i > 2 &&
        n.yo.i < 7 &&
        n.en(n.yo.i, n.yo.j) === 's' &&
        n.zs[0]?.e === 'vaga' &&
        Math.abs(n.zs[0].j - n.yo.j) > 2 &&
        Math.sign(n.zs[0].d?.[1]) === Math.sign(n.zs[0].j - n.yo.j),
      [['Ahora, que se aleja.', null]],
    ],
    ['todo', 'coge', (n) => !faltan(n.pt, n.guia.lleva()).length, [['Con esto ya tienes mesa.', null]]],
  ],
  3: [
    ['ini', 'ini', null, [['Coge esa madera, que siempre viene bien.', [1.4, 2.6]]]],
    [
      'no',
      'nocabe',
      null,
      [
        ['Ay, se me olvidó. Solo tienes un hueco.', null],
        ['Abre la mochila y suéltala. Se queda en el suelo.', null],
      ],
    ],
    ['ya', 'suelta', (n) => !!n.aqui()?.k && n.aqui().k !== 'madera', [['Eso es. Ahora coge la tela.', null]]],
    ['una', 'coge', (n) => n.lista.includes('tela'), [['Una más y te haces el zurrón. Esta te la dejo a ti.', null]]],
    ['todo', 'coge', (n) => !faltan(n.pt, n.guia.lleva()).length, [['Dos telas. Eso ya es casi una mochila.', null]]],
  ],
  4: [
    ['suya', 'explota', null, [['Ellos tampoco miran.', null]]],
    ['todo', 'coge', (n) => !faltan(n.pt, n.guia.lleva()).length, [['Lo tienes. A la salida, y sin bailar.', null]]],
  ],
};
/* En el claro, segun la mision y si ya tienes lo que pide */
const CLARO = {
  hoguera: [[['Falta una piedra. Yo sé dónde hay.', null]], [['Ya está todo. Coge el martillo y levanta la hoguera.', null]]],
  mesa: [
    [
      ['Cada cosa que construyas te da algo. Acércate y tócala.', null],
      ['Ahora hace falta una mesa. Son 2 maderas.', null],
    ],
    [['Con eso hay mesa. Coge el martillo.', null]],
  ],
  zurron: [
    [
      ['En la mesa se fabrica todo. Tócala cuando quieras.', null],
      ['Con 2 telas te haces un zurrón. Cabe el doble.', null],
    ],
    [['Ve a la mesa y hazte el zurrón.', null]],
  ],
  mapa: [
    [
      ['Ahora llevas dos cosas distintas. Yo solo llevo penas.', null],
      ['Te falta un mapa: 2 telas y 1 madera.', null],
    ],
    [['A la mesa. El mapa no se dibuja solo.', null]],
  ],
};
const FIN = [
  ['Ya eliges tú adónde ir.', null],
  ['Yo me quedo cuidando el fuego. No es que tenga prisa.', null],
];
/* Lo que hay suelto en el claro la primera vez */
const SUELO = [
  [1, 2, 'w'],
  [7, 3, 'w'],
  [4, 6, 'p'],
];
/* ---- la primera vez: baja del cielo, da una vuelta y aterriza ---- */
const E0 = 1500,
  E1 = 2700,
  E2 = 4500,
  E3 = 5500,
  E4 = 6100,
  CX = 94,
  CY = 70,
  RA = 30,
  FX = 122,
  FY = 126;
const bez = (a, b, c, d, q) => a * (1 - q) ** 3 + 3 * b * q * (1 - q) ** 2 + 3 * c * q * q * (1 - q) + d * q ** 3;
const sua = (q) => q * q * (3 - 2 * q);
function vuelo(t, techo) {
  if (t < E1) {
    const q = tope((t - E0) / (E1 - E0));
    return [bez(166, 166, CX + RA, CX + RA, q), bez(techo, 6, 36, CY, q)];
  }
  if (t < E2) {
    const a = ((t - E1) / (E2 - E1)) * 2 * PI;
    return [CX + Math.cos(a) * RA, CY + S(a) * RA * 0.72];
  }
  if (t < E3) {
    const q = sua((t - E2) / (E3 - E2));
    return [bez(CX + RA, CX + RA, FX + 16, FX, q), bez(CY, CY + 26, FY - 4, FY, q)];
  }
  return [FX, FY];
}
const tiempo = (tx) => 1900 + tx.length * 72;

class Guia {
  constructor(n) {
    this.n = n;
    this.caidas = 0;
    this.nueva();
  }
  /* al entrar en cualquier sitio */
  nueva() {
    this.dicho = new Set();
    this.cola = [];
    this.linea = null;
    this.pos = null;
    this.meta = null;
    this.cuento = null;
    this.quieto = performance.now();
    this.cayo = null;
    this.velo = 0;
    this.ruido = null;
  }
  get mapa() {
    return this.n.lug?.tuto || 0;
  }
  get activo() {
    const { pt, casa } = this.n;
    return this.mapa > 0 || (casa && (!pt.hecho.mapa || !!pt.guia));
  }
  entra() {
    const n = this.n,
      pt = n.pt,
      caida = this.cayo?.por;
    this.nueva();
    this.aparece = 0;
    if (!this.activo) return;
    if (n.casa) {
      if (!pt.guia && !pt.hecho.mapa) this.aparece = 1;
      else if (!pt.hecho.mapa) this.claro();
      return;
    }
    if (caida) {
      this.velo = performance.now();
      this.di([[caida === 'mina' ? MINA : PILLADO[Math.min(PILLADO.length - 1, this.caidas - 1)], null]]);
      this.dicho.add('ini');
    } else this.caidas = 0;
    if (this.mapa === 4) {
      if (pt.cuento) this.sinCuento();
      else this.cuento = { t: 0, n: 0 };
    }
    if (this.mapa === 4 && pt.cuento && !caida) this.di([['Las que quedan tienen antena. Mira dónde pisas.', null]]);
    this.pasa('ini');
  }
  /* el primer zombi y su mina ya han volado */
  sinCuento() {
    const n = this.n;
    n.zs = n.zs.filter((z) => z.i !== 2);
    n.m[2][3] = '.';
    n.hoyos.push([2, 3]);
    this.cuento = null;
  }
  di(L, espera) {
    if (!espera) {
      this.cola = [];
      this.linea = null;
    }
    this.cola.push(...L);
  }
  /* lo que ya cuenta como tuyo, aunque aun vaya volando al almacen */
  lleva() {
    return this.n.casa ? this.n.trae : this.n.lista;
  }
  claro() {
    const n = this.n,
      pt = n.pt,
      m = MISION[pt.mis];
    if (!n.casa || !this.activo || this.aparece) return;
    pt.oido ??= {};
    if (pt.hecho.mapa) {
      if (!pt.oido.fin) this.di(FIN);
      pt.oido.fin = 1;
      return;
    }
    const f = CLARO[m?.k];
    if (!f) return;
    const F = faltan(pt, this.lleva()),
      L = this.suelto(),
      va = F.length ? 0 : 1,
      id = m.k + va;
    if (m.k === 'hoguera' && !va && L.length)
      return this.di([[L.some((o) => o[2] === 'madera') ? 'Vas a pasar frío. Coge esa madera.' : 'Coge también esa piedra.', [6, 2.6]]]);
    if (this.dicho.has(id)) return;
    this.dicho.add(id);
    const una = F.length === 1 && F[0][1] === 1,
      otra = m.k === 'hoguera' ? !(una && F[0][0] === 'piedra') : pt.oido[m.k];
    let D = !va && otra ? [[`Te falta${una ? '' : 'n'} ${junta(F)}. Vamos.`, null]] : f[va];
    if (!va) pt.oido[m.k] = 1;
    if (pt.reciente) D = [['Qué gustito. Me lo imagino, porque no siento nada.', [3, 6.2]], ...D];
    pt.reciente = 0;
    this.di(D);
  }
  /* lo que queda por coger, con su letra */
  suelto() {
    const n = this.n,
      L = [];
    n.m.forEach((f, i) => f.forEach((c, j) => (RECO[c] || PILA[c]) && L.push([i, j, RECO[c]?.k || n.dentro?.get(i * 99 + j)])));
    return L;
  }
  /* despues de cada turno y de cada cosa que pasa */
  pasa(ev) {
    const n = this.n;
    this.quieto = performance.now();
    this.ocio = 0;
    if (!this.activo || this.aparece) return;
    if (n.casa) {
      if (ev === 'coge' && !n.pt.hecho.hoguera) {
        if (!this.dicho.has('almacen')) {
          this.dicho.add('almacen');
          this.di([['Todo se guarda solo, ahí, en el almacén.', [4.6, 7.6]]]);
          if (!this.suelto().length) {
            const q = this.cola;
            this.claro();
            this.di([...q, ...this.cola]);
          }
        } else if (!this.suelto().length) this.claro();
      }
      return this.busca();
    }
    if (ev === 'nocabe' && this.mapa !== 3 && !this.dicho.has('no')) {
      this.dicho.add('no');
      this.di([['No te cabe. Yo ya no tengo bolsillos, no mires.', null]]);
    }
    for (const [id, e, si, L] of GUION[this.mapa] || []) {
      if (this.dicho.has(id) || (e && e !== ev) || (si && !si(n, this.dicho))) continue;
      this.dicho.add(id);
      this.di(L);
      if (id === 'ruido') this.ruido = { i: n.yo.i, j: n.yo.j, r: CAT[PILA.Σ].ruido, t: this.quieto };
    }
    this.busca();
  }
  /* cual brilla: lo que aun falta, y de eso lo mas cercano */
  busca() {
    const n = this.n,
      y = n.yo,
      F = new Set(faltan(n.pt, n.guia.lleva()).map((f) => f[0]));
    let L = this.suelto();
    if (n.casa) L = n.pt.hecho.hoguera ? [] : L;
    else if (this.mapa === 3 && !this.dicho.has('no') && !n.lista.length && L.some((o) => o[2] === 'madera'))
      L = L.filter((o) => o[2] === 'madera');
    else L = L.filter((o) => F.has(o[2]));
    L.sort((a, b) => Math.hypot(a[0] - y.i, a[1] - y.j) - Math.hypot(b[0] - y.i, b[1] - y.j));
    this.meta = L[0] ? L[0][0] * 99 + L[0][1] : null;
  }
  /* mientras aparece o cuenta su historia no se juega */
  get manda() {
    return !!this.aparece || !!this.cuento || !!this.cayo;
  }
  /* un toque adelanta lo que este diciendo */
  toca() {
    if (this.aparece && this.aparece < E3) return void (this.aparece = E3);
    const l = this.linea;
    if (!l) return;
    if (l.t < l.tx.length * 26) l.t = l.tx.length * 26;
    else l.t = 1e9;
  }
  historia(dt) {
    const c = this.cuento,
      n = this.n,
      z = n.zs.find((z) => z.i === 2);
    c.t += dt;
    const PASOS = [2600, 3400, 4200, 6600, 7400, 8200, 9000];
    if (!c.a) {
      c.a = 1;
      this.di([['Yo también tuve un mapa. Lo dibujé una noche como esta…', [0.6, 1.6]]]);
    }
    if (c.t > 4600 && !c.b) {
      c.b = 1;
      this.di([['…y lo llevaba en la mano justo cuando apareció…', [0.6, 1.6]]]);
    }
    if (c.n < PASOS.length && c.t > PASOS[c.n] && z) {
      c.n++;
      z.e = 'ataca';
      n.zs.forEach((o) => (o.a = { i: o.i, j: o.j }));
      n.a = { ...n.yo };
      z.j--;
      n.an = { t0: performance.now() };
      n.pinta2();
      if (c.n === PASOS.length) {
        n.zs = n.zs.filter((o) => o !== z);
        n.m[2][3] = '.';
        n.hoyos.push([2, 3]);
        n.bum.push({ i: 2, j: 3, t: performance.now() + 60 });
        suena(n, 'bum');
        n.pinta2();
        n.pt.cuento = 1;
        this.cuento = null;
        this.dicho.add('ini');
        this.di([
          ['…Bueno. Eso era una mina.', [0.6, 1.6]],
          ['Las que quedan tienen antena. Mira dónde pisas.', null],
        ]);
        this.busca();
      } else suena(n, 'paso');
    }
  }
  /* cada fotograma. tapado: hay un panel o una tarjeta delante */
  vive(dt, tapado) {
    const n = this.n;
    if (this.cayo && performance.now() - this.cayo.t > 1250) return n.va(n.mapa);
    if (!this.activo) return this.caja('');
    if (this.aparece && !tapado) {
      this.aparece += dt;
      if (this.aparece > E4 + 400) {
        this.aparece = 0;
        n.pt.guia = 1;
        this.pos = [FX, FY];
        n.verMis = false;
        n.pinta2();
        this.di([[SALUDO, [6, 6]]]);
        const q = this.cola;
        this.claro();
        this.di([...q, ...this.cola]);
        this.busca();
      }
    }
    if (this.cuento && !tapado) this.historia(dt);
    if (!tapado) {
      if (!this.linea && this.cola.length) {
        const [tx, e] = this.cola.shift();
        this.linea = { tx, e, t: 0 };
      }
      const l = this.linea;
      if (l) {
        l.t += dt;
        if (l.t > tiempo(l.tx)) this.linea = null;
      } else if (!this.manda && !this.ocio && !n.fin && !n.pt.hecho.mapa && performance.now() - this.quieto > 30000) {
        this.ocio = 1;
        this.di([['¿Sigues ahí? El fantasma soy yo.', null]]);
      }
    }
    const l = this.linea;
    this.caja(l && !tapado ? l.tx : '', l ? Math.floor(l.t / 26) : 0);
  }
  /* el cuadro tiene ya su tamaño; las letras van saliendo */
  caja(tx, n = 0) {
    const e = this.n.z0?.querySelector('[data-habla]');
    if (!e) return;
    if (e.hidden !== !tx) e.hidden = !tx;
    if (!tx) return;
    const [q, r] = e.querySelectorAll('span'),
      v = tx.slice(0, n);
    if (e._tx !== tx) {
      e._tx = tx;
      e.setAttribute('aria-label', tx);
      q.textContent = '';
    }
    if (q.textContent !== v || r.textContent !== tx.slice(n)) {
      q.textContent = v;
      r.textContent = tx.slice(n);
    }
  }
  pinta(g, t, dt, x, y) {
    const n = this.n;
    if (!this.activo || (this.aparece && this.aparece <= E0)) return;
    if (this.aparece) return this.baja(g, t, x);
    const l = this.linea,
      e = l ? l.e : n.casa && n.pt.hecho.mapa ? [2.4, 6.4] : null,
      d = e ? [(e[1] + 1.5) * T, (e[0] + 1.5) * T] : [x + (n.yo.j > n.W * 0.6 || (n.casa && n.yo.i > 5) ? -20 : 20), y - 10],
      v = 1 - Math.exp(-dt / 260);
    this.pos ??= d;
    this.pos = [mez(this.pos[0], d[0], v), mez(this.pos[1], d[1], v)];
    pintaEspiritu(g, ...this.pos, t);
  }
  /* hasta donde se oyo, quieto en el suelo mientras lo explica */
  circulo(g, t) {
    const o = this.ruido;
    if (!o) return;
    const e = t - o.t;
    if (e > 7000) return void (this.ruido = null);
    const r = tope(e / 500) * o.r * T,
      N = Math.round(r * 0.7);
    g.globalAlpha = tope((7000 - e) / 600) * 0.8;
    for (let a = 0; a < N; a++)
      if (a % 3 < 2) {
        const u = (a / N) * 2 * PI + t / 9000;
        rs(g, '#ffd45a', [[R((o.j + 1.5) * T + Math.cos(u) * r), R((o.i + 1.5) * T + S(u) * r), 2, 2]]);
      }
    g.globalAlpha = 1;
  }
  baja(g, t, x0) {
    const T_ = this.aparece,
      techo = Math.min(-34, (this.n.cam?.[1] ?? 0) - 24),
      [x, y] = vuelo(T_, techo),
      cu = tope((T_ - E3) / (E4 - E3)),
      luz = (X, Y, r, a) => {
        const f = g.createRadialGradient(X, Y, 0, X, Y, r);
        f.addColorStop(0, `rgba(170,220,240,${a})`);
        f.addColorStop(1, 'rgba(170,220,240,0)');
        g.fillStyle = f;
        g.fillRect(X - r, Y - r, 2 * r, 2 * r);
      };
    luz(x, y + 26, 46, 0.16);
    luz(x, y, 26, 0.34);
    this.n.mira = x < x0 ? -1 : 1;
    if (T_ < E3 + 500)
      for (let q = 22; q > 0; q--) {
        const u = T_ - q * 34;
        if (u < E0) continue;
        const [c, d] = vuelo(u, techo),
          s = q < 5 ? 4 : q < 12 ? 3 : q < 18 ? 2 : 1;
        g.globalAlpha = (1 - q / 23) * 0.7 * (T_ > E3 ? 1 - (T_ - E3) / 500 : 1);
        rs(g, q % 3 ? '#8ebcd4' : '#ecfafc', [
          [R(c + S(q * 1.7 + T_ / 160) * (q / 7)) - (s >> 1), R(d + Math.cos(q * 1.3) * (q / 9)) - (s >> 1), s, s],
        ]);
      }
    g.globalAlpha = 1;
    if (cu < 1) {
      const r = 4 + S(T_ / 90) * 0.8 + cu * 4;
      g.globalAlpha = 1 - cu;
      eli(g, '#8ebcd4', x, y, r + 2, r + 2);
      eli(g, '#ecfafc', x, y, r, r);
    }
    if (cu > 0) {
      const o = espiritu(T_ < E4 + 300 ? 'manos1' : 'base', t),
        z = Math.max(0, 1 - (T_ - E4) / 160),
        h = 22 * (cu < 1 ? 0.35 + cu * 0.85 : 1 + 0.2 * z),
        w = 18 * (cu < 1 ? 1.5 - cu * 0.55 : 1 - 0.05 * z);
      g.globalAlpha = 0.13 * cu;
      eli(g, '#badeea', x, y + 2, 17, 15);
      g.globalAlpha = 0.9 * cu;
      g.drawImage(o, 0, 0, 18, 22, R(x - w / 2), R(y + 12 - h), R(w), R(h));
    }
    const e = (T_ - E3) / 700;
    if (e > 0 && e < 1)
      for (let k = 0; k < 16; k++) {
        const a = (k * PI) / 8,
          r = 5 + e * (15 + (k % 3) * 5);
        g.globalAlpha = 1 - e;
        rs(g, k % 2 ? '#ecfafc' : '#8ebcd4', [[R(x + Math.cos(a) * r), R(y + S(a) * r * 0.8), 2, 2]]);
      }
    g.globalAlpha = 1;
  }
  /* como te pones tu mientras baja: lo miras y pegas un bote */
  pose() {
    const t = this.aparece;
    if (!t || t < E0 || t > E4) return null;
    if (t > E3 && t < E3 + 420) return ['susto1', S(((t - E3) / 420) * PI) * 9];
    return t < E3 ? ['base', 0] : null;
  }
  cae(por) {
    this.caidas++;
    this.cayo = { por, t: performance.now() };
    this.di([]);
  }
  /* se va a negro y vuelve a empezar */
  negro() {
    const t = performance.now();
    if (this.cayo) return tope((t - this.cayo.t - 750) / 400);
    if (!this.velo) return 0;
    const q = 1 - tope((t - this.velo) / 400);
    if (!q) this.velo = 0;
    return q;
  }
}
/* ---- la pregunta al pisar la salida ---- */
const PARA = { hoguera: 'la hoguera', mesa: 'la mesa', zurron: 'el zurrón', mapa: 'el mapa' };
function pregunta(n) {
  const m = MISION[n.pt.mis];
  if (n.casa) return { t: m.t, s: `Buscas ${junta(faltan(n.pt, n.guia.lleva()))} para ${PARA[m.k]}`, pide: 1, si: 'Empezar', no: 'Aún no' };
  const F = faltan(n.pt, n.lista);
  // fuera del tutorial, si ya no te cabe lo que falta, has hecho lo que podias
  if (F.length && (n.guia.mapa || F.some(([k]) => n.cabe(k))))
    return {
      t: `Te falta${F.length > 1 || F[0][1] > 1 ? 'n' : ''} ${junta(F)}`,
      s: 'Si vuelves, tendrás que salir otra vez',
      pide: 1,
      si: 'Volver igual',
      no: 'Seguir',
      fan: n.guia.mapa ? 'Yo también me iba siempre antes de tiempo.' : '',
    };
  const reto = m?.reto && (n.pt.retos[m.reto[2]] || 0) + (m.reto[2] === 'desp' ? n.desp : 0) < m.reto[1];
  return {
    t: reto || !m || F.length || !n.lista.length ? '¿Vuelves al claro?' : 'Lo tienes todo',
    s: reto ? `Te queda: ${m.reto[0].toLowerCase()}` : n.lista.length ? 'Te llevas esto al claro' : 'No llevas nada',
    si: 'Volver',
    no: 'Me quedo',
  };
}
const CARA = () => {
  const c = nodoHtml(['canvas', 'faz']);
  c.dataset.cara = '';
  return c;
};
/* la cara del espiritu en los cuadros de texto */
function pintaCara(c, t) {
  const g = c.getContext('2d');
  if (c.width !== 22) c.width = c.height = 22;
  g.imageSmoothingEnabled = false;
  g.clearRect(0, 0, 22, 22);
  g.drawImage(espiritu('base', t), 2, 2 + R(S(t / 520)));
}

export { CARA, Guia, SUELO, pintaCara, pregunta, reflejo };
