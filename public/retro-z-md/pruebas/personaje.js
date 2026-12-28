// El personaje: su ficha de colores, la ropa puesta y las animaciones de recoger y talar.
import { G0, G1, K, M1, M2, M3, O0, O1, O2, O3, PI, R1, S, cosa, filas, lienzo, mano, mez, p, pon, rs, tope } from './base.js';
import { CAT, cualM } from './materiales.js';

/* Recoger. ct: milisegundos desde que empieza (dura 1150). El ruido suena al terminar */
const muneco = (Z, g, pose, x, y, F, ax = 1, ay = 1, giro = 0) => {
  g.save();
  g.translate(Math.round(x), Math.round(y));
  g.rotate(giro);
  g.scale(F * ax, ay);
  g.drawImage(Z.elYo(pose), -9, -17);
  g.restore();
};
const lena = (g, x, y) => {
  g.drawImage(cosa(cualM(mano.que, 0, mano.var)), Math.round(x) - 16, Math.round(y) - 35);
};
const polvo = (g, x, y, q, n = 6) => {
  if (q <= 0 || q >= 1) return;
  for (let i = 0; i < n; i++) {
    const a = ((i / (n - 1)) * 2 - 1) * (6 + q * 11),
      r = q < 0.5 ? 3 : 2;
    p(g, i % 2 ? '#d9cfa0' : '#a59a6c', x + a, y - S((i + 1) * 1.7) * 2 - q * 5, r, r);
  }
};
const media = (g, x, y, k) => {
  p(g, K, x - 3, y - 3, 7, 6);
  rs(g, M3, [[x - 2, y - 2, 5, 4]]);
  rs(g, M2, [[x - 2, y - 2, 5, 3]]);
  rs(g, M1, [[x - 2, y - 2, 5, 1]]);
  rs(g, '#ffd08a', [[k ? x - 2 : x + 1, y - 2, 2, 4]]);
};
const tonos = () => {
  const f = fichaDe();
  return [f.mano, f.manga, f.sombra];
};
const lomo = {};
const deEspaldas = (Z, pose) =>
  (lomo[Z.actual() + pose] ??= (() => {
    const o = Z.elYo(pose),
      c = lienzo(18, 18),
      g = c.getContext('2d');
    g.drawImage(o, 0, 0, 18, 18);
    const px = (x, y) => {
        const [r, v, b] = g.getImageData(x, y, 1, 1).data;
        return `rgb(${r},${v},${b})`;
      },
      a = px(9, 1),
      b = px(5, 5);
    p(g, a, 5, 4, 8, 4);
    p(g, b, 5, 7, 8, 1);
    p(g, b, 4, 4, 1, 4);
    p(g, b, 13, 4, 1, 4);
    rs(g, K, [[5, 8, 8, 6]]);
    rs(g, M2, [[6, 9, 6, 4]]);
    rs(g, M1, [[6, 9, 6, 1]]);
    rs(g, '#ffd08a', [[8, 11, 2, 1]]);
    if (puesto.traje) espalda(g, puesto.traje.bolsa);
    return c;
  })());
const deLomo = (Z, g, pose, x, y, F, ax = 1, ay = 1) => {
  g.save();
  g.translate(Math.round(x), Math.round(y));
  g.scale(F * ax, ay);
  g.drawImage(deEspaldas(Z, pose), -9, -17);
  g.restore();
};
const virutas = (g, X, Y, ct, n = 7, alto = 9) => {
  for (let i = 0; i < n; i++) {
    const e = (ct / 380 + i * 0.29) % 1,
      l = i % 2 ? 1 : -1;
    p(g, i % 3 ? '#a8a44a' : M2, X + l * (4 + e * 13), Y - 4 - S(e * PI) * (alto + i) + e * 4, 2, i % 3 ? 1 : 2);
  }
};
const recoge = {
  8(Z, g, X, Y, ct, F, t) {
    // de espaldas: hurga agachado, se gira y lo ensena
    if (ct < 950) {
      const b = tope(ct / 140),
        f = Math.floor(ct / 95),
        quieto = ct > 780,
        z = quieto ? 0 : f % 2 ? 1 : -1;
      if (!quieto && ct > 140) virutas(g, X, Y - 3, ct, 7, 13);
      const [mano, manga] = tonos(Z);
      deLomo(Z, g, 'base', X + z, Y, F, 1 + 0.06 * b, 1 - 0.16 * b);
      if (!quieto)
        for (const l of [-1, 1]) {
          const u = l * z > 0 ? 2 : 0;
          p(g, K, X + l * 8 - 2 + z, Y - 6 - u, 5, 5);
          p(g, mano, X + l * 8 - 1 + z, Y - 5 - u, 3, 3);
          p(g, manga, X + l * 8 - (l > 0 ? 1 : -1) + z, Y - 5 - u, 1, 3);
        }
      return;
    }
    const q = tope((ct - 950) / 160),
      s = S(q * PI) * 3;
    muneco(Z, g, 'manos1', X, Y - s, F, q < 0.5 ? 0.7 : 1, 1);
    lena(g, X, Y - 6 - s);
    if (q >= 1 && ct < 1350) polvo(g, X, Y, tope((ct - 1110) / 240), 5);
  },
  9(Z, g, X, Y, ct, F, t, cuadro) {
    muneco(Z, g, ct < 1150 ? 'baja' : 'manos2', X + (ct < 1000 ? (Math.floor(ct / 95) % 2 ? 1 : 0) : 0), Y, F, 1, ct < 1150 ? 0.88 : 1);
    if (ct < 1000) virutas(g, X, Y, ct, 4, 6);
    else if (ct > 1150) lena(g, X, Y - 5);
    cuadro.push(ct);
  },
  10(Z, g, X, Y, ct, F, t) {
    // de cabeza: se mete en el monton, patalea y sale con ella
    const monton = (h) => {
      filas(
        g,
        K,
        X,
        Y - h,
        Array.from({ length: h + 2 }, (_, i) => 7 + Math.min(5, i + 1)),
      );
      filas(
        g,
        O2,
        X,
        Y - h + 1,
        Array.from({ length: h }, (_, i) => 6 + Math.min(5, i + 1)),
      );
      rs(g, O1, [
        [X - 7, Y - h + 2, 4, 1],
        [X + 2, Y - h + 1, 4, 1],
      ]);
      rs(g, O3, [[X - 3, Y - 1, 6, 1]]);
    };
    if (ct < 200) {
      const q = ct / 200;
      monton(6 * q);
      muneco(Z, g, 'manos1', X, Y - S(q * PI) * 12 - 3, F, 1, 1, q * PI * F);
      return;
    }
    if (ct < 950) {
      const f = Math.floor(ct / 80),
        z = ct > 760 ? 0 : f % 2 ? 0.16 : -0.16;
      g.save();
      g.translate(X, Y - 5);
      g.rotate(z);
      g.scale(F, -1);
      g.drawImage(Z.elYo(ct > 760 ? 'base' : f % 2 ? 'paso1' : 'paso2'), 0, 8, 18, 10, -9, 0, 18, 10);
      g.restore();
      monton(7);
      if (ct < 760) virutas(g, X, Y - 3, ct, 7, 7);
      return;
    }
    const q = tope((ct - 950) / 260),
      s = S(q * PI) * 13;
    if (q < 1) monton(6 * (1 - q));
    muneco(Z, g, q < 1 ? 'manos1' : 'ojos', X, Y - s, F, 1, 1, (1 - q) * PI * F);
    if (q > 0.45) lena(g, X, Y - 5 - s);
    polvo(g, X, Y, tope((ct - 1200) / 250), 7);
    if (q >= 1) {
      p(g, O1, X - 4, Y - 18, 4, 1);
      p(g, O0, X + 1, Y - 17, 3, 1);
    }
  },
  11(Z, g, X, Y, ct, F, t) {
    // a la mochila: aparta hojas, la mira por los dos lados y se la guarda detras
    const [mano, manga] = tonos(Z),
      m = (x, y) => {
        p(g, K, x - 2, y - 2, 5, 5);
        p(g, mano, x - 1, y - 1, 3, 3);
      };
    if (ct < 520) {
      const f = Math.floor(ct / 130),
        q = (ct % 130) / 130,
        l = f % 2 ? 1 : -1;
      lena(g, X + 3 * F, Y - 1);
      muneco(Z, g, 'baja', X - 2 * F, Y - 1, F, 1.05, 0.86);
      m(X + l * (2 + q * 9), Y - 4);
      m(X - l * 4, Y - 5);
      for (let i = 0; i < 4; i++) p(g, i % 2 ? '#a8a44a' : O0, X + l * (4 + q * 15 + i * 2), Y - 3 - S(q * PI) * (5 + i * 2), 3, 1);
      return;
    }
    if (ct < 1080) {
      const q = tope((ct - 520) / 130),
        gi = Math.floor((ct - 650) / 215) % 2 && ct > 650;
      muneco(Z, g, 'base', X, Y, F);
      const y = mez(Y - 2, Y - 7, q);
      if (gi) {
        p(g, K, X - 3, y - 6, 6, 12);
        rs(g, M2, [[X - 2, y - 5, 4, 10]]);
        p(g, M1, X - 2, y - 5, 1, 10);
        p(g, '#ffd08a', X - 2, y - 5, 4, 3);
      } else lena(g, X, y);
      m(X - (gi ? 4 : 6), y + 2);
      m(X + (gi ? 4 : 6), y + 2);
      return;
    }
    const q = tope((ct - 1080) / 240);
    deLomo(Z, g, 'base', X, Y - (q >= 1 && ct < 1400 ? 0 : 0), F, q >= 1 && ct < 1410 ? 1.08 : 1, q >= 1 && ct < 1410 ? 0.92 : 1);
    const y = Y - 9 - S(q * PI) * 15 - (1 - q) * 3;
    if (q < 0.92) lena(g, X + (1 - q) * 8 * F, y);
    else {
      p(g, K, X - 3, Y - 12, 7, 4);
      p(g, M2, X - 2, Y - 11, 5, 3);
      p(g, '#ffd08a', X - 2, Y - 11, 5, 1);
    }
  },
  7(Z, g, X, Y, ct, F, t) {
    // rebusca entre las hojas con las dos manos, lo encuentra y lo saca
    const [mano, manga] = tonos(Z),
      monton = (h, d) => {
        filas(
          g,
          K,
          X,
          Y - h,
          Array.from({ length: h + 2 }, (_, i) => 6 + Math.min(4, i + 1) + d),
        );
        filas(
          g,
          '#6d5530',
          X,
          Y - h + 1,
          Array.from({ length: h }, (_, i) => 5 + Math.min(4, i + 1) + d),
        );
        rs(g, O1, [
          [X - 6, Y - h + 2, 3, 1],
          [X + 2, Y - h + 1, 3, 1],
        ]);
        rs(g, O2, [
          [X - 2, Y - 1, 4, 1],
          [X + 5, Y - 1, 3, 1],
        ]);
      },
      m = (x, y) => {
        p(g, K, x - 2, y - 2, 5, 5);
        p(g, mano, x - 1, y - 1, 3, 3);
      };
    if (ct < 1000) {
      const b = tope(ct / 160),
        f = Math.floor(ct / 85),
        h = ct > 850,
        z = h ? 0 : f % 2 ? 1 : -1;
      muneco(Z, g, h ? 'ojos' : f % 6 < 3 ? 'baja' : 'base', X + (h ? 0 : z), Y - 2, F, 1 + 0.06 * b, 1 - 0.14 * b);
      monton(4, h ? 1 : f % 2);
      if (ct > 160) {
        m(X - 4 - (z > 0 ? 2 : 0), Y - 4 + (z > 0 ? 2 : -1));
        m(X + 4 + (z < 0 ? 2 : 0), Y - 4 + (z < 0 ? 2 : -1));
        if (!h)
          for (let i = 0; i < 6; i++) {
            const e = (ct / 340 + i * 0.29) % 1,
              l = i % 2 ? 1 : -1;
            p(g, i % 3 ? O1 : '#7a5530', X + l * (4 + e * 12), Y - 5 - S(e * PI) * (8 + i) + e * 4, 2, i % 3 ? 1 : 2);
          }
      }
      return;
    }
    const q = tope((ct - 1000) / 180),
      e = 1 - (1 - q) ** 2,
      bote = q >= 1 ? S(tope((ct - 1180) / 160) * PI) * 1.5 : 0,
      oy = Math.round(mez(Y - 4, Y - 21, e) + bote);
    monton(3, 1);
    muneco(Z, g, q < 1 ? 'ojos' : 'base', X, Y - 2 - S(q * PI) * 2, F, 1 - 0.04 * S(q * PI), 1 + 0.08 * S(q * PI));
    for (const l of [-1, 1]) {
      const x = X + l * 5;
      p(g, K, x - 2, oy + 3, 4, Math.max(3, Y - 8 - oy));
      p(g, manga, x - 1, oy + 4, 2, Math.max(1, Y - 10 - oy));
    }
    lena(g, X, oy);
    for (const l of [-1, 1]) {
      p(g, K, X + l * 5 - 2, oy + 1, 4, 4);
      p(g, mano, X + l * 5 - 1, oy + 2, 2, 2);
    }
    if (q >= 1)
      for (const [a, b] of [
        [-11, -2],
        [11, -3],
        [0, -9],
      ]) {
        const f = Math.floor(t / 110) % 2;
        rs(g, '#fff3a0', [
          [X + a, oy + b, 1, 1 + f],
          [X + a - f, oy + b + f, 1 + f * 2, 1],
        ]);
      }
  },
  sacude(Z, g, X, Y, ct, F, t) {
    // tela: la sacude dos veces y la dobla
    const [mano] = tonos(Z),
      m = (x, y) => {
        p(g, K, x - 1, y - 1, 4, 4);
        p(g, mano, x, y, 2, 2);
      };
    if (ct < 680) {
      const o = S((ct / 340) * PI * 2),
        alza = Math.round(-o * 4),
        y = Y - 13 + alza;
      muneco(Z, g, 'manos1', X, Y, F, 1, 1 + o * 0.04);
      for (let i = 0; i < 16; i++) {
        const d = Math.round(S(i / 3 - ct / 60) * 1.4),
          h = 12 + Math.round(o * 2);
        p(g, K, X - 9 + i, y + d - 1, 3, h + 2);
      }
      for (let i = 0; i < 16; i++) {
        const d = Math.round(S(i / 3 - ct / 60) * 1.4),
          h = 12 + Math.round(o * 2);
        p(g, i % 5 < 2 ? '#d0695c' : '#a9443a', X - 8 + i, y + d, 1, h);
        p(g, '#eddcae', X - 8 + i, y + d + h - 3, 1, 2);
      }
      m(X - 10, y);
      m(X + 7, y);
      for (let i = 0; i < 5; i++) {
        const e = (ct / 340 + i * 0.2) % 1;
        p(g, '#d9cfa0', X + (i - 2) * 6, Y - 6 + e * 8, 1, 1);
      }
      return;
    }
    const q = tope((ct - 680) / 140),
      b = S(q * PI) * 3;
    muneco(Z, g, q < 1 ? 'manos2' : 'ojos', X, Y - b, F, 1, q < 1 ? 0.92 : 1);
    lena(g, X, Y - 6 - b);
  },
  tiron(Z, g, X, Y, ct, F) {
    // el tiron: dos intentos, sale de golpe y se cae de culo
    const s = ct < 260 ? tramo2(ct, 0, 260) : ct < 520 ? tramo2(ct, 260, 520) : 0,
      tira = S(s * PI);
    if (ct < 700) {
      const q = ct < 520 ? tira : 1 + tope((ct - 520) / 180) * 0.5;
      lena(g, X + 7 * F - q * 2 * F, Y - 2 - q * 2);
      muneco(Z, g, 'manos2', X - 3 * F - q * 2 * F, Y, F, 1, 1 - 0.06 * q, -0.22 * q * F);
      polvo(g, X + 8 * F, Y, (ct % 260) / 260, 4);
      return;
    }
    const q = tope((ct - 700) / 200),
      sube = S(q * PI) * 7;
    muneco(
      Z,
      g,
      q < 1 ? 'susto1' : 'ojos',
      X - (3 + q * 3) * F,
      Y - sube + (q >= 1 ? 2 : 0),
      F,
      q >= 1 ? 1.12 : 1,
      q >= 1 ? 0.84 : 1.05,
      q < 1 ? -0.35 * F : 0,
    );
    lena(g, X - (4 - q * 1) * F, Y - 16 - S(tope((ct - 700) / 330) * PI) * 13 + tope((ct - 860) / 170) * 7);
    polvo(g, X - 6 * F, Y, tope((ct - 900) / 250), 7);
  },
  hombro(Z, g, X, Y, ct, F) {
    // al hombro: se agacha, coge aire y se la echa encima
    if (ct < 380) {
      const q = tope(ct / 200);
      lena(g, X + 6 * F, Y - 2);
      muneco(Z, g, 'manos2', X, Y, F, 1 + 0.1 * q, 1 - 0.16 * q);
      return;
    }
    const q = tope((ct - 380) / 260),
      e = 1 - (1 - q) ** 2,
      cae = ct > 640 && ct < 780;
    muneco(Z, g, q < 1 ? 'gorro2' : cae ? 'ojos' : 'gorro1', X, Y, F, cae ? 1.1 : 1 - 0.05 * S(q * PI), cae ? 0.86 : 1 + 0.12 * S(q * PI));
    g.save();
    g.translate(Math.round(mez(X + 6 * F, X + 5 * F, e)), Math.round(mez(Y - 3, Y - 10 + (cae ? 2 : 0), e) - S(q * PI) * 10));
    g.rotate((mez(0, -0.35, e) - S(q * PI) * 0.8) * F);
    lena(g, 0, 0);
    g.restore();
    polvo(g, X, Y, tope((ct - 640) / 300), 6);
  },
  6(Z, g, X, Y, ct, F) {
    // el pisoton: salta encima, la parte y caza los trozos
    if (ct < 520) {
      const c = tope(ct / 150),
        q = tope((ct - 150) / 370),
        sube = S(Math.min(1, q) * PI) * 15;
      lena(g, X + 2 * F, Y - 2);
      muneco(Z, g, q > 0 ? 'manos1' : 'baja', X, Y - 4 * tope(q * 3) - sube, F, q ? 0.94 : 1 + 0.1 * c, q ? 1.08 : 1 - 0.15 * c);
      return;
    }
    const q = tope((ct - 520) / 420),
      a = S(q * PI) * 16,
      golpe = ct < 640;
    muneco(Z, g, golpe ? 'ojos' : q < 1 ? 'manos1' : 'manos2', X, Y, F, golpe ? 1.2 : 1, golpe ? 0.76 : 1);
    if (q < 1) {
      media(g, Math.round(X + mez(-5, -11, S(q * PI)) * (1 - q * 0.4)), Math.round(Y - 3 - a - q * 5), 0);
      media(g, Math.round(X + mez(6, 12, S(q * PI)) * (1 - q * 0.4)), Math.round(Y - 3 - a - q * 5), 1);
    } else {
      media(g, X - 3, Y - 8, 0);
      media(g, X + 4, Y - 8, 1);
    }
    polvo(g, X, Y, tope((ct - 520) / 300), 8);
  },
};
const tramo2 = (t, a, b) => tope((t - a) / (b - a));
/* Rebuscar: las dos manos en el monton, con los trozos de su color */
const BUSCA = 900;
const SUELTO = 620;
const FIN_ = { piedra: 'hombro', acero: 'hombro', goma: 'hombro', gasolina: 'hombro', chatarra: 'tiron', cable: 'tiron', tela: 'sacude' };
const DURF = { tiron: 1150, hombro: 1150, sacude: 1000 };
const monto = (g, X, Y, C, h, d) => {
  filas(
    g,
    K,
    X,
    Y - h,
    Array.from({ length: h + 2 }, (_, i) => 7 + Math.min(4, i + 1) + d),
  );
  filas(
    g,
    C[0],
    X,
    Y - h + 1,
    Array.from({ length: h }, (_, i) => 6 + Math.min(4, i + 1) + d),
  );
  rs(g, C[1], [
    [X - 6, Y - h + 2, 4, 1],
    [X + 2, Y - h + 1, 3, 1],
  ]);
  rs(g, C[3], [
    [X - 2, Y - 1, 3, 1],
    [X + 5, Y - 2, 2, 1],
  ]);
  rs(g, C[2], [[X - 8, Y, 16, 1]]);
};
const mano_ = (g, c, x, y) => {
  p(g, K, x - 2, y - 2, 5, 5);
  p(g, c, x - 1, y - 1, 3, 3);
};
function rebusca(Z, g, X, Y, ct, F, t, cat, k) {
  const C = CAT[cat].C,
    [mano, manga] = tonos(Z);
  if (ct < BUSCA) {
    const b = tope(ct / 160),
      f = Math.floor(ct / 85),
      h = ct > BUSCA - 130,
      z = h ? 0 : f % 2 ? 1 : -1;
    muneco(Z, g, h ? 'ojos' : f % 6 < 3 ? 'baja' : 'base', X + z, Y - 2, F, 1 + 0.06 * b, 1 - 0.14 * b);
    monto(g, X, Y, C, 5, h ? 1 : f % 2);
    if (ct > 160) {
      mano_(g, mano, X - 5 - (z > 0 ? 2 : 0), Y - 4 + (z > 0 ? 2 : -1));
      mano_(g, mano, X + 5 + (z < 0 ? 2 : 0), Y - 4 + (z < 0 ? 2 : -1));
      if (!h)
        for (let i = 0; i < 7; i++) {
          const e = (ct / 340 + i * 0.29) % 1,
            l = i % 2 ? 1 : -1;
          p(g, C[i % 4], X + l * (4 + e * 13), Y - 5 - S(e * PI) * (9 + i) + e * 4, 2, i % 3 ? 1 : 2);
        }
    }
    return;
  }
  const e0 = ct - BUSCA,
    a = FIN_[k];
  if (a) {
    pon(g, 'p_' + cat + 'v', X - 8, Y - 15);
    return recoge[a](Z, g, X, Y, e0, F, t);
  }
  const q = tope(e0 / 180),
    e = 1 - (1 - q) ** 2,
    oy = Math.round(mez(Y - 4, Y - 21, e) + (q >= 1 ? S(tope((e0 - 180) / 160) * PI) * 1.5 : 0));
  monto(g, X, Y, C, 3, 1);
  muneco(Z, g, q < 1 ? 'ojos' : 'base', X, Y - 2 - S(q * PI) * 2, F, 1, 1 + 0.08 * S(q * PI));
  for (const l of [-1, 1]) {
    const x = X + l * 5;
    p(g, K, x - 2, oy + 3, 4, Math.max(3, Y - 8 - oy));
    p(g, manga, x - 1, oy + 4, 2, Math.max(1, Y - 10 - oy));
  }
  lena(g, X, oy);
  for (const l of [-1, 1]) {
    p(g, K, X + l * 5 - 2, oy + 1, 4, 4);
    p(g, mano, X + l * 5 - 1, oy + 2, 2, 2);
  }
  if (q >= 1)
    for (const [a, b] of [
      [-11, -2],
      [11, -3],
      [0, -9],
    ]) {
      const f = Math.floor(t / 110) % 2;
      rs(g, '#fff3a0', [
        [X + a, oy + b, 1, 1 + f],
        [X + a - f, oy + b + f, 1 + f * 2, 1],
      ]);
    }
}
/* Coger algo suelto: se agacha, lo levanta y se lo guarda detras. Corto y sin ruido */
function coge1(Z, g, X, Y, ct, F) {
  const q1 = tope(ct / 150),
    q2 = tope((ct - 170) / 140),
    q3 = tope((ct - 340) / 220);
  if (ct < 170) {
    lena(g, X + 2 * F, Y - 2);
    muneco(Z, g, 'baja', X, Y, F, 1 + 0.08 * q1, 1 - 0.14 * q1);
    lena(g, X + 2 * F, Y - 1);
    return;
  }
  if (ct < 340) {
    muneco(Z, g, 'manos1', X, Y - S(q2 * PI) * 2, F);
    lena(g, X, mez(Y - 2, Y - 8, q2));
    return;
  }
  const x = mez(X, X - 8 * F, q3),
    y = mez(Y - 8, Y - 7, q3) - S(q3 * PI) * 11;
  if (q3 > 0.5) muneco(Z, g, q3 < 1 ? 'izq' : 'base', X, Y, F);
  if (q3 < 0.92) {
    const s = 1 - q3 * 0.45;
    g.save();
    g.translate(Math.round(x), Math.round(y));
    g.scale(s, s);
    lena(g, 0, 0);
    g.restore();
  }
  if (q3 <= 0.5) muneco(Z, g, 'manos2', X, Y, F);
  if (q3 >= 0.92)
    rs(g, '#c8f53c', [
      [X - 11 * F, Y - 12, 1, 3],
      [X - 12 * F, Y - 11, 3, 1],
    ]);
}
/* Ropa puesta: se cambian los colores del dibujo, asi encaja en todas las posturas */
const CAPU = [
  ['Lima', '#c8f53c', '#f6ffd0', '#8fb51f'],
  ['Roja', '#d4553f', '#ffd0c0', '#92302a'],
  ['Azul', '#5b9bd5', '#d6ecff', '#35628f'],
  ['Naranja', '#f0943c', '#ffe6bf', '#b05f1c'],
  ['Morada', '#a46bc9', '#ecd6ff', '#6d3f92'],
  ['Gris', '#a9b0a0', '#f0f3e6', '#6b7264'],
];
const puesto = { traje: null };
const otros = {};
const vestidos = {};
const hexa = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
const claveT = (t) =>
  t ? `|${t.color || 0}${t.botas ? 'b' : ''}${t.guantes ? 'g' : ''}${t.lluvia ? 'l' : ''}${t.gorra ? 'c' : ''}${t.bolsa || ''}` : '';
const conTraje = () => {
  const Z = window.ZMD;
  if (!Z || Z._traje) return;
  Z._traje = 1;
  const f0 = Z.elYo,
    a0 = Z.actual;
  let forz = '';
  const a = () => forz || a0(),
    f = (P) => {
      if (!forz) return f0(P);
      return (otros[forz + P] ??= (() => {
        let v = null;
        try {
          v = localStorage.getItem('zmd-personaje');
        } catch {}
        Z.elige(forz);
        const c = f0(P),
          d = lienzo(c.width, c.height);
        d.getContext('2d').drawImage(c, 0, 0);
        Z.elige(v || 'A');
        try {
          v === null ? localStorage.removeItem('zmd-personaje') : 0;
        } catch {}
        return d;
      })());
    };
  Z.pon = (k) => {
    forz = k === a0() ? '' : k;
  };
  Z.actual = () => a() + claveT(puesto.traje);
  Z.elYo = (P) => {
    if (!puesto.traje) return f(P);
    const q = a() + P + claveT(puesto.traje);
    return (vestidos[q] ??= viste(f(P), puesto.traje, P));
  };
};
/* De espaldas, la bolsa que lleves */
const espalda = (g, b) => {
  if (b >= 2) {
    rs(g, K, [[4, 7, 10, 8]]);
    rs(g, b === 2 ? '#7a5530' : b === 3 ? '#6b6a2c' : '#454a3e', [[5, 8, 8, 6]]);
    rs(g, b === 2 ? '#a47743' : b === 3 ? '#93903f' : '#5d6354', [[5, 8, 8, 2]]);
    rs(g, K, [[4, 5, 10, 3]]);
    rs(g, b === 3 ? '#5b82b8' : '#a9443a', [[5, 6, 8, 2]]);
    rs(g, '#ffd45a', [[8, 11, 2, 1]]);
  }
};
/* Hacha: tres golpes, salta en dos y deja una madera */
const TALA = 1750;
const hacha3 = (g, x, y, F, d) => {
  const X = (a, w) => (d > 0 ? x + a : x - a - w + 1);
  if (!F) {
    rs(g, K, [
      [X(-1, 3), y - 9, 3, 10],
      [X(-1, 7), y - 11, 7, 6],
    ]);
    rs(g, M1, [[X(0, 1), y - 8, 1, 9]]);
    rs(g, G1, [[X(1, 4), y - 10, 4, 4]]);
    rs(g, G0, [[X(4, 1), y - 10, 1, 4]]);
    rs(g, R1, [[X(-1, 2) + (d > 0 ? 1 : 0), y - 10, 1, 3]]);
  } else if (F === 1) {
    for (let i = 0; i < 6; i++) {
      rs(g, K, [[X(i - 1, 3), y - i - 1, 3, 3]]);
    }
    for (let i = 0; i < 6; i++) p(g, M1, X(i, 1), y - i);
    rs(g, K, [[X(4, 7), y - 8, 7, 7]]);
    rs(g, G1, [[X(5, 5), y - 7, 5, 5]]);
    rs(g, G0, [[X(9, 1), y - 6, 1, 4]]);
  } else {
    rs(g, K, [
      [X(-1, 10), y - 1, 10, 3],
      [X(5, 6), y - 1, 6, 8],
    ]);
    rs(g, M1, [[X(0, 7), y, 7, 1]]);
    rs(g, G1, [[X(6, 4), y, 4, 5]]);
    rs(g, G0, [[X(6, 4), y + 5, 4, 1]]);
    rs(g, R1, [[X(6, 4), y, 4, 1]]);
  }
};
function tala(Z, g, X, Y, e, t, o, dib) {
  const n = Math.floor(e / 430),
    c = e % 430,
    d = o[0] <= X ? 1 : -1,
    F = c < 200 ? 0 : c < 245 ? 1 : 2,
    roto = e > 1290 + 245,
    q = tope((e - 1535) / 215),
    A = [o[0] + d * 2, o[1]];
  const D = cosa(dib),
    im = F === 2 && c < 300 ? 1 : 0;
  if (!roto) g.drawImage(D, X - 24 + im, Y - 39 + im);
  else
    for (const l of [-1, 1]) {
      g.save();
      g.translate(X + l * (8 + q * 9), Y - 5 - S(q * PI) * 8);
      g.rotate(l * q * 0.5);
      g.globalAlpha = 1 - tope((q - 0.7) / 0.3);
      g.drawImage(D, l < 0 ? 0 : 24, 0, 24, 40, -12, -34, 24, 40);
      g.restore();
    }
  g.globalAlpha = 1;
  if (F === 2 && n < 4)
    for (let i = 0; i < 7; i++) {
      const u = (c - 245) / 185;
      if (u < 1)
        p(
          g,
          i % 3 ? '#c49560' : '#ffd08a',
          A[0] + d * 12 + (i - 3) * (2 + u * 5),
          A[1] - 6 - S(u * PI) * (6 + (i % 3) * 4) + u * 4,
          2,
          1 + (i % 2),
        );
    }
  muneco(Z, g, F === 2 ? 'manos1' : 'manos2', A[0], A[1], d, F === 2 ? 1.04 : 1, F === 2 ? 0.94 : F ? 1 : 1.03);
  hacha3(g, Math.round(A[0]) + d * 6, Math.round(A[1]) - (F === 2 ? 7 : F ? 10 : 11), F, d);
  if (roto) for (let i = 0; i < 6; i++) p(g, i % 2 ? '#d9cfa0' : '#a59a6c', X + (i - 2.5) * (4 + q * 7), Y - 3 - S(q * PI) * 5, 2, 2);
}
/* Ficha de cada personaje: sus colores. Las animaciones, la ropa y los brazos salen de aqui.
   Falta (paso 7): la espalda dibujada de B a H, que ahora se inventa desde la de frente, y donde va la gorra en cada uno */
const FICHA = {
  A: { manga: '#c8f53c', sombra: '#8fb51f', manos: ['#5a4030', '#4e3019'], piel: '#f2bd8d', pant: '#3f5a8a', zap: '#2a1d14' },
  B: { manga: '#efe6c6', sombra: '#c2b68c', manos: ['#f2bd8d'], piel: '#f2bd8d', pant: '#8a7a4a', zap: '#2a1d14' },
  C: { manga: '#f3ead0', sombra: '#c8bb94', manos: ['#f2bd8d'], piel: '#f2bd8d', pant: '#3f6fa8', zap: '#2a1d14' },
  D: { manga: '#f1f3e6', sombra: '#b4bba6', manos: ['#f2bd8d'], piel: '#f2bd8d', pant: '#46506a', zap: '#2a1d14' },
  E: { manga: '#4a5060', sombra: '#30343f', manos: ['#23262e'], piel: '#23262e', pant: '#2f3340', zap: '#2a1d14' },
  F: { manga: '#5b9be0', sombra: '#2f5f9c', manos: ['#f2bd8d'], piel: '#f2bd8d', pant: '#5a4632', zap: '#2a1d14' },
  G: { manga: '#3b404f', sombra: '#272b36', manos: ['#b0744a'], piel: '#b0744a', pant: '#6b3f4a', zap: '#2a1d14' },
  H: { manga: '#c8f53c', sombra: '#8fb51f', manos: ['#f2bd8d'], piel: '#f2bd8d', pant: '#3f5a8a', zap: '#2a1d14' },
};
const quienEs = () => window.ZMD.actual().split('|')[0];
const fichaDe = (t = puesto.traje) => {
  const F = FICHA[quienEs()] || FICHA.A,
    C = quienEs() === 'A' && t ? CAPU[t.color || 0] : null;
  return {
    mano: t?.guantes ? '#e2c587' : F.piel,
    manga: t?.lluvia ? '#ffd45a' : C ? C[1] : F.manga,
    sombra: t?.lluvia ? '#c9862e' : C ? C[3] : F.sombra,
    pant: F.pant,
    zap: t?.botas ? '#a85f30' : F.zap,
  };
};
const viste = (o, t, pose) => {
  const c = lienzo(o.width, o.height),
    g = c.getContext('2d'),
    k = quienEs(),
    F = FICHA[k] || FICHA.A;
  g.drawImage(o, 0, 0);
  const D = g.getImageData(0, 0, 18, 18),
    d = D.data,
    orig = new Uint8ClampedArray(d),
    en = (x, y) => {
      const i = (y * 18 + x) * 4;
      return x < 0 || y < 0 || x > 17 || y > 17 || !orig[i + 3]
        ? ''
        : '#' + [0, 1, 2].map((q) => orig[i + q].toString(16).padStart(2, '0')).join('');
    },
    pon_ = (x, y, h) => {
      const i = (y * 18 + x) * 4,
        [r, v, b] = hexa(h);
      d[i] = r;
      d[i + 1] = v;
      d[i + 2] = b;
      d[i + 3] = 255;
    };
  const cu = pose === 'baja' ? 10 : 9,
    C = CAPU[t.color || 0];
  let y0 = 0;
  while (y0 < 17 && ![...Array(18).keys()].some((x) => en(x, y0))) y0++;
  const xs = [...Array(18).keys()].filter((x) => en(x, y0)),
    cx = Math.floor((xs[0] + xs[xs.length - 1]) / 2);
  for (let y = 0; y < 18; y++)
    for (let x = 0; x < 18; x++) {
      const q = en(x, y);
      if (!q || q === '#12150a') continue;
      const torso = y >= cu && y <= cu + 4,
        mano = y >= cu && F.manos.includes(q);
      if (t.guantes && mano) {
        pon_(x, y, q === F.manos[1] ? '#a9443a' : '#e2c587');
        continue;
      }
      if (t.botas && q === F.zap && y > cu + 4) {
        pon_(x, y, '#a85f30');
        continue;
      }
      if (t.botas && q === F.pant && en(x, y + 1) === F.zap) {
        pon_(x, y, '#eddcae');
        continue;
      }
      if (t.lluvia && torso && !mano && q !== F.pant) {
        pon_(x, y, x === cx || x === cx + 1 ? '#7a4e18' : q === F.sombra ? '#c9862e' : '#ffd45a');
        continue;
      }
      if (k === 'A') {
        if (q === '#c8f53c') pon_(x, y, C[1]);
        else if (q === '#f6ffd0') pon_(x, y, C[2]);
        else if (q === '#8fb51f') pon_(x, y, C[3]);
      }
    }
  g.putImageData(D, 0, 0);
  if (t.gorra) {
    rs(g, '#454a3e', [[cx - 4, y0 + 2, 9, 1]]);
    rs(g, K, [[cx - 1, y0, 4, 4]]);
    rs(g, '#ffd45a', [[cx, y0 + 1, 2, 2]]);
    p(g, '#fff6c8', cx, y0 + 1);
  }
  if (t.bolsa > 1)
    for (const x of [cx - 3, cx + 4])
      for (let y = cu; y < cu + 3; y++)
        if (en(x, y) && en(x, y) !== '#12150a' && !F.manos.includes(en(x, y))) p(g, y === cu ? '#a47743' : '#7a5530', x, y);
  return c;
};

export { BUSCA, DURF, FIN_, SUELTO, TALA, coge1, conTraje, deLomo, fichaDe, lena, muneco, polvo, puesto, rebusca, tala, tonos };
