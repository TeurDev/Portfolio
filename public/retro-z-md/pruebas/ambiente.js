// El ambiente del claro. Sin hoguera: viento frio, buho y lobo. Con hoguera: el fuego y, de vez en cuando, el buho.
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
function chasca(c, sale, t, v) {
  const s = c.createBufferSource(),
    F = c.createBiquadFilter(),
    G = c.createGain(),
    d = azar(0.006, 0.03);
  s.buffer = aire(c);
  F.type = 'bandpass';
  F.frequency.value = azar(900, 3600);
  F.Q.value = 1.4;
  G.gain.setValueAtTime(v, t);
  G.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(F).connect(G).connect(sale);
  s.start(t, Math.random() * 3.8, d + 0.01);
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
  silbo = null;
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
function silba(n) {
  const c = oye(n);
  if (!c) return;
  silbo = c.createGain();
  silbo.connect(c.destination);
  melodia(c, silbo, c.currentTime + 0.5, turno);
  turno = 1 - turno;
}
function calla() {
  silbo?.gain.setTargetAtTime(0, silbo.context.currentTime, 0.03);
  silbo = null;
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
    brasa: soplo(c, fuego, 'lowpass', 420, 0.3, 0.1),
    llama: soplo(c, fuego, 'bandpass', 900, 0.6, 0.028),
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
  } else if (t > capa.chispa) {
    chasca(c, capa.fuego, t + 0.01, Math.random() < 0.12 ? 0.3 : azar(0.04, 0.13));
    capa.chispa = t + (Math.random() < 0.35 ? azar(0.02, 0.07) : azar(0.1, 0.55));
  }
}

export { MELODIA, ambiente, buho, calla, chasca, lejos, lobo, melodia, silba, soplo };
