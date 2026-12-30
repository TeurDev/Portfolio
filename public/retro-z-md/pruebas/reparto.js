// Reparte cosas en un trozo de mapa segun una receta: [pieza o grupo de piezas, cuantas]. ZARZA y CERCA ocupan varias casillas.
const ANCHAS = /^(coche|bus|volcado|caido|quita|tendedero|barrera)/,
  ALTAS = /^(arbol|seco|espanta|senal|semaforo|tendedero|coche|bus)/;
/* m: el trozo, con # donde no se puede poner nada */
function reparte(receta, m, sem) {
  const W = m[0].length,
    H = m.length;
  let s = sem;
  const R = () => (s = (s * 16807) % 2147483647) / 2147483647,
    L = [],
    oc = new Map(),
    k = (i, j) => i * 99 + j;
  m.forEach((f, i) =>
    f.forEach((c, j) => {
      if (c !== '.') oc.set(k(i, j), 1);
    }),
  );
  const li = (i, j) => i >= 0 && j >= 0 && i < H && j < W && !oc.has(k(i, j)),
    aire = (P, d = 1) =>
      P.every(([i, j]) => {
        for (let a = -d; a <= d; a++)
          for (let b = -d; b <= d; b++) if (!P.some((q) => q[0] === i + a && q[1] === j + b) && oc.get(k(i + a, j + b)) === 2) return false;
        return li(i, j);
      });
  const muro = (P) => P.some(([i, j]) => [-1, 0, 1].some((a) => [-1, 0, 1].some((b) => '#Vv'.includes(m[i + a]?.[j + b] ?? '.'))));
  // el mejor de varios sitios: el mas lejos de lo que ya hay, y sobre todo de sus iguales
  const busca = (forma, yo, d) => {
    let mj = null,
      pt = -1;
    for (let q = 0; q < 60; q++) {
      const i = Math.floor(R() * H),
        j = Math.floor(R() * W),
        P = forma.map(([a, b]) => [i + a, j + b]);
      if (!aire(P, d) && !(d && q > 45 && aire(P, 0))) continue;
      if ((P.length > 1 || ALTAS.test(yo) || /^mata|tocon|calab/.test(yo)) && muro(P)) continue;
      let c = 9;
      for (const o of L) {
        const e = Math.hypot(o.i - i, o.j - j);
        c = Math.min(c, o.g === yo ? e / 1.8 : e);
      }
      c += R() * 1.5;
      if (c > pt) {
        pt = c;
        mj = P;
      }
    }
    return mj;
  };
  const pon = (P, g, o) => {
    for (const [i, j] of P) oc.set(k(i, j), 2);
    L.push({ i: P[0][0], j: P[0][1], P, g, ...o });
  };
  const FORM = [
    [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ],
    [
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 1],
      [1, 2],
    ],
    [
      [0, 0],
      [1, 0],
      [1, 1],
      [2, 0],
      [2, 1],
    ],
    [
      [0, 0],
      [0, 1],
      [0, 2],
    ],
    [
      [0, 0],
      [0, 1],
      [1, 1],
    ],
    [
      [0, 0],
      [0, 1],
    ],
  ];
  const orden = [...receta].sort(
    (a, b) =>
      (/^[A-Z]+$/.test(b[0]) ? 2 : ANCHAS.test([].concat(b[0])[0]) ? 1 : 0) -
      (/^[A-Z]+$/.test(a[0]) ? 2 : ANCHAS.test([].concat(a[0])[0]) ? 1 : 0),
  );
  for (const [q, n] of orden)
    for (let u = 0; u < n; u++) {
      if (/^[A-Z]+$/.test(q)) {
        const f =
          q === 'CERCA'
            ? u % 2
              ? [
                  [0, 0],
                  [0, 1],
                  [0, 2],
                ]
              : [
                  [0, 0],
                  [0, 1],
                  [0, 2],
                  [0, 3],
                  [0, 4],
                ]
            : q === 'CHARCO'
              ? FORM[u % 2 ? 0 : 1]
              : q === 'ZARZA'
                ? FORM[[4, 3, 5, 4, 5][u % 5]]
                : FORM[Math.floor(R() * (q === 'JUNCO' ? 6 : 4)) % 6];
        const P = busca(f, q, 1);
        if (P) pon(P, q, { tipo: q, sem: R() });
        continue;
      }
      const e = Array.isArray(q) ? q[(u + Math.floor(R() * 2)) % q.length] : q,
        P = busca(
          ANCHAS.test(e)
            ? [
                [0, 0],
                [0, 1],
              ]
            : [[0, 0]],
          [].concat(q)[0],
          ALTAS.test(e) || /^p_/.test(e) ? 1 : u % 3 ? 1 : 0,
        );
      if (P) pon(P, [].concat(q)[0], { tipo: e, sem: R() });
    }
  return L;
}

export { reparte };
