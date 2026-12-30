// Casas inventadas.
/* Cada tipo dice lo que siempre lleva (fijo) y de donde saca lo demas (azar). Cambiar un tipo es cambiar estas listas.
   Sitios: F pegado al fondo, L pegado a un lado, C por el centro. Un 2 al final: ocupa dos casillas de ancho. A: dos de alto */
const TIPOS = {
  cabana: {
    n: 'Cabaña',
    g: 'bosque',
    m: [2, 2, 2, 3],
    s: ['tabla'],
    w: [6, 8],
    h: [5, 6],
    v: 0.5,
    roto: 0.12,
    fijo: ['estufa F/estufa F/chimenea F2', 'cama|cama2|cama3|cama4 LA'],
    azar: [
      'armario F',
      'libros F',
      'reloj F',
      'mesac C2',
      'silla C',
      'caja L',
      'barril L',
      'planta F',
      's_mesa1 F2',
      'mecedora C',
      'baul L',
      'mochila C',
      'litera LA',
    ],
    par: ['ciervo', 'cuadro1', 'cuadro2'],
    k: [4, 6],
    alf: 0.8,
  },
  lenador: {
    n: 'Cobertizo del leñador',
    g: 'bosque',
    m: [2, 2, 5],
    s: ['tabla', 'paja'],
    w: [6, 8],
    h: [5, 6],
    v: 0.3,
    roto: 0.15,
    abre: 1,
    fijo: ['s_lenera1 F2', 's_mesa1 F2'],
    azar: ['caja L', 'barril L', 'madera C', 'leno C', 'caja F', 'silla C', 'madera L', 'sacos L', 'carretilla C', 'aceite L', 'mochila C'],
    par: ['panel', 'ciervo'],
    k: [3, 5],
    ex: ['madera', 'leno'],
  },
  caida: {
    n: 'Cabaña caída',
    g: 'bosque',
    m: [2, 2, 3, 5],
    s: ['tabla'],
    w: [6, 9],
    h: [5, 6],
    v: 0.5,
    vr: 1,
    roto: 1,
    rota: 1,
    fijo: ['seco5|seco2|arbol3|seco4 F', 'mata1|mata2|mata6 C'],
    azar: [
      'mata5 C',
      'pie1 L',
      'cama2 LA',
      'viga C2',
      'silla C',
      'armario F',
      'zarza3 C',
      'madera C',
      'mata4 L',
      'estufa F',
      'colchon C2',
      'mochila C',
      'baul L',
      'cama4 LA',
      'mecedora C',
    ],
    par: ['cuadro3'],
    k: [3, 5],
  },
  barrio: {
    n: 'Casa de barrio',
    g: 'ciudad',
    m: [1, 1, 3],
    s: ['tabla'],
    w: [8, 9],
    h: [5, 6],
    v: 0.6,
    roto: 0.1,
    cuarto: 1,
    fijo: ['nevera Fb', 'cocina Fb', 'sofa|sofa2|sofa3 F2', 'tele L'],
    azar: [
      'silla Cb',
      'libros F',
      'planta L',
      'armario F',
      'reloj F',
      'mesac C2',
      'cama2 LA',
      'basura Lb',
      'banera Cb2',
      'vater Lb',
      'lavabo Lb',
      'lavabo Fb',
      'lavadora Fb',
      'fregadero Fb2',
      'litera LA',
      'cuna L',
      'lampara F',
      'piano L2',
      'piano F2',
      'escritorio L2',
      'escritorio L2',
      'juguetes C',
      'vater Lb',
      'lavadora Lb',
      'mochila C',
      'colchon C2',
    ],
    par: ['cuadro1', 'cuadro2', 'cuadro3'],
    k: [4, 7],
    alf: 0.7,
  },
  tienda: {
    n: 'Tienda',
    g: 'ciudad',
    m: [1, 3],
    s: ['baldosa', 'losa'],
    w: [7, 9],
    h: [5, 6],
    v: 0.1,
    esc: 1,
    roto: 0.1,
    fijo: ['estante|estante2|estante3 F2', 'mostrador L2'],
    azar: [
      'estante2 F2',
      'estante3 C2',
      'nevera F',
      'caja L',
      'esc3 L',
      'basura L',
      'planta L',
      'nevera F',
      'carrito C',
      'refrescos F',
      'congelador C2',
      'estcaido C2',
      'refrescos F',
      'carrito C',
      'mochila C',
    ],
    par: ['cartel', 'cartel'],
    k: [3, 5],
  },
  garaje: {
    n: 'Garaje',
    g: 'ciudad',
    m: [3, 1],
    s: ['losa'],
    w: [7, 8],
    h: [5, 6],
    v: 0.15,
    roto: 0.12,
    ancha: 3,
    fijo: ['coche3|coche4|coche5|cocheH1 C2', 's_mesa1 F2'],
    azar: [
      'esc12 L',
      'caja L',
      'barril L',
      'esc9 L',
      'cono C',
      'caja F',
      'esc12 F',
      'basura L',
      'elevador F2',
      'bici F2',
      'moto C2',
      'aceite L',
      'aceite F',
      'mochila C',
    ],
    par: ['panel', 'cartel'],
    k: [3, 5],
  },
  granero: {
    n: 'Granero',
    g: 'oscuro',
    m: [5, 5, 2],
    s: ['paja'],
    w: [7, 9],
    h: [5, 6],
    v: 0.1,
    roto: 0.2,
    ancha: 3,
    fijo: ['paja F', 'paja F', 'paja L'],
    azar: [
      'paja L',
      'barril L',
      'espanta F',
      'caja L',
      'calabaza C',
      'paja F',
      'barril F',
      's_lenera1 F2',
      'leno C',
      'carretilla C',
      'tractor C2',
      'abrevadero L2',
      'horca L',
      'sacos F',
      'sacos L',
      'colchon C2',
    ],
    par: ['panel'],
    k: [4, 7],
  },
  quemada: {
    n: 'Casa quemada',
    g: 'oscuro',
    m: [4],
    s: ['ceniza'],
    w: [6, 9],
    h: [5, 6],
    v: 0.5,
    vr: 1,
    roto: 1,
    fijo: ['brasas C', 'viga C2'],
    azar: [
      'camaq LA',
      'estufa F',
      'brasas C',
      'pie1 L',
      'brasas L',
      'viga C2',
      'mata4 L',
      'estufa F',
      'sofaq F2',
      'neveraq F',
      'escalera F2',
      'pianoq F2',
      'mochila C',
    ],
    par: ['cuadro3'],
    k: [3, 5],
  },
  ermita: {
    n: 'Ermita',
    g: 'oscuro',
    m: [3, 3, 1],
    s: ['losa', 'tabla'],
    w: [5, 7],
    h: [6, 7],
    v: 0.4,
    roto: 0.15,
    medio: 1,
    fijo: ['altar F2m', 'banca Lp', 'banca Lp'],
    azar: ['banca Lp', 'banca Lp', 'planta F', 'pie1 L', 'libros F', 'caja L', 'confesionario F2', 'candelabro F', 'candelabro L'],
    par: ['cuadro2'],
    k: [3, 5],
    alf: 1,
  },
};
/* lo que se puede coger dentro: el objeto suelto, no montones. Los mismos de la zona, sin botin extra */
const SUELTO = {
  bosque: ['m_madera', 'm_madera_3', 'm_tela', 'm_tela_2', 'm_piedra_2', 'm_cuerda', 'm_cuerda_2'],
  ciudad: ['m_chatarra', 'm_chatarra_3', 'm_cable1', 'm_cable2', 'm_plastico1', 'm_plastico3', 'm_tornillos', 'm_tornillos_2'],
  oscuro: ['m_goma', 'm_goma_2', 'm_gasolina', 'm_acero', 'm_acero_2', 'm_baterias', 'm_baterias_3'],
};
const PCOL = {
    1: ['verde', 'azul', 'marron'],
    2: ['verde', 'azul', 'roja'],
    3: ['marron', 'verde', 'roja', 'azul'],
    4: ['marron'],
    5: ['marron', 'verde', 'azul'],
  },
  CON_PUERTA = /^(cabana|barrio|tienda|ermita)$/;
const FUERA = {
  bosque: ['mata1', 'mata2', 'mata6', 'tocon', 'mata5', 'arbol3', 'seco2', 'zarza3', 'caido', 'pie2', 'seco4', 'madera'],
  ciudad: ['basura', 'cono', 'hidrante', 'esc1', 'esc3', 'esc4', 'esc2', 'barrera', 'mata3', 'senal', 'esc9', 'esc12'],
  oscuro: ['rastrojo', 'calabaza', 'seco8', 'mata4', 'pie1', 'pie2', 'seco3', 'mata5', 'maiz1', 'maiz3', 'seco7', 'espanta'],
};
const ANCHO2 = /^(caido|barrera|coche)/,
  COLOR = [
    ['#7d2f29', '#d0695c'],
    ['#35507a', '#8fb0dd'],
    ['#3f5020', '#8fa04a'],
    ['#97834f', '#eddcae'],
    ['#5c2342', '#a8527c'],
  ];
/* prueba hasta que la casa cumple: todo lo fijo dentro, se puede entrar y registrar, y con ventana */
function inventa(tipo, sem) {
  let c;
  for (let q = 0; q < 40; q++) {
    c = levanta(tipo, sem + q * 100000);
    if (c.ok && !c.faltan && c.pasos > 1 && c.it.length && (tipo === 'lenador' || /v/i.test(c.pl.join(''))) && (sem % 4 !== 3 || c.z))
      break;
  }
  return c;
}
function levanta(tipo, sem) {
  const t = TIPOS[tipo];
  let s = (sem * 7919 + 13 + Object.keys(TIPOS).indexOf(tipo) * 104729) % 2147483647;
  const R = () => (s = (s * 16807) % 2147483647) / 2147483647,
    n = (a, b) => a + Math.floor(R() * (b - a + 1)),
    una = (L) => L[Math.floor(R() * L.length)];
  for (let q = 0; q < 5; q++) R();
  const w = t.medio ? una([5, 7]) : n(...t.w),
    h = n(...t.h),
    c0 = Math.floor((11 - w) / 2),
    r0 = h > 5 ? 0 : 1,
    c1 = c0 + w - 1,
    r1 = r0 + h - 1,
    M = Array.from({ length: 8 }, () => Array(11).fill(' '));
  for (let i = r0; i <= r1; i++) for (let j = c0; j <= c1; j++) M[i][j] = i === r0 || i === r1 || j === c0 || j === c1 ? '#' : '.';
  // la puerta: nunca en la misma columna por sistema. Algunas son anchas y otras no tienen pared delante
  let pj;
  const pa = t.ancha || (R() < 0.25 && !t.medio ? 2 : 1);
  if (t.abre) {
    for (let j = c0; j <= c1; j++) M[r1][j] = ' ';
    for (const j of [c0, c1]) M[r1 - 0][j] = ' ';
    pj = c0 + 1 + Math.floor((w - 2) / 2);
  } else {
    pj = t.medio ? c0 + (w - 1) / 2 : n(c0 + 1, c1 - pa);
    for (let q = 0; q < pa; q++) M[r1][pj + q] = '.';
  }
  const rf = t.abre ? r1 - 1 : r1; // ultima fila con casa
  // dos habitaciones
  let tab = 0,
    lb = 0;
  if (t.cuarto || (w >= 8 && !t.ancha && !t.esc && !t.medio && !t.abre && !t.rota && R() < 0.35)) {
    do tab = n(c0 + 3, c1 - 3);
    while (tab === pj && pa === 1 && c1 - c0 > 7);
    if (M[r1][tab] !== '#') M[r1][tab] = '#';
    if (![...Array(w)].some((_, q) => M[r1][c0 + q] === '.')) ((M[r1][tab + 1] = '.'), (pj = tab + 1));
    else if (M[r1][pj] !== '.') pj = [...Array(w)].map((_, q) => c0 + q).find((j) => M[r1][j] === '.');
    const hueco = n(r0 + 2, rf - 1);
    for (let i = r0 + 1; i < rf; i++) if (i !== hueco) M[i][tab] = '#';
    lb = R() < 0.5 ? 1 : -1;
    if (t.cuarto) {
      const izq = tab - c0 - 1,
        der = c1 - tab - 1;
      if (izq !== der) lb = izq < der ? -1 : 1;
    }
  }
  // ventanas, con hueco entre ellas. El escaparate de la tienda va delante
  const ven = (i, p) => {
    for (let j = c0 + 1; j < c1; j++)
      if (M[i][j] === '#' && M[i][j - 1] !== 'V' && M[i][j - 1] !== 'v' && j !== tab && R() < p)
        M[i][j] = R() < (t.vr ? 0.8 : 0.3) ? 'v' : 'V';
  };
  if (!t.abre) {
    ven(r1, t.v * 0.7);
    if (t.esc) {
      let k = 0;
      for (let j = c0 + 1; j < c1 && k < 4; j++)
        if (M[r1][j] !== '.' && M[r1][j + 1] !== '.' && M[r1][j - 1] !== '.') ((M[r1][j] = R() < 0.3 ? 'v' : 'V'), k++);
    }
  }
  // rota: se cae una esquina
  let cae = R() < t.roto;
  if (cae) {
    const dr = R() < 0.5,
      a = n(1, Math.min(3, w - 4)),
      b = n(1, 2);
    for (let q = 0; q < a; q++) M[r0][dr ? c1 - q : c0 + q] = ' ';
    for (let q = 0; q <= b; q++) M[r0 + q][dr ? c1 : c0] = ' ';
    if (t.rota || tipo === 'quemada') {
      const q = dr ? c0 : c1;
      if (M[r1][q + (dr ? 1 : -1)] !== '.') M[r1 - 1][q] = R() < 0.5 ? ' ' : '#';
    }
  }
  const oc = new Set(),
    key = (i, j) => i * 99 + j,
    piso = (i, j) =>
      (M[i]?.[j] === '.' && i > r0 && i < rf && !oc.has(key(i, j))) || (t.abre && M[i]?.[j] === '.' && i === rf && !oc.has(key(i, j))),
    esb = (j) => tab && (lb < 0 ? j < tab : j > tab);
  const ent = [t.abre ? rf : r1, pj];
  const llega = () => {
    const v = new Set([key(...ent)]),
      Q = [ent];
    while (Q.length) {
      const [i, j] = Q.pop();
      for (const [a, b] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const k = key(i + a, j + b);
        if (!v.has(k) && piso(i + a, j + b)) {
          v.add(k);
          Q.push([i + a, j + b]);
        }
      }
    }
    let tot = 0;
    for (let i = r0 + 1; i <= rf; i++)
      for (let j = c0; j <= c1; j++)
        if (piso(i, j)) {
          tot++;
          if (!v.has(key(i, j))) return null;
        }
    return tot;
  };
  const C = [],
    luz = [],
    humo = [],
    velas = [],
    anch = new Set();
  const mete = (def) => {
    const [ks, f] = def.split(' '),
      k = una(ks.split('|')),
      dos = f.includes('2'),
      alto = f.includes('A'),
      L = [];
    for (let i = r0 + 1; i <= (t.abre ? rf - 1 : r1 - 1); i++)
      for (let j = c0 + 1; j < c1; j++) {
        const P = [[i, j]];
        if (dos) P.push([i, j + 1]);
        if (alto) P.push([i - 1, j]);
        if (f.includes('m')) P.push([i, j - 1]);
        if (!P.every(([a, b]) => piso(a, b))) continue;
        if (tab && t.cuarto && f.includes('b') !== !!esb(j)) continue;
        if (P.some(([a, b]) => a >= r1 - 1 && M[r1][b] === '.')) continue;
        const lado = M[i][j - 1] !== '.' || M[i][j + (dos ? 2 : 1)] !== '.';
        if (f[0] === 'F' && (i !== r0 + 1 || M[r0][j] === ' ')) continue;
        if (f[0] === 'L' && !lado) continue;
        if ((f[0] === 'C' || k === 'mostrador') && i === r0 + 1) continue;
        if (f.includes('m') && j !== Math.floor((c0 + c1) / 2)) continue;
        if (t.medio && f.includes('p') && (j === (c0 + c1) / 2 || i < r0 + 3)) continue;
        if (/^(seco|arbol|espanta|estante|reloj|armario|libros|nevera)/.test(k) && i > r0 + 1 && oc.has(key(i - 1, j))) continue;
        L.push([P, i, j]);
      }
    while (L.length) {
      const [P, i, j] = L.splice(Math.floor(R() * L.length), 1)[0];
      P.forEach(([a, b]) => oc.add(key(a, b)));
      if (llega() !== null) {
        let dx = dos && /^s_/.test(k) ? 8 : 0;
        if (f.includes('m')) dx = -8;
        C.push([k, i, j, dx]);
        if (dos) anch.add(key(i, j));
        if (k === 'chimenea') luz.push([i, j + 0.5, '#ff9a3c', 30]);
        if (k === 'lampara') luz.push([i - 0.6, j, '#ffe08a', 24]);
        if (k === 'candelabro') luz.push([i - 0.6, j, '#ffcf6a', 18]);
        if (k === 'refrescos') luz.push([i, j, '#ff8a7a', 14]);
        if (k === 'estufa') luz.push([i, j, '#ff9a3c', 26]);
        if (k === 'tele') luz.push([i, j, '#8fc0ff', 20, 1]);
        if (k === 'brasas') (luz.push([i, j, '#ff7a2a', 15]), humo.push([i, j]));
        if (k === 'altar') {
          luz.push([i - 0.5, j - 0.3, '#ffcf6a', 20], [i - 0.5, j + 1.1, '#ffcf6a', 20]);
          velas.push([i, j, 13 + dx, 19], [i, j, 16 + dx, 21], [i, j, 33 + dx, 19]);
        }
        return [k, i, j, dos];
      }
      P.forEach(([a, b]) => oc.delete(key(a, b)));
    }
  };
  const pu = [];
  t.fijo.forEach((d) => {
    const q = mete(una(d.split('/')));
    if (q) pu.push(q);
  });
  const az_ = [...t.azar];
  for (let q = n(...t.k); q-- > 0 && az_.length;) mete(az_.splice(Math.floor(R() * az_.length), 1)[0]);
  // objetos sueltos: uno, y a veces dos. Se pisan, asi que no cortan el paso
  const it = [];
  for (let q = R() < 0.35 ? 2 : 1; q-- > 0;) {
    const v = mete(una(SUELTO[t.g]) + ' ' + (R() < 0.3 ? 'L' : 'C'));
    if (v) {
      C.pop();
      oc.delete(key(v[1], v[2]));
      it.push([v[0], v[1], v[2]]);
    }
  }
  const bo = it[0];
  // ventanas de atras: solo donde no hay nada que las tape. Un tiesto, una silla o algo bajo del suelo si puede estar
  const tapa = new Set();
  for (const [k, i, j] of C) {
    const alto = /^(seco|arbol|espanta)/.test(k),
      suelto =
        /^(silla|planta|mecedora|juguetes|carrito|carretilla|mochila|colchon|estcaido|p_|m_|mata|pie1|brasas|viga|calabaza|leno|madera|zarza|cono)/.test(
          k,
        );
    if ((i === r0 + 1 && !suelto) || (alto && i <= r0 + 2) || (/^(cama|litera)/.test(k) && i === r0 + 2)) {
      tapa.add(j);
      if (anch.has(key(i, j))) tapa.add(j + 1);
      if (k === 'altar') tapa.add(j - 1);
      if (alto) tapa.add(j - 1).add(j + 1);
    }
  }
  const libres = [];
  for (let j = c0 + 1; j < c1; j++) if (M[r0][j] === '#' && j !== tab && !tapa.has(j)) libres.push(j);
  for (const j of libres) if (!/v/i.test(M[r0][j - 1]) && R() < t.v) M[r0][j] = R() < (t.vr ? 0.8 : 0.3) ? 'v' : 'V';
  if (tipo !== 'lenador' && libres.length && ![M[r0], M[r1]].some((f) => f.some((q) => /v/i.test(q))))
    M[r0][una(libres)] = R() < (t.vr ? 0.8 : 0.3) ? 'v' : 'V';
  // colgado en la pared: donde queda sitio libre. Las telarañas, solo en la esquina
  const par = [],
    sue = [],
    tabl = [],
    pl_ = new Set(C.filter((o) => o[1] === r0 + 1 && o[0] === 'planta').map((o) => o[2])),
    hue = libres.filter((j) => M[r0][j] === '#' && !pl_.has(j));
  for (const k of [...t.par].sort(() => R() - 0.5)) {
    if (par.length > 1 || R() > 0.7) continue;
    const L = k === 'telarana' ? hue.filter((j) => j === c0 + 1) : hue;
    if (!L.length || par.some((o) => o[0] === k)) continue;
    const j = una(L);
    hue.splice(hue.indexOf(j), 1);
    par.push([k, r0, j]);
  }
  for (const i of [r0, r1]) for (let j = c0; j <= c1; j++) if (/v/i.test(M[i][j])) tabl.push([i, j]);
  if (tabl.length) {
    const v = una(tabl);
    tabl.length = 0;
    if (R() < 0.3) tabl.push(v);
  } // como mucho una por casa
  const libre = () => {
    for (let q = 0; q < 20; q++) {
      const i = n(r0 + 1, rf - 1),
        j = n(c0 + 1, c1 - 1);
      if (piso(i, j) && i < r1) return [i, j];
    }
  };
  if (R() < (tipo === 'ermita' ? 0.1 : 0.28)) {
    const q = libre();
    if (q) sue.push(['sangre', ...q, R() < 0.4 && M[q[0]][q[1] + 1] === '.' && M[q[0]][q[1] + 2] === '.']);
  }
  // alfombra, debajo de todo
  let alf;
  if (t.alf && R() < t.alf) {
    const co = una(COLOR),
      a = t.medio ? (c0 + c1) / 2 : tab ? (esb(c0 + 1) ? tab + 1 : c0 + 1) : n(c0 + 1, c1 - 3),
      al = t.medio ? r1 - r0 - 3 : n(1, 2);
    alf = [r0 + 2, a, t.medio ? 1 : 2, Math.min(al, r1 - r0 - 2), ...co];
  }
  // alrededores, sin tapar la entrada
  const F = [],
    fu = new Set(),
    L = [...FUERA[t.g]];
  for (let q = n(4, 6), i_ = 0; q > 0 && i_ < 60; i_++) {
    const i = n(1, 6),
      j = n(0, 9),
      k = t.ex && R() < 0.35 ? una(t.ex) : una(L),
      d = ANCHO2.test(k) ? 2 : 1;
    if (F.some((o) => o[0] === k || (Math.abs(o[1] - i) < 2 && Math.abs(o[2] - j) < 3))) continue;
    let ok = 1;
    for (let a = 0; a < d; a++) {
      const b = j + a;
      if (
        (i > r1 && i < r1 + 3 && /v/i.test(M[r1][b] || '') && !/^(mata5|pie|rastrojo|calabaza|cono|madera)/.test(k)) ||
        b > 10 ||
        M[i][b] !== ' ' ||
        (i >= rf && Math.abs(b - pj) < 2 + (pa > 1 ? pa - 1 : 0)) ||
        fu.has(key(i, b)) ||
        fu.has(key(i, b + 1)) ||
        fu.has(key(i, b - 1)) ||
        (i <= r1 && i >= r0 && b >= c0 && b <= c1) ||
        (i < 6 && M[i + 1][b] !== ' ' && /^(arbol|seco|maiz|espanta)/.test(k) === false && i + 1 <= r0)
      )
        ok = 0;
    }
    if (!ok) continue;
    for (let a = 0; a < d; a++) fu.add(key(i, j + a));
    F.push([k, i, j]);
    q--;
  }
  // el muñeco: entra, registra lo que ha tocado y sale. Uno de cada cuatro tiene un dormido dentro
  const cam = (a, b) => {
    const v = new Map([[key(...a), null]]),
      Q = [a];
    while (Q.length) {
      const c = Q.shift();
      if (c[0] === b[0] && c[1] === b[1]) {
        const r = [];
        let k = c;
        while (k) {
          r.unshift(k);
          k = v.get(key(...k));
        }
        return r;
      }
      for (const [x, y] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const o = [c[0] + x, c[1] + y];
        if (!v.has(key(...o)) && piso(...o)) {
          v.set(key(...o), c);
          Q.push(o);
        }
      }
    }
  };
  let me = bo ? cam(ent, [bo[1], bo[2]]) : null;
  if (!me)
    for (const [, i, j, d] of pu.slice().reverse()) {
      for (const [a, b] of [
        [i + 1, j],
        [i, j - 1],
        [i, j + (d ? 2 : 1)],
        [i + 1, j + 1],
      ])
        if (!me && piso(a, b)) {
          const r = cam(ent, [a, b]);
          if (r) me = r;
        }
      if (me) break;
    }
  me ||= [ent];
  const yo = [
    [0, 7, pj],
    [500, 7, pj],
  ];
  let T_ = 500 + (7 - ent[0]) * 330;
  yo.push([T_, ...ent]);
  for (const q of me.slice(1)) yo.push([(T_ += 260), ...q]);
  yo.push([(T_ += 1500), ...me[me.length - 1], 'coge']);
  for (const q of me.slice(0, -1).reverse()) yo.push([(T_ += 260), ...q]);
  if (me.length > 1 || 1) yo.push([(T_ += (7 - ent[0]) * 330), 7, pj], [T_ + 700, 7, pj]);
  const mat = una(t.m);
  // puerta: casi siempre abierta. Solo si hay pared a los dos lados. La cerrada se abre al llegar tu, y suena
  let hoja = 0,
    onda;
  {
    const f = M[r1],
      junta = /[#Vv]/.test(f[pj - 1]) && /[#Vv]/.test(f[pj + pa] || '');
    if (junta && CON_PUERTA.test(tipo)) {
      const col = una(PCOL[mat]),
        es = una(
          {
            cabana: ['tablones', 'tablones', 'cristal', 'granero'],
            barrio: ['paneles', 'paneles', 'cristal', 'chapa'],
            tienda: ['cristal', 'cristal', 'chapa', 'paneles'],
            ermita: ['tablones', 'granero', 'paneles'],
          }[tipo],
        ),
        ta = yo[2][0] - 320;
      hoja =
        R() < 0.2
          ? [
              r1,
              pj,
              pa,
              [
                [0, 'cerrada'],
                [ta, 'abierta'],
              ],
              col,
              es,
            ]
          : [r1, pj, pa, 'abierta', col, es];
      if (Array.isArray(hoja[3])) onda = [[ta, r1, pj, 2]];
    } else if (junta && (tipo === 'caida' || tipo === 'quemada') && pa < 3 && R() < 0.5) hoja = [r1, pj, pa, 'rota', 'marron'];
  }
  let z,
    zt = 2,
    zdy = 0;
  const zq = sem % 4 === 3;
  if (zq) {
    const L = [];
    for (let i = r0 + 1; i < rf; i++)
      for (let j = c0 + 1; j < c1; j++)
        if (piso(i, j) && !it.some((q) => q[1] === i && q[2] === j) && !me.some((q) => q[0] === i && q[1] === j)) L.push([i, j]);
    if (L.length) {
      const pr = L.filter(([i, j]) => i === r0 + 1 && M[r0][j] === '#' && !par.some((o) => o[2] === j));
      zt = Math.floor(sem / 4) % 3;
      if (zt === 0 && !pr.length) zt = 1 + ((sem >> 4) % 2);
      const [i, j] = una(zt === 0 ? pr : L);
      zdy = zt === 0 ? -14 : 0;
      z = [
        [0, i, j, 'duerme'],
        [1e7, i, j, 'duerme'],
      ];
    }
  }
  const bal = [];
  if (t.cuarto) for (let i = r0 + 1; i < r1; i++) for (let j = c0 + 1; j < c1; j++) if (esb(j) && M[i][j] === '.') bal.push([i, j]);
  return {
    m: mat,
    s: una(t.s),
    it,
    zt,
    zdy,
    pu: hoja,
    onda,
    g: t.g,
    pl: M.map((f) => f.join('')),
    alf,
    bal,
    rota: t.rota,
    c: [...C, ...F],
    luz,
    humo,
    par,
    sue,
    tabl,
    velas: velas.length ? velas : 0,
    yo,
    z,
    oy: h > 5 ? 9 : 4,
    zk: Math.floor(sem / 4) % 3,
    den: C.length,
    faltan: t.fijo.length - pu.length,
    pasos: me.length,
    ok: llega() !== null,
  };
}
export { inventa };
