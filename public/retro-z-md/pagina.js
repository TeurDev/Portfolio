// Adornos de la página de Retro Z-MD (no del juego): el cementerio del fondo, la flecha lima y el zombi del menú.
// Lo carga src/pages/proyectos/retro-z-md.astro. Si se borra, la página sigue funcionando sin adornos.
(() => {
const raiz = document.documentElement, calma = matchMedia('(prefers-reduced-motion: reduce)'), S = Math.sin, PI = Math.PI;
const tope = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), tramo = (t, a, b) => tope((t - a) / (b - a)), mezcla = (a, b, q) => a + (b - a) * q;

/* ═════════ 1. Cementerio ═════════
   Un lienzo fijo detrás de todo. Lo quieto se dibuja una vez; solo se mueven la niebla y la mano. */
const cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.className = 'cementerio'; cv.setAttribute('aria-hidden', 'true'); document.body.prepend(cv);
const BRUMA = ['#11150a', '#151a0c', '#1a200f', '#20280f', '#293314'], NEGRO = '#0a0d05', LUZ = '#333f1b';
const TRAMA = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + 0.5) / 16 - 0.5), trama = (x, y) => TRAMA[(y & 3) * 4 + (x & 3)];
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const p = (c, color, x, y, w = 1, h = 1) => { c.fillStyle = color; c.fillRect(Math.round(x), Math.round(y), w, h); };
const azar = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
let W = 0, H = 0, quieto = null, niebla = null, lados = 0, ancho = false;
const suelo = x => H - (ancho ? 24 : 26) + Math.round(S(x / 27) * 3 + S(x / 11) * 1.4);

function rama(c, R, x, y, largo, ang, gordo) {
  if (largo < 3) return; for (let i = 0; i < largo; i++) p(c, NEGRO, x + Math.cos(ang) * i, y + S(ang) * i, gordo, gordo);
  const X = x + Math.cos(ang) * largo, Y = y + S(ang) * largo;
  rama(c, R, X, Y, largo * (0.6 + R() * 0.16), ang - 0.28 - R() * 0.4, Math.max(1, gordo - 1)); rama(c, R, X, Y, largo * (0.6 + R() * 0.16), ang + 0.28 + R() * 0.4, Math.max(1, gordo - 1));
}
function lapida(c, x, tipo, e) {
  const y = suelo(x), a = Math.round(8 * e), h = Math.round(11 * e);
  if (tipo === 0) { p(c, NEGRO, x - a / 2, y - h, a, h + 3); p(c, NEGRO, x - a / 2 + 1, y - h - 1, a - 2); p(c, LUZ, x - a / 2 + 2, y - h - 2, a - 4); p(c, LUZ, x - a / 2, y - h, 1, h - 2); p(c, LUZ, x - 1, y - h + 3, 2, 5); p(c, LUZ, x - 2, y - h + 4, 4); }
  else if (tipo === 1) { p(c, NEGRO, x - 1, y - h - 3, 3, h + 6); p(c, NEGRO, x - 4, y - h + 1, 9, 3); p(c, LUZ, x - 1, y - h - 3, 1, h + 1); p(c, LUZ, x - 4, y - h + 1, 9); }
  else { for (let i = 0; i < h; i++) p(c, NEGRO, x - a / 2 + Math.round(i / 5), y - h + i + 2, a); p(c, LUZ, x - a / 2, y - h + 2, a); }
}
function prepara() {
  const px = innerWidth < 760 ? 3 : 4, w = Math.ceil(cv.clientWidth / px), h = Math.ceil(cv.clientHeight / px); if (!w || (w === W && h === H)) return;
  W = cv.width = w; H = cv.height = h; const pagina = document.querySelector('.page'), hueco = pagina ? pagina.getBoundingClientRect().left + parseFloat(getComputedStyle(pagina).paddingLeft) : 20;
  lados = Math.round(hueco / px); ancho = lados > 12; const m = lados, R = azar(ancho ? 11 : 4), c = (quieto = lienzo(W, H)).getContext('2d');
  // lo que cae detrás del texto va más apagado que los lados
  const orilla = x => { if (!ancho) return 0.55; const t = tope((Math.abs(x - W / 2) - (W / 2 - m * 1.25)) / (m * 0.7)); return t * t * (3 - 2 * t); };
  const lx = Math.round(ancho ? W - m * 0.55 : W * 0.88), ly = Math.round(H * (ancho ? 0.2 : 0.13)); p(c, BRUMA[0], 0, 0, W, H);
  for (let x = 0; x < W; x++) { const o = 0.35 + 0.65 * orilla(x); for (let y = 0; y < H; y++) { const v = tope(Math.round(Math.max(tope((y - H * 0.5) / (H * 0.42)) ** 1.4 * o, 0.62 * tope(1 - (Math.hypot(x - lx, y - ly) - 12) / 26)) * 4 + trama(x, y) * 0.9), 0, 4); if (v) p(c, BRUMA[v], x, y); } }
  for (let y = -12; y <= 12; y++) for (let x = -12; x <= 12; x++) if (Math.hypot(x, y) < 12) p(c, x + y > 9 ? '#38431f' : '#46532a', lx + x, ly + y);
  for (const [a, b, r] of [[-4, -4, 3], [4, 3, 3], [-3, 6, 2], [5, -5, 2]]) for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (Math.hypot(x, y) < r) p(c, '#3a4621', lx + a + x, ly + b + y);
  rama(c, R, ancho ? m * 0.42 : 6, suelo(8), ancho ? 33 : 24, -1.45, 4); rama(c, R, ancho ? W - m * 0.2 : W - 9, suelo(W - 9), ancho ? 22 : 16, -1.75, 3);
  for (let x = 7 + R() * 5; x < W - 4; x += (ancho && x > m && x < W - m ? 26 : 13) + R() * 9) lapida(c, x, Math.floor(R() * 3), 0.8 + R() * 0.5);
  for (let x = 0; x < W; x++) { p(c, NEGRO, x, suelo(x), 1, H); if (R() < 0.35) p(c, NEGRO, x, suelo(x) - 1 - R() * 3, 1, 4); }
  const n = (niebla = lienzo(W * 2, 30)).getContext('2d'), k = PI / W;
  for (let y = 0; y < 30; y++) for (let x = 0; x < W * 2; x++) { const v = ((S(x * k * 4) + S(x * k * 8 + 1) * 0.7 + S(x * k * 14 + 4) * 0.4) / 4.2 + 0.55) * S(y / 30 * PI) + trama(x, y) * 0.8; if (v > 0.52) p(n, v > 0.8 ? '#3a4720' : '#2b3617', x, y); }
}
const MANO = ['k.k.k', 'k.k.k', 'kkkkk', '.kkk.', '.kkk.', '.kkk.', '.kkk.', '.kkk.', '.kkk.'];
function fondo(t) {
  if (!quieto) return; g.globalAlpha = 1; g.drawImage(quieto, 0, 0);
  // cada 9 segundos asoma una mano entre las tumbas
  const c = t % 9000, s = t ? Math.round(9 * tope(c < 4500 ? (c - 2500) / 500 : (5600 - c) / 400)) : 7, x = Math.round(ancho ? lados * 0.72 : W * 0.42), y = suelo(x) + 1 - s, d = Math.floor(t / 180) % 2;
  MANO.slice(0, s).forEach((f, i) => [...f].forEach((q, j) => q === 'k' && p(g, j > 2 ? '#4a6238' : '#5f7d47', x + j + (i < 2 && d ? 1 : 0), y + i)));
  const Y = H - (ancho ? 36 : 40); g.globalAlpha = 0.7; g.drawImage(niebla, -(Math.floor(t / 260) % W), Y); g.globalAlpha = 0.5; g.drawImage(niebla, Math.floor(t / 170) % W - W, Y + 10); g.globalAlpha = 1;
}
let espera = 0; const rehaz = () => { prepara(); fondo(0); };
addEventListener('resize', () => { clearTimeout(espera); espera = setTimeout(rehaz, 150); }); rehaz();

/* ═════════ 2. Flecha ═════════
   La de Windows, en lima. Es un cursor de verdad, así que va igual de fina que la normal. Al morderla se cambia el dibujo. */
const conRaton = matchMedia('(hover: hover) and (pointer: fine)').matches, PUNTA = [7, 6];
const FLECHA = 'M0 0V16.500L3.900 12.900L6.500 18.900L9.100 17.800L6.500 11.900H11.700Z';
function flecha(color, falta = 0, dx = 0, migas = 0) {
  let dibujo = `<path d="${FLECHA}" fill="${color}" stroke="#0b0e05" stroke-linejoin="round" ${falta ? 'mask="url(#m)"' : ''}/>`;
  if (falta) dibujo = `<mask id="m" maskUnits="userSpaceOnUse" x="-6" y="-6" width="30" height="34"><path d="M-6-6h30v34h-30z" fill="#fff"/>${[[-1, -1, 6], [4.6, 2.4, 3], [2.200, 6, 2.900], [-0.600, 8.600, 2.600]].map(([x, y, r]) => `<circle cx="${(x - (1 - falta) * 9).toFixed(1)}" cy="${(y - (1 - falta) * 11).toFixed(1)}" r="${r}"/>`).join('')}</mask>` + dibujo;
  if (migas > 0 && migas < 1) dibujo += [[-3, -1], [2, -3], [6, 1]].map(([x, y]) => `<path d="M${(x * (1 + migas)).toFixed(1)} ${(y + 4 - S(migas * PI) * 5 + migas * migas * 13).toFixed(1)}h1.600v1.600h-1.600z" fill="${color}"/>`).join('');
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><g transform="translate(${PUNTA[0] + 0.5 + dx} ${PUNTA[1] + 0.5})">${dibujo}</g></svg>`)}") ${PUNTA.join(' ')}, auto`;
}
let puesta = null;
function ponFlecha(...como) { const id = como.join(); if (id === puesta) return; puesta = id; raiz.style.setProperty('--flecha', flecha('#c8f03c', ...como)); raiz.style.setProperty('--flecha-boton', flecha('#efffae', ...como)); }
if (conRaton) { ponFlecha(); raiz.classList.add('con-flecha'); }
const SIN_PUNTA = 4200, CRECE = 700; // milisegundos: cuánto tarda en empezar a crecer y cuánto en crecer
let mordida = -1e9;
const entera = T => T - mordida > SIN_PUNTA + CRECE;
function cuidaFlecha(T) {
  if (!conRaton) return; const t = T - mordida; if (t > SIN_PUNTA + CRECE + 200) return ponFlecha();
  ponFlecha(+(1 - tramo(t, SIN_PUNTA, SIN_PUNTA + CRECE)).toFixed(1), t < 480 ? (Math.floor(t / 45) % 2 ? 2 : -2) : 0, t < 700 ? +(t / 700).toFixed(1) : 0);
}

/* ═════════ 3. El zombi del menú ═════════
   Te sigue con los ojos, muerde la flecha si la arrimas y, con cada clic, alterna entre dar un susto y comerse el logo. */
const CERCA = 84, MORDER = 29; // píxeles desde el centro del botón: cuándo abre la boca y cuándo muerde
const LIMA = '#c8f03c', CREMA = '#eef3da', n = v => +v.toFixed(2);
const R = (x, y, w, h, c) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${c ? ` fill="${c}"` : ''}/>`, F = 'var(--bg)';
// boca: cuánto la abre · mx, my: hacia dónde mira · patas: fase del paso, o null si no se le ven
function cara(x, y, { s = 1, giro = 0, boca = 0, mx = 0, my = 0, patas = null, cierra = false, trozo = 0, pupila } = {}) {
  let o = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(giro)}) scale(${n(s * 1.083)}) translate(-12 -12)"><g stroke="${F}" stroke-width="1.6" paint-order="stroke">`;
  if (patas !== null) o += R(7.5, 20, 2.4, 3.6 + S(patas * 2 * PI) * 1.8) + R(14.1, 20, 2.4, 3.6 - S(patas * 2 * PI) * 1.8);
  if (boca > 2.5) o += `<path stroke="none" fill="${F}" d="M4.500 14h15v${n(boca + 5)}h-15z"/>`;
  o += `<path d="M7.500 2.500h9L19.500 5.500V15h-15V5.500z"/><path transform="translate(0 ${n(boca)})" d="M4.500 16.200h2.500v1.500h2.200v-1.500h1.700v1.500h2.200v-1.500h1.700v1.500h2.200v-1.500h2.500V19l-2 2h-11l-2-2z"/></g>`;
  if (boca > 2.5) o += [6, 9.3, 12.6, 15.9].map(X => R(X, 15, 2.2, Math.min(2.6, boca / 2))).join('');
  if (trozo) o += `<path d="M9 15h6v${n(trozo * 0.3)}l-3 ${n(trozo * 0.7)}-3-${n(trozo * 0.7)}z" transform="translate(0 ${n(boca * 0.6)})" fill="#efffae" stroke="${F}" stroke-width="1" paint-order="stroke"/>`;
  if (cierra) o += R(6.6, 9.8, 4.8, 1.2, F) + R(13, 9.8, 4.2, 1.2, F);
  else o += R(6.6, 6.8, 4.8, 5, F) + R(13, 7.4, 4.2, 4.2, F) + R(7.9 + mx * 1.3, 8.2 + my * 1.3, 2.2, 2.2, pupila) + R(14.2 + mx * 1.1, 8.6 + my * 1.1, 1.8, 1.8, pupila);
  return o + '</g>';
}

// El logo se parte en letras para poder comérselas; los lectores de pantalla siguen leyendo el nombre entero
const marca = document.querySelector('.brand'), letras = [];
if (marca) {
  marca.setAttribute('aria-label', marca.textContent.trim());
  for (const nodo of [...marca.childNodes]) {
    if (nodo.nodeType === 3) nodo.replaceWith(...[...nodo.data.trim()].map(l => { if (l === ' ') return document.createTextNode('\u00a0'); const e = document.createElement('span'); e.textContent = l; e.setAttribute('aria-hidden', 'true'); letras.push(e); return e; }));
    else if (nodo.nodeType === 1) letras.push(nodo);
  }
}

let raton = null; // dónde está el ratón en la ventana
if (conRaton) {
  addEventListener('pointermove', e => { raton = e.pointerType === 'touch' ? null : [e.clientX, e.clientY]; }, { passive: true });
  raiz.addEventListener('pointerleave', () => { raton = null; });
}

class Zombi {
  constructor(boton) {
    this.boton = boton; this.svg = boton.querySelector('svg'); this.modo = ''; this.t0 = 0; this.clics = 0; this.hambre = 0; this.lejos = true; this.ojos = [0, 0]; this.antes = '';
    boton.addEventListener('click', () => this.pulsa(performance.now()));
  }
  pulsa(T) {
    if (this.modo && this.modo !== 'muerde') return; this.t0 = T;
    if (calma.matches) { this.modo = 'quieto'; return; }
    this.modo = this.clics++ % 2 && letras.length ? 'corre' : 'susto'; if (this.modo === 'corre') this.hambre = this.hambre % 3 + 1;
  }
  paso(T) {
    const r = this.boton.getBoundingClientRect(); if (!r.width) return; // el del móvil o el del ordenador: el que no se ve no hace nada
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2, x0 = raton ? raton[0] - cx : 0, y0 = raton ? raton[1] - cy : 0, d = raton ? Math.hypot(x0, y0) : 1e9;
    let t = T - this.t0; if (d > CERCA + 15) this.lejos = true;
    if (!this.modo && d < MORDER && this.lejos && entera(T) && !calma.matches) { this.modo = 'muerde'; this.t0 = T; t = 0; this.lejos = false; this.presa = [x0, y0 - 7]; }
    // los ojos van un pelín por detrás del ratón; sin ratón, miran por ahí
    const quiere = raton ? [x0 / (d || 1) * Math.min(1, d / 26), y0 / (d || 1) * Math.min(1, d / 26)] : calma.matches ? [0, 0] : [[0, 0], [-1, 0], [-1, 0.6], [0, 0], [1, 0]][Math.floor(T / 1300) % 5];
    this.ojos = this.ojos.map((v, i) => Math.abs(quiere[i] - v) < 0.02 ? quiere[i] : mezcla(v, quiere[i], 0.35));
    const vivo = !!this.modo || d < CERCA, o = { mx: this.ojos[0], my: this.ojos[1], pupila: vivo ? '#fdfff0' : LIMA, cierra: !calma.matches && T % 4300 < 130 };
    const dibujo = this[this.modo || 'espera'](t, T, o, { x0, y0, d, cx, cy });
    if (dibujo + vivo !== this.antes) { this.antes = dibujo + vivo; this.svg.innerHTML = dibujo; this.svg.style.color = vivo ? LIMA : CREMA; this.boton.style.borderColor = vivo ? LIMA : ''; }
  }
  espera(t, T, o, { x0, y0, d }) {
    const c = !calma.matches && entera(T) ? tope((CERCA - d) / (CERCA - MORDER)) : 0, tiembla = c > 0.5 ? (Math.floor(T / 50) % 2 ? 0.7 : -0.7) : 0;
    return cara(c && x0 / d * c * 5 + tiembla, c && y0 / d * c * 5, { ...o, boca: c * 5.5 });
  }
  quieto(t, T, o) { if (t > 700) this.modo = ''; return cara(0, 0, { ...o, boca: 6, cierra: false }); }
  muerde(t, T, o) {
    const [a, b] = this.presa, va = tramo(t, 0, 110) - tramo(t, 190, 400), mastica = t > 420 && t < 1700; if (t >= 120 && mordida < this.t0) mordida = T;
    if (t > 1800) this.modo = '';
    return cara(a * va, b * va, { ...o, boca: t < 120 ? 7 : mastica && Math.floor(t / 130) % 2 ? 2.4 : 0, cierra: mastica && t > 900, giro: va * (a < 0 ? -8 : 8), trozo: t > 120 && t < 1500 ? mezcla(8, 1, tramo(t, 420, 1500)) : 0 });
  }
  susto(t, T, o) {
    const movil = innerWidth < 760, tam = movil ? 7 : 9, [dx, dy] = movil ? [-125, 150] : [-150, 130], q = tramo(t, 260, 380) - tramo(t, 1300, 1480), v = t > 380 && t < 1300 ? (Math.floor(t / 45) % 2 ? 3 : -3) : 0;
    if (t > 1600) this.modo = '';
    if (t < 260) return cara(0, tramo(t, 0, 260) * 5, { ...o, s: 1 - tramo(t, 0, 260) * 0.45 });
    return cara(dx * q + v, dy * q - v / 2, { ...o, cierra: false, s: mezcla(t > 1480 ? 1 : 0.55, tam, q), boca: q * 7, giro: v });
  }
  corre(t, T, o, { cx, cy }) {
    const N = letras.length, C = Math.min(this.hambre, N), sitio = i => letras[N - 1 - i].getBoundingClientRect().right - cx + 9, primera = letras[0].getBoundingClientRect(), ly = primera.top + primera.height / 2 - cy;
    const lejos = Math.abs(sitio(0)), ida = tope(lejos * 1.35, 420, 900), POR_LETRA = 380, sale = 260, llega = sale + ida, acaba = llega + C * POR_LETRA, vuelve = acaba + 650, fin = vuelve + ida;
    let x = 0, y = 0; const m = { ...o, mx: -1, my: 0, cierra: false };
    if (t < sale) y = -S(tramo(t, 0, sale) * PI) * 7;
    else if (t < llega) { const f = tramo(t, sale, llega); x = sitio(0) * f; y = ly * f - Math.abs(S(f * lejos / 26)) * 6; m.patas = t / 150; m.giro = -8 + S(t / 60) * 5; m.boca = 2; }
    else if (t < acaba) { const i = Math.floor((t - llega) / POR_LETRA), f = (t - llega) % POR_LETRA; x = (f < 120 && i ? mezcla(sitio(i - 1), sitio(i), f / 120) : sitio(i)) - (f > 170 ? 5 : 0); y = ly + 1; m.boca = f > 90 && f < 240 ? 6 : 0; m.patas = f < 120 && i ? t / 90 : 0; }
    else if (t < vuelve) { x = sitio(C - 1); y = ly; m.patas = 0; m.boca = Math.floor(t / 120) % 2 ? 2.4 : 0; m.cierra = t > acaba + 220; }
    else { const f = tramo(t, vuelve, fin); x = sitio(C - 1) * (1 - f); y = ly * (1 - f) - Math.abs(S(f * lejos / 26)) * 6; m.mx = 1; m.patas = t / 150; m.giro = 8 + S(t / 60) * 5; }
    // las letras desaparecen al morderlas y vuelven de una en una cuando ya está en su sitio
    const acabado = t > fin + 200 + C * 170;
    for (let i = 0; i < C; i++) letras[N - 1 - i].style.visibility = !acabado && t > llega + i * POR_LETRA + 240 && t < fin + 150 + (C - i) * 170 ? 'hidden' : '';
    if (acabado) this.modo = ''; return cara(t > fin ? 0 : x, t > fin ? 0 : y, m);
  }
}
const zombis = [...document.querySelectorAll('.boton-zombi')].map(b => new Zombi(b));

let ultimo = 0, ultimoFondo = 0;
function bucle(T) {
  requestAnimationFrame(bucle); if (T - ultimo < 30 || raiz.classList.contains('juego-abierto')) return; ultimo = T;
  zombis.forEach(z => z.paso(T)); cuidaFlecha(T);
  if (!calma.matches && T - ultimoFondo > 90) { ultimoFondo = T; fondo(T); }
}
requestAnimationFrame(bucle);
})();
