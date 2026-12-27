// Mando del móvil: respuesta al tacto y reloj de arena.
// No sabe nada del juego: solo "pulsa" los botones [data-mueve], y juego.js hace el resto.
(() => {
const mando = document.getElementById('mando');
const calma = matchMedia('(prefers-reduced-motion: reduce)');

/* ───────── Tacto ───────── */
const ESPERA = 380, CADA = 340; // milisegundos: cuándo empieza a repetir una flecha mantenida y cada cuánto
const MINIMO = 160; // aunque el toque sea muy corto, la tecla se ve bajar
let reloj = 0, actual = null, bajo = 0;
function suelta() {
  clearTimeout(reloj); if (!actual) return;
  const b = actual; actual = null;
  b.sube = setTimeout(() => b.classList.remove('pulsada'), Math.max(0, MINIMO - (performance.now() - bajo)));
}
mando.addEventListener('pointerdown', e => {
  const b = e.target.closest('button'); if (!b || e.button) return;
  e.preventDefault(); suelta(); actual = b; bajo = performance.now();
  clearTimeout(b.sube); b.classList.add('pulsada');
  if (b.classList.contains('esperar')) voltea();
  try { navigator.vibrate?.(12); } catch {}
  b.click();
  // mantener una flecha sigue andando; esperar y el sonido no se repiten
  if (b.closest('.r-cara')) { const sigue = () => { b.click(); reloj = setTimeout(sigue, CADA); }; reloj = setTimeout(sigue, ESPERA); }
});
for (const f of ['pointerup', 'pointercancel', 'blur']) addEventListener(f, suelta);
// el toque ya ha contado al apoyar el dedo: el clic que llega al levantarlo se ignora
mando.addEventListener('click', e => { if (e.isTrusted && e.detail) e.stopPropagation(); }, true);
mando.addEventListener('contextmenu', e => e.preventDefault());

/* ───────── Reloj de arena ───────── */
// Cada letra es un píxel, del mismo tamaño que los de las flechas. Los huecos de dentro se llenan de arena.
const DIBUJO = [
  '##########',
  '.#......#.',
  '.#......#.',
  '.##....##.',
  '..##..##..',
  '...#..#...',
  '..##..##..',
  '.##....##.',
  '.#......#.',
  '.#......#.',
  '##########'];
const cv = document.getElementById('arena'), cx = cv.getContext('2d'), W = 10, H = 11, CUELLO = 5, P = cv.width / 16;
const TINTA = '#14180a', ARENA = '#6e8723';
const hueco = y => [...DIBUJO[y]].map((c, x) => [x, y, c]).filter(([x, , c]) => c === '.' && x > DIBUJO[y].indexOf('#') && x < DIBUJO[y].lastIndexOf('#')).sort((a, b) => Math.abs(a[0] - 4.5) - Math.abs(b[0] - 4.5));
const ARRIBA = [4, 3, 2, 1].flatMap(hueco); // desde el cuello hacia arriba
const ABAJO = [9, 8, 7, 6].flatMap(hueco);  // desde el fondo hacia arriba

// Tiempos de la voltereta: cae de golpe, gira y vuelve a caer deprisa hasta quedarse a medias
const CAE = 170, GIRA = 320, LLENA = 750, REPOSO = 0.64;
let inicio = -1e9, desde = REPOSO;
const nivelEn = t => t < CAE ? desde * (1 - t / CAE) : t < CAE + GIRA ? 0 : t < CAE + GIRA + LLENA ? 1 - (1 - REPOSO) * ((t - CAE - GIRA) / LLENA) : REPOSO;
function voltea() { const t = performance.now(); desde = nivelEn(t - inicio); inicio = t; }

function pinta(ahora) {
  requestAnimationFrame(pinta); if (!mando.offsetParent) return;
  const t = ahora - inicio, arriba = nivelEn(t), girando = t >= CAE && t < CAE + GIRA, deprisa = t < CAE + GIRA + LLENA;
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); cx.translate(cv.width / 2, cv.height / 2);
  if (girando && !calma.matches) cx.rotate(Math.floor((t - CAE) / GIRA * 6) / 6 * Math.PI);
  cx.scale(P, P); cx.translate(-W / 2, -H / 2);
  const p = (c, x, y) => { cx.fillStyle = c; cx.fillRect(x, y, 1.02, 1.02); };
  DIBUJO.forEach((f, y) => [...f].forEach((c, x) => c === '#' && p(TINTA, x, y)));
  const nA = Math.round(ARRIBA.length * arriba), nB = Math.round(ABAJO.length * (1 - arriba));
  for (const [x, y] of [...ARRIBA.slice(0, nA), ...ABAJO.slice(0, nB)]) p(ARENA, x, y);
  // el chorro que cae
  if (!girando && nA) { const paso = calma.matches ? 0 : Math.floor(ahora / (deprisa ? 50 : 170)); for (let y = CUELLO; y < H - 2; y++) if ((y - paso % 3 + 3) % 3) p(ARENA, 5, y); }
}
requestAnimationFrame(pinta);
})();
