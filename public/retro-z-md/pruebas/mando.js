// Lo que se ve y se pulsa en el mando: reloj de arena, teclas que se hunden y volumen.
const calma = matchMedia('(prefers-reduced-motion: reduce)');
const FORMA = [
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
  '##########',
];
const CAE = 170,
  GIRA = 320,
  LLENA = 750,
  MEDIO = 0.64,
  TINTA = '#14180a',
  ARENA = '#6e8723';
const tope = (t) => Math.max(0, Math.min(1, t));

// orden en que se vacian (arriba) y se llenan (abajo) los granos
const alto = FORMA.length,
  ancho = FORMA[0].length,
  cx = (ancho - 1) / 2,
  mitad = (alto - 1) / 2;
const hueco = FORMA.map((l, y) => {
  const a = l.indexOf('#'),
    b = l.lastIndexOf('#');
  return [...l]
    .map((q, x) => (q === '.' && x > a && x < b ? x : -1))
    .filter((x) => x >= 0)
    .sort((p, q) => Math.abs(p - cx) - Math.abs(q - cx))
    .map((x) => [x, y]);
});
const arriba = [],
  abajo = [];
for (let y = mitad - 1; y > 0; y--) arriba.push(...hueco[y]);
for (let y = alto - 1; y > mitad; y--) abajo.push(...hueco[y]);

let ini = -1e9,
  desde = MEDIO;
const nivel = (t) =>
  t < CAE ? desde * (1 - t / CAE) : t < CAE + GIRA ? 0 : t < CAE + GIRA + LLENA ? 1 - (1 - MEDIO) * ((t - CAE - GIRA) / LLENA) : MEDIO;

function reloj(cv, ahora) {
  const t = ahora - ini,
    a = nivel(t),
    gira = t >= CAE && t < CAE + GIRA,
    E = 8,
    L = 16 * E;
  if (cv.width !== L) cv.width = cv.height = L;
  const g = cv.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, L, L);
  g.translate(L / 2, L / 2);
  if (gira && !calma.matches) g.rotate((Math.floor(((t - CAE) / GIRA) * 6) / 6) * Math.PI);
  g.scale(E, E);
  g.translate(-ancho / 2, -alto / 2);
  const p = (c, x, y) => {
    g.fillStyle = c;
    g.fillRect(x, y, 1.02, 1.02);
  };
  FORMA.forEach((l, y) => [...l].forEach((q, x) => q === '#' && p(TINTA, x, y)));
  const A = arriba.slice(0, Math.round(arriba.length * a)),
    B = abajo.slice(0, Math.round(abajo.length * (1 - a)));
  [...A, ...B].forEach(([x, y]) => p(ARENA, x, y));
  if (!gira && A.length) {
    const s = calma.matches ? 0 : Math.floor(ahora / (t < CAE + GIRA + LLENA ? 50 : 170));
    for (let y = mitad; y < alto - 2; y++) if (FORMA[y][ancho >> 1] === '.' && (y - (s % 3) + 3) % 3) p(ARENA, ancho >> 1, y);
  }
}
const arena = document.querySelector('canvas[data-arena]');
(function gira(t) {
  requestAnimationFrame(gira);
  reloj(arena, t);
})(0);

// teclas: se hunden al tocar y suben al soltar
let pulsada = null,
  ultimo = 0;
function usa(b) {
  if (b.dataset.vol) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  if (b.classList.contains('esperar')) {
    const t = performance.now();
    desde = nivel(t - ini);
    ini = t;
  }
}
function suelta() {
  if (!pulsada) return;
  const [b, t] = pulsada;
  pulsada = null;
  setTimeout(() => b.classList.remove('pulsada'), Math.max(0, 160 - (performance.now() - t)));
}
const boton = (e) => e.target.closest?.('.mando button, .cabecera button');
addEventListener(
  'pointerdown',
  (e) => {
    const b = boton(e);
    if (!b || e.button) return;
    suelta();
    ultimo = performance.now();
    pulsada = [b, ultimo];
    b.classList.add('pulsada');
    usa(b);
  },
  true,
);
for (const f of ['pointerup', 'pointercancel', 'blur']) addEventListener(f, suelta, true);
addEventListener(
  'click',
  (e) => {
    // teclado y lectores de pantalla
    const b = boton(e);
    if (b && performance.now() - ultimo > 900) usa(b);
  },
  true,
);
addEventListener('contextmenu', (e) => {
  if (boton(e)) e.preventDefault();
});
