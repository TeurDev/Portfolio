// Mando del móvil: respuesta al tacto y reloj de arena.
// No sabe nada del juego: solo "pulsa" los botones [data-mueve], y juego.js hace el resto.
(() => {
const mando = document.getElementById('mando'), rueda = mando.querySelector('.rueda');
const calma = matchMedia('(prefers-reduced-motion: reduce)');

/* ───────── Tacto ───────── */
const ESPERA = 380, CADA = 340; // milisegundos: cuándo empieza a repetir una flecha mantenida y cada cuánto
let reloj = 0, actual = null;
function suelta() {
  clearTimeout(reloj); if (!actual) return;
  const b = actual; actual = null;
  b.classList.remove('pulsada'); b.classList.add('suelta'); setTimeout(() => b.classList.remove('suelta'), 300);
  delete rueda.dataset.hacia;
}
mando.addEventListener('pointerdown', e => {
  const b = e.target.closest('button'); if (!b || e.button) return;
  e.preventDefault(); suelta(); actual = b;
  const esperar = b.classList.contains('esperar');
  b.classList.remove('suelta'); b.classList.add('pulsada');
  if (esperar) voltea(); else rueda.dataset.hacia = b.classList[0];
  try { navigator.vibrate?.(12); } catch {}
  b.click();
  // mantener una flecha sigue andando; esperar no se repite, para no perder turnos sin querer
  if (!esperar) { const sigue = () => { b.click(); reloj = setTimeout(sigue, CADA); }; reloj = setTimeout(sigue, ESPERA); }
});
for (const f of ['pointerup', 'pointercancel', 'blur']) addEventListener(f, suelta);
// el toque ya ha contado al apoyar el dedo: el clic que llega al levantarlo se ignora
mando.addEventListener('click', e => { if (e.isTrusted && e.detail) e.stopPropagation(); }, true);
mando.addEventListener('contextmenu', e => e.preventDefault());

/* ───────── Reloj de arena ───────── */
// Se dibuja en 18x19 píxeles, con tapas y postes. Cada fila dice cuántos huecos de arena hay de ancho.
const cv = document.getElementById('arena'), cx = cv.getContext('2d'), W = 18, H = 19, LADO = 26;
cv.width = cv.height = LADO; // cabe entero mientras gira
const ANCHO = [0, 0, 10, 10, 10, 8, 6, 4, 2, 2, 2, 4, 6, 8, 10, 10, 10, 0, 0];
const fila = y => Array.from({ length: ANCHO[y] }, (_, i) => [W / 2 - ANCHO[y] / 2 + i, y]).sort((a, b) => Math.abs(a[0] - 8.5) - Math.abs(b[0] - 8.5));
const ARRIBA = [8, 7, 6, 5, 4, 3].flatMap(fila);    // desde el cuello hacia arriba
const ABAJO = [16, 15, 14, 13, 12, 11].flatMap(fila); // desde el fondo hacia arriba
const dibujo = document.createElement('canvas'); dibujo.width = W; dibujo.height = H; const g = dibujo.getContext('2d');
const ARENA = '#e9ff9c', NEGRO = '#14180a';

// Tiempos de la voltereta: cae de golpe, gira y vuelve a caer deprisa hasta la mitad
const CAE = 170, GIRA = 320, LLENA = 750;
let inicio = -1e9, desde = 0.5;
const nivelEn = t => t < CAE ? desde * (1 - t / CAE) : t < CAE + GIRA ? 0 : t < CAE + GIRA + LLENA ? 1 - 0.5 * ((t - CAE - GIRA) / LLENA) : 0.5;
function voltea() { const t = performance.now(); desde = nivelEn(t - inicio); inicio = t; }

function pinta(ahora) {
  requestAnimationFrame(pinta); if (!mando.offsetParent) return;
  const t = ahora - inicio, arriba = nivelEn(t), girando = t >= CAE && t < CAE + GIRA, deprisa = t < CAE + GIRA + LLENA;
  g.clearRect(0, 0, W, H); const p = (c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  p(NEGRO, 0, 0, W, 2); p(NEGRO, 0, H - 2, W, 2); p(NEGRO, 1, 2, 1, H - 4); p(NEGRO, W - 2, 2, 1, H - 4);
  for (let y = 2; y < H - 2; y++) p(NEGRO, W / 2 - ANCHO[y] / 2 - 1, y, ANCHO[y] + 2);
  const nA = Math.round(ARRIBA.length * arriba), nB = Math.round(ABAJO.length * (1 - arriba));
  ARRIBA.slice(0, nA).forEach(([x, y]) => p(ARENA, x, y)); ABAJO.slice(0, nB).forEach(([x, y]) => p(ARENA, x, y));
  // el chorro que cae
  if (!girando && nA) { const paso = calma.matches ? 0 : Math.floor(ahora / (deprisa ? 35 : 110)); for (let y = 8; y < H - 2; y++) if ((y - paso % 3 + 3) % 3) p(ARENA, y % 2 ? 8 : 9, y); }
  const giro = girando && !calma.matches ? Math.floor((t - CAE) / GIRA * 8) / 8 * Math.PI : 0;
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, LADO, LADO); cx.imageSmoothingEnabled = false;
  cx.translate(LADO / 2, LADO / 2); cx.rotate(giro); cx.drawImage(dibujo, -W / 2, -Math.floor(H / 2));
}
requestAnimationFrame(pinta);
})();
