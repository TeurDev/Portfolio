// El ambiente del claro. Sin hoguera: viento frio, buho y lobo. Con hoguera: el fuego y, de vez en cuando, el buho.
import { mez } from './base.js';
import { oye } from './sonido.js';

const azar = (a, b) => a + Math.random() * (b - a);

let ruido;
function aire(c) {
  // cuatro segundos de ruido blanco: de aqui salen el viento, el fuego y el soplo del silbido
  if (ruido?.sampleRate === c.sampleRate) return ruido;
  ruido = c.createBuffer(1, c.sampleRate * 4, c.sampleRate);
  const d = ruido.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return ruido;
}
function soplo(c, sale, tipo, f, Q, v) {
  const s = c.createBufferSource(),
    F = c.createBiquadFilter(),
    G = c.createGain();
  s.buffer = aire(c);
  s.loop = true;
  F.type = tipo;
  F.frequency.value = f;
  F.Q.value = Q;
  G.gain.value = v;
  s.connect(F).connect(G).connect(sale);
  s.start(0, Math.random() * 3);
  return { F: F.frequency, G: G.gain, s };
}
/* Una nota que se mueve. P: [segundo, frecuencia, volumen] */
function voz(c, sale, t, P, tipo = 'sine', vib = 0) {
  const o = c.createOscillator(),
    G = c.createGain(),
    fin = t + P.at(-1)[0];
  o.type = tipo;
  o.frequency.setValueAtTime(P[0][1], t);
  G.gain.setValueAtTime(P[0][2], t);
  for (const [s, f, v] of P.slice(1)) {
    o.frequency.linearRampToValueAtTime(f, t + s);
    G.gain.linearRampToValueAtTime(v, t + s);
  }
  if (vib) {
    const l = c.createOscillator(),
      A = c.createGain();
    l.frequency.value = 5.2;
    A.gain.value = vib;
    l.connect(A).connect(o.frequency);
    l.start(t);
    l.stop(fin);
  }
  o.connect(G).connect(sale);
  o.start(t);
  o.stop(fin);
}
function lejos(c, sale) {
  // eco suave, para que suene al fondo del bosque
  const e = c.createGain(),
    d = c.createDelay(1),
    r = c.createGain(),
    f = c.createBiquadFilter();
  d.delayTime.value = 0.31;
  r.gain.value = 0.38;
  f.type = 'lowpass';
  f.frequency.value = 900;
  e.connect(sale);
  e.connect(d).connect(f).connect(r).connect(sale);
  r.connect(d);
  return e;
}
function buho(c, sale, t) {
  const u = (s, d, f, v) => {
    voz(c, sale, t + s, [
      [0, f * 0.92, 0],
      [0.07, f, v],
      [d * 0.6, f * 0.99, v * 0.8],
      [d, f * 0.86, 0],
    ]);
    voz(c, sale, t + s, [
      [0, f * 1.84, 0],
      [0.07, f * 2, v * 0.24],
      [d, f * 1.72, 0],
    ]);
  };
  const f = azar(345, 385);
  u(0, 0.42, f, 0.085);
  u(0.72, 0.16, f * 1.02, 0.06);
  u(0.96, 0.62, f * 0.98, 0.09);
}
function lobo(c, sale, t, f = azar(300, 345), v = 0.06) {
  const P = [
    [0, f, 0],
    [0.25, f * 1.12, v * 0.5],
    [0.8, f * 1.62, v],
    [1.9, f * 1.58, v],
    [2.6, f * 1.4, v * 0.6],
    [3.3, f * 1.08, 0],
  ];
  voz(c, sale, t, P, 'sine', 5);
  voz(
    c,
    sale,
    t,
    P.map(([s, q, w]) => [s, q * 2, w * 0.22]),
    'sine',
    9,
  );
  voz(
    c,
    sale,
    t,
    P.map(([s, q, w]) => [s, q * 3, w * 0.07]),
    'sine',
    12,
  );
}
// un golpe de aire filtrado. F: [segundo, frecuencia], V: [segundo, volumen]
function golpe(c, sale, t, Q, F, V, tiembla = 0) {
  const s = c.createBufferSource(),
    f = c.createBiquadFilter(),
    g = c.createGain(),
    fin = V.at(-1)[0];
  s.buffer = aire(c);
  f.type = 'bandpass';
  f.Q.value = Q;
  f.frequency.setValueAtTime(F[0][1], t);
  for (const [q, v] of F.slice(1)) f.frequency.exponentialRampToValueAtTime(v, t + q);
  g.gain.setValueAtTime(V[0][1], t);
  for (const [q, v] of V.slice(1)) g.gain.linearRampToValueAtTime(v, t + q);
  let x = s.connect(f).connect(g);
  if (tiembla) {
    const a = c.createGain();
    a.gain.setValueAtTime(1, t);
    for (let q = 0; q < fin; q += azar(0.035, 0.075)) a.gain.linearRampToValueAtTime(azar(1 - tiembla, 1), t + q);
    x = x.connect(a);
  }
  x.connect(sale);
  s.start(t, Math.random() * 2.5, fin + 0.02);
}
const chasca = (c, sale, t, v, f = azar(900, 3600)) => {
  const d = azar(0.006, 0.03);
  golpe(
    c,
    sale,
    t,
    1.4,
    [[0, f]],
    [
      [0, v],
      [d * 0.4, v * 0.3],
      [d, 0],
    ],
  );
};
const ascua = (c, sale, t, v) =>
  golpe(
    c,
    sale,
    t,
    2.2,
    [[0, azar(1800, 5200)]],
    [
      [0, v],
      [azar(0.002, 0.006), 0],
    ],
  );
/* Medio segundo de hoguera: crepitar suelto y un chisporroteo finito debajo, sin ruido continuo */
function hoguera(c, sale, t) {
  const D = 0.5;
  for (let i = 0; i < 13; i++) ascua(c, sale, t + azar(0, D), azar(0.03, 0.1));
  for (let q = -Math.log(1 - Math.random()) / 3; q < D; q -= Math.log(1 - Math.random()) / 3) {
    chasca(c, sale, t + q, Math.random() < 0.12 ? 0.32 : azar(0.06, 0.16));
    if (Math.random() < 0.3) chasca(c, sale, t + q + azar(0.02, 0.06), azar(0.05, 0.12));
  }
  return D;
}
const seco = (c, sale, t, f0, f1, d, v) =>
  voz(c, sale, t, [
    [0, f0, 0],
    [0.002, f0, v],
    [d * 0.35, mez(f0, f1, 0.35), v * 0.3],
    [d, f1, 0],
  ]);
/* El fogonazo, cuando el tronco cae al fuego */
function fogonazo(c, sale, t) {
  golpe(
    c,
    sale,
    t,
    0.8,
    [
      [0, 260],
      [0.16, 1500],
      [0.9, 320],
    ],
    [
      [0, 0],
      [0.09, 0.42],
      [0.3, 0.2],
      [0.95, 0],
    ],
    0.35,
  );
  seco(c, sale, t, 150, 60, 0.22, 0.22);
  for (let i = 0; i < 9; i++) chasca(c, sale, t + 0.12 + i * azar(0.05, 0.09), azar(0.1, 0.22));
}
/* Un martillazo con dos botes. i: que golpe es */
function martillazo(c, sale, t, i) {
  const f = [1, 0.97, 1.03, 0.95][i % 4];
  for (const [q, v] of [
    [0, 1],
    [0.095, 0.34],
    [0.155, 0.15],
  ]) {
    seco(c, sale, t + q, 560 * f, 430 * f, 0.08, 0.36 * v);
    seco(c, sale, t + q, 940 * f, 860 * f, 0.04, 0.16 * v);
    chasca(c, sale, t + q, 0.36 * v, 1700);
  }
}

/* Las dos melodias del banco. [segundo, dura, nota] en semitonos desde el la de 880 */
const MELODIA = [
  [
    [0, 0.2, 3],
    [0.24, 0.12, 7],
    [0.4, 0.12, 5],
    [0.56, 0.3, 10],
    [0.98, 0.12, 7],
    [1.14, 0.12, 8],
    [1.3, 0.12, 7],
    [1.46, 0.55, 3],
  ],
  [
    [0, 0.5, 7],
    [0.56, 0.24, 5],
    [0.84, 0.5, 0],
    [1.42, 0.22, 3],
    [1.68, 0.5, 2],
  ],
];
let turno = Math.random() < 0.5 ? 0 : 1,
  suena_ = null;
function melodia(c, sale, t, k) {
  let antes = null;
  for (const [s, d, q] of MELODIA[k]) {
    const f = 880 * 2 ** (q / 12);
    voz(
      c,
      sale,
      t + s,
      [
        [0, antes || f * 0.94, 0],
        [0.045, f, 0.05],
        [d * 0.75, f, 0.045],
        [d + 0.03, f * 0.985, 0],
      ],
      'sine',
      k ? 14 : 7,
    );
    antes = f;
  }
}
/* Lo que suena al usar un edificio, a la vez que su animacion */
const USO = {
  banco(c, sale, t) {
    melodia(c, sale, t + 0.5, turno);
    turno = 1 - turno;
  },
  hoguera: (c, sale, t) => fogonazo(c, sale, t + 0.96),
  mesa(c, sale, t) {
    for (let i = 0; i < 4; i++) martillazo(c, sale, t + 0.57 + i * 0.46, i);
  },
};
function sonido(n, k) {
  const c = USO[k] && oye(n);
  if (!c) return;
  calla();
  suena_ = c.createGain();
  suena_.connect(c.destination);
  USO[k](c, suena_, c.currentTime);
}
function calla() {
  suena_?.gain.setTargetAtTime(0, suena_.context.currentTime, 0.03);
  suena_ = null;
}

/* capas que suenan siempre por debajo */
let capa = null;
function monta(c) {
  const viento = c.createGain(),
    fuego = c.createGain(),
    voces = c.createGain();
  for (const g of [viento, fuego, voces]) {
    g.gain.value = 0;
    g.connect(c.destination);
  }
  return {
    c,
    viento,
    fuego,
    voces,
    eco: lejos(c, voces),
    grave: soplo(c, viento, 'lowpass', 320, 0.4, 0.09),
    agudo: soplo(c, viento, 'bandpass', 620, 9, 0.12),
    racha: 0,
    chispa: 0,
    buho: 0,
    lobo: 0,
    modo: '',
  };
}
function ambiente(n) {
  const c = oye(n, 1);
  if (!c) {
    if (capa?.modo) {
      for (const k of ['viento', 'fuego', 'voces']) capa[k].gain.setTargetAtTime(0, capa.c.currentTime, 0.05);
      capa.modo = '';
      calla();
    }
    return;
  }
  if (c.state !== 'running') return;
  capa ??= monta(c);
  const t = c.currentTime,
    modo = !n.casa ? 'fuera' : n.pt.hecho.hoguera ? 'fuego' : 'frio';
  if (modo !== capa.modo) {
    capa.modo = modo;
    capa.viento.gain.setTargetAtTime(modo === 'frio' ? 1 : 0, t, 0.6);
    capa.fuego.gain.setTargetAtTime(modo === 'fuego' ? 1 : 0, t, 0.6);
    capa.voces.gain.setTargetAtTime(modo === 'fuera' ? 0 : 1, t, 0.3);
    capa.buho = t + azar(4, 8);
    capa.lobo = t + azar(11, 18);
  }
  if (modo === 'fuera') return;
  if (t > capa.buho) {
    buho(c, capa.eco, t + 0.05);
    capa.buho = t + (modo === 'frio' ? azar(14, 24) : azar(28, 50));
  }
  if (modo === 'frio') {
    if (t > capa.lobo) {
      lobo(c, capa.eco, t + 0.05);
      if (Math.random() < 0.4) lobo(c, capa.eco, t + azar(2, 2.8), azar(360, 400), 0.035); // otro le contesta
      capa.lobo = t + azar(30, 50);
      capa.buho = Math.max(capa.buho, t + 8);
    }
    if (t > capa.racha) {
      const q = Math.random();
      capa.agudo.F.setTargetAtTime(420 + q * 520, t, 1.1);
      capa.agudo.G.setTargetAtTime(0.05 + q * 0.2, t, 0.9);
      capa.grave.G.setTargetAtTime(0.05 + q * 0.09, t, 0.9);
      capa.racha = t + azar(1.6, 3.6);
    }
  } else if (t > capa.chispa - 0.1) capa.chispa = Math.max(capa.chispa, t) + hoguera(c, capa.fuego, Math.max(capa.chispa, t));
}

export { ambiente, buho, calla, fogonazo, hoguera, lejos, lobo, martillazo, melodia, sonido };
