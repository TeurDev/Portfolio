// El boton de ajustes, que se convierte en una X, y el tamaño del mando.
import { mez } from './base.js';

const RUEDA = [
  '.....####.....',
  '..##.####.##..',
  '.############.',
  '.############.',
  '..##########..',
  '#####....#####',
  '#####....#####',
  '#####....#####',
  '#####....#####',
  '..##########..',
  '.############.',
  '.############.',
  '..##.####.##..',
  '.....####.....',
];
const EQUIS = [
  '###........###',
  '####......####',
  '#####....#####',
  '.#####..#####.',
  '..##########..',
  '...########...',
  '....######....',
  '....######....',
  '...########...',
  '..##########..',
  '.#####..#####.',
  '#####....#####',
  '####......####',
  '###........###',
];
const pts = (M) => M.flatMap((l, y) => [...l].flatMap((c, x) => (c === '#' ? [[x - 6.5, y - 6.5]] : [])));
/* cada cuadradito de la rueda ya sabe a que sitio de la X va */
const PARES = (() => {
  const cla = ([x, y]) => Math.atan2(y, x) * 40 + Math.hypot(x, y),
    a = pts(RUEDA).sort((u, v) => cla(u) - cla(v)),
    b = pts(EQUIS).sort((u, v) => cla(u) - cla(v)),
    n = Math.max(a.length, b.length);
  return Array.from({ length: n }, (_, i) => [a[Math.floor((i * a.length) / n)], b[Math.floor((i * b.length) / n)]]);
})();
const suave = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const QUIETO = matchMedia('(prefers-reduced-motion: reduce)');
function pintaIcono(cv, abierto, dt) {
  const Q = 4,
    N = 20 * Q,
    va = abierto ? 1 : 0;
  if (cv.width !== N) cv.width = cv.height = N;
  else if (cv._v === va) return;
  cv._v ??= va;
  cv._v = QUIETO.matches ? va : va > cv._v ? Math.min(1, cv._v + dt / 340) : Math.max(0, cv._v - dt / 340);
  const u = suave(cv._v),
    g = cv.getContext('2d'),
    m = Q + (u > 0 && u < 1 ? 0.6 : 0);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, N, N);
  g.fillStyle = '#f3f6df';
  g.translate(N / 2, N / 2);
  g.rotate((u * Math.PI) / 2);
  for (const [a, b] of PARES) g.fillRect((mez(a[0], b[0], u) - 0.5) * Q, (mez(a[1], b[1], u) - 0.5) * Q, m, m);
}
/* grande, mediano o pequeno: se guarda aparte de la partida, porque es de este movil */
const CAJA = 'retro-zmd-mando',
  TAM = ['grande', 'mediano', 'pequeno'];
function ponMando(z, k) {
  if (!k) {
    try {
      k = localStorage.getItem(CAJA);
    } catch {
      /* sin memoria: de serie */
    }
  } else {
    try {
      localStorage.setItem(CAJA, k);
    } catch {
      /* da igual */
    }
  }
  if (!TAM.includes(k)) k = 'mediano';
  z.dataset.mando = k;
  z.querySelectorAll('[data-tam]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tam === k));
}

/* Como app, el iPhone descuenta la barra de la hora aunque el juego ya pinte debajo de ella, y sobra un hueco abajo. La pantalla de verdad es la del aparato */
function ajustaAlto() {
  const e = document.documentElement,
    dePie = innerHeight > innerWidth,
    a = Math.min(screen.width, screen.height),
    b = Math.max(screen.width, screen.height),
    real = dePie ? b : a,
    falta = real - innerHeight;
  e.classList.toggle('instalada', navigator.standalone === true || matchMedia('(display-mode: standalone)').matches);
  // solo si ocupa la pantalla a lo ancho y lo que falta es del tamano de esa barra
  if (navigator.standalone === true && innerWidth === (dePie ? a : b) && falta > 0 && falta < 100)
    e.style.setProperty('--alto', real + 'px');
  else e.style.removeProperty('--alto');
}
ajustaAlto();
addEventListener('resize', ajustaAlto);
addEventListener('pageshow', ajustaAlto);

export { pintaIcono, ponMando };
