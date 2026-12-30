// Las reglas de sigilo y el dibujo de cada fotograma.
import { EDIFICIO, LEVANTA, MISION, SITIO, avanza, bolsaDe, cargaP, faltan, guardaP, nueva, puedeEd } from './partida.js';
import { COMBOS, ENCHUFE, GAMA, LUCES, VE, choca, echaOrla, haceOrla, tierra, vidaOrla } from './bordes.js';
import { MAPA } from './mapas.js';
import {
  ABA,
  ARR,
  D,
  DER,
  IZQ,
  K,
  NO,
  O0,
  O2,
  OIDO,
  PI,
  S,
  T,
  VISTA,
  brillo,
  cosa,
  cosaT,
  eli,
  i_,
  mano,
  mez,
  p,
  pon,
  tope,
} from './base.js';
import { CAT, DE_K, PILA, PILA_DE, RECO, catDe, cualM, dibDe } from './materiales.js';
import { BUSCA, DURF, FIN_, SUELTO, TALA, coge1, lena, muneco, polvo, puesto, rebusca, tala } from './personaje.js';
import { calla, sonido } from './ambiente.js';
import { suena } from './sonido.js';
import { nodoHtml, pieza } from './paneles.js';
import { abreMapa, abreP } from './pagina.js';
import { DURA, MALEZA, NIVEL1, OBRA, SITIOS, almacen, caeSombra, campo, listo, luces, obra, pi_, usa } from './claro.js';
import { BIT_ESC, CRISTAL, PARED, URB, aviso, cualV, cual_, enterrada, muros, vario, vidrio } from './piezas.js';
import { CARA, Guia, SUELO, pregunta, reflejo } from './tutorial.js';
import { escondido, gusanos, hojarasca } from './escondites.js';
import { Sinfin } from './tramos.js';
import { farol, flecha, llama, luciernagas, luzFarol, prende } from './salida.js';

class Nivel {
  va(mapa, trae) {
    if (SITIO[mapa] || this.pt?.mis || this.pt?.alm.tela || trae) this.verMis = false;
    this.mapa = mapa;
    this.trae = trae || [];
    this.vase = 0;
    this.preg = null;
    const q = SITIO[mapa];
    if (q && !q.sin) {
      const v = (q.v = ((q.v ?? -1) + 1) % q.mapas.length);
      this.vario = v;
      this.modo = q.combo?.[v] ?? -1;
    }
    this.empieza();
  }
  reparte() {
    if (this.casa) {
      this.modo = -1;
      this.sue = 1;
      this.lados = [2, 10, 2, 2];
      this.valla = false;
      this.op.borde = 11;
      return;
    }
    if (this.sf) {
      this.sue = this.sf.C.sue;
      this.lados = this.sf.C.orilla === 'zarzas' ? [5, 5, 5, 5] : [2, 2, 2, 2];
      this.valla = false;
      this.orla = { coches: [], ojos: [] };
      return;
    }
    if (this.lug?.tuto) {
      this.sue = this.lug.sue;
      this.lados = [...this.lug.lados];
      this.valla = false;
      return;
    }
    const [, L, suelo] = COMBOS[this.modo];
    this.sue = suelo;
    this.lados = [...L];
    this.valla = false;
    if (Math.random() < 0.3) {
      const v = L.map((e, l) => [e, l]).filter(([e]) => e === 9);
      if (v.length) this.lados[v[Math.floor(Math.random() * v.length)][1]] = 13;
      else this.valla = true;
    }
  } // de vez en cuando, tapia en la ciudad y valla en el campo
  constructor(cv) {
    this.cv = cv;
    this.z0 = cv.closest('[data-sg]');
    this.op = { borde: 11 };
    this.dev = { ciego: true };
    this.empieza();
  }
  empieza() {
    this.mapa ??= 'claro';
    this.casa = this.mapa === 'claro';
    this.pt ??= cargaP(this) || nueva();
    if (this.casa) this.alm = this.pt.alm;
    const lug = SITIO[this.mapa];
    this.lug = lug;
    this.vac = [];
    this.desp = 0;
    this.visto = 0;
    this.sf = null;
    const m = lug?.sin ? ['.'] : MAPA[lug ? lug.mapas[this.vario || 0] : 'claro'];
    Object.assign(this, {
      H: m.length,
      W: m[0].length,
      zs: [],
      mad: 0,
      lista: [],
      trae: this.trae && this.casa ? this.trae : [],
      trT: performance.now() + 350,
      turno: 0,
      an: null,
      contada: false,
      fin: '',
      ondas: [],
      bum: [],
      paso: 0,
      mira: 1,
      sig: 0,
      hoyos: [],
      tirado: new Map(),
    });
    this.m = m.map((f) => [...f]);
    this.ag = new Map();
    this.escon = this.sal = null;
    this.vuela = [];
    this.sube = [];
    if (lug?.sin) this.sf = new Sinfin(this, this.mapa);
    else if (lug) this.siembra(lug);
    this.preg = null;
    this.corre = this.toque = null;
    this.faro = { v: 0, on: 0, lejos: 0 };
    this.lumb = 0;
    if (this.casa) this.m = this.m.map((f) => f.map((c) => (LEVANTA[c] && !this.pt.hecho[LEVANTA[c]] ? '.' : c)));
    if (this.casa && !this.pt.hecho.hoguera)
      for (const [i, j, c] of SUELO) if (!this.pt.suelo?.includes(i * 99 + j) && this.m[i][j] === '.') this.m[i][j] = c;
    this.total = m.join('').split('w').length - 1;
    this.m.forEach((f, i) =>
      f.forEach((c, j) => {
        if (c === 'Y') {
          this.yo = { i, j };
          f[j] = '.';
        }
        if (c === 'Z') {
          this.zs.push({
            i,
            j,
            a: { i, j },
            e: 'vaga',
            n: this.zs.length,
            v: 0,
            p: 0,
            modo: lug?.zombi,
            d: lug?.zombi ? [0, 1] : undefined,
          });
          f[j] = '.';
        }
      }),
    );
    this.a = { ...this.yo };
    this.cam = null;
    this.paredes = null;
    this.sel = null;
    this.cog = null;
    this.mirando = 0;
    this.ag = new Map();
    this.orla = null;
    this.choque = this.vibra = null;
    this.polvo = [];
    this.estre = this.alarma = this.paja = this.miron = 0;
    this.reparte();
    this.guia ??= new Guia(this);
    this.guia.entra();
    this.pinta2();
  }
  queHago() {
    const o = this.aqui();
    if (o && this.cabe(o.k)) return NO;
    const L = this.pt.mano === 'hacha' && D.find(([a, b]) => this.en(this.yo.i + a, this.yo.j + b) === 'L');
    if (L) return L;
    if (this.sf?.puerta()) return 'puerta';
  }
  aqui() {
    const { i, j } = this.yo,
      c = this.en(i, j);
    if (RECO[c]) return { k: RECO[c].k, suelto: 1, dura: SUELTO, ruido: 0 };
    const caido = this.tirado.get(i * 99 + j)?.at(-1);
    if (caido && !PILA[c]) return { k: caido, suelto: 1, caido: 1, dura: SUELTO, ruido: 0 };
    if (PILA[c]) {
      const k = this.dentro.get(i * 99 + j),
        a = FIN_[k];
      return { k, cat: PILA[c], dura: BUSCA + (a ? DURF[a] : 750), ruido: CAT[PILA[c]].ruido };
    }
  }
  siembra(q) {
    if (q.tuto) {
      this.dentro = new Map();
      this.m.forEach((f, i) => f.forEach((c, j) => c === 'Σ' && this.dentro.set(i * 99 + j, 'piedra')));
      return;
    }
    // lo que pide la mision sale siempre, y lo bueno va al fondo
    const L = [],
      mi = MISION[this.pt.mis],
      M = { a: [], b: [], c: [] },
      Z = [];
    this.m.forEach((f, i) =>
      f.forEach((c, j) => {
        if (M[c]) {
          M[c].push([i, j]);
          f[j] = '.';
        }
        if (c === 'z') {
          Z.push([i, j]);
          f[j] = '.';
        }
      }),
    );
    const baraja = (A) => A.sort(() => Math.random() - 0.5);
    baraja(Z)
      .slice(0, q.zs)
      .forEach(([i, j]) => {
        this.m[i][j] = 'Z';
      });
    if (mi) for (const [k, v] of Object.entries(mi.pide)) for (let i = this.pt.alm[k]; i < v; i++) L.push(k);
    const res = [...q.hay];
    L.forEach((k) => {
      const i = res.indexOf(k);
      if (i >= 0) res.splice(i, 1);
    });
    const T_ = L.concat(res).slice(0, 5),
      S_ = [...baraja(M.c).slice(0, 2), ...baraja(M.b).slice(0, 2), ...baraja(M.a).slice(0, 1)];
    this.dentro = new Map();
    S_.forEach(([i, j], n) => {
      const k = T_[n];
      if (!k) return;
      const cs = catDe(k, q.hay);
      if (n % 2 === 0 && cs.length) {
        this.m[i][j] = PILA_DE[i_(...cs)];
        this.dentro.set(i * 99 + j, k);
      } else this.m[i][j] = DE_K[k];
    });
  }
  huecos() {
    const o = [],
      u = {};
    this.lista.forEach((k) => {
      u[k] = (u[k] || 0) + 1;
    });
    for (const k in u) for (let n = u[k], c = this.porHueco; n > 0; n -= c) o.push([k, Math.min(c, n)]);
    return o;
  }
  get plazas() {
    return [1, 2, 3, 4, 5][bolsaDe(this.pt)];
  }
  get porHueco() {
    return [2, 2, 3, 4, 5][bolsaDe(this.pt)];
  }
  cabe(k) {
    const v = this.lista;
    this.lista = [...v, k];
    const r = this.huecos().length <= this.plazas;
    this.lista = v;
    return r;
  }
  // suelta una unidad del monton, o el monton entero, en la casilla donde estas
  suelta(hueco, todo) {
    const h = this.huecos()[hueco],
      a = this.yo.i * 99 + this.yo.j;
    if (!h || this.casa || this.fin) return;
    for (let q = todo ? h[1] : 1; q > 0; q--) {
      this.lista.splice(this.lista.lastIndexOf(h[0]), 1);
      this.tirado.set(a, [...(this.tirado.get(a) || []), h[0]]);
    }
    this.mad = this.lista.length;
    suena(this, 'coge');
    this.guia.pasa('suelta');
    this.pinta2();
  }
  avisa(x) {
    const e = this.z0?.querySelector('[data-avi]');
    if (!e) return;
    e.textContent = x;
    e.hidden = false;
    clearTimeout(this.ra);
    this.ra = setTimeout(() => {
      e.hidden = true;
    }, 2200);
  }
  llega() {
    // otro zombi, por el borde que te pilla mas lejos
    const y = this.yo;
    let L = [];
    this.m.forEach((f, i) =>
      f.forEach((c, j) => {
        if ((!i || !j || i === this.H - 1 || j === this.W - 1) && c === '.') {
          const d = Math.hypot(i - y.i, j - y.j);
          if (d >= 8) L.push([d, i, j]);
        }
      }),
    );
    L = L.sort((a, b) => b[0] - a[0]).slice(0, 6);
    if (!L.length) return;
    const [, i, j] = i_(...L);
    this.zs.push({ i, j, a: { i, j }, e: 'vaga', n: this.zs.length, v: 0, p: 0, d: !i ? ABA : i === this.H - 1 ? ARR : !j ? DER : IZQ });
    this.ondas.push({ i, j, r: 2, t: performance.now() + 200, sin: 1 });
    this.avisa('Entra otro zombi');
    suena(this, 'visto');
  }
  fabrica() {
    const m = MISION[this.pt.mis];
    if (!m || this.celebra || !Object.entries(m.pide).every(([k, v]) => this.pt.alm[k] >= v)) return;
    for (const [k, v] of Object.entries(m.pide)) this.pt.alm[k] -= v;
    this.pt.hecho[m.k] = 1;
    avanza(this.pt);
    this.celebra = { k: m.k, t: performance.now() };
    this.verMis = false;
    suena(this, 'gana');
    this.avisa(m.ya);
    this.pinta2();
  }
  sede(k) {
    const l = k === 'hoguera' ? 'F' : Object.keys(LEVANTA).find((q) => LEVANTA[q] === k);
    for (let i = 0; i < this.H; i++) {
      const j = MAPA.claro[i].indexOf(l);
      if (j >= 0) return [i, j];
    }
  }
  construye(k) {
    const b = EDIFICIO.find((e) => e.k === k);
    if (this.haz || this.uso || !puedeEd(this.pt, b)) return;
    for (const [m, v] of Object.entries(b.pide)) this.pt.alm[m] -= v;
    this.haz = { k, t: performance.now() + 150, n: 0 };
    this.verMis = false;
    this.pinta2();
  }
  acaba() {
    const k = this.haz.k;
    this.haz = null;
    this.pt.hecho[k] = 1;
    const l = Object.keys(LEVANTA).find((q) => LEVANTA[q] === k);
    if (l)
      MAPA.claro.forEach((f, i) =>
        [...f].forEach((c, j) => {
          if (c === l) this.m[i][j] = c;
        }),
      );
    if (this.tapa(this.yo.i, this.yo.j)) {
      let m = 1e9,
        c;
      this.m.forEach((f, i) =>
        f.forEach((_, j) => {
          const d = Math.hypot(i - this.yo.i, j - this.yo.j);
          if (d < m && !this.tapa(i, j) && this.en(i, j) !== 'X') {
            m = d;
            c = { i, j };
          }
        }),
      );
      this.yo = c;
    }
    this.a = { ...this.yo };
    const M_ = MISION[this.pt.mis];
    avanza(this.pt);
    if (M_?.k === k) this.avisa(M_.ya);
    if (k === 'hoguera') this.pt.reciente = 1;
    if (k in this.pt.prod) this.pt.prod[k] = this.pt.sal;
    suena(this, 'gana');
    this.guia.sigue();
    this.pinta2();
  }
  inventario() {
    const e = this.z0?.querySelector('[data-avi]');
    if (!e) return;
    const L = Object.entries(this.pt.alm).filter(([, v]) => v > 0);
    e.replaceChildren(
      L.length ? nodoHtml(['div', 'breq'], ...L.map(([k, v]) => nodoHtml(['span', ''], pieza(dibDe(k), 36), String(v)))) : 'Almacén vacío',
    );
    e.hidden = false;
    clearTimeout(this.ra);
    this.ra = setTimeout(() => {
      e.hidden = true;
    }, 2600);
  }
  trasUso() {
    const k = this.uso?.k,
      z = this.z0;
    this.uso = null;
    calla();
    if (!z?.querySelector('[data-panel]')) return;
    if (k === 'mesa' || k === 'tienda') abreP(z, k);
    if (k === 'hoguera') abreP(z, 'diario');
    const m = { lenera: 'madera', tendedero: 'tela' }[k];
    if (m) {
      const f = 3 - (this.pt.sal - this.pt.prod[k]);
      if (f <= 0) {
        this.pt.alm[m]++;
        this.pt.prod[k] = this.pt.sal;
        this.avisa(`+1 ${m}`);
        suena(this, 'gana');
        this.pinta2();
      } else this.avisa(f === 1 ? 'Lista en 1 salida' : `Lista en ${f} salidas`);
    }
  }
  cortado() {
    const { i, j, jj } = this.corte;
    this.corte = null;
    this.m[i][j] = this.m[i][j + 1] = '.';
    this.vac.push([i, j === jj ? j + 1 : j, 'lena']);
    this.m[i][jj] = 'w';
    this.ruido(i, jj, 5);
    this.an = null;
    this.juega(0, 0, 1);
  }
  apunta() {
    const pt = this.pt,
      ok = this.fin === 'sale',
      l = this.guarda || [];
    pt.sal++;
    if (ok) {
      pt.esc++;
      pt.racha++;
    } else pt.racha = 0;
    pt.mejor = Math.max(pt.mejor, pt.racha);
    pt.mat += l.length;
    pt.diario.push({ b: this.lug?.tuto ? '1.1' : this.mapa, ok, l: [...l], f: this.fin });
    this.contada = true;
    guardaP(this);
  }
  /* lo que iba volando al almacen llega ya */
  guarda_() {
    if (!this.casa) return;
    for (const k of this.trae) if (k) this.alm[k]++;
    this.trae = [];
  }
  /* hay algo delante del tablero */
  tapado() {
    const z = this.z0;
    return !!(
      this.fin === 'sale' ||
      this.preg ||
      this.verMis ||
      this.haz ||
      z?.querySelector('[data-mapg]:not([hidden]), [data-obrag]:not([hidden]), [data-panel]:not([hidden]), .pansg:not([hidden])')
    );
  }
  /* pisar la salida pregunta antes; mientras decides no pasa el turno */
  asoma() {
    if (this.casa && this.pt.hecho.mapa) {
      this.alMapa = performance.now() + 260;
      return;
    }
    this.preg = pregunta(this);
    this.verMis = false;
    this.pinta2();
  }
  decide(si) {
    if (!this.preg) return;
    const { hace } = this.preg;
    this.preg = null;
    if (hace) {
      hace(si);
      return this.pinta2();
    }
    this.guia.cola = [];
    this.guia.linea = null;
    this.guia.quieto = performance.now();
    if (!si) return this.pinta2();
    if (this.casa) {
      this.vase = performance.now() + 60;
      return this.pinta2();
    }
    this.fin = 'sale';
    this.pt.retos.desp = (this.pt.retos.desp || 0) + this.desp;
    if (!this.visto) this.pt.retos.limpio = 1;
    this.tf = performance.now() + 650;
    suena(this, 'gana');
    this.pinta2();
    this.apunta();
  }
  tarjeta() {
    const c = this.z0?.querySelector('[data-preg]'),
      q = this.preg;
    if (!c || c._q === q) return;
    c._q = q;
    c.hidden = !q;
    if (!q) return;
    const L = {};
    this.lista.forEach((k) => (L[k] = (L[k] || 0) + 1));
    const m = MISION[this.pt.mis],
      F = Object.fromEntries(faltan(this.pt, this.guia.lleva())),
      M = q.pide
        ? Object.entries(m.pide).map(([k, v]) => [k, `${v - (F[k] || 0)}/${v}`, !F[k]])
        : Object.entries(L).map(([k, v]) => [k, String(v), true]),
      bot = (t, h, v) => {
        const b = nodoHtml(['button', 'sgb' + (v ? ' v' : '')], t);
        b.dataset.hz = h;
        return b;
      };
    c.replaceChildren(
      nodoHtml(['div'], nodoHtml(['h2'], q.t), nodoHtml(['p'], q.s)),
      ...(M.length
        ? [nodoHtml(['div', 'breq'], ...M.map(([k, v, si]) => nodoHtml(['span', si ? 'si' : ''], pieza(dibDe(k), 40), v)))]
        : []),
      ...(q.fan ? [nodoHtml(['div', 'fan'], CARA(), nodoHtml(['p'], q.fan))] : []),
      nodoHtml(['div', 'dos'], bot(q.si, 'saleSi', !q.ojo), bot(q.no, 'saleNo', q.ojo)),
    );
  }
  mision() {
    // la tarjeta de la mision: en el claro con su boton; fuera, solo lo que llevas
    const z = this.z0,
      c = z?.querySelector('[data-mis]');
    if (!c) return;
    const m = MISION[this.pt.mis],
      casa = this.casa && !this.fin;
    const tengo = (k) => this.pt.alm[k] + (casa ? 0 : this.lista.filter((x) => x === k).length);
    const bm = z.querySelector('[data-hz="mision"]'),
      bp = z.querySelector('[data-hz="vermapa"].hud');
    this.verMis ??= false; // al principio habla el espiritu
    bm.hidden = !!this.fin || (!casa && !m);
    bp.hidden = !casa || !this.pt.hecho.mapa;
    bm.setAttribute('aria-expanded', !!this.verMis);
    if (this.verMis) this.vista = this.pt.mis;
    bm.classList.toggle(
      'lista',
      (!!m && this.vista !== this.pt.mis) || (!!m && !m.reto && Object.entries(m.pide).every(([k, v]) => tengo(k) >= v)),
    );
    c.hidden = !!this.fin || !this.verMis;
    if (!m) {
      c.replaceChildren(nodoHtml(['h2'], 'Hasta aquí la prueba'), nodoHtml(['p'], 'El mapa sigue abierto: ve adonde quieras'));
      return;
    }
    const req = () => {
      const L = Object.entries(m.pide).map(([k, v]) => {
        const n = Math.min(v, tengo(k));
        return nodoHtml(['span', n >= v ? 'si' : ''], pieza(dibDe(k), 40), `${n}/${v}`);
      });
      if (m.reto) {
        const n = Math.min(m.reto[1], (this.pt.retos.desp || 0) + (casa ? 0 : this.desp));
        L.push(nodoHtml(['span', 'rt' + (n >= m.reto[1] ? ' si' : '')], `${m.reto[0]} ${n}/${m.reto[1]}`));
      }
      return L;
    };
    const ok = m.reto || Object.entries(m.pide).every(([k, v]) => this.pt.alm[k] >= v),
      b = nodoHtml(['button', 'sgb' + (ok ? ' v' : '')], m.reto ? 'Mapa' : ok ? 'Fabricar' : 'Faltan');
    b.dataset.hz = m.reto ? 'vermapa' : m.ed ? 'construir' : m.mesa ? 'abremesa' : 'fabrica';
    if (m.ed) b.textContent = 'Construir';
    if (m.mesa) b.textContent = 'Taller';
    b.disabled = !ok && !m.ed && !m.mesa;
    if (m.ed || m.mesa) b.classList.add('v');
    c.replaceChildren(
      nodoHtml(
        ['div', 'mcab'],
        pieza(
          m.k === 'mapa' ? 'mapa' : m.reto ? 'i_espinas1' : NIVEL1[m.k] || (m.mesa || m.k === 'zurron' ? 'o_' + m.k : dibDe(m.k)),
          m.k !== 'mapa' && m.mesa ? 48 : 64,
        ),
        nodoHtml(['div'], nodoHtml(['h2'], m.t), nodoHtml(['p'], m.d)),
      ),
      nodoHtml(['div', 'mpie'], nodoHtml(['div', 'breq'], ...req()), ...(casa ? [b] : [])),
    );
  }
  en(i, j) {
    return this.m[i]?.[j] ?? '#';
  }
  tapa(i, j) {
    return '#VTCBoLWA1234Fenbdm▓▢▤▦▥█'.includes(this.en(i, j));
  }
  /* en que te escondes si te metes en esa casilla. ◉: el tocon hueco, donde no te encuentran */
  escondite(i, j) {
    const c = this.en(i, j);
    return c === '◉' ? 'e_tocon' : c !== 's' ? '' : this.sf ? this.sf.quien(i, j) : [5, 6, 7].includes(this.sue) ? '' : cual_('s', i, j);
  }
  opaco(i, j) {
    return '#TCBs▓▦▥█◉'.includes(this.en(i, j));
  }
  ve(a, b, R = VISTA) {
    const di = b.i - a.i,
      dj = b.j - a.j,
      d = Math.hypot(di, dj);
    if (d > R + 0.3) return false;
    const n = Math.max(Math.abs(di), Math.abs(dj));
    if (this.en(b.i, b.j) === '◉' || (this.en(b.i, b.j) === 's' && n > 1)) return false;
    for (let q = 1; q < n; q++) if (this.opaco(Math.round(a.i + (di * q) / n), Math.round(a.j + (dj * q) / n))) return false;
    return true;
  }
  camino(a, b) {
    const id = (i, j) => i * this.W + j,
      prev = new Map([[id(a.i, a.j), null]]),
      q = [a];
    while (q.length) {
      const c = q.shift();
      if (c.i === b.i && c.j === b.j) {
        let x = c,
          y = x;
        while (prev.get(id(x.i, x.j))) {
          y = x;
          x = prev.get(id(x.i, x.j));
        }
        return y;
      }
      for (const [x, y] of D) {
        const n = { i: c.i + x, j: c.j + y };
        // una puerta cerrada no los para: la rompen
        if ((!this.tapa(n.i, n.j) || this.en(n.i, n.j) === '▥') && this.en(n.i, n.j) !== '◉' && !prev.has(id(n.i, n.j))) {
          prev.set(id(n.i, n.j), c);
          q.push(n);
        }
      }
    }
    return null;
  }
  llama(x, y) {
    // la alarma suena desde el coche: los zombis van a la casilla libre mas cercana a el
    const ci = y / T - 1.5,
      cj = x / T - 1.5,
      t = performance.now();
    let c = null,
      m = 1e9;
    this.m.forEach((f, i) =>
      f.forEach((_, j) => {
        const d = Math.hypot(i - ci, j - cj);
        if (d < m && !this.tapa(i, j)) {
          m = d;
          c = { i, j };
        }
      }),
    );
    for (let q = 0; q < 4; q++) this.ondas.push({ i: ci, j: cj, r: OIDO.alarma, t: t + q * 650, sin: 1 });
    for (const z of this.zs)
      if (Math.hypot(z.i - ci, z.j - cj) <= OIDO.alarma && z.e !== 'ataca') {
        z.e = 'busca';
        z.o = c;
        z.v = 0;
      }
    this.pinta2();
  }
  ruido(i, j, r) {
    this.ondas.push({ i, j, r, t: performance.now() + 60 });
    suena(this, 'ruido');
    this.sf?.oye(i, j, r);
    for (const z of this.zs)
      if (Math.hypot(z.i - i, z.j - j) <= r && z.e !== 'ataca') {
        z.e = 'busca';
        z.o = { i, j };
        z.v = 0;
      }
  }
  /* tocar algo del claro: corres hasta alli y entras. x, y: donde has tocado */
  vete(x, y) {
    if (!this.casa || this.fin || this.preg || this.uso || this.haz || this.alMapa || this.vase) return;
    if (this.guia.despierta(x, y) || this.guia.manda) return;
    let d = 20,
      m = null;
    this.m.forEach((f, i) =>
      f.forEach((c, j) => {
        const k = c === 'F' ? this.pt.hecho.hoguera : c === 'A' || LEVANTA[c];
        if (!k) return;
        // los edificios son altos: vale tocar tambien por encima
        const q = Math.min(Math.hypot((j + 1.5) * T - x, (i + 1.5) * T - y), Math.hypot((j + 1.5) * T - x, (i + 0.7) * T - y));
        if (q < d) {
          d = q;
          m = c;
        }
      }),
    );
    if (!m) return;
    const y0 = [this.yo.i, this.yo.j];
    let L = null;
    this.m.forEach((f, i) =>
      f.forEach((c, j) => {
        const r = c === m ? this.guia.camino(y0, [i, j]) : [];
        if (r.length && (!L || r.length < L.length)) L = r;
      }),
    );
    if (!L) return;
    this.verMis = false;
    this.mision();
    this.toque = { x, y, t: performance.now() };
    this.corre = L.map(([i, j], n) => [i - (n ? L[n - 1][0] : y0[0]), j - (n ? L[n - 1][1] : y0[1])]);
  }
  juega(di, dj, ya) {
    if (this.preg || this.alMapa || this.vase) return;
    if (this.guia.manda) {
      this.corre = null;
      if (this.verMis) {
        this.verMis = false;
        return this.mision();
      }
      const era = this.guia.linea;
      if ((!di && !dj) || this.guia.aparece) this.guia.toca();
      // si te pedia justo pulsar la mano, el mismo toque ya coge
      if (era?.b !== 'mano' || this.guia.manda || di || dj) return;
    }
    this.guia.quieto = performance.now();
    if (this.uso) {
      if (performance.now() - this.uso.t > 450 && !this.z0?._rep) this.trasUso();
      return;
    }
    if (this.haz || this.corte) return;
    if (!this.casa && this.verMis) this.verMis = false; // al seguir jugando se cierra la mision
    if (
      this.lug &&
      (di || dj) &&
      this.pt.mano === 'hacha' &&
      !this.an &&
      !this.fin &&
      !this.cog &&
      this.en(this.yo.i + di, this.yo.j + dj) === 'L'
    ) {
      let i = this.yo.i + di,
        j = this.yo.j + dj;
      const jj = j;
      if (this.en(i, j - 1) === 'L') j--;
      this.corte = { i, j, jj, t: performance.now(), n: 0, o: [(this.yo.j + 1.5) * T, (this.yo.i + 2) * T] };
      if (dj) this.mira = dj;
      return this.entretanto();
    }
    if (this.casa && (di || dj)) {
      const c = this.en(this.yo.i + di, this.yo.j + dj);
      if (c === 'A') {
        this.inventario();
        suena(this, 'coge');
        return;
      }
      const k = c === 'F' ? this.pt.hecho.hoguera && 'hoguera' : LEVANTA[c];
      if (k && this.tapa(this.yo.i + di, this.yo.j + dj)) {
        this.uso = { k, t: performance.now(), o: [(this.yo.j + 1.5) * T, (this.yo.i + 2) * T] };
        mano.que = 'madera';
        suena(this, 'paso');
        sonido(this, k);
        return;
      }
    }
    // si ya estas en la salida y empujas hacia fuera, vuelve a preguntar
    if (
      (this.sf ? this.en(this.yo.i + di, this.yo.j + dj) === '#' : di > 0 && this.yo.i === this.H - 1) &&
      !this.an &&
      !this.fin &&
      !this.cog &&
      this.en(this.yo.i, this.yo.j) === 'X'
    )
      return this.asoma();
    if (this.an || this.fin || (this.cog && !ya) || (this.choque && performance.now() - this.choque.t0 < Math.min(480, this.choque.dura)))
      return;
    this.choque = null;
    if (!di && !dj && !ya && this.aqui() && this.cabe(this.aqui().k)) {
      mano.que = this.aqui().k;
      this.cog = { t0: performance.now() };
      suena(this, 'paso');
      return this.entretanto();
    }
    const y = this.yo,
      t = performance.now();
    this.a = { ...y };
    this.muro = null;
    this.zs.forEach((z) => {
      z.a = { i: z.i, j: z.j };
    });
    if (dj) this.mira = dj;
    if (di || dj) {
      this.sf?.abre(y.i + di, y.j + dj);
      if (this.tapa(y.i + di, y.j + dj)) {
        this.muro = [di, dj];
        {
          const a = y.i + di,
            b = y.j + dj,
            tipo = a < 0 ? 0 : a >= this.H ? 1 : b < 0 ? 2 : b >= this.W ? 3 : -1,
            e = tipo < 0 || this.op.borde < 2 ? 0 : ENCHUFE(this, tipo);
          this.choque = { di, dj, t0: t, i: y.i, j: y.j, e, dura: { 3: 2300, 4: 1250, 5: 620, 6: 1050, 7: 950 }[e] || 410 };
        }
        if (this.en(y.i + di, y.j + dj) === 'V') {
          this.m[y.i + di][y.j + dj] = 'v';
          this.paredes = null;
          this.ruido(y.i + di, y.j + dj, 6);
          suena(this, 'cristal');
        }
        this.sf?.cristal(y.i + di, y.j + dj);
      } else {
        y.i += di;
        y.j += dj;
        const c = this.en(y.i, y.j),
          k0 = this.escondite(this.a.i, this.a.j),
          k1 = this.escondite(y.i, y.j);
        if (k0) this.vuela.push({ i: this.a.i, j: this.a.j, t, k: k0, sale: 1 });
        if (k1) this.vuela.push({ i: y.i, j: y.j, t: t + 300, k: k1 });
        this.escon = k1 ? { k: k1, i: y.i, j: y.j, de: { ...this.a }, t } : null;
        this.sal = k0 && !k1 ? { k: k0, i: y.i, j: y.j, de: { ...this.a }, t } : null;
        if (c === 'v' || c === '▣') this.ruido(y.i, y.j, this.pt.traje.botas ? 3 : OIDO.cristal);
        this.sf?.pisa(t);
        {
          const o = this.aqui();
          if (o?.suelto && !this.cabe(o.k)) {
            this.avisa('No te cabe');
            this.noCabe = 1;
          }
        }
        if (c === '~' && !this.dev.invencible) {
          this.estalla(y.i, y.j);
          this.fin = 'mina';
        }
      }
      suena(this, 'paso');
    } else if (this.aqui() && this.cabe(this.aqui().k)) {
      const q = this.aqui();
      if (q.caido) this.tirado.get(y.i * 99 + y.j).pop();
      else this.m[y.i][y.j] = '.';
      if (q.cat) {
        this.vac.push([y.i, y.j, q.cat]);
        this.sube.push([(y.j + 1) * T + 8, (y.i + 1) * T + 12, (y.i + (this.sf?.oi || 0)) * 5 + y.j + (this.sf?.oj || 0), t]);
      }
      if (this.casa) {
        // en el claro va volando al almacen y ya no vuelve a salir
        (this.pt.suelo ??= []).push(y.i * 99 + y.j);
        if (!this.trae.length) this.trT = t + 250;
        this.trae.push(q.k);
      } else this.lista.push(q.k);
      this.mad = this.lista.length;
      this.cogiste = 1;
      this.cogido = t;
      this.mirando = t + 1250;
      suena(this, 'coge');
      if (q.ruido) this.ruido(y.i, y.j, q.ruido - (this.pt.traje.guantes ? 1 : 0));
    }
    if (this.en(y.i, y.j) === 'X' && !this.fin && !this.muro) {
      this.an = { t0: t };
      this.asoma();
      return this.pinta2();
    }
    // el turno de rebuscar o de talar ya ha pasado mientras lo hacias
    this.remata(t, ya ? false : this.mundo(t));
  }
  /* rebuscar y talar gastan su turno al empezar: los demas se mueven mientras tanto */
  entretanto() {
    const t = performance.now();
    this.a = { ...this.yo };
    this.muro = null;
    this.zs.forEach((z) => {
      z.a = { i: z.i, j: z.j };
    });
    const volo = this.mundo(t);
    if (this.fin) this.cog = this.corte = null;
    if (this.fin || volo) return this.remata(t, volo);
    this.an = { t0: t };
    this.pinta2();
  }
  /* un turno de todos los demas. true: alguno ha pisado una mina */
  mundo(t) {
    const y = this.yo;
    this.turno++;
    if (!this.fin) for (const z of this.zs) this.mueve(z);
    const volo = this.zs.some((z) => z.x);
    this.zs = this.zs.filter((z) => !z.x);
    for (const z of this.zs) {
      if (z.e === 'ataca') {
        z.vio = 1;
        this.visto = 1;
      }
      if (z.e === 'vaga' && z.vio) {
        z.vio = 0;
        this.desp++;
        this.avisa('Lo has despistado');
        suena(this, 'coge');
      }
    }
    if (this.sf) this.sf.turno();
    else if (this.lug && !this.fin && this.turno % this.lug.cada === 0 && this.zs.length < this.lug.max) this.llega();
    for (const o of [{ a: this.a, i: y.i, j: y.j }, ...this.zs])
      if (o.a.i !== o.i || o.a.j !== o.j)
        for (const [i, j, w] of [
          [o.a.i, o.a.j, 0],
          [o.i, o.j, 70],
        ])
          if (this.en(i, j) === 's') {
            this.ag.set(i * 99 + j, t + w);
            if (o.a === this.a) suena(this, 'hojas');
          }
    return volo;
  }
  remata(t, volo) {
    this.an = { t0: t };
    if (this.fin) {
      this.tf = t + 650;
      suena(this, this.fin === 'sale' ? 'gana' : 'pierde');
    }
    // en el tutorial no se pierde: se repite el mapa
    if (this.fin && this.lug?.tuto) this.guia.cae(this.fin);
    else {
      this.guia.pasa(volo ? 'explota' : this.noCabe ? 'nocabe' : this.cogiste ? 'coge' : 'paso');
      this.noCabe = this.cogiste = 0;
    }
    this.pinta2();
    if (this.fin && !this.casa && !this.lug?.tuto) this.apunta();
  }
  /* de lado a lado de su fila, a zancadas de hasta 4 casillas. En cada punta se para a mirar */
  ronda({ i, j, d, q = 0 }, y = this.yo) {
    if (q > 0) return { i, j, d, q: q - 1 };
    const pasa = (v) => !this.tapa(i, v) && this.en(i, v) !== '~';
    let v = d[1];
    if (!pasa(j + v)) v = -v;
    for (let n = 0; n < 4 && pasa(j + v); n++) {
      j += v;
      if (i === y.i && j === y.j) break;
    }
    return pasa(j + v) ? { i, j, d: [0, v], q: 0 } : { i, j, d: [0, -v], q: v < 0 ? 4 : 1 };
  }
  estalla(i, j) {
    this.m[i][j] = '.';
    this.hoyos.push([i, j]);
    this.bum.push({ i, j, t: performance.now() + 150 });
    this.ruido(i, j, OIDO.bum);
    suena(this, 'bum');
  }
  mueve(z) {
    if (this.sf?.manda(z)) return;
    const y = this.yo,
      antes = z.e;
    let n = null;
    if (this.ve(z, y)) {
      z.e = 'ataca';
      z.o = { ...y };
      z.v = 0;
      if (antes !== 'ataca') {
        suena(this, 'visto');
        return;
      }
    } // al verte se queda un turno parado: te da tiempo a reaccionar
    else if (z.e === 'ataca') {
      z.e = 'busca';
      z.v = 0;
    }
    if (z.e !== 'vaga') {
      if ((z.i === z.o.i && z.j === z.o.j) || !(n = this.camino(z, z.o))) {
        n = null;
        if (++z.v > 3) z.e = 'vaga';
      }
    } else if (z.modo === 'ronda') {
      const r = this.ronda(z);
      z.d = r.d;
      z.q = r.q;
      if (r.j !== z.j) n = { i: z.i, j: r.j };
    } else if (!z.modo && Math.random() < 0.55) {
      if (!z.d || Math.random() < 0.3 || this.tapa(z.i + z.d[0], z.j + z.d[1])) z.d = D[Math.floor(Math.random() * 4)];
      n = { i: z.i + z.d[0], j: z.j + z.d[1] };
      if (this.tapa(n.i, n.j) || '~✱◉'.includes(this.en(n.i, n.j))) n = null; // las zarzas solo las cruzan persiguiendo
    }
    if (n && z.e !== 'vaga' && ++z.p % 4 === 0) n = null; // cojean: cada cuatro pasos pierden uno
    if (n && this.sf?.topa(z, n.i, n.j)) return;
    if (!n || this.zs.some((o) => o !== z && !o.x && o.i === n.i && o.j === n.j)) return;
    z.i = n.i;
    z.j = n.j;
    if (z.i === y.i && z.j === y.j) {
      if (this.dev.invencible) {
        z.i = z.a.i;
        z.j = z.a.j;
      } else this.fin = 'pillado';
    } else if (this.en(z.i, z.j) === '~') {
      z.x = 1;
      this.estalla(z.i, z.j);
    }
  }
  // marcadores de fuera del tablero
  pinta2() {
    const z = this.z0,
      q = (s) => z?.querySelector(s);
    if (!q('[data-tur]')) return;
    q('[data-tur]').textContent = this.sf ? 'Tramo ' + this.sf.t : 'Turno ' + this.turno;
    z.classList.toggle('enclaro', this.casa);
    {
      const ba = z.querySelector('[data-hz="accion"]');
      if (ba) {
        ba.classList.toggle('lista', !this.fin && !!(this.casa ? this.aqui() : this.queHago()));
        ba.setAttribute('aria-label', this.casa && !this.aqui() ? 'Mis objetos' : 'Acción');
      }
    }
    if (!this.haz) guardaP(this);
    this.mision();
    const nB = q('.v2.m b');
    if (nB) {
      nB.textContent = this.lista.length || '';
      nB.parentElement.classList.toggle('vac', !this.lista.length);
    }
    const e = this.zs.some((o) => o.e === 'ataca') ? 2 : this.zs.some((o) => o.e === 'busca') ? 1 : 0,
      o = q('[data-ojo]');
    o.dataset.ojo = e;
    q('[data-ojotxt]').textContent = this.casa ? 'En el claro' : ['Escondido', 'Te buscan', 'Te ven'][e];
    q('[data-tur]').style.visibility = this.casa ? 'hidden' : '';
    z.classList.toggle('coge', !!this.aqui() && this.cabe(this.aqui().k));
    this.tarjeta();
    const f = q('.finsg'),
      acaba = this.fin && !(this.lug?.tuto && this.fin !== 'sale');
    f.hidden = !acaba;
    if (acaba) {
      clearTimeout(this.rf);
      f.style.visibility = 'hidden';
      this.rf = setTimeout(() => {
        f.style.visibility = '';
      }, 800);
      const facil = z.querySelector('[data-sw="facil"]')?.getAttribute('aria-checked') === 'true',
        n = this.mad,
        gana = this.fin === 'sale',
        salva = gana ? n : facil ? Math.ceil(n / 2) : 0;
      this.guarda = this.lista.slice(0, salva);
      q('[data-fint]').textContent = { sale: 'Has escapado', pillado: 'Te han pillado', mina: 'Pisaste una mina' }[this.fin];
      q('[data-find]').textContent = !n
        ? 'No llevabas nada.'
        : gana
          ? 'Te lo llevas todo.'
          : facil
            ? `Modo fácil: salvas ${salva} de ${n}.`
            : 'Lo pierdes todo.';
      q('[data-find]').style.marginBottom = n ? '14px' : '';
      const lo = q('[data-loot]');
      if (lo) {
        lo.replaceChildren(
          ...['madera', 'chatarra', 'tela', 'piedra']
            .filter((k) => this.lista.includes(k))
            .map((k) => {
              const d = document.createElement('div'),
                c = document.createElement('canvas'),
                b = document.createElement('b'),
                g = this.guarda.filter((x) => x === k).length;
              d.className = 'hueq' + (g ? '' : ' vac');
              c.dataset.pieza = dibDe(k);
              c.style.cssText = 'width:72px;height:66px';
              b.textContent = gana || g ? g : this.lista.filter((x) => x === k).length;
              d.append(c, b);
              return d;
            }),
        );
      }
    }
  }
  dibuja(t, dt) {
    puesto.traje = this.pt?.traje ? { ...this.pt.traje, bolsa: bolsaDe(this.pt) } : null;
    try {
      this.dibuja_(t, dt);
    } finally {
      puesto.traje = null;
    }
  }
  dibuja_(t, dt) {
    if (this.vase && t > this.vase) this.va(this.pt.hecho.mapa || this.pt.salta ? '1.1' : 't' + (1 + this.pt.mis));
    if (this.corre && !this.an && !this.choque) {
      const q = this.corre.shift();
      if (!this.corre.length) this.corre = null;
      this.juega(...q);
    }
    if (this.alMapa && t > this.alMapa) {
      this.alMapa = 0;
      this.yo = { i: this.yo.i - 1, j: this.yo.j };
      this.a = { ...this.yo };
      this.an = null;
      abreMapa(this.z0);
    }
    const Z = window.ZMD;
    if (!Z) return;
    const cv = this.cv,
      w = +cv.dataset.w,
      h = +cv.dataset.h,
      k = 4;
    if (cv.width !== w * k || cv.height !== h * k) {
      cv.width = w * k;
      cv.height = h * k;
    }
    const g = cv.getContext('2d');
    g.setTransform(k, 0, 0, k, 0, 0);
    g.imageSmoothingEnabled = false;
    const el = this.an ? t - this.an.t0 : 1e9,
      sua = (q) => 1 - (1 - tope(q)) ** 2,
      // las zancadas duran mas, para que se vea por donde pasa
      salta = this.zs.some((z) => Math.abs(z.i - z.a.i) + Math.abs(z.j - z.a.j) > 1),
      qy = sua(el / 140),
      qz = salta ? tope((el - 60) / 480) : sua((el - 90) / 150);
    if (el > (this.corre ? 145 : salta ? 560 : 260)) this.an = null;
    if (this.cog && t - this.cog.t0 > (this.aqui()?.dura || 1150)) {
      this.cog = null;
      this.juega(0, 0, 1);
    }
    const yo = { i: mez(this.a.i, this.yo.i, qy), j: mez(this.a.j, this.yo.j, qy) },
      W = (this.W + 2) * T,
      H = (this.H + 2) * T,
      M = this.op.borde > 1 ? VE : 0;
    const ch = this.choque,
      golpe = { salto: 0, ax: 1, ay: 1, pose: '', giro: 0, alfa: 1, hunde: 0 };
    if (ch) {
      const d = choca(this, ch, t - ch.t0, t, golpe);
      yo.i += (ch.di * d) / T;
      yo.j += (ch.dj * d) / T;
      if (t - ch.t0 >= ch.dura) this.choque = null;
    } else if (this.estre > t) golpe.pose = Math.floor(t / 140) % 2 ? 'ojos' : 'baja';
    const tiembla = (i, j) => {
      const v = this.vibra;
      if (!v || i !== v.i + v.di || j !== v.j + v.dj) return [0, 0];
      const o = Math.round((v.f ?? 5) * 0.8 * Math.exp(-(t - v.t0) / 130) * Math.cos((t - v.t0) / 28));
      return [o * v.dj, o * v.di];
    };
    if (this.vibra && t - this.vibra.t0 > 420) this.vibra = null;
    // si el espiritu te ensena algo, la camara va alli y lo deja en lo que no tapa su cuadro
    const tj = this.z0?.querySelector('.mis:not([hidden])'),
      foco = this.guia.foco(),
      he = h - (tj || foco ? (tj?.offsetHeight || 96) / (cv.clientWidth / w) + 4 : 0);
    const X = (yo.j + 1.5) * T,
      Y = (yo.i + 1.5) * T,
      fx_ = foco ? (foco[1] + 1.5) * T : X,
      fy_ = foco ? (foco[0] + 1.5) * T : Y,
      cx = this.casa || W + M * 2 <= w ? (W - w) / 2 : tope(fx_ - w / 2, -M, W - w + M),
      cy = this.casa
        ? H - 24 <= he
          ? (H - he) / 2
          : tope(fy_ - he / 2, 0, H - he)
        : H + M * 2 <= he
          ? (H - he) / 2
          : tope(fy_ - he / 2, -M, H - he + M);
    const camS = this.sf && !foco ? this.sf.camara(X, Y, w, he, VE) : [cx, cy];
    if (foco) this.viaja = 1;
    const vel = this.viaja ? 0.09 : 0.2;
    this.cam = this.cam && !(foco && this.guia.velo) ? [mez(this.cam[0], camS[0], vel), mez(this.cam[1], camS[1], vel)] : camS;
    const lejos = Math.hypot(this.cam[0] - camS[0], this.cam[1] - camS[1]);
    this.guia.llega = lejos < 7;
    if (!foco && lejos < 2) this.viaja = 0;
    p(g, '#1d230f', 0, 0, w, h);
    g.save();
    const G_ = this.bum.find((b) => b.grande && t > b.t),
      gt = G_ ? t - G_.t : 1e9;
    if (gt < 420 && this.z0?.querySelector('[data-sw="temblor"]')?.getAttribute('aria-checked') !== 'false') {
      const u = S(gt * 0.9) * 4 * (1 - gt / 420);
      g.translate(Math.round(u), Math.round(u * 0.6));
    }
    g.translate(-Math.round(this.cam[0] * k) / k, -Math.round(this.cam[1] * k) / k);
    if (this.sf) this.sf.fondo(g, t, (g) => flecha(g, 0, 0, this.lumb, t));
    else if (M) {
      this.orla ??= haceOrla(this);
      echaOrla(this, g, this.orla.atras, t, 1);
      echaOrla(this, g, this.orla.cuadro(0, t), t, 0);
      vidaOrla(this, g, t, 0);
    } else g.drawImage(Z.suelo(this.W, this.H, true), 0, 0);
    const P = (i, j) => [(j + 1) * T, (i + 1) * T];
    if (this.casa) g.drawImage(campo(this), 0, 0);
    this.vac.forEach(([i, j, k]) => pon(g, 'p_' + k + 'v', (j + 1) * T, (i + 1) * T));
    this.guia.senda(g, t);
    this.hoyos.forEach(([i, j]) => {
      const [x, y] = P(i, j);
      for (const [c, a, b, w, h] of [
        ['#3a2c16', 2, 4, 12, 9],
        ['#251b0d', 3, 5, 10, 7],
        ['#12150a', 5, 6, 6, 5],
      ])
        p(g, c, x + a, y + b, w, h);
    });
    let sal = null;
    this.m.forEach((f, i) =>
      f.forEach((c, j) => {
        const [x, y] = P(i, j);
        if (c === 'v')
          for (const [a, b, w, h] of CRISTAL) {
            p(g, '#35507a', x - 8 + a, y - 8 + b - 1, w, h + 1);
            p(g, '#c6f7ff', x - 8 + a, y - 8 + b - 1, w, h);
          }
        if (c === '~') {
          tierra.gama = GAMA[this.sue];
          enterrada(
            g,
            this.lug?.tuto ? (i === 2 && j === 2 ? 4 : 3) : i + j < 12 ? 3 : i + j < 23 ? 4 : 5,
            x,
            y,
            t,
            tope(1 - (Math.hypot(yo.i - i, yo.j - j) - 1) / 4.5),
          );
          if (this.dev.minas) g.drawImage(Z.mina, x - 1, y - 1);
        }
        if (c === 'X') {
          sal = [i, j];
          if (!this.casa && !this.sf) flecha(g, x + 8, y + 21, this.lumb, t);
        }
      }),
    );
    // lo que ve un zombi: al tocarlo, o todos a la vez desde Desarrollo
    if (this.sel && this.guia.sigueViendo()) this.sel.t = Math.max(this.sel.t, t - 1000);
    if (this.sel && (t > this.sel.t + 2000 || !this.zs.includes(this.sel.z))) this.sel = null;
    for (const z of this.dev.ciego ? (this.sel ? [this.sel.z] : []) : this.zs) {
      const q = this.sel?.z === z ? t - this.sel.t : 900,
        a = tope(q / 160) * tope((2000 - q) / 450),
        v = new Set(),
        id = (i, j) => i * 99 + j;
      for (let i = z.i - VISTA; i <= z.i + VISTA; i++)
        for (let j = z.j - VISTA; j <= z.j + VISTA; j++)
          if (i >= 0 && j >= 0 && i < this.H && j < this.W && !this.opaco(i, j) && this.en(i, j) !== 'V' && this.ve(z, { i, j }))
            v.add(id(i, j));
      for (const c of v) {
        const i = Math.floor(c / 99),
          j = c % 99,
          [x, y] = P(i, j),
          d = Math.hypot(i - z.i, j - z.j);
        g.globalAlpha = a;

        {
          p(g, '#ff5a3c1c', x, y, T, T);
          for (let e = 0; e < T; e++) {
            if ((e + Math.floor(t / 90)) % 6 > 3) continue;
            if (!v.has(id(i - 1, j))) p(g, '#ff8a6a', x + e, y, 1, 1);
            if (!v.has(id(i + 1, j))) p(g, '#ff8a6a', x + e, y + 15, 1, 1);
            if (!v.has(id(i, j - 1)) || !j) p(g, '#ff8a6a', x, y + e, 1, 1);
            if (!v.has(id(i, j + 1))) p(g, '#ff8a6a', x + 15, y + e, 1, 1);
          }
        }
        g.globalAlpha = 1;
      }
      g.globalAlpha = 1;
    }
    const L = [],
      oi = this.sf?.oi || 0,
      oj = this.sf?.oj || 0; // el dibujo de cada cosa depende de su sitio en el mundo, no en la ventana
    this.brillan = [];
    this.sf?.cosas(g, t, L);
    for (const [a, l] of this.tirado) {
      const i = Math.floor(a / 99),
        j = a % 99,
        [x, y] = P(i, j);
      // si lo estas cogiendo, el de arriba ya esta en tus manos
      l.slice(0, l.length - (this.cog && i === this.yo.i && j === this.yo.j && this.aqui()?.caido ? 1 : 0))
        .slice(-5)
        .forEach((k, q) => L.push([i - 0.3 + q / 100, () => pon(g, cualM(k, i + oi, j + oj), x + [0, 3, -3, 1, -1][q], y - q * 2)]));
    }
    this.m.forEach((f, i) =>
      f.forEach((c, j) => {
        const [x, y] = P(i, j),
          urb = [5, 6, 7].includes(this.sue),
          d = {
            T: cual_('T', i, j),
            B: 'caja',
            o: urb ? 'hidrante' : 'tocon',
            W: 'zarza' + (1 + ((i * 3 + j * 5) % 3)),
            s: urb ? 'esc' + vario(URB, i, j) : cual_('s', i, j),
            ...(RECO[c] || PILA[c]
              ? { [c]: this.cog && i === this.yo.i && j === this.yo.j ? '' : PILA[c] ? 'p_' + PILA[c] : cualM(RECO[c].k, i + oi, j + oj) }
              : {}),
          }[c];
        if (PILA[c] && d) this.brillan.push([x + 8, y + 12, (i + oi) * 5 + j + oj]); // los montones, con luciernagas
        if (c === 's') {
          if (this.sf) return; // los pinta tramos.js
          L.push([
            i + 0.3,
            () => {
              const a = t - (this.ag.get(i * 99 + j) ?? -1e9),
                D = cosa(d),
                nE = +d.slice(3) || 0,
                vivo = !d.startsWith('esc') || nE === 4 || nE === 5;
              if (a > 620) {
                const v = (t + i * 2310 + j * 1370) % 6200;
                if (v > 2000 || !vivo) return pon(g, d, x, y);
                const o = S((v / 2000) * PI * 4) * S((v / 2000) * PI) * 2.2;
                for (let q = 16; q < 40; q += 2)
                  g.drawImage(D, 0, q, 48, 2, x - 8 + Math.round(o * tope((38 - q) / 13)), y - 24 + q, 48, 2);
                return;
              }
              const f = 1 - a / 620;
              for (let q = 16; q < 40; q += 2)
                g.drawImage(
                  D,
                  0,
                  q,
                  48,
                  2,
                  x - 8 + Math.round((S(a / 38 + q / 9) * 2.6 * f * (40 - q)) / 18),
                  y - 24 + q + Math.round((f * (a < 110 ? 2 : 0) * (40 - q)) / 24),
                  48,
                  2,
                );
              for (let n = 0; n < 7; n++) {
                const e = a / 620,
                  X = x + 8 + S(n * 2.4) * (4 + e * 13),
                  Y = y + 4 - S(e * PI) * (9 + (n % 3) * 4) + e * 10;
                if (e > 0.06) {
                  const u = Math.round(X),
                    v = Math.round(Y);
                  p(g, d.startsWith('esc') ? BIT_ESC[nE][n % 2] : n % 2 ? '#a8a44a' : O0, u, v, 3, 2);
                  p(g, O2, u + 1, v + 1, 2, 1);
                }
              }
            },
          ]);
          return;
        }
        if (d)
          L.push([
            i + (RECO[c] || PILA[c] ? -0.3 : 0),
            () => {
              if ('T'.includes(c) && this.yo.i < i && this.yo.i > i - 3 && Math.abs(this.yo.j - j) < 2) g.globalAlpha = 0.55;
              const [a, b] = tiembla(i, j);
              if (urb && c === 'T') {
                p(g, '#50543f', x - 1, y + 5, 18, 12);
                p(g, '#46371f', x, y + 6, 16, 10);
                p(g, '#5b4a2c', x, y + 8, 16, 8);
              }
              pon(g, d, x + a, y + b);
              if (RECO[c]) reflejo(g, cosa(d), x + a - 8, y + b - 24, t + ((i + oi) * 7 + (j + oj) * 3) * 310); // lo suelto, con destello
              g.globalAlpha = 1;
            },
          ]);
        if (c === 'C' && this.en(i, j - 1) !== 'C')
          L.push([
            i,
            () => {
              const [a, b] = tiembla(i, j),
                [e, f] = tiembla(i, j + 1);
              pon(g, cual_('C', i, j), x + a + e, y + b + f);
            },
          ]);
        if (c === 'L' && this.en(i, j - 1) !== 'L' && !(this.corte?.i === i && this.corte.j === j))
          L.push([
            i,
            () => {
              const [a, b] = tiembla(i, j),
                [e, f] = tiembla(i, j + 1);
              pon(g, urb ? 'barrera' : 'caido', x + a + e, y + b + f);
            },
          ]);
      }),
    );
    {
      const q = this.haz || this.uso;
      this.ocupa = q?.k;
      if (q) {
        const [bi, bj] = this.sede(q.k),
          X_ = (bj + 1) * T + (q.k === 'hoguera' ? 8 : 16),
          Y_ = (bi + 1) * T + 15,
          e = t - q.t;
        if (this.haz) {
          L.push([bi + 0.1, () => obra(Z, g, q.k, X_, Y_, e, t)]);
          if (e > OBRA) this.acaba();
          else
            for (const [n, a] of [
              [0, 490],
              [1, 970],
              [2, 1450],
            ])
              if (e > a && q.n === n) {
                q.n++;
                suena(this, 'muro');
              }
        } else {
          L.push([bi + (q.k === 'tienda' || q.k === 'lenera' ? 0.4 : 0.1), () => usa(Z, g, q.k, X_, Y_, e, t, q.o)]);
          if (e > DURA[q.k]) this.trasUso();
        }
      }
    }
    if (this.casa) {
      const lev = Object.keys(SITIOS).filter((k) => this.pt.hecho[k]).length;
      MALEZA.forEach(([i, j, k], q) => {
        if (this.m[i][j] !== '.' || q < lev * 2 + (this.pt.hecho.hoguera ? 1 : 0)) return;
        const [x, y] = P(i, j);
        L.push([i - 0.2, () => pon(g, k, x, y)]);
      });
    }
    if (this.casa) {
      this.m.forEach((f, i) =>
        f.forEach((c, j) => {
          const [x, y] = P(i, j);
          if (c === 'A' && this.en(i, j - 1) !== 'A') L.push([i, () => almacen(g, x, y, this.alm)]);
          for (const q in LEVANTA)
            if (c === q && this.en(i, j - 1) !== c)
              if (this.ocupa !== LEVANTA[q])
                L.push([
                  i,
                  () => {
                    caeSombra(g, NIVEL1[LEVANTA[q]], x + 16, y + 15);
                    g.drawImage(cosaT(NIVEL1[LEVANTA[q]], t), x - 8, y - 24);
                  },
                ]);
          if (c === 'F') {
            if (this.en(i, j - 1) === 'F') return;
            if (!this.pt.hecho.hoguera) {
              eli(g, '#4c4a22', x + 8, y + 8, 12, 6);
              eli(g, '#584524', x + 8, y + 8, 10, 5);
              pi_(g, x - 2, y + 7, 5);
              pi_(g, x + 12, y + 9, 5);
              pi_(g, x + 5, y + 11, 5);
            } else
              L.push([
                i,
                () => {
                  brillo(g, x + 8, y + 8, 40 + (Math.floor(t / 130) % 2), 0.1, ['#ff9a1f', '#ffb84a', '#ffe08a']);
                  if (this.ocupa !== 'hoguera') g.drawImage(cosaT(NIVEL1.hoguera, t), x - 16, y - 24);
                  for (let q = 0; q < 4; q++) {
                    const e = (t / 1700 + q * 0.27) % 1;
                    g.globalAlpha = 1 - e;
                    p(g, e < 0.5 ? '#ffd08a' : '#ff7a2a', x + 8 + S(q * 9 + e * 6) * 5, y - 6 - e * 18, 1, 1);
                    g.globalAlpha = 1;
                  }
                },
              ]);
          }
        }),
      );
      this.trae.forEach((k, q) => {
        if (!k) return;
        const e = (t - this.trT - q * 170) / 460;
        if (e < 0) return;
        if (e >= 1) {
          this.trae[q] = null;
          this.alm[k]++;
          this.mision();
          suena(this, 'coge');
          this.saltos = t;
          return;
        }
        let mi = 0,
          mj = 0;
        this.m.forEach((f, i) =>
          f.forEach((c, j) => {
            if (c === 'A' && !mi) {
              mi = i;
              mj = j;
            }
          }),
        );
        const [x, y] = P(mi, mj);
        L.push([
          99,
          () => {
            const v = mano.que;
            mano.que = k;
            lena(g, Math.round(mez((yo.j + 1.5) * T, x + 16, e)), Math.round(mez((yo.i + 1.2) * T, y + 6, e) - S(e * PI) * 26));
            mano.que = v;
          },
        ]);
      });
      this.trae = this.trae.map((k) => k);
      if (this.trae.length && this.trae.every((k) => !k)) this.trae = [];
    }
    this.paredes ??= this.sf ? [] : muros(this.m.map((f) => f.join('')));
    this.paredes.forEach((c, i) =>
      L.push([
        i + 0.05,
        () => {
          const V = [];
          this.m[i].forEach((q, j) => 'Vv'.includes(q) && V.push([q, j, (j + 1) * T + 3, (i + 1) * T + 2]));
          const ox = Math.round(this.cam[0] * k) / k,
            oy = Math.round(this.cam[1] * k) / k;
          for (const [, , x, y] of V) {
            g.drawImage(cv, (x - ox) * k, (y - 15 - oy) * k, 10 * k, 8 * k, x, y, 10, 8);
            p(g, '#0c0f0866', x, y, 10, 8);
          } // lo que hay justo detras
          g.drawImage(c, T - 1, (i + 1) * T - 12);
          for (const [q, j, x, y] of V) vidrio(g, q, cualV(i, j), x, y, PARED[3]);
        },
      ]),
    );
    const alza = (o, q) => Math.round(mez(this.en(o.a.i, o.a.j) === 's' ? 5 : 0, this.en(o.i, o.j) === 's' ? 5 : 0, q));
    for (const z of this.zs) {
      const i = mez(z.a.i, z.i, qz),
        j = mez(z.a.j, z.j, qz),
        x = (j + 1.5) * T,
        y = (i + 1.5) * T,
        pasos = Math.abs(z.i - z.a.i) + Math.abs(z.j - z.a.j),
        anda = el < (pasos > 1 ? 560 : 260) && pasos > 0,
        bote = pasos > 1 ? Math.abs(S(qz * PI * pasos)) * 3 : S(qz * PI) * 2;
      L.push([
        i,
        () => {
          Z.sombra(g, x, y + 7);
          if (z.des && this.sf?.levanta(g, z, x, y, t)) return;
          g.drawImage(
            Z.zombi(
              z.e === 'ataca'
                ? Math.floor(t / 170) % 2
                  ? 'come1'
                  : 'base'
                : anda
                  ? (pasos > 1 ? (qz * pasos * 2) % 2 < 1 : qz < 0.5)
                    ? 'paso1'
                    : 'paso2'
                  : Z.vida(z.n, t),
              z.n,
            ),
            Math.round(x - 9),
            Math.round(y - 9 - alza(z, qz) - (anda ? bote : 0)),
          );
        },
      ]);
    }
    const vivo = !(this.fin && this.fin !== 'sale' && el > 220),
      ct = this.cog ? t - this.cog.t0 : -1,
      mira = this.mirando > t ? 1250 - (this.mirando - t) : -1;
    if (this.corte) {
      const q = this.corte,
        e = t - q.t;
      L.push([Math.max(q.i, this.yo.i) + 0.1, () => tala(Z, g, (q.j + 2) * T, (q.i + 2) * T - 1, e, t, q.o, 'caido')]);
      if (e > 245 + q.n * 430 && q.n < 3) {
        q.n++;
        suena(this, 'muro');
      }
      if (e > TALA) this.cortado();
    }
    if (this.casa)
      for (const [k, m] of [
        ['lenera', 'madera'],
        ['tendedero', 'tela'],
      ])
        if (this.pt.hecho[k] && this.ocupa !== k && this.pt.sal - this.pt.prod[k] >= 3) {
          const [i, j] = this.sede(k);
          L.push([98, () => listo(g, (j + 2) * T, (i + 1) * T - 14, m, t)]);
        }
    L.push([this.yo.i + 0.5, () => hojarasca(this, g, t)]);
    if (!this.ocupa && !this.corte && !(vivo && ct < 0 && !this.celebra && !this.cayendo && escondido(this, Z, g, t, L)))
      L.push(
        vivo
          ? [
              yo.i + 0.06,
              () => {
                const anda = el < 150 && (this.a.i !== this.yo.i || this.a.j !== this.yo.j),
                  cerca = this.zs.some((z) => z.e === 'ataca');
                let pose = anda ? (qy < 0.5 ? 'paso1' : 'paso2') : cerca ? Z.sigue(Z.SU, t) : Z.sigue(Z.VIDA_YO, t),
                  ox = 0,
                  oy = 0,
                  F = this.mira,
                  X0 = Math.round(X),
                  Y0 = Math.round(Y + 8) - alza({ a: this.a, i: this.yo.i, j: this.yo.j }, qy);
                if (this.celebra) {
                  const q = t - this.celebra.t;
                  if (q > 1700) this.celebra = null;
                  else {
                    Z.sombra(g, X, Y + 7);
                    const b = q < 300 ? S((q / 300) * PI) * 6 : 0;
                    muneco(Z, g, 'manos1', X0, Y0 - b, 1);
                    const D = cosa(this.celebra.k),
                      v = Math.round(Y0 - 52 - Math.min(6, q / 40));
                    for (let e = 0; e < 8; e++) {
                      const a = (e * PI) / 4 + t / 900,
                        d = 17 + S(t / 200 + e) * 2;
                      p(g, e % 2 ? '#ffe36b' : '#c8f53c', X0 + Math.cos(a) * d, v + 28 + S(a) * d, 2, 2);
                    }
                    g.drawImage(D, X0 - 16, v);
                    return;
                  }
                }
                if (ct >= 0) {
                  const o = this.aqui();
                  if (o) {
                    mano.que = o.k;
                    mano.var = (this.yo.i + oi) * 7 + (this.yo.j + oj) * 3;
                    o.cat ? rebusca(Z, g, X0, Y0, ct, F, t, o.cat, o.k) : coge1(Z, g, X0, Y0, ct, F, t);
                    mano.var = 0;
                    return;
                  }
                } else if (mira >= 0 && !anda)
                  pose = mira < 120 ? 'susto1' : mira < 480 ? 'izq' : mira < 620 ? 'base' : mira < 1000 ? 'der' : 'base';
                if (mira >= 0) F = 1;
                const asombro = this.guia.pose();
                if (asombro) {
                  pose = asombro[0];
                  Y0 -= Math.round(asombro[1]);
                }
                if (golpe.pose && !(mira >= 0) && ct < 0) pose = golpe.pose;
                if (this.cayendo) {
                  // vienes de la pantalla de inicio: caes del cielo, te aplastas y rebotas
                  const q = t - this.cayendo;
                  if (q > 1000) this.cayendo = 0;
                  else if (q < 300) {
                    pose = 'manos1';
                    golpe.salto += (1 - tope(q / 300) ** 2) * 190;
                    golpe.ax = 0.8;
                    golpe.ay = 1.3;
                  } else if (q < 480) {
                    if (!this.suelo_) suena(this, 'cae');
                    this.suelo_ = 1;
                    pose = 'ojos';
                    golpe.ax = 1.2;
                    golpe.ay = 0.7;
                  } else {
                    this.suelo_ = 0;
                    golpe.salto += S(tope((q - 480) / 260) * PI) * 5;
                  }
                  if (q > 300) polvo(g, X, Y + 8, tope((q - 300) / 600), 9);
                }
                const frio = this.casa && !this.pt.hecho.hoguera && !anda;
                if (frio && !golpe.pose && !asombro) {
                  pose = Math.floor(t / 1700) % 3 ? 'manos1' : 'baja';
                  ox = Math.floor(t / 65) % 2;
                  const e = (t % 1900) / 900;
                  if (e < 1) {
                    g.globalAlpha = 0.7 * (1 - e);
                    p(g, '#cfe0e8', X0 + 6 * F + e * 7 * F, Y0 - 9 - e * 5, 3, 2);
                    g.globalAlpha = 1;
                  }
                }
                if (golpe.alfa > 0.5 && !golpe.hunde) Z.sombra(g, X, Y + 7);
                g.save();
                g.translate(X0 + ox + (golpe.lado || 0), Y0 - (anda ? S(qy * PI) * 3 : 0) - oy - golpe.salto);
                g.rotate(golpe.giro);
                g.globalAlpha = golpe.alfa;
                g.scale(F * golpe.ax, golpe.ay);
                {
                  const u = golpe.hunde;
                  g.drawImage(Z.elYo(pose), 0, 0, 18, 18 - u, -9, -17 + u, 18, 18 - u);
                }
                g.restore();
                if (golpe.hunde) {
                  p(g, '#7f9a5c', X0 - 8, Y0 - golpe.hunde + 5, 16, 1);
                  p(g, '#a9d6b8', X0 - 5, Y0 - golpe.hunde + 6, 10, 1);
                }
                if (golpe.gota > 60) {
                  const q = tope(golpe.gota / 700),
                    x = X0 + 9,
                    y = Math.round(Y0 - 15 + q * 6);
                  p(g, K, x - 1, y - 1, 4, 5);
                  p(g, '#a9c6e8', x, y, 2, 3);
                  p(g, '#e8fbff', x, y);
                }
                if (this.paja > t) {
                  const u = X0 + Math.round(golpe.lado || 0),
                    v = Y0 - golpe.salto,
                    cae = this.paja - t < 500 ? Math.round((500 - this.paja + t) / 60) : 0;
                  g.globalAlpha = tope((this.paja - t) / 300); // un buen manojo: cabeza y hombros
                  const PJ = [
                    [-8, -16, 1, -0.45, 7, 0],
                    [-4, -19, 1, 0.35, 6, 1],
                    [-1, -21, 0.55, 1, 4, 0],
                    [2, -18, 1, -0.6, 7, 0],
                    [6, -17, 1, 0.3, 4, 1],
                    [-3, -18, -0.5, -1, 4, 1],
                    [-10, -9, 1, 0.5, 5, 0],
                    [5, -8, 1, -0.5, 5, 1],
                    [7, -5, 1, 0.3, 3, 0],
                  ];
                  for (const m of [1, 0])
                    for (const [a, b, dx, dy, l, c] of PJ)
                      for (let q = 0; q < l; q++) {
                        const x = Math.round(u + a + dx * q),
                          y = Math.round(v + b + dy * q + cae);
                        m ? p(g, K, x - 1, y - 1, 3, 3) : p(g, c ? '#d9b13f' : '#f0dc96', x, y);
                      }
                  g.globalAlpha = 1;
                }
                if (mira >= 0 && mira < 1100) {
                  const q = (mira % 550) / 550,
                    a = X0 + (mira < 550 ? 8 : -9);
                  p(g, K, a - 1, Y0 - 15 + q * 5, 4, 5);
                  p(g, '#c6f7ff', a, Y0 - 14 + q * 5, 2, 3);
                }
              },
            ]
          : [this.yo.i, () => g.drawImage(Z.tumba, ...P(this.yo.i, this.yo.j).map((v) => v - 1))],
      );
    const fx = sal && (sal[1] + 1.5) * T + 20,
      fy = sal && (sal[0] + 2) * T + 9;
    if (this.casa && sal) {
      // se enciende cuando te acercas para irte, no al llegar; y sin hoguera, nunca
      const F = this.faro,
        c = Math.abs(this.yo.i - sal[0]) + Math.abs(this.yo.j - sal[1]) <= 2;
      if (!c) F.lejos = 1;
      if (c && F.lejos && !F.on && this.pt.hecho.hoguera) F.on = t;
      if (!c && F.on) {
        F.on = 0;
        F.t = t;
      }
      F.v = F.on ? prende(t - F.on) : F.t ? tope(1 - (t - F.t) / 500) : 0;
      luzFarol(g, fx, fy, F.v, t);
      L.push([sal[0] + 0.9, () => farol(g, fx, fy, F.v, t)]);
    }
    L.sort((a, b) => a[0] - b[0]).forEach((l) => l[1]());
    if (this.sf) this.sf.encima(g, t);
    else if (M) {
      echaOrla(this, g, this.orla.del, t, 0);
      echaOrla(this, g, this.orla.cuadro(1, t), t, 0);
      vidaOrla(this, g, t, 1);
    }
    this.polvo = this.polvo.filter((o) => (o.l -= dt) > 0);
    this.polvo.forEach((o) => {
      o.x += o.vx * dt;
      o.y += o.vy * dt;
      const u = o.l > 160 ? 2 : 1;
      if (o.g) o.vy += o.g * dt;
      p(g, o.c || (u > 1 ? '#d9cfa0' : '#a59a6c'), o.x, o.y, o.c ? 2 : u, o.c && o.h ? 1 : u);
    });
    if (this.alarma > t && Math.floor(((2600 - this.alarma + t) / 325) * 2) % 2 === 0) {
      const [k, cx, cy] = this.alCoche;
      for (const [a, b] of LUCES[k] || LUCES.V) {
        const x = Math.round(cx) - 24 + a,
          y = Math.round(cy) - 39 + b;
        brillo(g, x, y, 6, 0.5, ['#ff9a1f', '#ffb84a', '#ffe08a']);
        p(g, '#ffd45a', x - 1, y - 1, 3, 2);
        p(g, '#fff6d8', x, y - 1, 1, 1);
      }
    }
    if (this.miron > t && this.miron - t < 900 && this.miron - t > 120) {
      const [x, y] = this.miX;
      p(g, '#ff5a3c', x - 3, y, 2, 2);
      p(g, '#ff5a3c', x + 2, y, 2, 2);
    }
    if (this.estre > t && !this.fin)
      for (let e = 0; e < 3; e++) {
        const a = t / 190 + e * 2.094,
          x = Math.round(X + Math.cos(a) * 8),
          y = Math.round(Y - 10 + S(a) * 2.5);
        p(g, K, x - 2, y - 1, 5, 3);
        p(g, K, x - 1, y - 2, 3, 5);
        const c = S(a) > 0 ? '#ffe36b' : '#d9a92e';
        p(g, c, x - 1, y, 3, 1);
        p(g, c, x, y - 1, 1, 3);
      }
    this.bum = this.bum.filter((b) => t - b.t < (b.grande ? 850 : 520));
    for (const b of this.bum) {
      if (b.grande && t >= b.t) {
        // la del cuento, pegada a ti: destello y trozos por todas partes
        const q = (t - b.t) / 850,
          x = (b.j + 1.5) * T,
          y = (b.i + 1.5) * T;
        if (t - b.t < 90) {
          g.globalAlpha = 0.55;
          p(g, '#fff6d8', this.cam[0] - 6, this.cam[1] - 6, w + 12, h + 12);
        }
        for (let a = 0; a < 46; a++) {
          const r = (8 + (a % 7) * 5) * (1 - (1 - q) ** 2) * 1.1,
            l = Math.round(7 * (1 - q)) + 1;
          g.globalAlpha = Math.min(1, (1 - q) * 2);
          p(
            g,
            a % 4 === 0 ? '#3a2c16' : q < 0.2 ? '#fff6c8' : a % 3 ? '#ff7a2a' : '#ffd08a',
            Math.round(x + Math.cos(a * 2.4) * r - l / 2),
            Math.round(y - 3 + S(a * 2.4) * r * 0.8 - q * 12),
            l,
            l,
          );
        }
        g.globalAlpha = 1;
        continue;
      }
      const q = tope((t - b.t) / 520),
        r = 6 + q * 18;
      if (t < b.t) continue;
      const [x, y] = P(b.i, b.j);
      for (let a = -r; a <= r; a += 2)
        for (let c = -r; c <= r; c += 2) {
          const d = Math.hypot(a, c) / r;
          if (d < 1 && d > q * 1.1 - 0.2 && ((a * 7 + c * 5) & 7) / 8 > q * 0.8)
            p(g, d < 0.4 ? '#fff3a0' : d < 0.7 ? '#ffa531' : '#e8512b', x + 8 + a, y + 8 + c, 2, 2);
        }
    }
    // la luz va contigo, o adonde este mirando la camara
    this.foco_ = mez(this.foco_ || 0, foco ? 1 : 0, foco ? 0.09 : 0.14);
    if (foco) this.focoA = [fx_, fy_];
    const lx = this.focoA ? mez(X, this.focoA[0], this.foco_) : X,
      ly = this.focoA ? mez(Y, this.focoA[1], this.foco_) : Y;
    const n = g.createRadialGradient(lx, ly, T * 2, lx, ly, T * 8);
    n.addColorStop(0, '#0a0e1c00');
    n.addColorStop(1, this.casa && this.pt.hecho.hoguera ? '#0a0e1c48' : '#0a0e1c94');
    g.fillStyle = n;
    g.fillRect(this.cam[0] - 2, this.cam[1] - 2, w + 4, h + 4);
    if (this.casa) {
      if (Object.keys(SITIOS).every((k) => this.pt.hecho[k])) luces(g, t);
      if (!this.pt.hecho.hoguera) {
        g.globalAlpha = 0.3;
        p(g, '#0c1c3a', this.cam[0] - 2, this.cam[1] - 2, w + 4, h + 4);
        g.globalAlpha = 1;
      }
    }
    if (this.casa && sal) llama(g, fx, fy, this.faro.v, t);
    if (!this.casa && sal) {
      this.lumb = mez(this.lumb, this.yo.i === sal[0] && this.yo.j === sal[1] ? 1 : 0, 1 - Math.exp(-dt / 220));
      luciernagas(g, (sal[1] + 1.5) * T, (sal[0] + 1.5) * T, this.lumb, t);
    }
    for (const [x, y, q] of this.brillan)
      if (x > this.cam[0] - 20 && x < this.cam[0] + w + 20 && y > this.cam[1] - 30 && y < this.cam[1] + h + 20) gusanos(g, x, y, t, q);
    this.sube = this.sube.filter((q) => t - q[3] < 1200);
    for (const [x, y, q, t0] of this.sube) gusanos(g, x, y, t, q, (t - t0) / 1200);
    if (this.toque) {
      const q = (t - this.toque.t) / 480;
      if (q > 1) this.toque = null;
      else {
        g.globalAlpha = 1 - q;
        for (let k = 0; k < 16; k++) {
          const a = (k / 16) * 2 * PI,
            r = 4 + q * 9;
          p(g, '#ffd45a', Math.round(this.toque.x + Math.cos(a) * r), Math.round(this.toque.y + S(a) * r * 0.8), 2, 2);
        }
        g.globalAlpha = 1;
      }
    }
    this.guia.circulo(g, t);
    if (!(this.fin && this.fin !== 'sale')) this.guia.pinta(g, t, dt, X, Y);
    // ondas del ruido, encima de la oscuridad para que se lean bien
    if (this.alarma > t) {
      const [, cx, cy] = this.alCoche,
        R = OIDO.alarma * T,
        v = tope((this.alarma - t) / 400) * tope((2600 - this.alarma + t) / 200),
        N = Math.round(R * 0.7);
      g.globalAlpha = v * 0.85;
      for (let a = 0; a < N; a++) {
        if (a % 3 === 2) continue;
        const u = (a / N) * 2 * PI + t / 9000;
        p(g, '#ffb84a', cx + Math.cos(u) * R, cy - 12 + S(u) * R, 2, 2);
      }
      g.globalAlpha = 1;
    } // hasta donde llega la alarma
    this.ondas = this.ondas.filter((o) => t - o.t < 750);
    for (const o of this.ondas) {
      const q = tope((t - o.t) / 600),
        x = (o.j + 1.5) * T,
        y = (o.i + 1.5) * T;
      for (const e of [0, 0.16]) {
        const r = (q - e) * o.r * T;
        if (r <= 2) continue;
        g.globalAlpha = (1 - q) * 0.9;
        for (let a = 0; a < 2 * PI; a += 5 / r) p(g, o.sin ? '#ffd98a' : '#f6ffd0', x + Math.cos(a) * r, y + S(a) * r, 2, 2);
        g.globalAlpha = 1;
      }
    }
    for (const o of this.ondas) {
      const q = tope((t - o.t) / 320);
      if (q >= 1 || o.sin) continue;
      const x = (o.j + 1.5) * T,
        y = (o.i + 0.6) * T;
      for (const [a, b] of [
        [-1, -0.4],
        [-0.6, -1],
        [0, -1.2],
        [0.6, -1],
        [1, -0.4],
      ]) {
        const X = x + a * (7 + q * 7),
          Y = y + b * (6 + q * 6);
        p(g, K, X - 2, Y - 2, 4, 4);
        p(g, '#fff3a0', X - 1, Y - 1, 2, 2);
      }
    }
    for (const z of this.zs) {
      const v = z.e === 'ataca' ? 2 : z.e === 'busca' ? 1 : 0;
      if (z.va !== v) {
        z.va = v;
        z.vt = t;
      }
      if (v) aviso(g, v, Math.round((mez(z.a.j, z.j, qz) + 1.5) * T), Math.round((mez(z.a.i, z.i, qz) + 1) * T - 3), t, z.vt);
    }
    g.restore();
    const negro = this.guia.negro();
    if (negro) {
      g.globalAlpha = negro;
      p(g, '#12150a', 0, 0, w, h);
      g.globalAlpha = 1;
    }
  }
}

export { Nivel };
