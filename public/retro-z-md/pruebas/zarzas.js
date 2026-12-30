import { lienzo, p } from './base.js';
// La zarza ya no es una pieza suelta: es una mata continua que crece hacia dentro desde el borde.
// Cada fila de casillas se pinta de una vez, con el mismo dibujo dentro y fuera de la zona de juego.
const azE = (a, b = 0) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
/* tono segun lo hondo que esta: 0 al borde del claro, 3 al fondo. sombra, media, luz, pincho, mora, cuerpo */
const TZ = [
  ['#4e3019', '#7a5530', '#a47743', '#d6c27a', '#6d2f45', '#393d1b', '#4d4c1f', '#6b6a2c'],
  ['#432b18', '#66482a', '#866238', '#b3a268', '#592a3a', '#303417', '#41401b', '#565624'],
  ['#332213', '#4b3520', '#5c4428', '#7c7048', '#40202a', '#20240f', '#2d2d14', '#3d3e1b'],
  ['#26190e', '#352616', '#40301c', '#50492f', '#2c171d', '#181b0c', '#20210f', '#2a2b14'],
];
function espesura(W, H, es, FU = 5, tono) {
  const K = '#12150a',
    M = FU * 16,
    filas = [];
  const libre = (i, j) => !es(i, j);
  const hondo = (i, j) => {
    if (typeof tono === 'function') return tono(i, j);
    if (tono !== undefined) return tono;
    let d = 9;
    for (let a = -4; a <= 4; a++)
      for (let b = -4; b <= 4; b++) if (libre(i + a, j + b)) d = Math.min(d, Math.max(Math.abs(a), Math.abs(b)));
    return Math.min(3, d - 1);
  };
  for (let i = -FU + 1; i < H + FU; i++) {
    const c = lienzo((W + 2) * 16 + M * 2, 64),
      g = c.getContext('2d');
    g.translate(M, 48); // y = 0 es el pie de la fila
    let hay = 0;
    const cania = (x0, x1, h, T, s, torc = 0) => {
      // una rama en arco: contorno, cuerpo de 3 px, luz arriba y pinchos gordos hacia fuera
      const n = Math.max(8, Math.round((Math.abs(x1 - x0) + h) * 1.3)),
        P = [];
      for (let k = 0; k <= n; k++) {
        const t = k / n;
        P.push([Math.round(x0 + (x1 - x0) * t + Math.sin(t * Math.PI) * torc), Math.round(-3 - h * Math.pow(Math.sin(t * Math.PI), 0.75))]);
      }
      for (const [x, y] of P) p(g, K, x - 1, y - 1, 5, 5);
      for (const [x, y] of P) p(g, T[0], x, y, 3, 3);
      for (const [x, y] of P) p(g, T[1], x, y, 2, 2);
      P.forEach(([x, y], k) => {
        if (k > n * 0.2 && k < n * 0.62) p(g, T[2], x, y, 2, 1);
      });
      for (let k = 5 + (s % 3); k < n - 3; k += 9) {
        const [x, y] = P[k],
          t = k / n,
          dx = t < 0.32 ? -2 : t > 0.68 ? 3 : 0;
        if (dx) {
          p(g, K, x + dx - 1, y - 1, 4, 3);
          p(g, T[3], x + dx, y, 2, 1);
        } else {
          p(g, K, x, y - 4, 3, 4);
          p(g, T[3], x + 1, y - 3, 1, 3);
        }
      }
    };
    for (let j = -FU + 1; j < W + FU; j++) {
      if (!es(i, j)) continue;
      hay = 1;
      const x = (j + 1) * 16,
        T = TZ[hondo(i, j)],
        iz = es(i, j - 1),
        de = es(i, j + 1),
        ab = es(i + 1, j);
      // el cuerpo: una masa oscura y seguida, sin lineas entre casillas
      for (let q = 0; q < 16; q++) {
        const e = Math.min(iz ? 9 : q, de ? 9 : 15 - q);
        if (e < 1) continue;
        const al = Math.round((e < 5 ? 2 + e * 1.1 : 7) + azE(Math.floor((x + q) / 4), i) * 3);
        p(g, es(i - 1, j) ? T[5] : K, x + q, -al - 1, 1, al + 1);
        if (!ab) p(g, K, x + q, e < 3 ? -1 : 0, 1, 1);
        p(g, T[5], x + q, -al, 1, al - (e < 3 ? 1 : 0));
      }
      // hojas a cuadros, como las de los arbustos
      for (let k = 0; k < 3; k++) {
        const a = x + 1 + Math.floor(azE(j * 5 + k, i) * 11),
          v = -3 - Math.floor(azE(j, i * 7 + k) * 5);
        p(g, T[k ? 6 : 7], a, v, 4 - (k & 1), 2);
      }
      if (azE(j * 3, i * 5) < 0.2)
        for (const [a, v] of [
          [4, -6],
          [10, -4],
        ])
          p(g, T[4], x + a, v, 2, 2);
      if (!ab)
        for (let q = 1; q < 15; q += 5) {
          p(g, T[6], x + q, -1, 3, 1);
        }
    }
    // los arcos van por encima de todas las casillas y las cosen entre si
    for (let j = -FU + 1; j < W + FU; j++) {
      if (!es(i, j)) continue;
      const x = (j + 1) * 16,
        T = TZ[hondo(i, j)],
        iz = es(i, j - 1),
        de = es(i, j + 1),
        r = azE(j * 7, i * 3),
        s = Math.floor(r * 9);
      const d = hondo(i, j),
        largo = de && es(i, j + 2) ? 34 : 20;
      // arcos grandes y separados; los cabos solo donde acaba la mata
      if (de && azE(j * 3 + 1, i * 13) < (d ? 0.4 : 0.95))
        cania(x + 1 + (s % 6), x + largo + (s % 9), 13 + Math.floor(azE(i, j * 5) * 9), T, s, (r - 0.5) * 14);
      if (!iz) cania(x + 13, x - 2 - (s % 5), 8 + (s % 7), T, s + 1, -4);
      if (!de) cania(x + 2, x + 15 + (s % 5), 8 + ((s * 3) % 8), T, s + 2, 4);
      // de vez en cuando, un tallo suelto que se tuerce arriba
      if (r > 0.84) {
        const h = 18 + (s % 5),
          u = s % 2 ? 1 : -1,
          X = (q) => x + 6 + u * Math.floor((q * q) / 60);
        for (let q = 0; q < h; q++) p(g, K, X(q) - 1, -8 - q, 5, 3);
        for (let q = 0; q < h; q++) {
          p(g, T[0], X(q), -7 - q, 3, 1);
          p(g, T[1], X(q), -7 - q, 2, 1);
        }
        for (const q of [6, 13]) {
          p(g, K, X(q) - 3 * u, -8 - q, 4, 3);
          p(g, T[3], X(q) - 2 * u, -7 - q, 2, 1);
        }
        p(g, T[3], X(h) + u, -8 - h, 2, 2);
      }
    }
    // matojos bajos delante: tapan el pie de las ramas y las plantan en el suelo
    for (let j = -FU + 1; j < W + FU; j++) {
      if (!es(i, j) || es(i + 1, j)) continue;
      const x = (j + 1) * 16,
        T = TZ[hondo(i, j)],
        r = Math.floor(azE(j * 9, i * 4) * 4);
      // bolas de hojas de distinto tamaño, pegadas unas a otras: primero todos los contornos, luego el relleno
      const L = [
        [1 + (r % 2), 4, 3 + (r & 1)],
        [7, 5, 4 + (r > 1 ? 1 : 0)],
        [13 + (r % 2), 4, 3 + (r % 3 ? 0 : 2)],
      ].filter((_, k) => k === 1 || azE(j * 13 + k, i * 3) > 0.25);
      const bola = (c, X, an, al, m) => {
        for (let v = 0; v <= al + m; v++) {
          const e = Math.round((an + m) * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, v - 0.5) / (al + m + 0.4), 2))));
          if (e) p(g, c, X - e, -v, e * 2, 1);
        }
      };
      for (const [a, an, al] of L) bola(K, x + a, an, al, 1);
      for (const [a, an, al] of L) {
        bola(T[7], x + a, an, al, 0);
      }
      for (const [a, an, al] of L) {
        p(g, '#93903f', x + a - 2, -al + 1, 2, 1);
        p(g, T[6], x + a + 1, -al + 2, 2, 1);
      }
      for (const [a, an] of L) p(g, T[6], x + a - an + 1, 0, an * 2 - 2, 1);
    }
    if (hay) filas.push([i, c, -M, (i + 2) * 16 - 48]);
  }
  // suelo: tierra pisada y pinchos caidos alrededor de la mata, para que nazca del suelo
  const s = lienzo((W + 2) * 16 + M * 2, (H + 2) * 16 + M * 2),
    g = s.getContext('2d');
  g.translate(M, M);
  for (let y = -M; y < (H + 2) * 16 + M; y += 2)
    for (let x = -M; x < (W + 2) * 16 + M; x += 2) {
      let d = 99;
      const ci = Math.floor(y / 16) - 1,
        cj = Math.floor(x / 16) - 1;
      for (let a = -1; a <= 1; a++)
        for (let b = -1; b <= 1; b++)
          if (es(ci + a, cj + b)) {
            const X = (cj + b + 1) * 16,
              Y = (ci + a + 1) * 16,
              dx = Math.max(X - x, 0, x - X - 15),
              dy = Math.max(Y - y, 0, y - Y - 15);
            d = Math.min(d, Math.hypot(dx, dy));
          }
      if (d > 7) continue;
      const z = azE(Math.floor(x / 4), Math.floor(y / 4)) * 5;
      if (d + z < 4) p(g, '#1f2a1066', x, y, 2, 2);
      else if (d + z < 7) p(g, '#1f2a1038', x, y, 2, 2);
    }
  return { filas, suelo: s, sx: -M, sy: -M };
}

export { espesura };
