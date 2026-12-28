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

export { oye, sirena, suena };
