// Botones, paneles y teclado.
import { Nivel } from './juego.js';
import { suena } from './sonido.js';
import { COMBOS, SUELOS } from './bordes.js';
import { ABA, ARR, DER, IZQ, NO, T, cosa } from './base.js';

const niv = new Map();
const de = (c) => {
  let n = niv.get(c);
  if (!n) niv.set(c, (n = new Nivel(c)));
  return n;
};
const prin = (z) => {
  const c = z.querySelector('[data-nivel="prueba"]');
  return c && de(c);
};
const elige = (z, k) => {
  z._el = k;
  z.querySelectorAll('[data-hz="hueco"]').forEach((e) => e.setAttribute('aria-pressed', e.dataset.el === k && !!k));
  z.querySelector('.papel').style.visibility = k ? '' : 'hidden';
};
let ult = 0;
let ultZ = null;
let rep = 0;
let des = null;
const abre = (z, k) => {
  const s = z.querySelector('.pansg');
  if (s) {
    s.hidden = !k;
    z.querySelectorAll('[data-pan]').forEach((e) => {
      e.hidden = e.dataset.pan !== k;
    });
  }
};
function pulsa(b, z) {
  const n = prin(z);
  if (!n) return;
  z.dataset.toca = 1;
  ultZ = z;
  if (b.dataset.m) return n.juega(...b.dataset.m.split(',').map(Number));
  const h = b.dataset.hz;
  if (h === 'otra') {
    n.empieza();
    abre(z, '');
  }
  if (h === 'abre') abre(z, 'op');
  if (h === 'cierra') abre(z, '');
  if (h === 'dev') abre(z, 'dev');
  if (h === 'ver') {
    z._v = (z._v || 0) + 1;
    b.textContent = z._v >= 5 ? 'Desarrollo activado' : 'Versión 1.0';
    if (z._v >= 5) {
      const e = z.querySelector('[data-hz="dev"]');
      e.hidden = false;
    }
  }
  if (h === 'moch') {
    elige(z, '');
    abre(z, 'moch');
  }
  if (h === 'hueco') elige(z, b.dataset.el === z._el || b.classList.contains('vac') ? '' : b.dataset.el);
  if (h === 'casa') {
    z.querySelector('[data-pierde]').textContent = n.mad && !n.fin ? `Pierdes ${n.mad} de madera` : '';
    abre(z, 'casa');
  }
  if (h === 'sihome') {
    n.empieza();
    abre(z, 'hogar');
  }
  if (h === 'tira') {
    b.classList.remove('come');
    void b.offsetWidth;
    b.classList.add('come');
    suena(n, 'coge');
    if (n.mad) {
      n.mad--;
      n.pinta2();
    }
    if (!n.mad) setTimeout(() => elige(z, ''), 350);
  }
  if (h === 'suelta' && n.mad) {
    n.mad--;
    n.pinta2();
  }
  if (h === 'zmas') {
    const L = [];
    n.m.forEach((f, i) => f.forEach((c, j) => c === '.' && Math.hypot(i - n.yo.i, j - n.yo.j) > 7 && L.push([i, j])));
    const [i, j] = L[Math.floor(Math.random() * L.length)];
    n.zs.push({ i, j, a: { i, j }, e: 'vaga', n: n.zs.length, v: 0, p: 0 });
  }
  if (h === 'mmas') {
    n.mad = Math.min(n.total, n.mad + 1);
    n.pinta2();
  }
  if (h === 'fin') {
    n.m.forEach((f, i) =>
      f.forEach((c, j) => {
        if (c === 'X') {
          n.yo = { i: i - 1, j };
          n.a = { ...n.yo };
        }
      }),
    );
    abre(z, '');
  }
  if (h === 'borde') {
    n.modo = ((n.modo ?? -1) + 1) % COMBOS.length;
    n.reparte();
    n.orla = null;
    n.cam = null;
    b.querySelector('b').textContent = COMBOS[n.modo][0];
    const q = z.querySelector('[data-hz="suelo"] b');
    if (q) q.textContent = SUELOS[n.sue - 1];
  }
  if (h === 'suelo') {
    n.sue = (n.sue % 9) + 1;
    n.orla = null;
    b.querySelector('b').textContent = SUELOS[n.sue - 1];
  }
  if (b.dataset.sw) {
    const v = b.getAttribute('aria-checked') !== 'true';
    b.setAttribute('aria-checked', v);
    if (b.dataset.sw === 'vision') n.dev.ciego = !v;
    else n.dev[b.dataset.sw] = v;
  }
}
addEventListener(
  'pointerdown',
  (e) => {
    const z = e.target.closest?.('[data-sg]');
    if (!z || e.button) return;
    const b = e.target.closest('button');
    if (b && !b.dataset.m) return;
    if (b) {
      ult = performance.now();
      pulsa(b, z);
      clearTimeout(rep);
      if (b.dataset.m && b.dataset.m !== '0,0') {
        const s = () => {
          pulsa(b, z);
          rep = setTimeout(s, 290);
        };
        rep = setTimeout(s, 420);
      }
    } else if (e.target.closest('canvas[data-nivel]')) des = [e.clientX, e.clientY, z];
  },
  true,
);
const cual = (c, x, y) => {
  const n = de(c),
    r = c.getBoundingClientRect(),
    k = r.width / +c.dataset.w;
  if (!n.cam) return null;
  const X = (x - r.left) / k + n.cam[0],
    Y = (y - r.top) / k + n.cam[1];
  let m = null,
    d = 15;
  for (const z of n.zs) {
    const q = Math.hypot((z.j + 1.5) * T - X, (z.i + 1.2) * T - Y);
    if (q < d) {
      d = q;
      m = z;
    }
  }
  return m;
};
const senala = (c, x, y, h) => {
  const z = cual(c, x, y),
    n = de(c),
    t = performance.now();
  if (!z) return;
  if (n.sel?.z === z && h) {
    if (t - n.sel.t > 400) n.sel.t = t - 400;
  } else n.sel = { z, t };
};
addEventListener(
  'pointermove',
  (e) => {
    if (e.pointerType !== 'mouse') return;
    const c = e.target.closest?.('canvas[data-nivel]');
    if (c) senala(c, e.clientX, e.clientY, 1);
  },
  true,
);
addEventListener(
  'pointerdown',
  (e) => {
    const c = e.target.closest?.('canvas[data-nivel]');
    if (c) senala(c, e.clientX, e.clientY);
  },
  true,
);
for (const f of ['pointerup', 'pointercancel', 'blur'])
  addEventListener(
    f,
    (e) => {
      clearTimeout(rep);
      if (des && f === 'pointerup') {
        const dx = e.clientX - des[0],
          dy = e.clientY - des[1];
        if (Math.max(Math.abs(dx), Math.abs(dy)) > 18) {
          des[2].dataset.toca = 1;
          prin(des[2])?.juega(...(Math.abs(dx) > Math.abs(dy) ? [0, Math.sign(dx)] : [Math.sign(dy), 0]));
        }
      }
      des = null;
    },
    true,
  );
addEventListener(
  'click',
  (e) => {
    const b = e.target.closest?.('[data-sg] button');
    if (b && (!b.dataset.m || performance.now() - ult > 900)) pulsa(b, b.closest('[data-sg]'));
  },
  true,
);
addEventListener('keydown', (e) => {
  const m = { ArrowUp: ARR, ArrowDown: ABA, ArrowLeft: IZQ, ArrowRight: DER, ' ': NO }[e.key],
    z = ultZ || document.querySelector('[data-sg]');
  if (m && z) {
    e.preventDefault();
    prin(z)?.juega(...m);
  }
});
// el tablero ocupa lo que deje la pantalla: siempre pixeles enteros
function ajusta() {
  const c = document.querySelector('canvas[data-nivel]'),
    m = c.parentElement,
    W = m.clientWidth - 16,
    H = m.clientHeight - 16,
    z = Math.max(2, Math.min(5, Math.round(Math.min(W / 190, H / 190)))),
    w = Math.max(60, Math.floor(W / z)),
    h = Math.max(60, Math.floor(H / z));
  if (+c.dataset.w === w && +c.dataset.h === h && c.style.width === w * z + 'px') return;
  c.dataset.w = w;
  c.dataset.h = h;
  c.style.width = w * z + 'px';
  c.style.height = h * z + 'px';
  de(c).cam = null;
}
let antes = 0;
function bucle(t) {
  requestAnimationFrame(bucle);
  const dt = Math.min(50, t - antes);
  if (dt < 14) return;
  antes = t;
  ajusta();
  for (const c of document.querySelectorAll('canvas[data-nivel]')) de(c).dibuja(t, dt);
  document.querySelectorAll('canvas[data-pieza]').forEach((c) => {
    const g = c.getContext('2d'),
      a = +c.dataset.a || 32;
    if (c.width !== a) {
      c.width = a;
      c.height = 40;
    }
    g.clearRect(0, 0, a, 40);
    g.drawImage(cosa(c.dataset.pieza), 0, 0);
  });
}
requestAnimationFrame(bucle);

export { de };
