// Las reglas de sigilo y el dibujo de cada fotograma.
import { D, K, M2, O0, O2, OIDO, PI, S, T, VISTA, brillo, cosa, mez, p, pon, tope } from './base.js';
import { sirena, suena } from './sonido.js';
import { COMBOS, ENCHUFE, GAMA, LUCES, VE, VIA, echaOrla, haceOrla, vidaOrla } from './bordes.js';
import { MAPA, PISO, zona } from './nivel-prueba.js';
import { BIT_ESC, CRISTAL, PARED, URB, aviso, cualV, cual_, enterrada, muros, recoge, tierra, vario, vidrio } from './piezas.js';

const i_ = (...L) => L[Math.floor(Math.random() * L.length)];
function choca(n, ch, e, t, o) {
  // devuelve cuanto se mete (px) hacia el borde y rellena el gesto
  const { di, dj, e: b } = ch,
    X = (ch.j + 1.5 + dj * 0.8) * T,
    Y = (ch.i + 1.6 + di * 0.7) * T,
    una = (k, f) => {
      if (!ch[k]) {
        ch[k] = 1;
        f();
      }
    },
    bits = (m, C, v, g, h) => {
      for (let i = 0; i < m; i++)
        n.polvo.push({
          x: X + (Math.random() - 0.5) * 10,
          y: Y - 6 + Math.random() * 8,
          vx: (Math.random() - 0.5) * v - dj * v * 0.3,
          vy: -Math.random() * v - di * v * 0.2,
          l: 380 + Math.random() * 380,
          c: C[i % C.length],
          g,
          h,
        });
    };
  if (b === 3) {
    // niebla: entra, desaparece, algo le mira y sale corriendo. "por ahi no paso"
    if (e < 380) {
      const q = e / 380;
      o.alfa = 1 - q;
      o.pose = Math.floor(e / 95) % 2 ? 'paso1' : 'paso2';
      return 17 * q;
    }
    una('a', () => {
      n.miron = t + 900;
      n.miX = [(ch.j + 1.5 + dj * 2.1) * T, (ch.i + 1.2 + di * 1.7) * T];
    });
    if (e < 620) {
      o.alfa = 0;
      return 17;
    }
    if (e < 800) {
      const q = (e - 620) / 180;
      una('b', () => suena(n, 'visto'));
      o.alfa = tope(q * 2);
      o.pose = 'susto1';
      o.salto = S(q * PI) * 5;
      return 17 * (1 - q);
    }
    if (e < 1500) {
      const q = (e - 800) / 700,
        v = S(q * PI * 6);
      o.pose = v < 0 ? 'izq' : 'der';
      o.giro = v * 0.13;
      o.lado = v * 2;
      o.ay = 1 - Math.abs(v) * 0.04;
      return 0;
    } // que no, que no
    {
      const q = e - 1500,
        f = Math.floor(q / 130) % 2;
      o.pose = f ? 'gorro2' : 'gorro1';
      o.giro = -0.06;
      o.ay = f ? 0.96 : 1;
      o.gota = q;
    }
    return 0;
  } // se toca la cabeza
  if (b === 4) {
    // maizal: se mete, se agita todo y sale con paja en la cabeza
    if (e < 220) {
      o.pose = Math.floor(e / 70) % 2 ? 'paso1' : 'paso2';
      o.alfa = di < 0 ? 1 - e / 300 : 1;
      return (15 * e) / 220;
    }
    if (e < 600) {
      const k = 'v' + Math.floor(e / 95);
      una(k, () => {
        n.vibra = { ...ch, t0: t, f: 3 };
        bits(3, [O0, '#b9a23f', '#8a7a2c'], 0.07, 0.00025, 1);
        suena(n, 'hojas');
      });
      o.alfa = di < 0 ? 0.27 : 1;
      o.pose = 'baja';
      return 15 + S(e / 28) * 1.5;
    }
    const q = tope((e - 600) / 170);
    una('s', () => {
      n.paja = t + 3800;
      bits(12, [O0, '#b9a23f'], 0.08, 0.0003, 1);
    });
    o.salto = S(q * PI) * 5;
    o.pose = q < 1 ? 'susto1' : Math.floor(e / 90) % 2 ? 'izq' : 'der';
    if (q >= 1) {
      o.lado = Math.floor(e / 90) % 2 ? -1 : 1;
      if (e < 1150)
        una('q' + Math.floor(e / 90), () =>
          n.polvo.push({
            x: (ch.j + 1.5) * T + (Math.random() - 0.5) * 14,
            y: (ch.i + 0.9) * T,
            vx: (Math.random() - 0.5) * 0.08,
            vy: -0.02,
            l: 500,
            c: i_(O0, '#b9a23f'),
            g: 0.0002,
            h: 1,
          }),
        );
    }
    return 15 * (1 - q);
  }
  if (b === 5) {
    // zarzas: se pincha, bote atras y se sopla la mano
    if (e < 90) {
      o.pose = 'paso1';
      return (7 * e) / 90;
    }
    una('g', () => {
      n.vibra = { ...ch, t0: t, f: 2 };
      bits(5, ['#e2504a', O0, M2], 0.09, 0.0004);
      suena(n, 'muro');
    });
    const q = tope((e - 90) / 240);
    o.salto = S(q * PI) * 10;
    o.pose = q < 1 ? 'susto1' : Math.floor(e / 70) % 2 ? 'manos1' : 'manos2';
    o.ax = q < 0.3 ? 0.85 : 1;
    o.ay = q < 0.3 ? 1.14 : 1;
    return mez(7, 0, q) - S(q * PI) * 4;
  }
  if (b === 6) {
    // barranco: se asoma, se tambalea en el borde y recula
    if (e < 150) {
      o.pose = 'paso1';
      return (8 * e) / 150;
    }
    if (e < 700) {
      const q = (e - 150) / 550;
      for (let i = 0; i < 3; i++)
        if (q > i * 0.28)
          una('p' + i, () => {
            for (let m = 0; m < 3; m++)
              n.polvo.push({
                x: X + dj * 5 + (Math.random() - 0.5) * 8,
                y: Y + 2 + di * 5,
                vx: dj * 0.03,
                vy: di < 0 ? -0.03 : 0.02,
                l: 520,
                c: m % 2 ? '#7a5530' : '#a47743',
                g: di < 0 ? 0 : 0.0002,
              });
          });
      o.giro = S(e / 62) * 0.3 * (1 - q * 0.3) + (dj ? dj * 0.16 : 0);
      o.pose = Math.floor(e / 90) % 2 ? 'manos1' : 'susto1';
      return 8 + S(e / 62) * 1.5;
    }
    const q = tope((e - 700) / 180);
    una('b', () => suena(n, 'paso'));
    o.salto = S(q * PI) * 6;
    o.pose = q < 1 ? 'susto1' : 'baja';
    return 8 * (1 - q);
  }
  if (b === 7) {
    // pantano: se hunde hasta la cintura, tira y sale chorreando
    if (e < 160) {
      o.pose = 'paso2';
      return (14 * e) / 160;
    }
    una('g', () => {
      bits(9, ['#a9d6b8', '#5f9a86', '#7f9a5c'], 0.1, 0.0004);
      suena(n, 'hojas');
    });
    if (e < 600) {
      const q = (e - 160) / 440;
      o.hunde = Math.round(3 + tope(q * 2) * 5 - (Math.floor(e / 110) % 2));
      o.pose = q < 0.5 ? 'susto1' : 'manos1';
      return 14;
    }
    const q = tope((e - 600) / 200);
    una('s', () => bits(9, ['#a9d6b8', '#5f9a86', '#7a5530'], 0.1, 0.0004));
    o.salto = S(q * PI) * 9;
    o.pose = q < 1 ? 'susto1' : Math.floor(e / 60) % 2 ? 'izq' : 'der';
    if (q >= 1 && e < 900)
      una('c' + Math.floor(e / 60), () =>
        n.polvo.push({
          x: X - dj * 13 + (Math.random() - 0.5) * 14,
          y: Y - 8 - di * 11,
          vx: (Math.random() - 0.5) * 0.1,
          vy: -0.03,
          l: 300,
          c: '#5f9a86',
          g: 0.0004,
        }),
      );
    return 14 * (1 - q);
  }
  // los demas: el porrazo del clasico. En el bosque caen hojas y en la carretera salta la alarma de un coche
  if (e < 110) {
    o.pose = e < 55 ? 'paso1' : 'paso2';
    return 11 * (e / 110) ** 2;
  }
  una('g', () => {
    n.vibra = { ...ch, t0: t };
    suena(n, 'muro');
    n.estre = t + 1500;
    for (let i = 0; i < 12; i++)
      n.polvo.push({
        x: X,
        y: Y - 4 + Math.random() * 10,
        vx: -dj * (0.01 + Math.random() * 0.04) + (Math.random() - 0.5) * 0.04,
        vy: -di * 0.03 - Math.random() * 0.03,
        l: 200 + Math.random() * 220,
      });
    if (b === 2)
      for (let i = 0; i < 10; i++)
        n.polvo.push({
          x: X - dj * 6 + (Math.random() - 0.5) * 34,
          y: Y - 34 - Math.random() * 14,
          vx: (Math.random() - 0.5) * 0.025,
          vy: 0.015 + Math.random() * 0.02,
          l: 900 + Math.random() * 700,
          c: [O0, '#8a7a2c', '#b9a23f', M2][i % 4],
          h: 1,
        });
    if (VIA.includes(b)) {
      let c = null,
        m = 1e9;
      for (const o of n.orla.coches) {
        const d = Math.hypot(o[1] - X, o[2] - 12 - Y);
        if (d < m) {
          m = d;
          c = o;
        }
      }
      if (c && !(n.alarma > t)) {
        n.alarma = t + 2600;
        n.alCoche = c;
        sirena(n);
        n.llama(c[1], c[2] - 12);
      }
    }
  });
  const q = (e - 110) / 300,
    pl = q < 0.28,
    v = tope((q - 0.28) / 0.5);
  if (pl) {
    o.ax = dj ? 0.7 : 1.12;
    o.ay = di ? 0.72 : 1.08;
  }
  o.salto = pl ? 0 : S(v * PI) * 6;
  o.pose = 'ojos';
  return pl ? 11 : mez(11, 0, v);
}
class Nivel {
  reparte() {
    this.modo ??= +(this.cv.dataset.modo || 0);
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
    this.k = cv.dataset.nivel;
    this.z0 = cv.closest('[data-sg]');
    this.op = { borde: 11 };
    this.dev = { ciego: true };
    this.empieza();
  }
  empieza() {
    const m = MAPA[this.k];
    Object.assign(this, {
      H: m.length,
      W: m[0].length,
      zs: [],
      mad: 0,
      turno: 0,
      an: null,
      fin: '',
      ondas: [],
      bum: [],
      paso: 0,
      mira: 1,
      sig: 0,
      hoyos: [],
    });
    this.m = m.map((f) => [...f]);
    this.total = m.join('').split('w').length - 1;
    this.m.forEach((f, i) =>
      f.forEach((c, j) => {
        if (c === 'Y') {
          this.yo = { i, j };
          f[j] = '.';
        }
        if (c === 'Z') {
          this.zs.push({ i, j, a: { i, j }, e: 'vaga', n: this.zs.length, v: 0, p: 0 });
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
    this.pinta2();
  }
  en(i, j) {
    return this.m[i]?.[j] ?? '#';
  }
  tapa(i, j) {
    return '#VTCBoL'.includes(this.en(i, j));
  }
  opaco(i, j) {
    return '#TCBs'.includes(this.en(i, j));
  }
  ve(a, b, R = VISTA) {
    const di = b.i - a.i,
      dj = b.j - a.j,
      d = Math.hypot(di, dj);
    if (d > R + 0.3) return false;
    const n = Math.max(Math.abs(di), Math.abs(dj));
    if (this.en(b.i, b.j) === 's' && n > 1) return false;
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
        if (!this.tapa(n.i, n.j) && !prev.has(id(n.i, n.j))) {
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
    for (const z of this.zs)
      if (Math.hypot(z.i - i, z.j - j) <= r && z.e !== 'ataca') {
        z.e = 'busca';
        z.o = { i, j };
        z.v = 0;
      }
  }
  juega(di, dj, ya) {
    if (this.an || this.fin || (this.cog && !ya) || (this.choque && performance.now() - this.choque.t0 < Math.min(480, this.choque.dura)))
      return;
    this.choque = null;
    if (!di && !dj && !ya && this.en(this.yo.i, this.yo.j) === 'w') {
      this.cog = { t0: performance.now() };
      suena(this, 'paso');
      return;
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
      } else {
        y.i += di;
        y.j += dj;
        const c = this.en(y.i, y.j);
        if (c === 'v') this.ruido(y.i, y.j, OIDO.cristal);
        if (c === '~' && !this.dev.invencible) {
          this.estalla(y.i, y.j);
          this.fin = 'mina';
        }
      }
      suena(this, 'paso');
    } else if ('wh'.includes(this.en(y.i, y.j))) {
      this.m[y.i][y.j] = '.';
      this.mad++;
      this.cogido = t;
      this.mirando = t + 1250;
      suena(this, 'coge');
      this.ruido(y.i, y.j, OIDO.coger);
    }
    this.turno++;
    if (this.en(y.i, y.j) === 'X' && !this.fin) this.fin = 'sale';
    if (!this.fin) for (const z of this.zs) this.mueve(z);
    this.zs = this.zs.filter((z) => !z.x);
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
    this.an = { t0: t };
    if (this.fin) {
      this.tf = t + 650;
      suena(this, this.fin === 'sale' ? 'gana' : 'pierde');
    }
    this.pinta2();
  }
  estalla(i, j) {
    this.m[i][j] = '.';
    this.hoyos.push([i, j]);
    this.bum.push({ i, j, t: performance.now() + 150 });
    this.ruido(i, j, OIDO.bum);
    suena(this, 'bum');
  }
  mueve(z) {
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
    } else if (Math.random() < 0.55) {
      if (!z.d || Math.random() < 0.3 || this.tapa(z.i + z.d[0], z.j + z.d[1])) z.d = D[Math.floor(Math.random() * 4)];
      n = { i: z.i + z.d[0], j: z.j + z.d[1] };
      if (this.tapa(n.i, n.j) || this.en(n.i, n.j) === '~') n = null;
    }
    if (n && z.e !== 'vaga' && ++z.p % 4 === 0) n = null; // cojean: cada cuatro pasos pierden uno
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
    q('[data-tur]').textContent = 'Turno ' + this.turno;
    z.querySelectorAll('[data-n="madera"]').forEach((e) => {
      e.textContent = this.mad || '';
      e.parentElement.classList.toggle('vac', !this.mad);
    });
    const e = this.zs.some((o) => o.e === 'ataca') ? 2 : this.zs.some((o) => o.e === 'busca') ? 1 : 0,
      o = q('[data-ojo]');
    o.dataset.ojo = e;
    q('[data-ojotxt]').textContent = ['Escondido', 'Te buscan', 'Te ven'][e];
    z.classList.toggle('coge', 'wh'.includes(this.en(this.yo.i, this.yo.j)));
    const f = q('.finsg');
    f.hidden = !this.fin;
    if (this.fin) {
      clearTimeout(this.rf);
      f.style.visibility = 'hidden';
      this.rf = setTimeout(() => {
        f.style.visibility = '';
      }, 800);
      const facil = z.querySelector('[data-sw="facil"]')?.getAttribute('aria-checked') === 'true',
        n = this.mad,
        que =
          n === 0 ? 'No llevabas nada.' : facil ? `Modo fácil: salvas ${Math.ceil(n / 2)} de ${n} de madera.` : `Pierdes ${n} de madera.`;
      q('[data-fint]').textContent = { sale: 'Has escapado', pillado: 'Te han pillado', mina: 'Pisaste una mina' }[this.fin];
      q('[data-find]').textContent = this.fin === 'sale' ? (n ? `Te llevas ${n} de madera.` : 'Te vas con las manos vacías.') : que;
    }
  }
  dibuja(t, dt) {
    const Z = window.ZMD;
    if (!Z) return;
    const cv = this.cv,
      w = +cv.dataset.w,
      h = +cv.dataset.h,
      k = 4;
    if (cv.width !== w * k) {
      cv.width = w * k;
      cv.height = h * k;
    }
    const g = cv.getContext('2d');
    g.setTransform(k, 0, 0, k, 0, 0);
    g.imageSmoothingEnabled = false;
    const el = this.an ? t - this.an.t0 : 1e9,
      sua = (q) => 1 - (1 - tope(q)) ** 2,
      qy = sua(el / 140),
      qz = sua((el - 90) / 150);
    if (el > 260) this.an = null;
    if (this.cog && t - this.cog.t0 > 1650) {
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
    const X = (yo.j + 1.5) * T,
      Y = (yo.i + 1.5) * T,
      cx = W + M * 2 <= w ? (W - w) / 2 : tope(X - w / 2, -M, W - w + M),
      cy = H + M * 2 <= h ? (H - h) / 2 : tope(Y - h / 2, -M, H - h + M);
    this.cam = this.cam ? [mez(this.cam[0], cx, 0.2), mez(this.cam[1], cy, 0.2)] : [cx, cy];
    p(g, '#1d230f', 0, 0, w, h);
    g.save();
    g.translate(-Math.round(this.cam[0] * k) / k, -Math.round(this.cam[1] * k) / k);
    if (M) {
      this.orla ??= haceOrla(this);
      echaOrla(this, g, this.orla.atras, t, 1);
      echaOrla(this, g, this.orla.cuadro(0, t), t, 0);
      vidaOrla(this, g, t, 0);
    } else g.drawImage(Z.suelo(this.W, this.H, true), 0, 0);
    const P = (i, j) => [(j + 1) * T, (i + 1) * T];
    for (const [a, b, c, d] of PISO[this.k])
      for (let i = a; i <= c; i++)
        for (let j = b; j <= d; j++) {
          const [x, y] = P(i, j);
          for (let q = -1; q < 4; q++) {
            p(g, '#5b4a2c', x - 4, y + q * 4, T + 8, 4);
            p(g, '#6d5833', x - 4, y + q * 4, T + 8, 1);
            p(g, '#46371f', x - 4, y + q * 4 + 3, T + 8, 1);
          }
          p(g, '#46371f', x + (i % 2 ? 4 : 11), y, 1, 4);
          p(g, '#46371f', x + (i % 2 ? 12 : 3), y + 8, 1, 4);
        }
    this.hoyos.forEach(([i, j]) => {
      const [x, y] = P(i, j);
      for (const [c, a, b, w, h] of [
        ['#3a2c16', 2, 4, 12, 9],
        ['#251b0d', 3, 5, 10, 7],
        ['#12150a', 5, 6, 6, 5],
      ])
        p(g, c, x + a, y + b, w, h);
    });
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
          enterrada(g, i + j < 12 ? 3 : i + j < 23 ? 4 : 5, x, y, t, tope(1 - (Math.hypot(yo.i - i, yo.j - j) - 1) / 4.5));
          if (this.dev.minas) g.drawImage(Z.mina, x - 1, y - 1);
        }
        if (c === 'X') {
          for (let q = 0; q < 3; q++) {
            const a = (t / 900 + q / 3) % 1;
            g.globalAlpha = 1 - a;
            p(g, '#c8f53c', x + 8 - 7 * (1 - a * 0.3), y + 14 - a * 12, 14 - a * 4, 1);
          }
          g.globalAlpha = 0.35 + S(t / 300) * 0.1;
          p(g, '#c8f53c', x, y, T, T);
          g.globalAlpha = 1;
        }
      }),
    );
    // lo que ve un zombi: al tocarlo, o todos a la vez desde Desarrollo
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
      }
      g.globalAlpha = 1;
    }
    const L = [];
    this.m.forEach((f, i) =>
      f.forEach((c, j) => {
        const [x, y] = P(i, j),
          urb = [5, 6, 7].includes(this.sue),
          d = {
            T: cual_('T', i, j),
            B: 'caja',
            o: urb ? 'hidrante' : 'tocon',
            s: urb ? 'esc' + vario(URB, i, j) : cual_('s', i, j),
            w: this.cog && i === this.yo.i && j === this.yo.j ? '' : 'madera',
          }[c];
        if (c === 's') {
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
            i + (c === 'w' ? -0.3 : 0),
            () => {
              if ('T'.includes(c) && this.yo.i < i && this.yo.i > i - 3 && Math.abs(this.yo.j - j) < 2) g.globalAlpha = 0.55;
              const [a, b] = tiembla(i, j);
              if (urb && c === 'T') {
                p(g, '#50543f', x - 1, y + 5, 18, 12);
                p(g, '#46371f', x, y + 6, 16, 10);
                p(g, '#5b4a2c', x, y + 8, 16, 8);
              }
              pon(g, d, x + a, y + b);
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
        if (c === 'L' && this.en(i, j - 1) !== 'L')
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
    this.paredes ??= muros(
      this.m.map((f) => f.join('')),
      this.k,
    );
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
          for (const [q, j, x, y] of V) vidrio(g, q, cualV(i, j), x, y, PARED[zona(this.k, i, j)]);
        },
      ]),
    );
    const alza = (o, q) => Math.round(mez(this.en(o.a.i, o.a.j) === 's' ? 5 : 0, this.en(o.i, o.j) === 's' ? 5 : 0, q));
    for (const z of this.zs) {
      const i = mez(z.a.i, z.i, qz),
        j = mez(z.a.j, z.j, qz),
        x = (j + 1.5) * T,
        y = (i + 1.5) * T,
        anda = el < 260 && (z.a.i !== z.i || z.a.j !== z.j);
      L.push([
        i,
        () => {
          Z.sombra(g, x, y + 7);
          g.drawImage(
            Z.zombi(
              z.e === 'ataca' ? (Math.floor(t / 170) % 2 ? 'come1' : 'base') : anda ? (qz < 0.5 ? 'paso1' : 'paso2') : Z.vida(z.n, t),
              z.n,
            ),
            Math.round(x - 9),
            Math.round(y - 9 - alza(z, qz) - (anda ? S(qz * PI) * 2 : 0)),
          );
        },
      ]);
    }
    const vivo = !(this.fin && this.fin !== 'sale' && el > 220),
      ct = this.cog ? t - this.cog.t0 : -1,
      mira = this.mirando > t ? 1250 - (this.mirando - t) : -1;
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
              if (ct >= 0) return recoge.rebusca(Z, g, X0, Y0, ct, F, t);
              else if (mira >= 0 && !anda)
                pose = mira < 120 ? 'susto1' : mira < 480 ? 'izq' : mira < 620 ? 'base' : mira < 1000 ? 'der' : 'base';
              if (mira >= 0) F = 1;
              if (golpe.pose && !(mira >= 0) && ct < 0) pose = golpe.pose;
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
    L.sort((a, b) => a[0] - b[0]).forEach((l) => l[1]());
    if (M) {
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
    this.bum = this.bum.filter((b) => t - b.t < 520);
    for (const b of this.bum) {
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
    const n = g.createRadialGradient(X, Y, T * 2, X, Y, T * 8);
    n.addColorStop(0, '#0a0e1c00');
    n.addColorStop(1, '#0a0e1c94');
    g.fillStyle = n;
    g.fillRect(this.cam[0] - 2, this.cam[1] - 2, w + 4, h + 4);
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
  }
}

export { Nivel };
