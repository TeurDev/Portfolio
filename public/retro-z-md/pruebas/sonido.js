// Sonidos cortos hechos con el navegador. Solo suenan despues de tocar y con el volumen puesto.

/* sonido, solo despues de tocar y sin el altavoz tachado */
let audio;
const TONO = {
  paso: [220, 170, 0.05, 'square', 0.03],
  coge: [300, 520, 0.1, 'square', 0.04],
  ruido: [120, 70, 0.2, 'triangle', 0.1],
  visto: [520, 880, 0.13, 'square', 0.05],
  hojas: [900, 300, 0.09, 'triangle', 0.05],
  cristal: [2400, 900, 0.18, 'square', 0.04],
  muro: [130, 48, 0.14, 'square', 0.09],
  bum: [150, 32, 0.4, 'sawtooth', 0.12],
  gana: [440, 990, 0.35, 'square', 0.05],
  pierde: [300, 70, 0.5, 'square', 0.05],
  fium: [170, 1500, 0.42, 'triangle', 0.09],
  cae: [150, 55, 0.16, 'square', 0.07],
};
// el audio, si se puede oir. Con mira, solo pregunta: no lo enciende
function oye(n, mira) {
  const z = n?.z0;
  if (!z?.dataset.toca || z.querySelector('[data-vol]')?.getAttribute('aria-pressed') === 'true') return null;
  try {
    if (!mira) {
      audio ??= new AudioContext();
      if (!document.hidden) audio.resume();
    }
    return audio || null;
  } catch {
    return null;
  }
}
document.addEventListener('visibilitychange', () => (document.hidden ? audio?.suspend() : audio?.resume()));
function suena(n, k) {
  if (!oye(n)) return;
  const [a, b, d, tipo, v] = TONO[k];
  try {
    const o = audio.createOscillator(),
      G = audio.createGain(),
      t = audio.currentTime;
    o.type = tipo;
    o.frequency.setValueAtTime(a, t);
    o.frequency.exponentialRampToValueAtTime(b, t + d);
    G.gain.setValueAtTime(v, t);
    G.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(G).connect(audio.destination);
    o.start();
    o.stop(t + d);
  } catch {}
}
function sirena(n) {
  // alarma de coche: ocho pitidos, agudo y grave
  if (!oye(n)) return;
  try {
    const t = audio.currentTime + 0.05;
    for (let i = 0; i < 16; i++) {
      const o = audio.createOscillator(),
        G = audio.createGain(),
        a = t + i * 0.1625;
      o.type = 'square';
      o.frequency.setValueAtTime(i % 2 ? 620 : 930, a);
      o.frequency.linearRampToValueAtTime(i % 2 ? 560 : 1010, a + 0.14);
      G.gain.setValueAtTime(0.0001, a);
      G.gain.linearRampToValueAtTime(0.035, a + 0.012);
      G.gain.setValueAtTime(0.035, a + 0.12);
      G.gain.linearRampToValueAtTime(0.0001, a + 0.15);
      o.connect(G).connect(audio.destination);
      o.start(a);
      o.stop(a + 0.16);
    }
  } catch {}
}

/* ---- la voz del espiritu ---- */
function nota(d, t, o) {
  const s = audio.createOscillator(),
    G = audio.createGain();
  s.type = o.tipo || 'sine';
  s.frequency.setValueAtTime(o.f[0][1], t);
  o.f.slice(1).forEach(([q, h]) => s.frequency.exponentialRampToValueAtTime(h, t + q));
  const l = audio.createOscillator(),
    m = audio.createGain();
  l.frequency.value = o.vib[0];
  m.gain.value = o.vib[1];
  l.connect(m).connect(s.frequency);
  l.start(t);
  l.stop(t + o.d);
  G.gain.setValueAtTime(0.0001, t);
  G.gain.linearRampToValueAtTime(o.v, t + (o.at || 0.008));
  if (o.sost) G.gain.setValueAtTime(o.v, t + o.d * o.sost);
  G.gain.exponentialRampToValueAtTime(0.0001, t + o.d);
  if (o.lp) {
    const f = audio.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = o.lp;
    s.connect(G).connect(f).connect(d);
  } else s.connect(G).connect(d);
  s.start(t);
  s.stop(t + o.d + 0.02);
}
function eco(d, s, r) {
  const E = audio.createGain(),
    D = audio.createDelay(1),
    a = audio.createGain(),
    W = audio.createGain();
  D.delayTime.value = s;
  a.gain.value = r;
  W.gain.value = 0.55;
  E.connect(d);
  E.connect(D);
  D.connect(a).connect(D);
  D.connect(W).connect(d);
  return E;
}
/* baja con el durante 4 s y acaba en un puf. Con corto, solo el puf. Devuelve como callarlo */
function lamento(n, corto) {
  if (!oye(n)) return null;
  try {
    const M = audio.createGain(),
      e = eco(M, 0.16, 0.3),
      t = audio.currentTime + 0.03,
      p = corto ? t : t + 4,
      F = [
        [0, 1180],
        [1.2, 620],
        [1.65, 830],
        [2.1, 540],
        [2.55, 700],
        [3, 620],
        [4, 330],
      ];
    M.connect(audio.destination);
    if (!corto) {
      nota(e, t, { f: F, d: 4.15, v: 0.085, at: 0.5, sost: 0.9, vib: [5.5, 16] });
      nota(e, t, { f: F.map(([a, b]) => [a, b * 1.5]), d: 4.15, v: 0.035, at: 0.8, sost: 0.85, vib: [4.7, 20] });
    }
    const N = Math.floor(audio.sampleRate * 0.45),
      B = audio.createBuffer(1, N, audio.sampleRate),
      q = B.getChannelData(0),
      s = audio.createBufferSource(),
      f = audio.createBiquadFilter(),
      G = audio.createGain();
    for (let i = 0; i < N; i++) q[i] = Math.random() * 2 - 1;
    s.buffer = B;
    f.type = 'bandpass';
    f.Q.value = 1.2;
    f.frequency.setValueAtTime(700, p);
    f.frequency.exponentialRampToValueAtTime(180, p + 0.45);
    G.gain.setValueAtTime(0.0001, p);
    G.gain.linearRampToValueAtTime(0.3, p + 0.11);
    G.gain.exponentialRampToValueAtTime(0.0001, p + 0.45);
    s.connect(f).connect(G).connect(M);
    s.start(p);
    nota(e, p + 0.12, {
      f: [
        [0, 300],
        [0.16, 520],
        [0.5, 440],
      ],
      d: 0.7,
      v: 0.14,
      vib: [6, 10],
    });
    const c = audio;
    return () => M.gain.setTargetAtTime(0, c.currentTime, 0.05);
  } catch {
    return null;
  }
}
/* un quejido por palabra: mas largo cuanto mas larga, y sube si pregunta */
let boca = null;
function uuh(n, p) {
  if (!oye(n)) return;
  try {
    if (!boca) {
      const M = audio.createGain();
      M.connect(audio.destination);
      boca = eco(M, 0.11, 0.2);
    }
    const h = 300 + ((p.charCodeAt(0) * 13) % 9) * 26,
      l = Math.min(0.42, 0.11 + p.length * 0.034);
    nota(boca, audio.currentTime + 0.01, {
      tipo: 'triangle',
      f: [
        [0, h],
        [l * 0.35, h * 1.25],
        [l, h * (/[?…]$/.test(p) ? 1.45 : 0.82)],
      ],
      d: l,
      v: 0.1,
      at: 0.035,
      sost: 0.55,
      vib: [7, 9],
      lp: 1300,
    });
  } catch {}
}

export { lamento, oye, sirena, suena, uuh };
