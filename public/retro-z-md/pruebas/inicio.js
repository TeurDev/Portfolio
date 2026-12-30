// La pantalla de inicio: el cielo de la cinematica si empiezas, y tu junto a la hoguera si ya tenias partida.
import { K, PI, S, azar, eli, lienzo, rs, tope } from './base.js';
import { muneco, puesto } from './personaje.js';
import { bolsaDe } from './partida.js';
import { oye, suena } from './sonido.js';
import { ALTO, FIN, W, banda, cuadro, estira, prepara } from './cine.js';

const R = Math.round;
/* ---- la noche de lado, como en la portada del clasico ---- */
let fondo = null;
function noche() {
  if (fondo) return fondo;
  const w = 320,
    c = lienzo(w, 180),
    g = c.getContext('2d'),
    az = azar(7),
    n = (k) => Math.floor(az() * k);
  const cielo = ['#12160b', '#171c0d', '#1e2410', '#272e13', '#323b17', '#3f4a1b'];
  for (let y = 0; y < 128; y++)
    for (let x = 0; x < w; x++) {
      const v = (y / 128) * 5.4 + ((x + y) % 2 ? 0.28 : -0.02) + (x % 4 === y % 4 ? 0.12 : 0);
      rs(g, cielo[Math.min(5, Math.floor(v))], [[x, y, 1, 1]]);
    }
  for (let i = 0; i < 46; i++) rs(g, ['#5f6b34', '#8f9c55', '#d7e29a'][n(3)], [[n(w), n(70), 1, 1]]);
  const mx = 174,
    my = 21;
  for (let y = -24; y < 25; y++)
    for (let x = -24; x < 25; x++) {
      const d = Math.hypot(x, y);
      if (d < 18) rs(g, x + y > 13 ? '#c9d38a' : '#eaf2b4', [[mx + x, my + y, 1, 1]]);
      else if (d < 24 && (x + y) % 2) rs(g, '#3f4a1b', [[mx + x, my + y, 1, 1]]);
    }
  for (const [x, y, r] of [
    [-7, -6, 4],
    [4, 4, 5],
    [-6, 8, 3],
    [8, -8, 3],
  ])
    for (let b = -r; b <= r; b++)
      for (let a = -r; a <= r; a++)
        if (Math.hypot(a, b) < r) rs(g, a + b < -r * 0.6 ? '#aeb972' : '#cfd993', [[mx + x + a, my + y + b, 1, 1]]);
  for (let x = 0; x < w; x++) rs(g, '#1d230f', [[x, 112 + R(S(x / 31) * 5 + S(x / 13) * 2), 1, 40]]);
  const arbol = (x, y, l, a, gr) => {
    if (l < 3) return;
    for (let i = 0; i < l; i++) rs(g, '#10140a', [[R(x + Math.cos(a) * i), R(y + S(a) * i), gr, gr]]);
    const X = x + Math.cos(a) * l,
      Y = y + S(a) * l;
    arbol(X, Y, l * 0.68, a - 0.55 - az() * 0.3, Math.max(1, gr - 1));
    arbol(X, Y, l * 0.62, a + 0.45 + az() * 0.4, Math.max(1, gr - 1));
  };
  for (const q of [
    [14, 132, 34, -1.5, 4],
    [300, 134, 38, -1.65, 4],
    [236, 122, 16, -1.5, 2],
    [90, 121, 14, -1.6, 2],
  ])
    arbol(...q);
  rs(g, '#3d4a1b', [[0, 132, w, 48]]);
  for (let i = 0; i < 900; i++) rs(g, ['#4b5c22', '#526426', '#34400f', '#5f7330'][n(4)], [[n(w), 133 + n(47), 1 + n(3), 1]]);
  for (let i = 0; i < 70; i++) {
    const a = n(w),
      b = 136 + n(40);
    rs(g, '#7f9a3f', [[a, b, 1, 3]]);
    rs(g, '#93b04a', [[a + 2, b - 1, 1, 4]]);
  }
  for (const y of [121, 126, 131]) {
    rs(g, '#8d957a', [[0, y, w, 1]]);
    for (let x = y % 7; x < w; x += 8)
      rs(g, '#8d957a', [
        [x, y - 1, 1, 1],
        [x + 1, y + 1, 1, 1],
      ]);
  }
  for (let x = 6; x < w; x += 34) {
    rs(g, '#1a130a', [[x - 2, 115, 6, 23]]);
    rs(g, '#6b4a2a', [[x - 1, 116, 4, 21]]);
    rs(g, '#93683a', [[x - 1, 116, 1, 21]]);
  }
  return (fondo = c);
}
const luz = (g, x, y, r, c, a) => {
  const f = g.createRadialGradient(x, y, 0, x, y, r);
  f.addColorStop(0, c + a);
  f.addColorStop(1, c + '00');
  g.fillStyle = f;
  g.fillRect(x - r, y - r, 2 * r, 2 * r);
};
function fuego(g, x, y, t) {
  const f = Math.floor(t / 100),
    n = (k) => (((S(k * 12.9898 + f * 4.137) * 43758.5453) % 1) + 1) % 1;
  for (const [a, b] of [
    [-9, 0],
    [-6, 2],
    [-2, 3],
    [3, 3],
    [6, 2],
    [8, 0],
  ]) {
    rs(g, K, [[x + a - 1, y + b - 2, 5, 4]]);
    rs(g, '#8b8f78', [[x + a, y + b - 1, 3, 2]]);
    rs(g, '#b9bda6', [[x + a, y + b - 1, 2, 1]]);
  }
  for (let i = -7; i < 8; i++) {
    const a = R(i / 3.5);
    rs(g, '#5b3420', [[x + i, y - 2 + a, 1, 2]]);
    rs(g, '#7a4a2c', [[x + i, y - 2 - a, 1, 2]]);
  }
  for (const [alto, ancho, c, k] of [
    [17 + R(n(1) * 3), 11, '#e8512b', 3],
    [12 + R(n(2) * 3), 8, '#ffa531', 40],
    [7 + R(n(5) * 2), 5, '#fff3a0', 80],
  ])
    for (let h = 0; h < alto; h++) {
      const q = h / alto,
        w = Math.max(1, R(ancho * S(PI * (0.32 + q * 0.68)) + (n(h + k) - 0.5) * 1.6));
      rs(g, c, [[x - (w >> 1) + R(S(f * 0.9 + h * 0.55) * q * 2), y - 2 - h, w, 1]]);
    }
  for (let i = 0; i < 4; i++) {
    const v = (t / 1500 + i * 0.27) % 1;
    rs(g, v < 0.5 ? '#ffd08a' : '#e8612b', [[R(x + S(i * 9 + v * 7) * 6), R(y - 16 - v * 26), 1, 1]]);
  }
}
const CADA = 11000,
  SUSTO = 8300;
/* q: segundos desde que tocas; 0, aun no */
function fogata(g, w, h, t, q) {
  const Z = window.ZMD,
    X0 = Math.max(0, Math.min(320 - w, 288 - w)),
    mas = h > 200 ? 22 : 0,
    Y1 = h - 180 - mas;
  rs(g, '#12160b', [[0, 0, w, h]]);
  for (let i = 0; i < w / 5; i++) {
    const v = (k) => (((S(i * 12.9898 + k * 78.233) * 43758.5453) % 1) + 1) % 1;
    rs(g, Math.floor(t / 700 + i) % 7 ? '#5f6b34' : '#d7e29a', [[Math.floor(v(1) * w), Math.floor(v(2) * Math.max(1, Y1)), 1, 1]]);
  }
  const f = noche();
  for (let x = 0; x < w; x += 320) g.drawImage(f, X0, 0, 320, 180, x, Y1, 320, 180);
  if (mas) g.drawImage(f, X0, 158, 320, 22, 0, Y1 + 180, 320, 22);
  const som = (x) => {
    g.globalAlpha = 0.45;
    eli(g, '#0d1105', x, Y1 + 165, 7, 2);
    g.globalAlpha = 1;
  };
  const ciclo = t % CADA,
    sus = !q && ciclo > SUSTO,
    fx = 248 - X0,
    yo = 276 - X0,
    suelo = Y1 + 164;
  // uno que da vueltas y otro que, de vez en cuando, se acerca de mas
  [
    [60, 1],
    [138, 2],
    [212, 0],
  ].forEach(([x, k]) => {
    const u = k === 1 ? R(S(t / 2600) * 9) : 0,
      X = x - X0 + u;
    if (X < -12) return;
    som(X);
    g.drawImage(Z.zombi(k ? Z.vida(k, t) : sus ? (Math.floor(t / 170) % 2 ? 'come1' : 'base') : Z.vida(0, t), k), X - 9, suelo - 17);
  });
  if (q < 0.24) {
    som(yo);
    const s = tope(q / 0.2);
    muneco(
      Z,
      g,
      q ? 'ojos' : sus ? 'susto1' : ciclo < 5200 ? (Math.floor(t / 420) % 2 ? 'manos1' : 'manos2') : Z.sigue(Z.VIDA_YO, t),
      yo,
      suelo - (sus && ciclo < SUSTO + 300 ? 4 : 0),
      1,
      1 + s * 0.3,
      1 - s * 0.38,
    );
  }
  fuego(g, fx, Y1 + 163, t);
  g.globalCompositeOperation = 'lighter';
  const v = S(t / 130) * 2 + S(t / 47);
  luz(g, fx, Y1 + 154, 74 + v * 2, '#ff8a2b', '52');
  luz(g, fx, Y1 + 154, 26 + v, '#ffd060', '40');
  g.globalCompositeOperation = 'source-over';
  if (!q) return;
  // fium: sale disparado hacia arriba y deja una estela
  g.globalAlpha = tope((q - 0.3) / 0.5) * 0.6;
  rs(g, '#0b0e06', [[0, 0, w, h]]);
  g.globalAlpha = 1;
  const sube = tope((q - 0.24) / 0.38),
    y = (u) => suelo - u * u * (suelo + 40);
  if (!sube) return;
  for (let i = 0; i < 14; i++) {
    const u = sube - i * 0.035;
    if (u <= 0) break;
    g.globalAlpha = (1 - i / 14) * 0.8;
    rs(g, i % 3 ? '#c8f53c' : '#f6ffd0', [[yo - 5 + ((i * 5) % 11), y(u) + i, 1, 9]]);
  }
  g.globalAlpha = 1;
  if (sube < 1) muneco(Z, g, 'manos1', yo, R(y(sube)), 1, 0.7, 1.55);
}

/* ---- la pantalla ---- */
const P = document.querySelector('[data-portada]'),
  cv = P.querySelector('canvas'),
  boton = P.querySelector('button'),
  txt = boton.querySelector('span');
let modo = '',
  n = null,
  T0 = 0,
  vivo = 0,
  son = null,
  luego = null,
  antes = 0;
const abierta = () => !!modo;
/* que: 'nueva', 'guardada' o 'cine', que va directa. fin: que hacer al acabar */
function abrePortada(nivel, que, fin) {
  n = nivel;
  luego = fin;
  modo = que;
  T0 = vivo = antes = 0;
  P.hidden = false;
  P.className = 'portada ' + que;
  P.style.opacity = 1;
  if (que !== 'guardada') prepara();
  pon({ nueva: 'Toca para empezar', guardada: 'Toca para seguir', cine: 'Toca para saltar' }[que]);
  if (que === 'cine') suenaCine();
}
const pon = (x) => {
  if (txt.textContent !== x) txt.textContent = x;
};
function suenaCine() {
  n.z0.dataset.toca = 1;
  const a = oye(n);
  son = a && banda(a);
}
function acaba(d) {
  son?.calla(d);
  son = null;
  modo = '';
  P.style.transitionDuration = d + 's';
  P.style.opacity = 0;
  P.classList.add('sale');
  const f = luego;
  luego = null;
  setTimeout(() => {
    if (!modo) P.hidden = true;
    f?.();
  }, d * 1000);
}
boton.addEventListener('click', () => {
  if (!modo) return;
  n.z0.dataset.toca = 1;
  if (modo === 'nueva') {
    modo = 'cine';
    P.className = 'portada cine';
    T0 = 0.8;
    pon('Toca para saltar');
    suenaCine();
  } else if (modo === 'cine') acaba(0.35);
  else if (!T0) {
    T0 = 0.001;
    P.classList.add('va');
    suena(n, 'fium');
  }
});
addEventListener('keydown', (e) => {
  if (!modo || e.repeat || !['Enter', ' '].includes(e.key)) return;
  e.preventDefault();
  boton.click();
});
function mide(w, h, css) {
  if (cv.width !== w || cv.height !== h) {
    cv.width = w;
    cv.height = h;
  }
  if (cv.style.cssText !== css) cv.style.cssText = css;
  const g = cv.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalAlpha = 1;
  g.imageSmoothingEnabled = false;
  return g;
}
/* cada fotograma, mientras este abierta */
function pintaPortada(t) {
  try {
    pinta(t);
  } catch (e) {
    // si la pantalla de inicio falla, que no deje sin jugar
    console.error(e);
    if (modo) acaba(0.3);
  }
}
function pinta(t) {
  if (!modo || !window.ZMD) return;
  const dt = antes ? Math.min(0.1, (t - antes) / 1000) : 0;
  antes = t;
  if (modo === 'guardada') {
    const A = P.clientWidth,
      B = P.clientHeight,
      z = Math.max(2, R(B / 255), Math.ceil(A / 320)),
      w = Math.ceil(A / z),
      h = Math.ceil(B / z);
    const g = mide(w, h, `width: ${w * z}px; height: ${h * z}px;`),
      pt = n.pt;
    if (T0) T0 += dt;
    puesto.traje = { ...pt.traje, bolsa: bolsaDe(pt) };
    try {
      fogata(g, w, h, t, T0);
    } finally {
      puesto.traje = null;
    }
    if (T0 > 0.82) {
      P.classList.add('fogonazo');
      n.cayendo = performance.now() + 60;
      acaba(0.3);
    }
    return;
  }
  const A = P.clientWidth,
    B = P.clientHeight;
  estira(Math.ceil((W * B) / A));
  // en vertical llena la pantalla; en ancho, entera y centrada
  mide(W, ALTO, B / A > 310 / W ? `width: ${A}px; height: ${(A * ALTO) / W}px;` : '');
  if (modo === 'nueva') {
    vivo += dt;
    return cuadro(cv, 0.8, vivo);
  }
  T0 += dt;
  son?.va(T0);
  cuadro(cv, Math.min(T0, FIN), vivo);
  if (T0 > 28.4) acaba(1.1);
}

export { abierta, abrePortada, pintaPortada };
