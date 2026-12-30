// Botones, paneles y teclado.
import {
  BIOMAS,
  BOLSA,
  EDIFICIO,
  HACE,
  MISION,
  SITIO,
  ZONA_N,
  avanza,
  bio,
  bolsaDe,
  cosaH,
  nueva,
  previa,
  puede,
  puedeEd,
  puedeH,
  sigue_,
} from './partida.js';
import { pintaIcono, ponMando } from './ajustes.js';
import { PRUEBA } from './numeros.js';
import { MAPAS, diario, nodoHtml, pieza, probador, tablon, taller } from './paneles.js';
import { MPEQ, dibDe } from './materiales.js';
import { Nivel } from './juego.js';
import { ambiente } from './ambiente.js';
import { NOMBRE, PRENDA, equipo, manta, puestoYa } from './inventario.js';
import { oye, suena } from './sonido.js';
import { ABA, ARR, DER, IZQ, NO, T, TAM, cosaT } from './base.js';
import { conTraje } from './personaje.js';
import { pintaCara } from './tutorial.js';
import { abierta, abrePortada, pintaPortada } from './inicio.js';

function fichaEd(m) {
  const pt = ptDe(m),
    b = EDIFICIO.find((e) => e.k === (m._sel ||= m.dataset.sel || 'hoguera')),
    q = (s) => m.querySelector(s),
    ya = pt.hecho[b.k],
    ab = b.k === 'hoguera' || pt.hecho.hoguera,
    ok = puedeEd(pt, b),
    B = q('[data-ob="hacer"]');
  q('[data-bn]').textContent = b.n;
  q('[data-bd]').textContent = b.d;
  q('[data-bq]').replaceChildren(
    ya
      ? nodoHtml(['p', '', 'font-size:16px;color:#cfd6a8'], 'Construido')
      : nodoHtml(
          ['div', 'breq'],
          ...Object.entries(b.pide).map(([k, v]) => {
            const h = Math.min(v, pt.alm[k] || 0);
            return nodoHtml(['span', h >= v ? 'si' : ''], pieza(dibDe(k), 40), `${h}/${v}`);
          }),
        ),
  );
  B.textContent = ya ? 'Mejorar más adelante' : ab ? 'Construir' : 'Primero, la hoguera';
  B.disabled = !ok;
  B.classList.toggle('v', ok);
}
const ptDe = (c) => prin(c.closest('[data-sg]')).pt;
function detalle(m) {
  // la ficha de abajo
  const pt = ptDe(m),
    b = bio(m._sel || (m._sel = m.dataset.sel || '1.1')),
    c = pt.abiertos.includes(b.id),
    q = (s) => m.querySelector(s),
    ant = BIOMAS[BIOMAS.indexOf(b) - 1];
  q('[data-bn]').textContent = b.n;
  q('[data-bm]').replaceChildren(
    ...[b.m, ...b.tb].map((k, i) => nodoHtml(['span', 'bmat' + (i ? '' : ' es')], pieza(dibDe(k), i ? 38 : 58))),
  );
  q('[data-bz]').replaceChildren(
    ...[1, 2, 3].map((i) => {
      const e = document.createElement('canvas');
      e.dataset.cabeza = i;
      if (i > b.z) e.style.opacity = 0.22;
      return e;
    }),
  );
  q('[data-bz]').setAttribute('aria-label', `Peligro: ${b.z} de 3`);
  const f = q('[data-bq]'),
    B = q('[data-mz="ir"]'),
    ok = c || puede(pt, b);
  f.replaceChildren();
  if (c) f.append(nodoHtml(['p', '', 'font-size:16px;color:#cfd6a8'], 'Abierto'));
  else if (!sigue_(pt, b)) f.append(nodoHtml(['p', '', 'font-size:16px;color:#cfd6a8'], `Primero abre ${ant.n}`));
  else {
    const l = nodoHtml(['div', 'breq']);
    for (const [k, v] of Object.entries(b.pide)) {
      const h = Math.min(v, pt.alm[k] || 0);
      l.append(nodoHtml(['span', h >= v ? 'si' : ''], pieza(dibDe(k), 40), `${h}/${v}`));
    }
    const r = Math.min(b.reto[1], pt.retos[b.reto[2]] || 0);
    l.append(nodoHtml(['span', 'rt' + (r >= b.reto[1] ? ' si' : '')], `${b.reto[0]}${b.reto[1] > 1 ? ` ${r}/${b.reto[1]}` : ''}`));
    f.append(l);
  }
  B.textContent = c ? 'Ir' : 'Abrir';
  B.disabled = !ok;
  B.classList.toggle('v', ok);
  m.querySelectorAll('[data-fn]').forEach((e, i) => {
    e.textContent = BIOMAS[(m._zo || 0) * 4 + i].n;
  });
  m.querySelectorAll('[data-zo]').forEach((e) => e.setAttribute('aria-pressed', +e.dataset.zo === (m._zo || 0)));
}
function tocaMapa(m, e) {
  const c = m.querySelector('canvas[data-mapaui]'),
    r = c.getBoundingClientRect(),
    k = r.width / +c.dataset.w,
    x = (e.clientX - r.left) / k,
    y = (e.clientY - r.top) / k,
    h = (c._toca || []).find(([, a, b, w, h]) => x >= a && x <= a + w && y >= b && y <= b + h);
  if (h) {
    m._sel = h[0];
    detalle(m);
  }
}
const niv = new Map();
const de = (c) => {
  let n = niv.get(c);
  if (!n) niv.set(c, (n = new Nivel(c)));
  return n;
};
const prin = (z) => {
  const c = z.querySelector('canvas[data-nivel]');
  return c && de(c);
};
let ult = 0;
let ultZ = null;
let rep = 0;
let des = null;
const abre = (z, k) => {
  const s = z.querySelector('.pansg'),
    b = z.querySelector('[data-hz="abre"]');
  if (!s) return;
  z._aj = k === 'op' || k === 'dev';
  b.setAttribute('aria-expanded', z._aj);
  b.setAttribute('aria-label', z._aj ? 'Cerrar ajustes' : 'Ajustes');
  clearTimeout(s._t);
  if (k) {
    s.classList.remove('sale');
    s.hidden = false;
    z.querySelectorAll('[data-pan]').forEach((e) => {
      e.hidden = e.dataset.pan !== k;
    });
  } else if (!s.hidden) {
    // se va suave y luego se quita
    s.classList.add('sale');
    s._t = setTimeout(() => {
      s.hidden = true;
      s.classList.remove('sale');
    }, 190);
  }
};
/* Paneles de los edificios */
const abreP = (z, k) => {
  const m = z.querySelector(`[data-panel="${k}"]`),
    n = prin(z);
  if (!m || n.haz) return;
  n.guarda_();
  m.hidden = false;
  if (k === 'mochila') m._sel = 0;
  if (k === 'mesa') {
    const mi = MISION[n.pt.mis],
      o = HACE.find((h) => puedeH(n.pt, h));
    m._sel = mi?.mesa ? mi.k : (o || cosaH(m._sel) || HACE[0]).k;
    m._tab = cosaH(m._sel).t;
  }
  pintaP(m, k);
};
function pintaP(m, k) {
  const pt = ptDe(m),
    q = (s) => m.querySelector(s);
  if (k === 'cosas') {
    const L = HACE.filter((h) => h.t < 2 && !h.fijo && pt.hecho[h.k]),
      bolsa = BOLSA[m._sel] && pt.hecho[m._sel],
      o = bolsa ? cosaH(m._sel) : L.find((h) => h.k === m._sel) || L.find((h) => h.k === pt.mano) || L[0],
      B = q('[data-pb="hacer"]');
    m._sel = o?.k;
    q('[data-bn]').textContent = o ? o.n : 'Aún no tienes objetos';
    q('[data-bd]').textContent = o ? o.d : 'Fabrica el primero en la mesa';
    B.hidden = !o || !!bolsa;
    if (o) {
      const l = puestoYa(pt, o.k);
      B.textContent = o.t ? (l ? 'Quitar' : 'Poner') : l ? 'Guardar' : 'Llevar en la mano';
      B.classList.toggle('v', !l);
    }
  }
  if (k === 'mochila') {
    const n = prin(m.closest('[data-sg]')),
      hu = n.huecos(),
      C = n.porHueco,
      libres = n.plazas - hu.length,
      aun = [...new Set(hu.filter((h) => h[1] < C).map((h) => NOMBRE[h[0]].toLowerCase()))],
      E = q('[data-cabe]');
    m._sel = Math.max(0, Math.min(hu.length - 1, m._sel || 0));
    const s = hu[m._sel];
    q('[data-bt]').textContent = ['Bolsillos', 'Zurrón', 'Mochila', 'Mochila de monte', 'Mochilón'][bolsaDe(pt)];
    E.dataset.cabe = libres ? 0 : aun.length ? 1 : 2;
    E.textContent = libres
      ? libres === 1
        ? 'Queda 1 hueco'
        : `Quedan ${libres} huecos`
      : aun.length
        ? `Sin huecos. Aún cabe ${aun.join(', ').replace(/, ([^,]*)$/, ' y $1')}`
        : 'Llena. No cabe nada más';
    q('[data-bn]').textContent = s ? NOMBRE[s[0]] : 'No llevas nada';
    q('[data-bd]').textContent = s ? `${s[1]} de ${C}` : '';
    m.querySelectorAll('[data-pb^="suelta"]').forEach((b) => {
      b.disabled = !s;
    });
  }
  if (k === 'mesa') {
    m._tab ??= 0;
    m._sel ||= 'hacha';
    const o = cosaH(m._sel),
      ya = pt.hecho[o.k],
      ok = puedeH(pt, o),
      B = q('[data-pb="hacer"]');
    m.querySelectorAll('[data-tab]').forEach((e) => e.setAttribute('aria-pressed', +e.dataset.tab === m._tab));
    q('[data-bn]').textContent = o.n;
    q('[data-bd]').textContent = o.d;
    q('[data-bq]').replaceChildren(
      ya
        ? nodoHtml(
            ['p', '', 'font-size:16px;color:#cfd6a8'],
            o.fijo
              ? 'Ábrelo con el botón del mapa'
              : o.t === 0
                ? pt.mano === o.k
                  ? 'Lo llevas en la mano'
                  : 'Colgado en la pared'
                : o.t === 1
                  ? 'Te la pones y te la quitas en la tienda o con el rayo'
                  : BOLSA[o.k] === bolsaDe(pt)
                    ? 'La llevas puesta'
                    : 'Ya tienes una mejor',
          )
        : o.z
          ? nodoHtml(['p', '', 'font-size:16px;color:#cfd6a8'], `Pide materiales de ${ZONA_N[o.z]}`)
          : nodoHtml(
              ['div', 'breq'],
              ...Object.entries(o.pide).map(([a, v]) => {
                const h = Math.min(v, pt.alm[a] || 0);
                return nodoHtml(['span', h >= v ? 'si' : ''], pieza(dibDe(a), 40), `${h}/${v}`);
              }),
            ),
    );
    const act = ya ? o.t === 0 && !o.fijo : ok;
    B.textContent = ya
      ? o.t === 0 && !o.fijo
        ? pt.mano === o.k
          ? 'Dejar en la pared'
          : 'Llevar'
        : 'Hecho'
      : o.z
        ? 'Más adelante'
        : previa(pt, o)
          ? 'Fabricar'
          : 'Primero, la anterior';
    B.disabled = !act;
    B.classList.toggle('v', act && !(ya && pt.mano === o.k));
  }
  if (k === 'tienda')
    m.querySelectorAll('[data-col]').forEach((e) => e.setAttribute('aria-pressed', +e.dataset.col === (pt.traje.color || 0)));
  if (k === 'diario') {
    const S_ = [
      ['Salidas', pt.sal],
      ['Escapadas', pt.esc],
      ['Mejor racha', pt.mejor],
      ['Zombis despistados', pt.retos.desp || 0],
      ['Materiales traídos', pt.mat],
    ];
    q('[data-dst]').replaceChildren(...S_.map(([a, b]) => nodoHtml(['div', 'dst'], nodoHtml(['b'], String(b)), nodoHtml(['span'], a))));
    q('[data-dno]').replaceChildren(
      ...(pt.diario.length
        ? pt.diario
            .slice(-8)
            .reverse()
            .map((d) =>
              nodoHtml(
                ['div', 'dno' + (d.ok ? '' : ' mal')],
                nodoHtml(['p'], bio(d.b)?.n || ''),
                nodoHtml(
                  ['div'],
                  ...(d.l.length
                    ? d.l.map((k) => {
                        const c = document.createElement('canvas');
                        c.dataset.pieza = MPEQ[k];
                        return c;
                      })
                    : [nodoHtml(['span'], d.ok ? 'Sin nada' : d.f === 'mina' ? 'Una mina' : 'Me pillaron')]),
                ),
              ),
            )
        : [nodoHtml(['p', '', 'font-size:15px;line-height:1.35'], 'Aún no he salido del claro.')]),
    );
  }
}
addEventListener(
  'click',
  (e) => {
    const m = e.target.closest?.('[data-panel]');
    if (!m) return;
    const k = m.dataset.panel,
      b = e.target.closest('button'),
      z = m.closest('[data-sg]'),
      n = prin(z),
      pt = ptDe(m),
      c = e.target.closest('canvas[data-pcanvas]');
    if (c && c._toca) {
      const r = c.getBoundingClientRect(),
        s = r.width / +c.dataset.w,
        x = (e.clientX - r.left) / s,
        y = (e.clientY - r.top) / s,
        h = c._toca.find(([, a, b, w, h]) => x >= a && x <= a + w && y >= b && y <= b + h);
      if (h) {
        if (k === 'mesa' || k === 'cosas' || k === 'mochila') m._sel = h[0];
        if (k === 'tienda' && pt.hecho[h[0]]) {
          const q = PRENDA[h[0]];
          pt.traje[q] = !pt.traje[q];
          pt._pose = performance.now() + 500;
          if (n) suena(n, 'coge');
        }
      }
    }
    if (b?.dataset.pb === 'cierra' && n) m.hidden = true;
    if (b?.dataset.tab) {
      m._tab = +b.dataset.tab;
      m._sel = HACE.find((h) => h.t === m._tab).k;
    }
    if (b?.dataset.col) {
      pt.traje.color = +b.dataset.col;
      pt._pose = performance.now() + 500;
      if (n) suena(n, 'coge');
    }
    if (b?.dataset.pb?.startsWith('suelta') && n) n.suelta(m._sel, b.dataset.pb === 'sueltat');
    if (b?.dataset.pb === 'hacer' && m._sel) {
      const o = cosaH(m._sel);
      if (pt.hecho[o.k]) {
        if (o.t === 0) pt.mano = pt.mano === o.k ? '' : o.k;
        else if (k === 'cosas' && PRENDA[o.k]) pt.traje[PRENDA[o.k]] = !pt.traje[PRENDA[o.k]];
        if (k === 'cosas') {
          pt._pose = performance.now() + 500;
          suena(n, 'coge');
        }
      } else if (puedeH(pt, o)) {
        for (const [a, v] of Object.entries(o.pide)) pt.alm[a] -= v;
        pt.hecho[o.k] = 1;
        if (o.t === 0 && !o.fijo) pt.mano = o.k;
        if (o.t === 1) pt.traje[o.k === 'chubasquero' ? 'lluvia' : o.k] = true;
        if (n) {
          const mi = MISION[pt.mis];
          avanza(pt);
          if (mi?.k === o.k) n.avisa(mi.ya);
          // lo del tutorial se celebra fuera, con el espiritu
          if (o.k === 'zurron' || o.k === 'mapa') {
            m.hidden = true;
            n.verMis = false;
            n.celebra = { k: o.k, t: performance.now() };
          }
          n.guia.sigue();
          suena(n, 'gana');
        }
      }
    }
    if (n) n.pinta2();
    pintaP(m, k);
  },
  true,
);
const abreObra = (z) => {
  const m = z.querySelector('[data-obrag]'),
    n = prin(z);
  if (!m || n.haz || n.uso) return;
  n.guarda_();
  m.hidden = false;
  m._sel = (
    EDIFICIO.find((b) => MISION[n.pt.mis]?.ed && b.k === MISION[n.pt.mis].k) ||
    EDIFICIO.find((b) => puedeEd(n.pt, b)) ||
    EDIFICIO.find((b) => !n.pt.hecho[b.k]) ||
    EDIFICIO[0]
  ).k;
  fichaEd(m);
};
addEventListener(
  'click',
  (e) => {
    const m = e.target.closest?.('[data-obrag]');
    if (!m) return;
    const b = e.target.closest('button'),
      z = m.closest('[data-sg]'),
      n = prin(z),
      c = e.target.closest('canvas[data-tablon]');
    if (c) {
      const r = c.getBoundingClientRect(),
        k = r.width / +c.dataset.w,
        x = (e.clientX - r.left) / k,
        y = (e.clientY - r.top) / k,
        h = (c._toca || []).find(([, a, b, w, h]) => x >= a && x <= a + w && y >= b && y <= b + h);
      if (h) {
        m._sel = h[0];
        fichaEd(m);
      }
    }
    if (b?.dataset.ob === 'cierra' && n) m.hidden = true;
    if (b?.dataset.ob === 'hacer' && n) {
      m.hidden = true;
      n.construye(m._sel);
    }
  },
  true,
);
const abreMapa = (z) => {
  const m = z.querySelector('[data-mapg]');
  if (!m) return;
  m.hidden = false;
  const n = prin(z);
  m._sel = puede(n.pt, bio('1.2')) && !n.pt.abiertos.includes('1.2') ? '1.2' : n.pt.abiertos.includes(m._sel) ? m._sel : '1.1';
  detalle(m);
};
addEventListener(
  'click',
  (e) => {
    const m = e.target.closest?.('[data-mapg]');
    if (!m) return;
    const b = e.target.closest('button'),
      z = m.closest('[data-sg]'),
      n = prin(z);
    if (!b) {
      if (e.target.closest('canvas[data-mapaui]')) tocaMapa(m, e);
      return;
    }
    if (b.dataset.zo) {
      m._zo = +b.dataset.zo;
      m._sel = BIOMAS[m._zo * 4].id;
      detalle(m);
    }
    if (b.dataset.mz === 'cierra' && n) m.hidden = true;
    if (b.dataset.mz === 'ir') {
      const pt = ptDe(m),
        k = bio(m._sel);
      if (pt.abiertos.includes(k.id)) {
        if (n && SITIO[k.id]) {
          m.hidden = true;
          n.va(k.id);
        }
      } else if (puede(pt, k)) {
        for (const [a, v] of Object.entries(k.pide)) pt.alm[a] -= v;
        pt.abiertos.push(k.id);
        if (n) {
          avanza(pt);
          suena(n, 'gana');
          n.pinta2();
        }
        detalle(m);
      }
    }
  },
  true,
);
function pulsa(b, z) {
  const n = prin(z);
  if (!n || z.querySelector('[data-mapg]:not([hidden]), [data-obrag]:not([hidden]), [data-panel]:not([hidden])')) return;
  z.dataset.toca = 1;
  ultZ = z;
  oye(n);
  const h0 = b.dataset.hz;
  if (b.dataset.hz === 'habla') return n.guia.toca();
  if (b.dataset.hz === 'saleSi') return n.decide(true);
  if (b.dataset.hz === 'saleNo') return n.decide(false);
  if (h0 === 'ayuda') {
    abre(z, '');
    if (n.fin) return;
    n.preg = null;
    n.verMis = false;
    n.pinta2();
    return n.guia.abreAyuda();
  }
  // mientras habla solo cuentan el reloj, los ajustes y el boton del que habla
  if (n.guia.ayuda && h0 === 'abre') return n.guia.cierraAyuda();
  if (
    n.guia.manda &&
    h0 &&
    !['abre', 'cierra', 'otra', 'ver', 'dev', 'sihome'].includes(h0) &&
    !(h0 === 'mision' && n.verMis) &&
    !n.guia.vale(h0)
  )
    return;
  if (n.preg && !['abre', 'cierra', 'otra', 'ver', 'dev'].includes(b.dataset.hz) && !b.dataset.sw && !b.dataset.tam) return;
  if (b.dataset.m) {
    n.corre = null;
    return n.juega(...b.dataset.m.split(',').map(Number));
  }
  const h = b.dataset.hz;
  if (h === 'abremesa') {
    return n.pt.hecho.mesa ? abreP(z, 'mesa') : n.avisa('Primero, la mesa');
  }
  if (h === 'accion') {
    if (n.uso || n.haz || n.corte) return;
    if (n.casa && n.aqui()) return n.juega(...NO);
    if (n.casa) return abreP(z, 'cosas');
    const q = n.queHago();
    if (q === 'puerta') return n.guia.manda ? n.juega(...NO) : n.sf.usaPuerta();
    return q ? n.juega(...q) : n.avisa(n.aqui() ? 'No te cabe' : 'Aquí no hay nada que hacer');
  }
  if (h === 'mision') {
    n.verMis = !n.verMis;
    n.pt.oido.vermision = 1;
    n.guia.sigue();
    return n.mision();
  }
  if (h === 'fabrica') return n.fabrica();
  if (h === 'construir' || (h === 'moch' && n.casa)) return abreObra(z);
  if (h === 'vermapa') {
    n.pt.oido.vermapa = 1;
    n.guia.sigue();
    return abreMapa(z);
  }
  if (h === 'otra' && !b._ya) {
    const e = b.querySelector('span') || b,
      x = e.textContent;
    b._ya = 1;
    b.classList.add('seguro');
    e.textContent = '¿Borrar todo?';
    setTimeout(() => {
      b._ya = 0;
      b.classList.remove('seguro');
      e.textContent = x;
    }, 3000);
    return;
  }
  if (h === 'cine') {
    abre(z, '');
    return abrePortada(n, 'cine');
  }
  if (h === 'otra') {
    b._ya = 0;
    n.pt = nueva();
    n.vista = undefined;
    n.verMis = undefined;
    n.alm = null;
    n.celebra = null;
    n.preg = null;
    abre(z, '');
    n.va('claro');
    return abrePortada(n, 'nueva');
  }
  if (h === 'abre') return abre(z, z._aj ? '' : 'op');
  if (b.dataset.tam) return ponMando(z, b.dataset.tam);
  if (h === 'cierra') abre(z, '');
  if (h === 'dev') abre(z, 'dev');
  if (h === 'num') {
    const k = b.dataset.k;
    PRUEBA[k] = Math.max(-14, Math.min(20, PRUEBA[k] + +b.dataset.d));
    b.parentElement.querySelector('b').textContent = (PRUEBA[k] > 0 ? '+' : '') + PRUEBA[k];
  }
  if (h === 'ver') {
    z._v = (z._v || 0) + 1;
    b.textContent = z._v >= 5 ? 'Desarrollo activado' : 'Versión 3.7.1';
    if (z._v >= 5) {
      const e = z.querySelector('[data-hz="dev"]');
      e.hidden = false;
    }
  }
  if (h === 'acasa') {
    abre(z, '');
    return n.va('claro', n.guarda);
  }
  if (h === 'sihome') {
    abre(z, '');
    return n.va('claro');
  }
  if (h === 'casa' && n.casa) return;
  if (h === 'mmas' && n.casa) {
    for (const k of ['madera', 'tela', 'piedra', 'cuerda']) n.pt.alm[k] = (n.pt.alm[k] || 0) + (k === 'cuerda' ? 2 : 6);
    return n.pinta2();
  }
  if (h === 'moch' && !n.fin) return abreP(z, 'mochila');
  if (h === 'casa') {
    z.querySelector('[data-pierde]').textContent = n.mad && !n.fin ? `Pierdes lo que llevas: ${n.mad} ${n.mad > 1 ? 'cosas' : 'cosa'}` : '';
    abre(z, 'casa');
  }
  if (h === 'zmas') {
    const L = [];
    n.m.forEach((f, i) => f.forEach((c, j) => c === '.' && Math.hypot(i - n.yo.i, j - n.yo.j) > 7 && L.push([i, j])));
    const [i, j] = L[Math.floor(Math.random() * L.length)];
    n.zs.push({ i, j, a: { i, j }, e: 'vaga', n: n.zs.length, v: 0, p: 0 });
  }
  if (h === 'mmas') {
    {
      const k = ['madera', 'tela', 'piedra'].find((k) => n.cabe(k));
      if (k) n.lista.push(k);
    }
    n.mad = n.lista.length;
    n.pinta2();
  }
  if (h === 'fin' && n.sf) {
    n.sf.aLaSalida();
    abre(z, '');
  } else if (h === 'fin') {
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
    z.dataset.toca = 1;
    ultZ = z;
    const b = e.target.closest('button');
    if (b && !b.dataset.m) return;
    if (b) {
      ult = performance.now();
      pulsa(b, z);
      clearTimeout(rep);
      if (b.dataset.m && b.dataset.m !== '0,0') {
        const s = () => {
          z._rep = 1;
          pulsa(b, z);
          z._rep = 0;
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
  if (!h) n.guia.tocado();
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
/* un toque en el claro: vas corriendo a lo que hayas tocado */
function toque(z, x, y) {
  const n = prin(z),
    c = n?.cv,
    r = c?.getBoundingClientRect();
  if (!n?.cam) return;
  const k = r.width / +c.dataset.w;
  n.vete((x - r.left) / k + n.cam[0], (y - r.top) / k + n.cam[1]);
}
for (const f of ['pointerup', 'pointercancel', 'blur'])
  addEventListener(
    f,
    (e) => {
      if (f === 'blur' && e.target !== window) return; // un boton que pierde el foco no corta el toque
      clearTimeout(rep);
      if (f === 'pointerup' && ultZ) oye(prin(ultZ)); // el movil solo deja encender el audio al levantar el dedo
      if (des && f === 'pointerup') {
        const dx = e.clientX - des[0],
          dy = e.clientY - des[1];
        if (Math.max(Math.abs(dx), Math.abs(dy)) > 18) {
          des[2].dataset.toca = 1;
          const n = prin(des[2]);
          if (n) n.corre = null;
          n?.juega(...(Math.abs(dx) > Math.abs(dy) ? [0, Math.sign(dx)] : [Math.sign(dy), 0]));
        } else toque(des[2], ...des);
      }
      des = null;
    },
    true,
  );
addEventListener(
  'click',
  (e) => {
    const b = e.target.closest?.('[data-sg] button');
    if (b && !b.closest('[data-mapg], [data-obrag], [data-panel]') && (!b.dataset.m || performance.now() - ult > 900))
      pulsa(b, b.closest('[data-sg]'));
  },
  true,
);
addEventListener('keydown', (e) => {
  if (abierta()) return;
  if ((e.key === 'Enter' || e.key === 'Escape') && !e.target.closest?.('button')) {
    const n = prin(ultZ || document.querySelector('[data-sg]'));
    if (n?.preg) return n.decide(e.key === 'Enter');
    if (n?.guia.linea && e.key === 'Enter') return n.guia.toca();
    if (n?.guia.ayuda) return n.guia.cierraAyuda();
  }
  const m = { ArrowUp: ARR, ArrowDown: ABA, ArrowLeft: IZQ, ArrowRight: DER, ' ': NO }[e.key],
    z = ultZ || document.querySelector('[data-sg]');
  if (m && z) {
    e.preventDefault();
    if (z.querySelector('[data-panel]:not([hidden]), [data-mapg]:not([hidden]), [data-obrag]:not([hidden])')) return;
    if (e.repeat && prin(z)?.guia.manda) return;
    z._rep = e.repeat;
    z.dataset.toca = 1;
    ultZ = z;
    oye(prin(z));
    if (prin(z)) prin(z).corre = null;
    prin(z)?.juega(...m);
    z._rep = 0;
  }
});
let antes = 0;
// el tablero ocupa lo que deje la pantalla, siempre con pixeles enteros; los paneles se agrandan o encogen enteros
function ajusta() {
  const c = document.querySelector('canvas[data-nivel]'),
    m = c.parentElement,
    W = m.clientWidth - 16,
    H = m.clientHeight - 16,
    z = Math.max(2, Math.min(5, Math.round(Math.min(W / 190, H / 190)))),
    w = Math.max(60, Math.floor(W / z)),
    h = Math.max(60, Math.floor(H / z));
  if (+c.dataset.w !== w || +c.dataset.h !== h || c.style.width !== w * z + 'px') {
    c.dataset.w = w;
    c.dataset.h = h;
    c.style.width = w * z + 'px';
    c.style.height = h * z + 'px';
    de(c).cam = null;
  }
  const a = document.querySelector('.mapg:not([hidden])');
  if (a) encaja(a);
}
// el dibujo de cada panel crece o encoge hasta caber con su texto; si aun asi no cabe, el panel se desplaza
function encaja(m) {
  const l = m.querySelector('.lamina'),
    d = l.firstElementChild,
    A = +l.dataset.w,
    B = +l.dataset.h,
    lado = matchMedia('(min-width: 820px), (orientation: landscape) and (min-width: 560px)').matches,
    s = getComputedStyle(m),
    W = m.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
  let H = m.clientHeight - 20;
  if (!lado)
    for (const e of m.children)
      if (e !== l) H -= e.classList.contains('pie') ? [...e.children].reduce((v, x) => v + x.offsetHeight + 14, 0) : e.offsetHeight + 8;
  const lee = +l.dataset.lee || 0.6,
    dp = devicePixelRatio || 1;
  let e = Math.min((lado ? W - 300 : W) / A, Math.max(H / B, lee), 1.5);
  e = dp < 2 ? Math.floor(e * 2) / 2 : Math.floor(e * 40) / 40;
  if (l._e === e) return;
  l._e = e;
  l.style.width = A * e + 'px';
  l.style.height = B * e + 'px';
  d.style.transform = `scale(${e})`;
}
function bucle(t) {
  conTraje();
  requestAnimationFrame(bucle);
  const dt = Math.min(50, t - antes);
  if (dt < 14) return;
  antes = t;
  document.querySelectorAll('canvas[data-ico]').forEach((c) => pintaIcono(c, c.closest('[data-sg]')._aj, dt));
  pintaPortada(t);
  ajusta();
  for (const c of document.querySelectorAll('canvas[data-nivel]')) {
    de(c).guia.vive(dt, abierta() || de(c).tapado());
    de(c).dibuja(t, dt);
    if (!abierta()) ambiente(de(c));
  }
  document.querySelectorAll('canvas[data-mapaui]').forEach((c) => {
    if (!c.offsetParent) return;
    const w = +c.dataset.w,
      h = +c.dataset.h,
      m = c.closest('[data-mapg]'),
      g = c.getContext('2d');
    if (c.width !== w * 2) {
      c.width = w * 2;
      c.height = h * 2;
    }
    if (!window.ZMD) return;
    if (!m._sel) detalle(m);
    g.setTransform(2, 0, 0, 2, 0, 0);
    g.imageSmoothingEnabled = false;
    c._toca = MAPAS[c.dataset.mapaui](g, w, h, ptDe(m), m._sel, t, m._zo || 0);
  });
  document.querySelectorAll('canvas[data-tablon]').forEach((c) => {
    if (!c.offsetParent || !window.ZMD) return;
    const w = +c.dataset.w,
      h = +c.dataset.h,
      m = c.closest('[data-obrag]'),
      g = c.getContext('2d');
    if (c.width !== w * 2) {
      c.width = w * 2;
      c.height = h * 2;
    }
    if (!m._sel) fichaEd(m);
    g.setTransform(2, 0, 0, 2, 0, 0);
    g.imageSmoothingEnabled = false;
    c._toca = tablon(g, w, h, ptDe(m), m._sel, t);
  });
  document.querySelectorAll('canvas[data-pcanvas]').forEach((c) => {
    if (!c.offsetParent || !window.ZMD) return;
    const w = +c.dataset.w,
      h = +c.dataset.h,
      m = c.closest('[data-panel]'),
      g = c.getContext('2d'),
      k = m.dataset.panel;
    if (c.width !== w * 2) {
      c.width = w * 2;
      c.height = h * 2;
    }
    if (!m._ya) {
      m._ya = 1;
      pintaP(m, k);
    }
    g.setTransform(2, 0, 0, 2, 0, 0);
    g.imageSmoothingEnabled = false;
    const pt = ptDe(m);
    c._toca =
      k === 'cosas'
        ? equipo(g, w, h, pt, m._sel, t)
        : k === 'mochila'
          ? manta(g, w, h, prin(m.closest('[data-sg]')), m._sel)
          : k === 'mesa'
            ? taller(g, w, h, pt, m._sel, t, m._tab || 0)
            : k === 'tienda'
              ? probador(g, w, h, pt, t)
              : diario(g, w, h, pt, t);
  });
  document.querySelectorAll('canvas[data-cabeza]').forEach((c) => {
    const Z = window.ZMD;
    if (!Z || c._ya) return;
    c._ya = 1;
    c.width = c.height = 18;
    c.getContext('2d').drawImage(Z.zombi('base', +c.dataset.cabeza), 0, 0);
  });
  document.querySelectorAll('canvas[data-cara]').forEach((c) => window.ZMD && c.offsetParent && pintaCara(c, t));
  document.querySelectorAll('canvas[data-pieza]').forEach((c) => {
    if (c.width) {
      const g = c.getContext('2d'),
        q = c.dataset.pieza,
        W = TAM[q]?.[0] || +c.dataset.a || 32,
        H = TAM[q]?.[1] || 40;
      if (c.width !== W || c.height !== H) {
        c.width = W;
        c.height = H;
      }
      g.clearRect(0, 0, W, H);
      if (q) g.drawImage(cosaT(q, t), 0, 0);
    }
  });
}
{
  ponMando(document.querySelector('[data-sg]'));
  const n = de(document.querySelector('canvas[data-nivel]')),
    pt = n.pt;
  abrePortada(n, pt.guia || pt.sal || Object.keys(pt.hecho).length ? 'guardada' : 'nueva');
}
requestAnimationFrame(bucle);

export { abreMapa, abreP, de };
