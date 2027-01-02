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
  if ('suelta' in b.dataset) return; // las que cambian de pantalla cuentan al levantar el dedo, para no tocar lo que sale debajo
  b.click();
  // mantener una flecha sigue andando; esperar y el sonido no se repiten
  if (b.closest('.r-cara')) { const sigue = () => { b.click(); reloj = setTimeout(sigue, CADA); }; reloj = setTimeout(sigue, ESPERA); }
});
for (const f of ['pointerup', 'pointercancel', 'blur']) addEventListener(f, suelta);
// el toque ya ha contado al apoyar el dedo: el clic que llega al levantarlo se ignora
mando.addEventListener('click', e => { if (e.isTrusted && e.detail && !e.target.closest('[data-suelta]')) e.stopPropagation(); }, true);
mando.addEventListener('contextmenu', e => e.preventDefault());
// los ajustes se abren encima de la pantalla del juego, así que tienen que saber cuánto ocupa el mando
new ResizeObserver(() => { if (mando.offsetHeight) document.documentElement.style.setProperty('--mando-alto', mando.offsetHeight + 'px'); }).observe(mando);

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

/* ───────── Engranaje de los ajustes, que se convierte en una X ───────── */
const RUEDA = ['.....####.....', '..##.####.##..', '.############.', '.############.', '..##########..', '#####....#####', '#####....#####', '#####....#####', '#####....#####', '..##########..', '.############.', '.############.', '..##.####.##..', '.....####.....'];
const EQUIS = ['###........###', '####......####', '#####....#####', '.#####..#####.', '..##########..', '...########...', '....######....', '....######....', '...########...', '..##########..', '.#####..#####.', '#####....#####', '####......####', '###........###'];
const puntos = M => M.flatMap((l, y) => [...l].flatMap((c, x) => c === '#' ? [[x - 6.5, y - 6.5]] : []));
const orden = ([x, y]) => Math.atan2(y, x) * 40 + Math.hypot(x, y);
// cada cuadradito de la rueda ya sabe a qué sitio de la X va
const PARES = (() => { const [a, b] = [RUEDA, EQUIS].map(M => puntos(M).sort((u, v) => orden(u) - orden(v))), n = Math.max(a.length, b.length); return Array.from({ length: n }, (_, i) => [a[Math.floor(i * a.length / n)], b[Math.floor(i * b.length / n)]]); })();
const ico = document.getElementById('abrir-rueda'), ic = ico.getContext('2d'), ventana = document.getElementById('ajustes'), Q = 4, N = 20 * Q;
ico.width = ico.height = N; let va = -1, antes = 0;
function gira(ahora) {
  requestAnimationFrame(gira); const dt = Math.min(50, ahora - antes), fin = ventana.open ? 1 : 0; antes = ahora;
  if (va === fin) return;
  va = va < 0 || calma.matches ? fin : fin > va ? Math.min(1, va + dt / 340) : Math.max(0, va - dt / 340);
  const u = va < 0.5 ? 4 * va ** 3 : 1 - (-2 * va + 2) ** 3 / 2, lado = Q + (u > 0 && u < 1 ? 0.6 : 0);
  ic.setTransform(1, 0, 0, 1, 0, 0); ic.clearRect(0, 0, N, N); ic.fillStyle = '#f3f6df'; ic.translate(N / 2, N / 2); ic.rotate(u * Math.PI / 2);
  for (const [a, b] of PARES) ic.fillRect((a[0] + (b[0] - a[0]) * u - 0.5) * Q, (a[1] + (b[1] - a[1]) * u - 0.5) * Q, lado, lado);
}
requestAnimationFrame(gira);
})();
