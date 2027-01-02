// Retro Z-MD: pantallas, partida, controles y sonido.
// Las reglas están en reglas.js y los dibujos en dibujos.js.
(() => {
const Z = window.ZMD, T = Z.T, $ = id => document.getElementById(id), todos = (s, e = document) => [...e.querySelectorAll(s)];
const calma = matchMedia('(prefers-reduced-motion: reduce)');

/* ───────── Lo que se recuerda entre visitas ───────── */
const MODOS = { aguantar: 'Aguantar 20 turnos', todos: 'Acabar con todos' };
const TAMS = [['Pequeño', 12, 8], ['Mediano', 24, 12], ['Grande', 40, 16], ['Enorme', 78, 20], ['Personalizar']];
const op = { modo: 'aguantar', cmd: false, nivel: 4, tam: 1, an: 30, al: 14, sonido: true, vol: 5, temblor: true, gestos: true, mando: 'mediano' };
try { Object.assign(op, JSON.parse(localStorage.getItem('retro-z-md') || '{}')); } catch {}
const guarda = () => { try { localStorage.setItem('retro-z-md', JSON.stringify(op)); } catch {} };

/* ───────── Estado de la partida ───────── */
let g = null, ev = null, t0 = 0, paso = 0, cola = null, chispas = [], tiembla = 0, finEn = 0, mira = 1, miraZ = {}, vista = {}, antes = 0;
let golpe = null, valla = null, mareo = 0; // el porrazo contra el muro: tú, la valla que vibra y hasta cuándo ves estrellas
const quieto = () => calma.matches;
// Consola portátil: en vertical y en el móvil tumbado. Es la misma condición que en mando.css
const consolaMovil = matchMedia('(max-aspect-ratio: 1/1), (orientation: landscape) and (max-height: 480px) and (pointer: coarse)');
const T_YO = 130, T_Z = 300; // milisegundos: cuándo termina tu paso y cuándo el de los zombis

/* ───────── Pantallas ───────── */
let pantalla = 'inicio';
function ir(p) {
  pantalla = p; document.body.dataset.pantalla = p;
  todos('.pantalla').forEach(e => { e.hidden = e.id !== 'p-' + p; e.scrollTop = 0; });
  if (p !== 'partida') { g = null; ev = null; $('fin').hidden = true; }
  pon();
}
function pon() {
  $('v-pixel').setAttribute('aria-pressed', !op.cmd); $('v-cmd').setAttribute('aria-pressed', op.cmd);
  const c = op.cmd ? '|cmd' : ''; $('fondo').dataset.zmd = 'inicio' + c;
  todos('[data-vista]').forEach(e => { e.dataset.zmd = e.dataset.zmd.split('|')[0] + c; });
  // preparar
  $('p-preparar').dataset.modo = op.modo; $('prep-titulo').textContent = MODOS[op.modo];
  $('zona-tam').hidden = op.modo !== 'todos'; $('medidas').hidden = op.tam !== 4;
  todos('#tams .op').forEach((b, i) => {
    const [w, h] = medida(i), z = Reglas.cuantos(h, w).z, cv = b.querySelector('canvas');
    b.setAttribute('aria-pressed', op.tam === i); cv.dataset.zmd = `mapa:${w}x${h}`; b.style.setProperty('--w', w); b.style.setProperty('--h', h);
    b.querySelector('small').textContent = `${z} ${z === 1 ? 'zombi' : 'zombis'}`;
  });
  for (const k of ['an', 'al']) { $(k).value = op[k]; $(k).parentNode.querySelector('output').textContent = op[k]; }
  todos('#caras button').forEach((b, i) => { b.setAttribute('aria-pressed', op.nivel === i + 1); b.firstChild.dataset.zmd = 'cara:' + (i < op.nivel ? 'si' : 'no'); });
  $('frase').textContent = op.nivel === 10 ? 'Los zombis se mueven todos los turnos.' : `Cada zombi se mueve ${op.nivel} de cada 10 turnos.`;
  const yo = Z.actual(); todos('#elenco .op').forEach(b => b.setAttribute('aria-pressed', b.dataset.pj === yo));
  // ajustes
  if (!['grande', 'mediano', 'pequeno'].includes(op.mando)) op.mando = 'mediano';
  document.body.dataset.mando = op.mando; todos('button[data-mando]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mando === op.mando));
  $('tecla-cmd').setAttribute('aria-checked', op.cmd);
  todos('[data-op]').forEach(b => b.setAttribute('aria-checked', !!op[b.dataset.op])); $('vol').value = op.vol;
  $('completa').setAttribute('aria-checked', !!document.fullscreenElement);
  $('reiniciar').hidden = $('salir').hidden = !g; $('cerrar').textContent = g ? 'Continuar' : 'Cerrar';
  guarda();
}
const medida = i => i === 4 ? [op.an, op.al] : TAMS[i].slice(1);
$('tams').innerHTML = TAMS.map(([n], i) => `<button class="px op" data-tam="${i}"><span class="px"><i><canvas aria-hidden="true"></canvas></i><b>${n}</b><small></small></span></button>`).join('');
$('caras').innerHTML = Array.from({ length: 10 }, (_, i) => `<button class="px" data-nivel="${i + 1}" aria-label="Nivel ${i + 1}"><canvas aria-hidden="true"></canvas></button>`).join('');
$('elenco').innerHTML = Object.entries(Z.NOMBRES).map(([k, n]) => `<button class="px op" data-pj="${k}"><span class="px"><canvas data-zmd="var:${k}" aria-hidden="true"></canvas><b>${n}</b></span></button>`).join('');
$('cuenta').innerHTML = '<i></i>'.repeat(20);

const cambia = (k, v) => { op[k] = v; pon(); };
const entre = (v, a, b) => Math.max(a, Math.min(b, v));
const ponMedida = (k, v) => cambia(k, entre(v, k === 'an' ? 8 : 5, k === 'an' ? 78 : 20));
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.ir) ir(d.ir);
  else if (d.modo) { op.modo = d.modo; ir('preparar'); }
  else if (d.mando) cambia('mando', d.mando);
  else if (d.tam) cambia('tam', +d.tam);
  else if (d.nivel) cambia('nivel', +d.nivel);
  else if (d.pj) { Z.elige(d.pj); pon(); }
  else if (d.mide) { const [k, n] = d.mide.split(','); ponMedida(k, op[k] + +n); }
  else if (d.op) { cambia(d.op, !op[d.op]); if (d.op === 'sonido') suena('paso'); }
  else if (d.ficha) ficha(d.ficha);
  else if (d.mueve) mueve(...d.mueve.split(',').map(Number));
  else return;
  if (e.detail && b.closest('.mando, .fijos')) b.blur(); // con el ratón, que el espacio no lo vuelva a pulsar
});
for (const k of ['an', 'al']) $(k).oninput = e => ponMedida(k, +e.target.value);
$('vol').oninput = e => { cambia('vol', +e.target.value); suena('paso'); };
$('v-pixel').onclick = () => cambia('cmd', false);
$('v-cmd').onclick = () => cambia('cmd', true);
$('jugar').onclick = $('otra').onclick = empieza;

/* Ajustes. Los botones de arriba a la derecha se mudan dentro para que sigan funcionando con la ventana abierta */
const dlg = $('ajustes'), fijos = document.querySelector('.fijos'), engranaje = $('abrir-icono').innerHTML;
const EQUIS = '<svg viewBox="0 0 13 13" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 1h3v1h1v1h1v1h1V3h1V2h1V1h3v3h-1v1h-1v1H9v1h1v1h1v1h1v3H9v-1H8v-1H7V9H6v1H5v1H4v1H1V9h1V8h1V7h1V6H3V5H2V4H1z"/></svg>';
function ficha(f) { todos('.ficha').forEach(e => { e.hidden = e.id !== 'f-' + f; }); todos('[data-ficha]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ficha === f)); }
function abre() { ficha(g && consolaMovil.matches ? 'opciones' : 'ayuda'); pon(); dlg.append(fijos); $('abrir-icono').innerHTML = EQUIS; $('abrir').setAttribute('aria-label', 'Cerrar los ajustes'); dlg.showModal(); $('cerrar').focus({ focusVisible: false }); }
dlg.addEventListener('close', () => { document.body.append(fijos); $('abrir-icono').innerHTML = engranaje; $('abrir').setAttribute('aria-label', 'Ajustes y ayuda'); document.activeElement?.blur(); });
$('abrir').onclick = () => dlg.open ? dlg.close() : abre();
$('cerrar').onclick = () => dlg.close();
// en la consola, tocar fuera de la pantalla también los cierra
dlg.addEventListener('click', e => { if (e.target === dlg && g && consolaMovil.matches) dlg.close(); });
$('reiniciar').onclick = () => { dlg.close(); empieza(); };
$('salir').onclick = () => { dlg.close(); ir('inicio'); };
if (!document.fullscreenEnabled) $('fila-completa').hidden = true;
$('completa').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
document.addEventListener('fullscreenchange', pon);

/* Teclas de las esquinas del mando */
$('tecla-cmd').onclick = () => cambia('cmd', !op.cmd);
// a media partida, empezar de nuevo pide un segundo toque
let seguro = 0;
function calmaOtra() { clearTimeout(seguro); seguro = 0; $('tecla-otra').classList.remove('seguro'); $('tecla-otra').setAttribute('aria-label', 'Empezar de nuevo'); }
$('tecla-otra').onclick = () => {
  if (!g) return;
  if (seguro || g.fin || !g.turno) { calmaOtra(); return empieza(); }
  $('tecla-otra').classList.add('seguro'); $('tecla-otra').setAttribute('aria-label', 'Toca otra vez para empezar de nuevo'); seguro = setTimeout(calmaOtra, 2500);
};

/* ───────── Partida ───────── */
function empieza() {
  const [An, Al] = medida(op.tam);
  g = op.modo === 'aguantar' ? Reglas.nueva({ Al: 7, An: 15, nivel: op.nivel, meta: 20, n: { z: 3, m: 4, t: 2 } }) : Reglas.nueva({ Al, An, nivel: op.nivel });
  const nueva = g; ev = cola = null; chispas = []; tiembla = finEn = 0; miraZ = {}; vista = {}; golpe = valla = null; mareo = 0;
  ir('partida'); g = nueva; $('fin').hidden = true; document.activeElement?.blur(); pon(); encaja(); marcador();
}
function marcador() {
  const n = g.z.length;
  $('cuenta').hidden = !g.meta; todos('#cuenta i').forEach((e, i) => e.classList.toggle('si', i < g.turno));
  $('turno').textContent = `Turno ${g.turno}`; $('turno').hidden = !g.meta;
  $('quedan').textContent = g.meta ? n : `Quedan ${n} de ${g.alEmpezar}`;
}
function mueve(di, dj) {
  if (!g || g.fin || dlg.open) return;
  if (ev) { cola = [di, dj]; return; }
  if (dj) mira = dj;
  ev = Reglas.turno(g, di, dj); t0 = performance.now(); paso = 0;
  // si no te has movido del sitio es que has dado contra el muro; el turno se gasta igual
  const muro = (di || dj) && ev.a.i === ev.de.i && ev.a.j === ev.de.j;
  golpe = muro ? { di, dj, t0, dado: false } : null; if (!muro) suena(ev.tp ? 'portal' : 'paso');
  ev.z.forEach(z => { const d = z.a.j - z.de.j; if (d) miraZ[z.id] = d; });
}
// Lo que se mueve el dibujo durante el porrazo: embiste, se aplasta y sale rebotado
const EMBISTE = 110, REBOTA = 300, FUERZA = 11;
function porrazo(ahora, q) {
  const { di, dj } = golpe, el = ahora - golpe.t0, p = (el - EMBISTE) / REBOTA, r = { x: 0, y: 0, ancho: 1, alto: 1, salto: 0, pose: 'ojos' };
  if (el >= EMBISTE && !golpe.dado) {
    golpe.dado = true; suena('muro');
    if (!q) {
      const { i, j } = g.yo; mareo = ahora + 1500; valla = { di, dj, t0: ahora, c: ((dj ? i : j) + 1.5) * T };
      for (let n = 0; n < 12; n++) chispas.push({ x: (j + 1.5 + dj * 0.8) * T, y: (i + 1.35 + di * 0.7) * T + Math.random() * 10, vx: -dj * (0.01 + Math.random() * 0.04) + (Math.random() - 0.5) * 0.04, vy: -di * 0.03 - Math.random() * 0.03, l: 200 + Math.random() * 220, c: n % 2 ? '#d9cfa0' : '#a59a6c' });
    }
  }
  if (p >= 1) golpe = null;
  if (p >= 1 || q) return null;
  let d = FUERZA; const vuelta = tope((p - 0.28) / 0.5);
  if (el < EMBISTE) { d *= (el / EMBISTE) ** 2; r.pose = el < EMBISTE / 2 ? 'paso1' : 'paso2'; }
  else if (p < 0.28) { r.ancho = dj ? 0.7 : 1.12; r.alto = di ? 0.72 : 1.08; }
  else { d *= 1 - vuelta; r.salto = Math.sin(vuelta * Math.PI) * 6; }
  r.x = dj * d; r.y = di * d; return r;
}
// La valla cede donde te das y se queda vibrando
function vibraValla(suelo, ahora, w, h) {
  const t = ahora - valla.t0, { di, dj, c } = valla; if (t > 420) { valla = null; return; }
  const fuerza = 5 * Math.exp(-t / 130) * Math.cos(t / 28), X = dj > 0 ? w - T : 0, Y = di > 0 ? h - T : 0;
  for (let n = Math.max(0, Math.floor(c / 4) * 4 - 48); n < Math.min(dj ? h : w, c + 48); n += 4) {
    const o = Math.round(fuerza * Math.exp(-(((n + 2 - c) / 18) ** 2))); if (!o) continue;
    if (dj) cx.drawImage(suelo, X, n, T, 4, X + o * dj, n, T, 4); else cx.drawImage(suelo, n, Y, 4, T, n, Y + o * di, 4, T);
  }
}
function estrella(x, y, c) { cx.fillStyle = '#12150a'; cx.fillRect(x - 2, y - 1, 5, 3); cx.fillRect(x - 1, y - 2, 3, 5); cx.fillStyle = c; cx.fillRect(x - 1, y, 3, 1); cx.fillRect(x, y - 1, 1, 3); }
function explota(c) {
  suena('explosion'); if (quieto()) return; if (op.temblor) tiembla = 260;
  for (let i = 0; i < 34; i++) { const a = Math.random() * 7, v = 0.02 + Math.random() * 0.07; chispas.push({ x: (c.j + 1.5) * T, y: (c.i + 1.5) * T, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 350 + Math.random() * 350, c: ['#fff3a0', '#ffb13b', '#e8612b', '#5a4a3a'][i % 4] }); }
}
function terminaTurno() {
  ev.explota.forEach(explota); if (ev.rotos.length) suena('roto'); ev = null; marcador();
  if (g.fin) { cola = null; finEn = performance.now() + (quieto() ? 0 : 650); suena(g.fin === 'ganas' ? 'ganas' : g.fin === 'comido' ? 'comido' : ''); }
  else if (cola) { const c = cola; cola = null; mueve(...c); }
}
function ensenaFin() {
  finEn = 0; const n = g.turno, gana = g.fin === 'ganas';
  $('fin').classList.toggle('gana', gana);
  $('fin-titulo').textContent = gana ? '¡Has sobrevivido!' : g.fin === 'mina' ? 'Has pisado una mina' : 'Te han comido vivo';
  $('fin-texto').textContent = gana ? (g.z.length ? 'Has aguantado los 20 turnos.' : `No queda ningún zombi. Lo has hecho en ${n} ${n === 1 ? 'turno' : 'turnos'}.`)
    : g.meta ? `Has aguantado ${n - 1} de 20 turnos.` : `Quedaban ${g.z.length} de ${g.alEmpezar} zombis.`;
  $('fin').hidden = false;
}

/* ───────── Dibujo del tablero ───────── */
const cv = $('tablero'), cx = cv.getContext('2d');
function encaja() {
  if (!g) return; const caja = $('hueco'), marco = 2 * (parseFloat(getComputedStyle(caja).paddingLeft) || 0), r = { width: caja.clientWidth - marco, height: caja.clientHeight - marco }, w = (g.An + 2) * T, h = (g.Al + 2) * T;
  // si el tablero no cabe a un tamaño que se vea bien, la cámara sigue al personaje
  const minimo = g.An <= 15 ? (consolaMovil.matches ? 1 : 1.15) : 1.75, e = Math.min(5, Math.max(Math.min(r.width / w, r.height / h), minimo));
  // en la consola portátil el dibujo llena la pantalla entera: lo que sobra es campo a oscuras
  const llena = consolaMovil.matches, cabe = (lado, hueco) => llena ? Math.floor(hueco / e) : Math.min(lado, Math.floor(hueco / e));
  const vw = cabe(w, r.width), vh = cabe(h, r.height), k = Math.max(1, Math.ceil(e * (devicePixelRatio || 1)));
  Object.assign(vista, { w, h, vw, vh, k }); cv.width = vw * k; cv.height = vh * k; cv.style.width = vw * e + 'px'; cv.style.height = vh * e + 'px';
}
new ResizeObserver(encaja).observe($('hueco'));
const mezcla = (a, b, t) => a + (b - a) * t, tope = t => Math.max(0, Math.min(1, t)), frena = t => 1 - (1 - t) ** 2;

function pinta(ahora) {
  requestAnimationFrame(pinta); const dt = Math.min(50, ahora - antes); antes = ahora;
  if (!g || pantalla !== 'partida' || !vista.k) return;
  const q = quieto(), tm = q ? 0 : ahora;
  let el = ev ? (q ? T_Z : ahora - t0) : 0;
  if (ev) { if (!paso && el >= T_YO) { paso = 1; if (ev.heExplotado) explota(g.yo); } if (el >= T_Z) { terminaTurno(); el = ev ? 0 : el; } }
  if (finEn && ahora >= finEn) ensenaFin();

  // dónde está el personaje ahora mismo
  let y = { ...g.yo }, alfa = 1, salto = 0, andando = false;
  if (ev) {
    const t = tope(el / T_YO);
    if (ev.tp && t >= 1) alfa = tope((el - T_YO) / 100);
    else { y = { i: mezcla(ev.de.i, ev.a.i, frena(t)), j: mezcla(ev.de.j, ev.a.j, frena(t)) }; andando = t < 1 && (ev.de.i !== ev.a.i || ev.de.j !== ev.a.j); if (andando) salto = Math.sin(t * Math.PI) * 3; if (ev.tp) alfa = 1 - t * 0.7; }
  }
  const px = (y.j + 1.5) * T, py = (y.i + 1.5) * T, { w, h, vw, vh, k } = vista, sg = vista.x === undefined || q ? 1 : 1 - Math.exp(-dt / 70);
  vista.x = vw > w ? (w - vw) / 2 : entre(mezcla(vista.x ?? 0, px - vw / 2, sg), 0, w - vw); vista.y = vh > h ? (h - vh) / 2 : entre(mezcla(vista.y ?? 0, py - vh / 2, sg), 0, h - vh);
  let ox = -Math.round(vista.x * k) / k, oy = -Math.round(vista.y * k) / k;
  if (tiembla > 0) { tiembla -= dt; ox += Math.sin(ahora / 14) * tiembla / 110; oy += Math.cos(ahora / 11) * tiembla / 110; }
  cx.setTransform(k, 0, 0, k, 0, 0); cx.imageSmoothingEnabled = false; cx.fillStyle = op.cmd ? '#14180a' : '#29310f'; cx.fillRect(0, 0, vw, vh); cx.translate(ox, oy);

  const zs = ev ? ev.z.map(z => { const t = frena(tope((el - T_YO * 0.8) / (T_Z - T_YO * 0.8))); return { id: z.id, i: mezcla(z.de.i, z.a.i, t), j: mezcla(z.de.j, z.a.j, t), anda: z.de.i !== z.a.i || z.de.j !== z.a.j }; }) : g.z;
  const minas = ev ? [...g.m, ...ev.explota, ...(ev.heExplotado && el < T_YO ? [ev.a] : [])] : g.m, portales = ev ? [...g.t, ...ev.rotos] : g.t;
  const muerto = g.fin && g.fin !== 'ganas' && !ev; if (muerto) mareo = 0;
  const pum = golpe && porrazo(ahora, q);
  if (op.cmd) consola(zs, minas, portales, y, muerto); else {
    if (vw > w || vh > h) fuera(vw, vh, ox, oy);
    const suelo = Z.suelo(g.An, g.Al, true); cx.drawImage(suelo, 0, 0); if (valla) vibraValla(suelo, ahora, w, h);
    const sprite = (s, i, j, sube = 0, dir = 1) => { const X = (j + 1) * T - 1, Y = (i + 1) * T - 1 - sube; if (dir < 0) { cx.save(); cx.translate(X + 18, Y); cx.scale(-1, 1); cx.drawImage(s, 0, 0); cx.restore(); } else cx.drawImage(s, X, Y); };
    const sombra = (i, j) => Z.sombra(cx, (j + 1.5) * T, (i + 2) * T - 1);
    portales.forEach(p => sprite(Z.portal[Math.floor(tm / 110) % 8], p.i, p.j)); minas.forEach(m => sprite(Z.mina, m.i, m.j));
    // si tienes un zombi pegado, tiemblas; y él te enseña los dientes
    const cerca = z => !g.fin && Math.max(Math.abs(z.i - y.i), Math.abs(z.j - y.j)) < 1.5, peligro = zs.some(cerca);
    const cosas = zs.filter(z => !(muerto && z.i === g.yo.i && z.j === g.yo.j)).map(z => ({ i: z.i, f() {
      const pose = z.anda ? Z.enGesto('anda', el * 1.6 + 1) : !op.gestos || q ? 'base' : cerca(z) ? Z.enGesto('come', tm % 1640 + 700) : Z.vida(z.id, tm);
      sombra(z.i, z.j); sprite(Z.zombi(pose, z.id), z.i, z.j, 0, miraZ[z.id] || 1); } }));
    cosas.push({ i: y.i + 0.01, f() {
      if (muerto) return sprite(Z.tumba, y.i, y.j);
      if (pum) {
        Z.sombra(cx, px + pum.x, (y.i + 2) * T - 1 + pum.y); cx.save(); cx.translate(px + pum.x, (y.i + 2) * T + pum.y - pum.salto); cx.scale(mira < 0 ? -pum.ancho : pum.ancho, pum.alto);
        cx.drawImage(Z.elYo(pum.pose), -9, -17); cx.restore(); return;
      }
      const pose = mareo > ahora && !andando ? (Math.floor(ahora / 140) % 2 ? 'ojos' : 'baja') : andando ? (el < T_YO / 2 ? 'paso1' : 'paso2') : q ? 'base' : peligro ? Z.sigue(Z.SU, tm) : Z.sigue(Z.VIDA_YO, tm);
      cx.globalAlpha = alfa; sombra(y.i, y.j); sprite(Z.elYo(pose), y.i, y.j, salto, mira); cx.globalAlpha = 1; } });
    cosas.sort((a, b) => a.i - b.i).forEach(c => c.f());
    // noche y linterna
    const n = cx.createRadialGradient(px, py, T * 1.5, px, py, T * 9); n.addColorStop(0, '#0a0e1c00'); n.addColorStop(1, '#0a0e1c80'); cx.fillStyle = n; cx.fillRect(-ox - 9, -oy - 9, vw + 18, vh + 18);
    cx.globalCompositeOperation = 'lighter'; Z.luz(cx, px, py, T * 3.4, '#e8ff9018');
    portales.forEach(p => Z.luz(cx, (p.j + 1.5) * T, (p.i + 1.5) * T, 16, '#2fb8ff66'));
    minas.forEach(m => { if ((Math.floor(tm / 450) + m.i + m.j) % 2 === 0) Z.luz(cx, (m.j + 1.5) * T, (m.i + 1.5) * T, 9, '#ff9a2b88'); });
    cx.globalCompositeOperation = 'source-over';
    chispas = chispas.filter(p => (p.l -= dt) > 0);
    chispas.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.96; p.vy *= 0.96; const s = p.l > 300 ? 3 : 2; cx.fillStyle = p.c; cx.fillRect(Math.round(p.x), Math.round(p.y), s, s); });
    if (mareo > ahora) for (let e = 0; e < 3; e++) { const a = ahora / 190 + e * 2.094; estrella(Math.round(px + (pum ? pum.x : 0) + Math.cos(a) * 8), Math.max(2, Math.round(py + (pum ? pum.y : 0) - 10 + Math.sin(a) * 2.5)), Math.sin(a) > 0 ? '#ffe36b' : '#d9a92e'); }
  }
  // marcas rojas en el borde: por ahí hay zombis que no caben en la vista
  if (vw < w || vh < h) { cx.setTransform(k, 0, 0, k, 0, 0); for (const z of zs) { const X = (z.j + 1.5) * T + ox, Y = (z.i + 1.5) * T + oy; if (X > -4 && Y > -4 && X < vw + 4 && Y < vh + 4) continue; const a = entre(X, 4, vw - 4), b = entre(Y, 4, vh - 4); cx.fillStyle = '#12150a'; cx.fillRect(a - 3, b - 3, 6, 6); cx.fillStyle = '#ff6a5e'; cx.fillRect(a - 2, b - 2, 4, 4); } }
}
// El campo de alrededor: la misma hierba del tablero, pero de noche
function fuera(vw, vh, ox, oy) {
  const c = Math.ceil(vw / T) + 2, f = Math.ceil(vh / T) + 2, x = Math.floor(-ox / T) * T, y = Math.floor(-oy / T) * T;
  cx.drawImage(Z.suelo(c, f, false), x, y); cx.fillStyle = '#0a0f1490'; cx.fillRect(x - T, y - T, (c + 4) * T, (f + 4) * T);
}
function consola(zs, minas, portales, y, muerto) {
  chispas = []; cx.fillStyle = '#56612a'; for (let i = 0; i < g.Al; i++) for (let j = 0; j < g.An; j++) cx.fillRect((j + 1) * T + 7, (i + 1) * T + 7, 2, 2);
  for (let j = 0; j < g.An + 2; j++) { Z.letra(cx, 'x', j * T, 0); Z.letra(cx, 'x', j * T, (g.Al + 1) * T); } for (let i = 1; i <= g.Al; i++) { Z.letra(cx, 'x', 0, i * T); Z.letra(cx, 'x', (g.An + 1) * T, i * T); }
  const L = (l, o) => { const X = (Math.round(o.j) + 1) * T, Y = (Math.round(o.i) + 1) * T; cx.fillStyle = '#14180a'; cx.fillRect(X, Y, T, T); Z.letra(cx, l, X, Y); };
  portales.forEach(o => L('@', o)); minas.forEach(o => L('*', o)); zs.forEach(o => L('Z', o)); L(muerto ? 'M' : 'S', y);
}

/* ───────── Sonido ───────── */
let audio;
const TONOS = { paso: [220, 170, 0.05, 'square', 0.04], muro: [130, 48, 0.14, 'square', 0.09], portal: [300, 1200, 0.22, 'sine', 0.12], explosion: [170, 30, 0.4, 'sawtooth', 0.14], roto: [700, 120, 0.2, 'triangle', 0.08], ganas: [440, 880, 0.4, 'square', 0.05], comido: [260, 60, 0.5, 'sawtooth', 0.08] };
function suena(n) {
  if (!op.sonido || !TONOS[n]) return; const [a, b, d, tipo, v] = TONOS[n];
  try { audio ??= new AudioContext(); audio.resume(); const o = audio.createOscillator(), gn = audio.createGain(), t = audio.currentTime; o.type = tipo; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + d); gn.gain.setValueAtTime(v * op.vol / 5, t); gn.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(gn).connect(audio.destination); o.start(); o.stop(t + d); } catch {}
}

/* ───────── Teclado y dedo ───────── */
const TECLAS = { arrowup: [-1, 0], arrowdown: [1, 0], arrowleft: [0, -1], arrowright: [0, 1], w: [-1, 0], s: [1, 0], a: [0, -1], d: [0, 1], 8: [-1, 0], 2: [1, 0], 4: [0, -1], 6: [0, 1], ' ': [0, 0] };
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; const t = e.key.toLowerCase();
  if (t === 'escape') { if (!dlg.open) { e.preventDefault(); abre(); } return; }
  if (t === 'c') return cambia('cmd', !op.cmd);
  if (e.target.matches('input') || dlg.open || pantalla !== 'partida') return;
  if ((t === ' ' || t === 'enter') && e.target.closest('button')) return;
  if (t === 'enter' && !$('fin').hidden) { e.preventDefault(); return empieza(); }
  if (TECLAS[t]) { e.preventDefault(); mueve(...TECLAS[t]); }
});
let dedo = null;
cv.addEventListener('pointerdown', e => { dedo = [e.clientX, e.clientY]; });
addEventListener('pointerup', e => {
  if (!dedo) return; const x = e.clientX - dedo[0], y = e.clientY - dedo[1]; dedo = null;
  if (Math.max(Math.abs(x), Math.abs(y)) < 18) return;
  Math.abs(x) > Math.abs(y) ? mueve(0, Math.sign(x)) : mueve(Math.sign(y), 0);
});
addEventListener('pointercancel', () => { dedo = null; });

ir('inicio'); requestAnimationFrame(pinta);
})();
