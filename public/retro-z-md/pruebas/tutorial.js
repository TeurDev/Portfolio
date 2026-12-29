// El tutorial: el espiritu, lo que dice en cada mapa y el brillo de lo que hay que coger.
import { MISION, faltan, nueva } from './partida.js';
import { PI, S, T, eli, lienzo, mez, rs, tope } from './base.js';
import { CAT, PILA, RECO } from './materiales.js';
import { nodoHtml } from './paneles.js';
import { lamento, suena, uuh } from './sonido.js';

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
/* v: 1 entero, 0 solo la bolita de luz */
function pintaEspiritu(g, x, y, t, v = 1) {
  const X = R(x),
    Y = R(y + S(t / 520) * 2.5);
  if (v < 1) {
    const a = 1 - v,
      r = 4 + S(t / 160) * 0.7,
      f = g.createRadialGradient(X, Y, 0, X, Y, 40);
    f.addColorStop(0, `rgba(170,220,240,${0.34 * a})`);
    f.addColorStop(1, 'rgba(170,220,240,0)');
    g.fillStyle = f;
    g.fillRect(X - 40, Y - 40, 80, 80);
    g.globalAlpha = a;
    eli(g, '#8ebcd4', X, Y, r + 2, r + 2);
    eli(g, '#ecfafc', X, Y, r, r);
    for (let i = 0; i < 6; i++) {
      const u = (t / 1900 + i / 6) % 1;
      g.globalAlpha = (1 - u) * a;
      rs(g, i % 2 ? '#8ebcd4' : '#ecfafc', [[R(X + S(i * 2.4 + t / 700) * (5 + u * 8)), R(Y - u * 20), 1, 1]]);
    }
    g.globalAlpha = 0.9 * v;
    const q = 0.35 + v * 0.65;
    if (v > 0) g.drawImage(espiritu('base', t), 0, 0, 18, 22, R(X - 9 * q), R(Y + 1 - 11 * q), R(18 * q), R(22 * q));
    g.globalAlpha = 1;
    return;
  }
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
/* La flecha dorada que dice «aquí». x, y: la punta */
function dorada(g, x, y, t, a) {
  const b = R(S(t / 230) * 2.4);
  const F = (c, d, al) => {
    g.globalAlpha = al;
    rs(g, c, [[x - 2 - d, y - 15 + b - d, 5 + 2 * d, 8 + d]]);
    for (let i = 0; i < 6; i++) rs(g, c, [[x - 6 + i - d, y - 7 + b + i, 13 - 2 * i + 2 * d, 1 + (d && i === 5 ? 1 : 0)]]);
    g.globalAlpha = 1;
  };
  F('#3a2508', 1, a * 0.55);
  F('#ffd45a', 0, a);
}
/* ---- lo que dice. [texto, casilla a la que se acerca] ---- */
const PILLADO = [
  'Justo así morí yo. Venga, otra vez.',
  'Solo quería un abrazo. Con dientes.',
  'Vas mejorando. Yo aquí ya iba por la quinta.',
  'Llevo la cuenta, pero no te la digo.',
];
const MINA = 'La encontraste. Con el pie, pero la encontraste.';
const SALUDO = [
  ['Tranquilo, ya no muerdo. Dormí aquí antes que tú.', [6, 6], 'reloj'],
  ['Cuando acabe de hablar, pulsa el reloj y sigo. Sin prisa: tengo toda la muerte.', [6, 6], 'reloj'],
  ['Menudo golpe te has dado con el coche. Te vi correr desde los árboles.', [6, 6]],
  ['Esto es el claro. Aquí ellos no entran. De momento.', [6, 6]],
];
/* lo que se explica una sola vez, con o sin tutorial */
const APARTE = {
  desp: [
    ['Para abrir Las Espinas tienes que despistar a uno: que te vea y luego te pierda.', null],
    ['Ponte detrás de un árbol o entra en un arbusto cuando no mire. Se cansará de buscarte.', null],
  ],
  hacha: [['El hacha, en la mano. Junto a un tronco caído, pulsa el rayo y lo corta.', null]],
  cristal: [['Esa ventana se rompe, pero suena mucho. Y los cristales, al pisarlos, también.', null]],
};
/* Botones que senala la flecha */
const BOT = {
  reloj: '.esperar',
  mano: '.esperar',
  rueda: '.rueda .arr',
  rayo: '[data-hz="accion"]',
  moch: '[data-hz="moch"]',
  mision: '.hud[data-hz="mision"]',
  mapa: '.hud[data-hz="vermapa"]',
  ojo: '[data-ojo]',
  casa: '[data-hz="casa"]',
};
const tiene = (n, k) => n.lista.filter((x) => x === k).length;
const en = (n, i, j) => n.yo.i === i && n.yo.j === j;
const salida = (n) => {
  for (let i = n.H - 1; i >= 0; i--) {
    const j = n.m[i].indexOf('X');
    if (j >= 0) return [i, j];
  }
};
/* Cada paso: di, lo que dice al empezar ([texto, casilla del espiritu, boton, adonde va la camara, zancadas de muestra]); a, adonde senala la flecha;
   b, el boton que toca; ok, cuando esta hecho. No obliga a nada: si te adelantas, se salta */
const falto = (n) => faltan(n.pt, n.lista).length > 0;
/* donde esta el zombi que ensena, y al lado, el espiritu */
const elZ = (n) => n.zs.at(-1) && [n.zs.at(-1).i, n.zs.at(-1).j];
const junto = (n) => n.zs.at(-1) && [n.zs.at(-1).i - 1.4, n.zs.at(-1).j + (n.zs.at(-1).j > 6 ? -1.6 : 1.6)];
const PASOS = {
  1: [
    {
      di: [
        ['¿Ves a ese de ahí? Antes era como tú. Si te ve, viene a por ti.', [4.6, 8], null, elZ],
        ['Pero ahora no puede verte: hay un muro en medio.', [4.6, 8], null, () => [6, 6]],
        ['El ojo de arriba te avisa. Cerrado: nadie te ha visto.', [1, 3], 'ojo'],
        ['Bajemos por este lado. Sígueme.', [3, 3]],
      ],
      a: () => [4, 2],
      ok: (n) => n.yo.i >= 4 || tiene(n, 'piedra'),
    },
    { di: [['Bajo esos escombros hay una piedra. Ponte encima.', [6, 3]]], a: () => [7, 4], ok: (n) => en(n, 7, 4) || tiene(n, 'piedra') },
    {
      di: [['Hay que rebuscar, y eso hace ruido. Pulsa la mano y prepárate para irte.', [6, 3], 'mano']],
      a: () => [7, 4],
      b: (n) => en(n, 7, 4) && 'mano',
      ok: (n) => tiene(n, 'piedra'),
    },
    {
      di: [
        ['Ese círculo es el ruido. Todo el que esté dentro te ha oído.', [6, 3]],
        ['Mira: sale a buscarte. El ojo está amarillo, pero aún no te ha visto.', junto, null, elZ],
        ['No estemos aquí cuando llegue. Las luciérnagas marcan la salida.', [9, 3]],
      ],
      a: salida,
    },
  ],
  2: [
    {
      di: [['Aquí no hay muros, solo arbustos. Primero coge esa madera.', [0.4, 6]]],
      a: () => [1, 5],
      ok: (n) => tiene(n, 'madera') > 0,
    },
    {
      di: [
        ['Lo que está suelto no hace ruido. Ahora, cuidado con ese.', junto, null, elZ],
        ['Va y viene siempre por la misma línea, a zancadas.', junto, null, elZ, 2],
        ['Tócalo y verás hasta dónde ve.', junto, null, elZ],
      ],
      mira: elZ,
      ok: (n) => n.guia.toco || n.guia.anduvo,
    },
    {
      di: (n) => [
        ...(n.guia.toco ? [['Lo rojo es lo que ve. Si no lo pisas, no existes.', junto, null, elZ]] : []),
        ['Los arbustos te esconden aunque pase al lado. Métete en ese.', [2, 9]],
      ],
      a: () => [3, 8],
      espera: 1,
      ok: (n) => en(n, 3, 8) || n.yo.i >= 5,
    },
    { di: [], a: () => [5, 8], espera: 1, ok: (n) => en(n, 5, 8) || n.yo.i >= 6 },
    {
      di: [['Aquí dentro no te ve. El reloj sirve para esperar sin moverte.', [4, 9.4], 'reloj']],
      a: () => [9, 8],
      espera: 1,
      ok: (n) => n.yo.i >= 8,
    },
    { di: [['Ni se ha enterado. Ahí tienes la otra madera.', [10, 9.6]]], a: () => [11, 8], ok: (n) => tiene(n, 'madera') > 1 },
    { di: [['Con esto ya hay mesa. Volvamos antes de que se dé cuenta.', null]], a: salida },
  ],
  3: [
    {
      di: [
        ['Esto era bosque hasta que lo talaron. Hay pocos sitios donde esconderse.', [2, 4.4]],
        ['Aquel está lejos. Mientras no te acerques, no te verá.', junto, null, elZ],
        ['Coge esa madera, que siempre viene bien.', [2, 4.4]],
      ],
      a: () => [3, 3],
      ok: (n) => n.lista.length > 0 || n.tirado.size > 0,
    },
    { di: [['Y ahí está la primera tela.', [4.4, 4.6]]], a: () => [5, 3], ok: (n) => en(n, 5, 3) || tiene(n, 'tela') },
    {
      di: [
        ['Ay, se me olvidó. Llevas madera, y solo tienes un hueco.', [4.4, 4.6]],
        ['Abre la mochila y suelta la madera. No se pierde: se queda en el suelo.', [4.4, 4.6], 'moch'],
      ],
      b: () => 'moch',
      panel: (n) => ['mochila', n.cabe('tela') ? 'cierra' : 'sueltat'],
      ok: (n) => tiene(n, 'tela') || n.cabe('tela'),
    },
    {
      di: [['Eso es. Ahora sí, coge la tela.', [4.4, 4.6]]],
      a: () => [5, 3],
      b: (n) => en(n, 5, 3) && 'mano',
      panel: () => ['mochila', 'cierra'],
      ok: (n) => tiene(n, 'tela'),
    },
    {
      di: [['Falta otra, más abajo. Te llevo.', [7, 2]]],
      a: (n) => n.guia.cual('tela'),
      ok: (n) => !falto(n),
    },
    { di: [['Dos telas: ya hay zurrón. A la salida.', null]], a: salida },
  ],
  4: [
    {
      di: [
        ['Alguien llenó esto de minas. Las que quedan asoman una antena: mira el suelo.', [3.4, 2.4]],
        ['Pisa por donde te marco y no te pasará nada.', [3.4, 2.4]],
      ],
      a: () => [5, 4],
      ok: (n) => tiene(n, 'madera'),
    },
    {
      di: (n) =>
        n.zs.length
          ? [['Para coger esa tela te va a ver ese. Tranquilo, es parte del plan.', junto, null, elZ]]
          : [['Ahora, esa tela.', [6.4, 5]]],
      a: () => [8, 6],
      ok: (n) => tiene(n, 'tela'),
    },
    {
      di: [['Quieto. Entre vosotros hay una mina. Espera con el reloj.', [7, 5], 'reloj']],
      b: () => 'reloj',
      ok: (n) => !n.zs.some((z) => z.i === 8 && z.j > 8 && z.e === 'ataca') || n.yo.i !== 8,
    },
    { di: [['Queda una tela, abajo a la izquierda.', [10, 2.4], null, () => [11, 1]]], a: (n) => n.guia.cual(), ok: (n) => !falto(n) },
    { di: [['Ya está todo. A la salida, y sin bailar.', null]], a: salida },
  ],
};
/* En el claro mandan la mision y lo que ya tengas. Los textos con id salen una sola vez */
const LISTO = {
  hoguera: ['Ya lo tenemos todo. Para construir está el martillo: ábrelo y elige la hoguera.', 'moch'],
  mesa: ['Ya puedes montar la mesa. Abre el martillo y elígela.', 'moch'],
  zurron: ['Toca la mesa y hazte el zurrón.'],
  mapa: ['Toca la mesa y dibuja el mapa.'],
};
const FALTA = {
  hoguera: [
    ['Nos falta una piedra, y aquí ya no quedan.', null],
    ['Fuera, en el bosque, hay de sobra. También están ellos, pero voy contigo.', null],
    ['Se sale por el camino de abajo.', null],
  ],
  mesa: [
    ['Todo lo que construyas sirve para algo. Toca el fuego y verás tu diario.', null],
    ['Con las manos vacías no llegarás lejos. Necesitas una mesa donde fabricar cosas.', null],
    ['Son 2 maderas. Conozco un sitio, pero hay uno dando vueltas.', null],
  ],
  zurron: [
    ['Aquí se fabrica todo: herramientas, ropa y bolsas. Tócala y vas tú solo hasta ella.', null],
    ['En los bolsillos solo te cabe una cosa distinta. Así vas a hacer muchos viajes.', null],
    ['Con 2 telas te haces un zurrón. Sé dónde queda algo de ropa vieja.', null],
  ],
  mapa: [
    ['Ahora llevas dos cosas distintas. Yo solo llevo penas.', null],
    ['Hasta ahora vas adonde te llevo yo. Con un mapa, eliges tú.', null],
    ['Hacen falta 2 telas y 1 madera. Te aviso: donde vamos, el suelo explota.', null],
  ],
};
/* La ayuda de Ajustes: todo seguido, sobre los botones de verdad. claro: que botones se ven */
const AYUDA = [
  ['reloj', 'El reloj espera un turno sin moverte. Si hay algo que coger, se vuelve una mano.', 1],
  ['rueda', 'Con las flechas andas. Cada paso es un turno: ellos también se mueven.', 1],
  ['rayo', 'El rayo usa lo que llevas en la mano, como el hacha. También coge cosas.', 0],
  ['mision', 'Tu misión: qué buscas y cuánto te falta.', 1],
  ['moch', 'En el claro, el martillo es para construir. Dentro ves lo que cuesta cada cosa.', 1],
  ['moch', 'Fuera, ese botón es tu mochila: ves lo que llevas y lo sueltas.', 0],
  ['mapa', 'El mapa. Púlsalo, elige una zona y sal a explorarla. Se dibuja en la mesa.', 1],
  ['ojo', 'El ojo. Cerrado: nadie te ve. Amarillo: te buscan. Rojo: corre.', 0],
  ['casa', 'La casa te saca de cualquier lío, pero pierdes lo que llevas.', 0],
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
const LETRA = 30;

class Guia {
  constructor(n) {
    this.n = n;
    this.caidas = 0;
    this.nueva();
  }
  /* al entrar en cualquier sitio */
  nueva() {
    this.cola = [];
    this.linea = null;
    this.pos = null;
    this.meta = null;
    this.fin = null;
    this.ruta = [];
    this.boton = '';
    this.paso = -1;
    this.esperando = 0;
    this.dicho = new Set();
    this.cuento = null;
    this.ayuda = null;
    this.quieto = performance.now();
    this.cayo = null;
    this.velo = 0;
    this.ruido = null;
    this.mirar = null;
    this.toco = this.anduvo = this.despierto = 0;
    this.bola = this.n.pt.salta ? 1 : 0;
    this.forma = this.bola ? 0 : 1;
    this.adios = 0;
    this.callate?.();
  }
  get mapa() {
    return this.n.lug?.tuto || 0;
  }
  get activo() {
    const { pt, casa } = this.n;
    return this.mapa > 0 || !!this.despierto || (casa && !pt.salta && (!pt.hecho.mapa || !!pt.guia));
  }
  /* si te saltaste el tutorial, espera en el claro hecho una bolita hasta que tengas mapa */
  get enBola() {
    const { pt, casa } = this.n;
    return casa && !!pt.salta && !pt.hecho.mapa;
  }
  nido() {
    const [i, j] = this.n.sede('hoguera');
    return [(j + 1.5) * T, (i + 1.5) * T - (this.n.pt.hecho.hoguera ? 30 : 4)];
  }
  /* la pregunta del principio */
  duda() {
    const n = this.n;
    n.preg = {
      t: '¿Te enseño a sobrevivir?',
      s: 'Son unos minutos y te acompaño yo.',
      si: 'Enséñame',
      no: 'Ya me apaño',
      hace: (si) => {
        n.pt.duda = 1;
        if (si) return this.sigue();
        n.pt.salta = 1;
        this.bola = 1;
        this.pista = performance.now() + 9000;
        this.aparte([['Como quieras. Me quedo aquí, donde irá tu hoguera. Si te lías, toca la luz.', null]]);
        this.sigue();
      },
    };
    n.pinta2();
  }
  /* habla aunque no haya tutorial, y al acabar se va */
  aparte(L) {
    this.despierto = 1;
    this.di([
      ...L,
      () => {
        if (this.cola.length) return; // viene otra detras
        this.despierto = 0;
        if (this.enBola) this.bola = 1;
      },
    ]);
  }
  cuenta(id) {
    const o = (this.n.pt.oido ??= {});
    if (o[id]) return;
    o[id] = 1;
    this.aparte(APARTE[id]);
  }
  /* tocar la bolita. x, y: donde */
  despierta(x, y) {
    if (!this.enBola || this.activo || !this.pos || Math.hypot(x - this.pos[0], y - this.pos[1]) > 20) return false;
    const { pt } = this.n,
      algo = pt.sal || Object.keys(pt.hecho).length || Object.values(pt.alm).some((v) => v) || this.n.trae.length;
    this.despierto = 1;
    this.bola = this.pista = 0;
    this.di([['¿Ya te has cansado de ir a ciegas?', null], () => (algo ? this.borra() : this.deCero())]);
    return true;
  }
  borra() {
    const n = this.n;
    n.preg = {
      t: '¿Empezar el tutorial?',
      s: 'Te enseño los misterios de este bosque, pero desde cero. Se borra tu partida: lo pierdes todo.',
      si: 'Sí, de cero',
      no: 'Mejor no',
      ojo: 1,
      hace: (si) => {
        if (si) this.di([['Buena elección. Olvida lo que sabías y despídete de tus cosas.', null], () => this.deCero()]);
        else this.aparte([['Tú verás. Aquí sigo, que prisa no tengo.', null]]);
      },
    };
    n.pinta2();
  }
  deCero() {
    const n = this.n;
    n.pt = nueva();
    n.pt.guia = n.pt.duda = 1;
    n.vista = undefined;
    n.verMis = false;
    n.alm = n.celebra = null;
    n.va('claro');
  }
  /* adonde mira la camara: lo que ensena la frase de ahora o lo que hay que tocar */
  foco() {
    if (this.enBola && this.despierto) return [3, 4];
    const f = this.linea ? this.linea.f : this.cola.length ? this.ult : this.mirar;
    return (typeof f === 'function' ? f(this.n) : f) || null;
  }
  tocado() {
    if (this.mapa !== 2 || this.toco || this.paso !== 1) return;
    this.toco = 1;
    this.cola = [];
    this.linea = null;
    this.sigue();
  }
  sigueViendo() {
    return this.mapa === 2 && this.toco && this.paso === 2 && !!(this.linea?.f || (!this.linea && this.cola.length));
  }
  /* una zancada de muestra, sin que pase el turno */
  zancada() {
    const n = this.n,
      z = n.zs[0];
    if (!z || z.e !== 'vaga') return;
    n.zs.forEach((o) => (o.a = { i: o.i, j: o.j }));
    n.a = { ...n.yo };
    let r = n.ronda(z);
    for (let k = 0; k < 6 && r.j === z.j; k++) r = n.ronda(r);
    [z.j, z.d, z.q] = [r.j, r.d, r.q];
    n.an = { t0: performance.now() };
    suena(n, 'paso');
  }
  entra() {
    const n = this.n,
      pt = n.pt,
      caida = this.cayo?.por;
    this.nueva();
    this.aparece = 0;
    pt.oido ??= {};
    if (!n.casa && !this.mapa) {
      if (MISION[pt.mis]?.k === '1.2') this.cuenta('desp');
      if (pt.hecho.hacha) this.cuenta('hacha');
    }
    if (!this.activo || this.despierto) return;
    if (n.casa) {
      if (pt.guia && !pt.duda) return this.di([() => this.duda()]);
      if (!pt.guia && !pt.hecho.mapa) {
        this.aparece = 1;
        this.aguarda = 0;
      }
      return this.sigue();
    }
    if (caida) {
      this.velo = performance.now();
      this.di([[caida === 'mina' ? MINA : PILLADO[Math.min(PILLADO.length - 1, this.caidas - 1)], null]]);
    } else this.caidas = 0;
    if (this.mapa === 4) {
      if (pt.cuento) this.sinCuento();
      else {
        this.cuento = { n: 0, t: 0 };
        return this.di([['Yo también tuve un mapa. Lo dibujé una noche como esta…', [0.6, 1.4]]]);
      }
    }
    this.sigue();
  }
  /* el primer zombi y su mina ya han volado */
  sinCuento() {
    const n = this.n;
    n.zs = n.zs.filter((z) => z.i !== 2);
    n.m[2][2] = '.';
    n.hoyos.push([2, 2]);
    this.cuento = null;
  }
  di(L) {
    this.cola.push(...L);
  }
  /* solo la primera vez en toda la partida */
  una(id, L) {
    const o = this.n.pt.oido;
    if (!o[id]) this.di(L);
    o[id] = 1;
  }
  /* lo que ya cuenta como tuyo, aunque aun vaya volando al almacen */
  lleva() {
    return this.n.casa ? this.n.trae : this.n.lista;
  }
  /* lo que queda por coger, con su letra */
  suelto() {
    const n = this.n,
      L = [];
    n.m.forEach((f, i) => f.forEach((c, j) => (RECO[c] || PILA[c]) && L.push([i, j, RECO[c]?.k || n.dentro?.get(i * 99 + j)])));
    return L;
  }
  /* lo mas cercano que aun falta, de un material o de cualquiera */
  cual(k) {
    const n = this.n,
      y = n.yo,
      F = new Set(n.casa ? ['madera', 'piedra'] : faltan(n.pt, n.lista).map((f) => f[0]));
    return this.suelto()
      .filter((o) => (k ? o[2] === k : F.has(o[2])))
      .sort((a, b) => Math.hypot(a[0] - y.i, a[1] - y.j) - Math.hypot(b[0] - y.i, b[1] - y.j))[0];
  }
  /* despues de cada turno y de cada cosa que pasa */
  pasa(ev) {
    const n = this.n;
    this.quieto = performance.now();
    this.ocio = 0;
    this.mirar = null;
    if (this.paso === 1) this.anduvo = 1;
    const y = n.yo;
    if (!n.casa && !this.mapa && n.m.some((f, i) => Math.abs(i - y.i) < 4 && f.some((c, j) => c === 'V' && Math.abs(j - y.j) < 4)))
      this.cuenta('cristal');
    if (!this.activo || this.aparece || this.cuento || this.despierto) return;
    if (!n.casa) {
      if (ev === 'nocabe' && this.mapa !== 3) this.otra('no', [['No te cabe. Yo ya no tengo bolsillos, no mires.', null]]);
      if (ev === 'explota') this.otra('suya', [['Ellos tampoco miran el suelo.', null]]);
      if (this.mapa !== 4 && n.zs.some((z) => z.e === 'ataca'))
        this.una('casa', [
          ['Ojo rojo: te ha visto. Corre, o ponte detrás de algo para que te pierda.', null],
          ['Si se complica, la casa te saca de aquí. Pero pierdes lo que llevas.', null, 'casa'],
        ]);
      if (this.mapa === 1 && ev === 'coge' && tiene(n, 'piedra'))
        this.ruido = { i: n.yo.i, j: n.yo.j, r: CAT[PILA.Σ].ruido, t: this.quieto };
    }
    this.sigue();
  }
  otra(id, L) {
    if (!this.dicho.has(id)) this.di(L);
    this.dicho.add(id);
  }
  /* en que paso vas: adonde ir, que boton toca y que decir */
  sigue() {
    const n = this.n;
    this.fin = null;
    this.boton = '';
    this.panel = null;
    if (this.activo && !this.aparece && !this.cuento && !this.despierto) n.casa ? this.enClaro() : this.fuera();
    const [y, f] = [n.yo, this.fin];
    this.ruta = f ? this.camino([y.i, y.j], f) : [];
    const o = n.pt.hecho.mapa ? null : (f && this.suelto().find((q) => q[0] === f[0] && q[1] === f[1])) || (n.casa ? null : this.cual());
    this.meta = o ? o[0] * 99 + o[1] : null;
  }
  fuera() {
    const n = this.n,
      L = PASOS[this.mapa];
    let k = Math.max(0, this.paso);
    while (L[k].ok?.(n)) k++;
    const p = L[k];
    if (k !== this.paso) {
      const vuelve = this.paso < 0 && this.caidas > 0;
      this.paso = k;
      this.anduvo = 0;
      const L = typeof p.di === 'function' ? p.di(n) : p.di;
      this.di(vuelve ? L.slice(-1) : L);
      this.mirar = (!vuelve && p.mira) || null;
    }
    this.fin = p.a?.(n) || null;
    this.boton = p.b?.(n) || '';
    this.panel = p.panel?.(n) || null;
    if (this.mapa === 2 && this.fin && n.m[this.fin[0]][this.fin[1]] === 'w' && en(n, ...this.fin)) this.boton = 'mano';
    if (this.mapa === 2 && this.boton === 'mano' && en(n, 1, 5))
      this.una('mano2', [['Mira el botón del centro: ahora es una mano. Púlsalo.', [0.4, 6.4], 'mano']]);
    if (this.mapa === 3 && this.fin && en(n, ...this.fin) && n.aqui() && n.cabe(n.aqui().k)) this.boton = 'mano';
    if (this.mapa === 4 && this.fin && en(n, ...this.fin) && n.aqui()) this.boton = 'mano';
    if (!p.espera) return;
    if (this.libre(this.fin)) {
      if (this.esperando) this.otra('ya' + k, [['Ya se aleja. ¡Ahora!', null]]);
      this.esperando = 0;
    } else {
      this.esperando = 1;
      const z = n.zs[0];
      if (this.paso === 4 && Math.abs(z.j - n.yo.j) < 3)
        this.otra('pegado', [['Pegado a ti, y nada. Ahora se da la vuelta.', null, null, elZ]]);
      if (this.paso < 4) this.una('espera', [['Espera a que pase. El reloj te deja quieto un turno.', null, 'reloj']]);
      this.boton = 'reloj';
    }
  }
  /* el de la ronda siempre anda igual: se prueba el camino entero antes de decirte que vayas */
  libre(f) {
    const n = this.n,
      z = n.zs[0];
    if (!z || z.e !== 'vaga') return true;
    let c = { ...z };
    for (const [i, j] of this.camino([n.yo.i, n.yo.j], f)) {
      if (n.ve(c, { i, j }) || (c.i === i && c.j === j)) return false;
      c = n.ronda(c, { i, j });
      if (c.i === i && c.j === j) return false;
    }
    return true;
  }
  /* el camino mas corto sin pisar minas. El final puede ser algo que se toca, como la mesa */
  camino(a, b) {
    const n = this.n,
      id = (i, j) => i * 99 + j,
      de = new Map([[id(...a), null]]),
      Q = [a],
      fin = id(...b);
    while (Q.length) {
      const c = Q.shift();
      if (id(...c) === fin) {
        const o = [];
        for (let q = c; q; q = de.get(id(...q))) o.unshift(q);
        return o.slice(1);
      }
      for (const [u, v] of [
        [1, 0],
        [0, 1],
        [0, -1],
        [-1, 0],
      ]) {
        const i = c[0] + u,
          j = c[1] + v,
          q = id(i, j);
        if (de.has(q)) continue;
        if (q !== fin && (n.tapa(i, j) || '~X'.includes(n.en(i, j)))) continue;
        if (n.en(i, j) === '#') continue;
        de.set(q, c);
        Q.push([i, j]);
      }
    }
    return [];
  }
  enClaro() {
    const n = this.n,
      pt = n.pt,
      o = pt.oido,
      m = MISION[pt.mis];
    if (pt.hecho.mapa) {
      this.una('fin', [
        ['Se acabó ir de mi mano: ya eliges tú adónde ir.', null],
        ['Toca el mapa y verás las zonas. Cada una tiene sus materiales y sus peligros.', null, 'mapa'],
        ['Mi trabajo acaba aquí. Si dudas con algún botón, en Ajustes está la ayuda.', null],
      ]);
      if (!o.vermapa) this.boton = 'mapa';
      return;
    }
    if (!LISTO[m?.k]) return;
    const F = faltan(pt, n.trae),
      L = pt.hecho.hoguera ? [] : this.suelto();
    if (pt.reciente) this.di([['Qué gustito. Me lo imagino, porque no siento nada.', [3, 6.2]]]);
    pt.reciente = 0;
    if (L.length && F.length) {
      if (L.length === 3) this.una('bien', [['Bien. Lo primero: la noche es larga, y sin fuego no la cuentas. Yo no la conté.', [6, 6]]]);
      this.una('mision', [['Arriba tienes tu misión: lo que hace falta y lo que ya tienes.', [6, 6], 'mision']]);
      if (L.length === 3 && !o.vermision) {
        this.boton = 'mision';
        return;
      }
      const c = this.cual('madera') || this.cual();
      this.una('frio', [
        ['Para el fuego hacen falta 2 maderas y 2 piedras. Algo queda por el suelo.', [6, 2.6]],
        [`Con las flechas andas. Ve a por esa ${c[2]}.`, [6, 2.6], 'rueda'],
      ]);
      this.fin = [c[0], c[1]];
      if (n.aqui()) {
        this.fin = [n.yo.i, n.yo.j];
        this.boton = 'mano';
        this.una('rayo', [['El botón del centro se ha vuelto una mano. Púlsalo y la coges.', null, 'mano']]);
      } else if (L.length < 3)
        this.una('almacen', [['Todo lo que traes se guarda solo en ese almacén. Coge también lo demás.', [4.6, 7.6]]]);
      return;
    }
    if (!F.length) {
      this.otra(m.k + 1, [[LISTO[m.k][0], null, LISTO[m.k][1]]]);
      this.boton = LISTO[m.k][1] || '';
      if (m.mesa) {
        this.fin = n.sede('mesa');
        this.panel = ['mesa', 'hacer'];
      }
      return;
    }
    // la primera vez explica; las demas, solo lo que falta
    const una = F.length === 1 && F[0][1] === 1,
      normal = m.k !== 'hoguera' || (una && F[0][0] === 'piedra');
    if (!o[m.k] && normal) this.di(FALTA[m.k]);
    else if (!this.dicho.has(m.k)) this.di([[`Te falta${una ? '' : 'n'} ${junta(F)}. Vamos.`, null]]);
    o[m.k] = 1;
    this.dicho.add(m.k);
    this.fin = salida(n);
  }
  /* mientras aparece, cuenta o habla no se juega ni pasa el turno */
  get manda() {
    return !!(this.aparece || this.cuento || this.cayo || this.linea || this.cola.length || this.ayuda);
  }
  /* el reloj de arena: primero acaba de escribir y luego pasa a la siguiente */
  toca() {
    if (this.aparece) {
      if (this.aparece > E0 && this.aparece < E3) {
        this.aparece = E3;
        this.callate?.();
        this.callate = lamento(this.n, 1);
      }
      return;
    }
    const l = this.linea;
    if (!l || this.n.tapado()) return;
    if (l.t < l.tx.length * LETRA) {
      l.t = l.tx.length * LETRA;
      l.i = l.tx.length;
      l.ve = 1;
      return;
    }
    this.linea = null;
    if (this.ayuda) return this.masAyuda();
    this.quieto = performance.now();
    if (!this.cola.length) this.ruido = null;
  }
  /* pulsar justo el boton del que habla vale como seguir */
  vale(h) {
    const l = this.linea;
    if (!l || this.ayuda || this.cola.length || !l.b || !BOT[l.b].includes(`"${h}"`)) return false;
    this.linea = null;
    return true;
  }
  abreAyuda() {
    this.ayuda = { k: -1, antes: this.linea };
    this.linea = null;
    this.masAyuda();
  }
  masAyuda() {
    const a = this.ayuda,
      n = this.n,
      z = n.z0,
      p = AYUDA[++a.k];
    if (!p) return this.cierraAyuda();
    z.classList.toggle('enclaro', !!p[2]);
    z.querySelector('[data-tur]').style.visibility = p[2] ? 'hidden' : '';
    for (const k of ['mision', 'mapa']) z.querySelector(BOT[k]).hidden = p[0] !== k;
    this.linea = { tx: p[1], e: null, b: p[0], t: 0, i: 0 };
  }
  cierraAyuda() {
    this.linea = this.ayuda?.antes || null;
    this.ayuda = null;
    this.n.pinta2();
  }
  historia(dt) {
    const c = this.cuento,
      n = this.n,
      z = n.zs.find((z) => z.i === 2);
    if (this.linea || this.cola.length || !z) return;
    c.t += dt;
    if (c.t < 430) return;
    c.t = 0;
    if (c.n === 5 && !c.b) {
      c.b = 1;
      return this.di([['…y lo llevaba en la mano justo cuando apareció…', [0.6, 1.4]]]);
    }
    c.n++;
    z.e = 'ataca';
    n.zs.forEach((o) => (o.a = { i: o.i, j: o.j }));
    n.a = { ...n.yo };
    z.j--;
    n.an = { t0: performance.now() };
    if (z.j > 2) {
      suena(n, 'paso');
      return n.pinta2();
    }
    // pisa la mina pegado a ti
    n.zs = n.zs.filter((o) => o !== z);
    n.m[2][2] = '.';
    n.hoyos.push([2, 2]);
    n.bum.push({ i: 2, j: 2, t: performance.now() + 40, grande: 1 });
    this.susto = performance.now();
    suena(n, 'bum');
    n.pt.cuento = 1;
    this.cuento = null;
    this.di([['…Bueno. Eso era una mina.', [0.6, 1.4]]]);
    this.sigue();
    n.pinta2();
  }
  /* cada fotograma. tapado: hay un panel o una tarjeta delante */
  vive(dt, tapado) {
    const n = this.n;
    if (this.cayo && performance.now() - this.cayo.t > 1250) return n.va(n.mapa);
    if (!this.activo && !this.ayuda) {
      this.senala('');
      return this.caja('');
    }
    if (this.aparece && !tapado) {
      // espera a que toques algo, que antes el navegador no deja sonar
      this.aguarda += dt;
      if (this.aparece > 1 || n.z0?.dataset.toca || this.aguarda > 6000) {
        const a = this.aparece;
        this.aparece += dt;
        if (a <= E0 && this.aparece > E0) this.callate = lamento(n);
      }
      if (this.aparece > E4 + 400) {
        this.aparece = 0;
        n.pt.guia = 1;
        this.pos = [FX, FY];
        this.di([...SALUDO, () => this.duda()]);
        n.pinta2();
      }
    }
    if (this.cuento && !tapado) this.historia(dt);
    const habla =
      !tapado && !this.aparece && performance.now() - (this.susto || -1e9) > 750 && (!this.velo || this.velo < performance.now() - 400);
    if (habla) {
      if (!this.linea && this.cola.length) {
        // al terminar la explicacion, la flecha del sitio
        const q = this.cola.shift();
        if (typeof q === 'function') return q();
        const [tx, e, b, f, salta] = q;
        this.linea = { tx, e, b, f, salta: salta || 0, t: 0, i: 0, ve: !f };
        this.ult = f;
        if (f) this.llega = 0;
      }
      const l = this.linea;
      // si hay que ensenar algo, primero llega la camara y luego habla
      if (l && !l.ve) l.ve = this.llega;
      if (l?.salta && l.ve && !n.an && l.t > (l.hechas = l.hechas ?? 0) * 900 + 200) {
        l.salta--;
        l.hechas++;
        this.zancada();
      }
      if (l?.ve) {
        l.t += dt;
        const q = Math.min(l.tx.length, Math.floor(l.t / LETRA));
        for (; l.i < q; l.i++) if (/\S/.test(l.tx[l.i]) && (!l.i || l.tx[l.i - 1] === ' ')) uuh(n, l.tx.slice(l.i).split(' ')[0]);
      } else if (!l && !this.manda && !this.ocio && !n.fin && !n.pt.hecho.mapa && performance.now() - this.quieto > 45000) {
        this.ocio = 1;
        this.di([['¿Sigues ahí? El fantasma soy yo.', null]]);
      }
    }
    const l = this.linea;
    if (n.casa && n.pt.guia && n.pt.hecho.mapa && n.pt.oido.fin && n.pt.oido.vermapa && !this.manda && !tapado) {
      n.pt.guia = 0;
      this.adios = performance.now();
      this.sigue();
    }
    this.caja(l?.ve && habla ? l.tx : '', l ? Math.floor(l.t / LETRA) : 0);
    this.apunta(tapado);
  }
  /* que boton senalar ahora */
  apunta(tapado) {
    const n = this.n,
      z = n.z0,
      l = this.linea;
    if (this.aparece || this.cuento || this.cayo || n.fin || n.haz || n.uso || n.preg || !z) return this.senala('');
    const P = z.querySelector('[data-mapg]:not([hidden]), [data-obrag]:not([hidden]), [data-panel]:not([hidden]), .pansg:not([hidden])');
    if (P) {
      if (l) return this.senala('');
      if (P.matches('[data-obrag]') && this.boton === 'moch' && n.casa) return this.senala('[data-ob="hacer"]:not(:disabled)');
      if (this.panel && P.dataset.panel === this.panel[0])
        return this.senala(`[data-panel="${this.panel[0]}"] [data-pb="${this.panel[1]}"]:not(:disabled)`);
      return this.senala('');
    }
    if (l) return this.senala(l.b && l.ve ? BOT[l.b] : '');
    this.senala(tapado ? '' : BOT[this.boton] || '');
  }
  senala(s) {
    const c = this.n.z0?.querySelector('[data-senal]'),
      e = s && this.n.z0.querySelector(s),
      r = e && e.getBoundingClientRect();
    this.que = r?.width ? s : '';
    if (!c) return;
    c.hidden = !this.que;
    if (!this.que) return;
    const a = this.n.z0.getBoundingClientRect(),
      sube = r.top - a.top < 130, // arriba del todo no cabe encima: senala desde abajo
      t = performance.now();
    c.style.left = Math.round(r.left - a.left + r.width / 2 - 26) + 'px';
    c.style.top = Math.round(sube ? r.bottom - a.top + 2 : r.top - a.top - 58) + 'px';
    if (c.width !== 26) {
      c.width = 26;
      c.height = 28;
    }
    const g = c.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, 26, 28);
    if (sube) g.setTransform(1, 0, 0, -1, 0, 28);
    dorada(g, 12, 23, t, 0.88);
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
    // tres puntos mientras escribe; el triangulo, cuando puedes seguir
    const c = e.querySelector('[data-sigue]'),
      g = c.getContext('2d'),
      t = performance.now();
    if (c.width !== 15) {
      c.width = 15;
      c.height = 10;
    }
    g.clearRect(0, 0, 15, 10);
    if (n < tx.length)
      for (let i = 0; i < 3; i++) {
        g.globalAlpha = Math.floor(t / 220) % 3 === i ? 1 : 0.35;
        rs(g, '#c8f53c', [[i * 5 + 1, 4, 3, 3]]);
      }
    else for (let i = 0; i < 5; i++) rs(g, '#c8f53c', [[3 + i, 2 + (Math.floor(t / 320) % 2) + i, 9 - 2 * i, 1]]);
    g.globalAlpha = 1;
  }
  /* el camino, en el suelo */
  senda(g, t) {
    if (this.linea || this.cola.length || !this.fin || this.boton === 'reloj') return;
    this.ruta.forEach(([i, j], n) => {
      g.globalAlpha = 0.32 + 0.3 * Math.max(0, S(t / 260 - n * 0.7));
      rs(g, '#ffd45a', [[(j + 1.5) * T - 1, (i + 1.5) * T + 3, 4, 3]]);
    });
    g.globalAlpha = 1;
  }
  pinta(g, t, dt, x, y) {
    const n = this.n;
    if (this.adios) {
      const q = (t - this.adios) / 900;
      if (q > 1 || !this.pos) this.adios = 0;
      else {
        pintaEspiritu(g, this.pos[0], this.pos[1] - q * q * 60, t, Math.max(0, 1 - q * 2));
        return;
      }
    }
    if ((!this.activo && !this.enBola) || (this.aparece && this.aparece <= E0)) return;
    if (this.aparece) return this.baja(g, t, x);
    if (this.enBola) {
      const [a, b] = this.nido(),
        v = 1 - Math.exp(-dt / 330);
      this.pos ??= [a, b];
      this.forma = mez(this.forma, this.bola ? 0 : 1, 1 - Math.exp(-dt / 200));
      if (Math.abs(this.forma - (this.bola ? 0 : 1)) < 0.02) this.forma = this.bola ? 0 : 1;
      this.pos = [mez(this.pos[0], a, v), mez(this.pos[1], b, v)];
      pintaEspiritu(g, ...this.pos, t, this.forma);
      if (this.pista > t && !this.manda) dorada(g, R(this.pos[0]), R(this.pos[1]) - 9, t, 0.8);
      return;
    }
    if (this.mirar && !this.linea && !this.cola.length) {
      const m = this.foco();
      if (m) dorada(g, R((m[1] + 1.5) * T), R((m[0] + 1.5) * T) - 12, t, 0.85);
    }
    const l = this.linea,
      f = this.fin,
      r = this.ruta,
      // va por delante, sin alejarse mucho
      p = !l && f && r.length > 1 ? r[Math.min(r.length - 1, 4)] : null,
      e = l ? (typeof l.e === 'function' ? l.e(n) : l.e) : this.mirar ? junto(n) : n.casa && n.pt.hecho.mapa ? [2.4, 6.4] : null,
      izq = (p ? p[1] : n.yo.j) > n.W * 0.6 || (n.casa && (p ? p[0] : n.yo.i) > 5) ? -20 : 20,
      d = e ? [(e[1] + 1.5) * T, (e[0] + 1.5) * T] : p ? [(p[1] + 1.5) * T + izq, (p[0] + 1.5) * T - 8] : [x + izq, y - 10],
      v = 1 - Math.exp(-dt / 300);
    this.pos ??= d;
    this.pos = [mez(this.pos[0], d[0], v), mez(this.pos[1], d[1], v)];
    pintaEspiritu(g, ...this.pos, t);
    if (f && !l && this.boton !== 'reloj' && !en(n, ...f))
      dorada(g, (f[1] + (n.en(...f) === 'm' ? 2 : 1.5)) * T, (f[0] + 1.5) * T - 7, t, 0.8);
  }
  /* hasta donde se oyo, quieto en el suelo mientras lo explica */
  circulo(g, t) {
    const o = this.ruido;
    if (!o) return;
    const e = t - o.t;
    const r = tope(e / 500) * o.r * T,
      N = Math.round(r * 0.7);
    g.globalAlpha = 0.8;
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
    const t = this.aparece,
      q = performance.now() - (this.susto || -1e9);
    if (q < 900) return ['susto1', S(tope(q / 420) * PI) * 11];
    if (!t || t < E0 || t > E4) return null;
    if (t > E3 && t < E3 + 420) return ['susto1', S(((t - E3) / 420) * PI) * 9];
    return t < E3 ? ['base', 0] : null;
  }
  cae(por) {
    this.caidas++;
    this.cayo = { por, t: performance.now() };
    this.cola = [];
    this.linea = null;
    this.senala('');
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
  if (n.casa) {
    const F = faltan(n.pt, n.trae);
    if (!F.length) return { t: m.t, s: `Ya lo tienes todo para ${PARA[m.k]}`, pide: 1, si: 'Salir igual', no: 'Me quedo' };
    if (n.guia.suelto().length) return { t: m.t, s: 'Aquí queda algo por coger', pide: 1, si: 'Salir igual', no: 'Me quedo' };
  }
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
