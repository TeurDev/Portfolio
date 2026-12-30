// Las casas: como se montan, se amueblan y se pintan dentro de un mapa grande.
import { lienzo, p, rs } from './base.js';
import { DIB, aplica, apoyo, cosa } from './muebles.js';
import { PLANO, aplicaNuevas, tablones } from './enseres.js';
import { PARED, muros, vidrio } from './piezas.js';
import { puerta } from './puertas.js';
const S = Math.sin,
  R = Math.round,
  K = '#12150a';
const az = (a, b = 0) => {
  const v = S(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const M1 = '#a47743',
  M2 = '#7a5530',
  M3 = '#4e3019',
  HF = '#ffd08a',
  G0 = '#d3d6c2',
  G1 = '#a9ad94',
  G2 = '#7d826c',
  G3 = '#565a49',
  G4 = '#363a30',
  R0 = '#d0695c',
  R1 = '#a9443a',
  R2 = '#7d2f29',
  A0 = '#8fb0dd',
  A1 = '#5b82b8',
  A2 = '#35507a',
  L0 = '#eddcae',
  L1 = '#c9b27a',
  V0 = '#8fa04a',
  V1 = '#5f7330',
  V2 = '#3f5020';
/* muebles: mismas reglas que el resto de piezas. Una casilla: x 8 a 24. Dos: x 8 a 40. El pie, en y 39 */
Object.assign(DIB, {
  cama: (g) => {
    rs(g, M3, [
      [9, 9, 14, 5],
      [9, 36, 14, 3],
    ]);
    rs(g, M1, [
      [9, 9, 14, 1],
      [9, 35, 14, 1],
    ]);
    rs(g, L0, [[10, 13, 12, 6]]);
    rs(g, L1, [[10, 18, 12, 1]]);
    rs(g, R1, [[9, 19, 14, 16]]);
    rs(g, R0, [[9, 19, 14, 3]]);
    rs(g, R2, [
      [21, 22, 2, 13],
      [9, 27, 12, 1],
      [14, 22, 1, 13],
    ]);
  },
  estufa: (g) => {
    rs(g, G4, [
      [10, 22, 13, 14],
      [11, 36, 2, 3],
      [20, 36, 2, 3],
      [15, 5, 4, 17],
    ]);
    rs(g, G3, [
      [10, 22, 13, 2],
      [15, 5, 1, 17],
      [10, 24, 1, 12],
    ]);
    rs(g, '#1a130a', [[13, 27, 8, 6]]);
    rs(g, '#e8612b', [[14, 29, 6, 4]]);
    rs(g, HF, [[15, 31, 3, 2]]);
  },
  armario: (g) => {
    rs(g, M2, [[8, 11, 16, 27]]);
    rs(g, M1, [
      [8, 11, 16, 2],
      [9, 14, 6, 10],
      [17, 14, 6, 10],
    ]);
    rs(g, M3, [
      [15, 13, 2, 25],
      [9, 24, 6, 1],
      [17, 24, 6, 1],
      [8, 37, 16, 2],
    ]);
    rs(g, HF, [
      [14, 26, 1, 2],
      [17, 26, 1, 2],
    ]);
  },
  silla: (g) => {
    rs(g, M3, [
      [12, 33, 2, 6],
      [19, 33, 2, 6],
      [12, 22, 2, 9],
      [19, 22, 2, 9],
    ]);
    rs(g, M2, [[12, 23, 9, 3]]);
    rs(g, M1, [
      [11, 30, 11, 3],
      [12, 23, 9, 1],
    ]);
  },
  mesac: (g) => {
    rs(g, M3, [
      [10, 32, 2, 7],
      [35, 32, 2, 7],
    ]);
    rs(g, M2, [[8, 25, 32, 7]]);
    rs(g, M1, [[8, 25, 32, 4]]);
    rs(g, HF, [[8, 25, 32, 1]]);
    rs(g, G0, [[13, 24, 7, 2]]);
    rs(g, A1, [[26, 20, 4, 6]]);
    rs(g, A0, [[26, 20, 1, 5]]);
  },
  nevera: (g) => {
    rs(g, G1, [[9, 9, 14, 30]]);
    rs(g, G0, [[9, 9, 11, 28]]);
    rs(g, G2, [
      [9, 19, 14, 1],
      [21, 9, 2, 30],
      [9, 37, 14, 2],
    ]);
    rs(g, G3, [
      [18, 13, 1, 4],
      [18, 22, 1, 6],
    ]);
    rs(g, '#9a4d17', [[11, 31, 3, 4]]);
  },
  cocina: (g) => {
    rs(g, G1, [[8, 21, 16, 18]]);
    rs(g, G0, [[8, 21, 16, 3]]);
    rs(g, G4, [
      [10, 21, 5, 2],
      [17, 21, 5, 2],
      [10, 28, 12, 7],
    ]);
    rs(g, G3, [
      [10, 28, 12, 1],
      [8, 37, 16, 2],
    ]);
    rs(g, R1, [
      [10, 25, 2, 1],
      [14, 25, 2, 1],
      [20, 25, 2, 1],
    ]);
  },
  sofa: (g) => {
    rs(g, V2, [[8, 27, 32, 12]]);
    rs(g, V1, [
      [11, 21, 26, 8],
      [8, 25, 5, 11],
      [35, 25, 5, 11],
    ]);
    rs(g, V0, [
      [11, 21, 26, 2],
      [8, 25, 5, 2],
      [35, 25, 5, 2],
      [13, 29, 10, 3],
      [25, 29, 10, 3],
    ]);
    rs(g, '#1a130a', [[23, 23, 1, 13]]);
    rs(g, L1, [[28, 30, 4, 2]]);
  },
  tele: (g) => {
    rs(g, M2, [[9, 33, 14, 6]]);
    rs(g, M1, [[9, 33, 14, 1]]);
    rs(g, G4, [[9, 20, 14, 13]]);
    rs(g, G3, [
      [9, 20, 14, 1],
      [13, 15, 1, 5],
      [19, 15, 1, 5],
    ]);
    rs(g, A2, [[11, 22, 8, 8]]);
    rs(g, G1, [
      [20, 23, 2, 1],
      [20, 26, 2, 1],
    ]);
  },
  estante: (g) => {
    rs(g, G3, [[8, 14, 32, 25]]);
    rs(g, '#22261a', [
      [10, 16, 28, 6],
      [10, 24, 28, 6],
      [10, 32, 28, 5],
    ]);
    rs(g, G1, [
      [8, 14, 32, 1],
      [8, 22, 32, 1],
      [8, 30, 32, 1],
    ]);
    for (let i = 0; i < 9; i++)
      for (let f = 0; f < 3; f++) {
        if (az(i, f + 3) < 0.38) continue;
        const c = [R1, A1, '#c9862e', V0, L0][Math.floor(az(i * 3, f) * 5)];
        rs(g, c, [[11 + i * 3, [18, 26, 33][f], 2, 4]]);
      }
  },
  mostrador: (g) => {
    rs(g, M2, [[8, 25, 32, 14]]);
    rs(g, M1, [[8, 25, 32, 3]]);
    rs(g, HF, [[8, 25, 32, 1]]);
    rs(g, M3, [
      [18, 29, 1, 9],
      [29, 29, 1, 9],
      [8, 37, 32, 2],
    ]);
    rs(g, G3, [[26, 18, 9, 7]]);
    rs(g, G1, [[26, 18, 9, 2]]);
    rs(g, V0, [[28, 21, 5, 2]]);
  },
  paja: (g) => {
    rs(g, '#b58a34', [[8, 25, 17, 14]]);
    rs(g, '#d9b04c', [[8, 25, 17, 5]]);
    rs(g, '#f0d070', [
      [9, 25, 6, 1],
      [17, 27, 5, 1],
    ]);
    rs(g, '#7c5a1e', [
      [12, 25, 1, 14],
      [20, 25, 1, 14],
      [8, 37, 17, 2],
      [14, 32, 4, 1],
    ]);
  },
  barril: (g) => {
    rs(g, M2, [
      [10, 21, 13, 18],
      [9, 25, 15, 10],
    ]);
    rs(g, M1, [
      [11, 21, 3, 17],
      [10, 21, 13, 2],
    ]);
    rs(g, G3, [
      [9, 25, 15, 2],
      [9, 33, 15, 2],
    ]);
    rs(g, M3, [[21, 23, 2, 15]]);
  },
  banca: (g) => {
    rs(g, M3, [
      [8, 33, 2, 6],
      [23, 33, 2, 6],
    ]);
    rs(g, M2, [[8, 23, 17, 6]]);
    rs(g, M1, [
      [8, 23, 17, 1],
      [7, 30, 19, 3],
    ]);
  },
  altar: (g) => {
    rs(g, G2, [[8, 25, 32, 14]]);
    rs(g, G1, [[7, 23, 34, 4]]);
    rs(g, G0, [[7, 23, 34, 1]]);
    rs(g, R1, [[18, 23, 12, 11]]);
    rs(g, R0, [[18, 23, 12, 2]]);
    rs(g, HF, [
      [23, 28, 2, 5],
      [22, 29, 4, 1],
    ]);
    rs(g, L0, [
      [10, 17, 3, 6],
      [14, 19, 2, 4],
      [35, 17, 3, 6],
    ]);
  },
  viga: (g) => {
    for (let i = 0; i < 30; i++) {
      rs(g, '#2a2620', [[9 + i, 36 - Math.floor(i / 3), 1, 4]]);
      rs(g, '#454036', [[9 + i, 36 - Math.floor(i / 3), 1, 1]]);
    }
    rs(g, '#e8612b', [
      [16, 35, 2, 1],
      [29, 31, 1, 1],
    ]);
  },
  brasas: (g) => {
    rs(g, '#2a2620', [
      [9, 34, 16, 5],
      [12, 32, 9, 2],
    ]);
    rs(g, '#454036', [
      [11, 34, 4, 1],
      [18, 35, 4, 1],
    ]);
    rs(g, '#e8612b', [
      [14, 36, 2, 1],
      [19, 34, 2, 1],
    ]);
    rs(g, HF, [[15, 36, 1, 1]]);
  },
  camaq: (g) => {
    rs(g, '#2a2620', [
      [9, 11, 14, 4],
      [9, 15, 2, 24],
      [21, 15, 2, 24],
      [9, 36, 14, 3],
      [11, 22, 10, 1],
      [11, 28, 10, 1],
    ]);
    rs(g, '#454036', [
      [9, 11, 14, 1],
      [11, 16, 7, 3],
    ]);
  },
  cama2: (g) => {
    DIB.cama(g);
    rs(g, A2, [[9, 19, 14, 16]]);
    rs(g, A1, [[9, 19, 12, 16]]);
    rs(g, A0, [[9, 19, 14, 3]]);
    rs(g, L0, [
      [9, 25, 12, 1],
      [9, 30, 12, 1],
    ]);
  },
  cama3: (g) => {
    DIB.cama(g);
    rs(g, V2, [[9, 19, 14, 16]]);
    rs(g, V1, [[9, 19, 12, 16]]);
    rs(g, V0, [
      [9, 19, 14, 3],
      [12, 25, 3, 3],
      [17, 30, 3, 3],
    ]);
  },
  sofa2: (g) => {
    rs(g, R2, [[8, 27, 32, 12]]);
    rs(g, R1, [
      [11, 21, 26, 8],
      [8, 25, 5, 11],
      [35, 25, 5, 11],
    ]);
    rs(g, R0, [
      [11, 21, 26, 2],
      [8, 25, 5, 2],
      [35, 25, 5, 2],
      [13, 29, 22, 3],
    ]);
    rs(g, L0, [[15, 26, 5, 4]]);
  },
  sofa3: (g) => {
    rs(g, A2, [[8, 27, 32, 12]]);
    rs(g, A1, [
      [11, 21, 26, 8],
      [8, 25, 5, 11],
      [35, 25, 5, 11],
    ]);
    rs(g, A0, [
      [11, 21, 26, 2],
      [8, 25, 5, 2],
      [35, 25, 5, 2],
      [13, 29, 10, 3],
      [25, 29, 10, 3],
    ]);
  },
  estante2: (g) => {
    DIB.estante(g);
    rs(g, '#22261a', [
      [10, 16, 28, 6],
      [10, 24, 28, 6],
      [10, 32, 28, 5],
    ]);
    for (let i = 0; i < 6; i++)
      for (let f = 0; f < 3; f++)
        if (az(i + 5, f) > 0.3) rs(g, [L1, G1, R1, V0][Math.floor(az(i, f + 9) * 4)], [[11 + i * 4, [17, 25, 33][f], 3, [5, 5, 4][f]]]);
  },
  estante3: (g) => {
    DIB.estante(g);
    rs(g, '#22261a', [
      [10, 16, 28, 6],
      [10, 24, 28, 6],
      [10, 32, 28, 5],
    ]);
    rs(g, L1, [
      [12, 18, 3, 4],
      [30, 34, 5, 3],
    ]);
    rs(g, R1, [[26, 27, 2, 3]]);
    rs(g, A1, [[14, 34, 3, 3]]);
  },
  libros: (g) => {
    rs(g, M3, [[8, 9, 16, 30]]);
    rs(g, M2, [
      [8, 9, 16, 2],
      [8, 9, 1, 30],
    ]);
    rs(g, '#1a130a', [
      [10, 12, 12, 7],
      [10, 21, 12, 7],
      [10, 30, 12, 7],
    ]);
    for (let i = 0; i < 6; i++)
      for (let f = 0; f < 3; f++)
        if (az(i * 2, f + 1) > 0.22)
          rs(g, [R1, A1, V1, L1, '#c9862e'][Math.floor(az(i, f * 5) * 5)], [
            [10 + i * 2, [13, 22, 31][f] + (i % 3 ? 0 : 1), 2, 6 - (i % 3 ? 0 : 1)],
          ]);
  },
  reloj: (g) => {
    rs(g, M3, [[11, 7, 10, 32]]);
    rs(g, M2, [[12, 7, 7, 30]]);
    rs(g, M1, [
      [11, 6, 10, 2],
      [11, 36, 10, 1],
    ]);
    rs(g, L0, [[13, 10, 6, 6]]);
    rs(g, '#1a130a', [
      [16, 11, 1, 3],
      [16, 13, 2, 1],
      [13, 19, 6, 14],
    ]);
    rs(g, HF, [
      [15, 27, 2, 3],
      [15, 20, 1, 7],
    ]);
  },
  planta: (g) => {
    rs(g, R2, [[12, 31, 9, 8]]);
    rs(g, R1, [
      [12, 31, 7, 7],
      [11, 30, 11, 2],
    ]);
    rs(g, V2, [
      [10, 20, 5, 7],
      [17, 18, 6, 8],
      [14, 15, 4, 15],
    ]);
    rs(g, V1, [
      [11, 19, 3, 6],
      [18, 18, 4, 5],
      [14, 15, 3, 9],
    ]);
    rs(g, V0, [
      [11, 19, 2, 2],
      [19, 18, 2, 2],
      [14, 15, 2, 2],
    ]);
  },
  banera: (g) => {
    rs(g, G1, [
      [9, 27, 29, 10],
      [11, 37, 3, 2],
      [33, 37, 3, 2],
    ]);
    rs(g, G0, [
      [8, 25, 31, 4],
      [9, 29, 26, 4],
    ]);
    rs(g, A1, [[11, 26, 25, 2]]);
    rs(g, G3, [
      [35, 19, 2, 6],
      [32, 19, 4, 2],
    ]);
  },
  leno: (g) => {
    DIB.tocon(g);
    rs(g, M2, [[17, 19, 2, 11]]);
    rs(g, G1, [[12, 24, 6, 5]]);
    rs(g, G0, [[11, 25, 1, 4]]);
  },
});
aplica();
aplicaNuevas();
/* 4: quemada. 5: granero rojo */
const tab = (a, b, c, d) => (x, y) => {
  const q = (y + 400) % 5,
    f = Math.floor((y + 400) / 5),
    e = (x + f * 13 + 800) % 30;
  return q === 4 || e === 0 ? a : q === 0 ? c : b;
};
const MAT = {
  1: { ...PARED[1] },
  2: { ...PARED[2] },
  3: { ...PARED[3] },
  4: {
    tapa: ['#4c4639', '#37332a'],
    pinta: (x, y) => (az(Math.floor(x / 3), Math.floor(y / 5)) > 0.965 ? '#c4532a' : tab('#14120d', '#2c2820', '#3c372c')(x, y)),
    marco: '#5a5344',
  },
  5: { tapa: ['#c98f6b', '#a86a4c'], pinta: tab('#4f1f1b', '#8a372d', '#a9483a'), marco: '#efe6c6' },
};
/* casas. #: muro. V: ventana. v: ventana rota. punto: suelo. Lo demas, fuera */
const CASAS = {
  cabana: {
    m: 2,
    s: 'tabla',
    g: 'bosque',
    pl: ['', '  ###V###', '  #.....#', '  #.....#', '  #.....#', '  ##.##V#'],
    alf: [3, 4, 2, 2, R1, R0],
    c: [
      ['estufa', 2, 3],
      ['armario', 2, 6],
      ['cama', 3, 7],
      ['silla', 4, 6],
      ['arbol3', 3, 0],
      ['mata1', 6, 9],
      ['mata6', 6, 1],
      ['tocon', 1, 10],
      ['mata5', 2, 9],
      ['baul', 4, 7],
    ],
    par: [['ciervo', 1, 4]],
    luz: [[2, 3, '#ff9a3c', 26]],
    pu: [5, 4, 1, 'abierta', 'verde'],
    it: [['m_tela', 3, 6]],
    yo: [
      [0, 7, 4],
      [500, 7, 4],
      [1500, 4, 4],
      [1900, 3, 4],
      [2500, 3, 6],
      [5000, 3, 6, 'coge'],
      [5600, 3, 4],
      [6000, 4, 4],
      [7000, 7, 4],
      [7800, 7, 4],
    ],
    z: [
      [2200, 6.6, 11.6],
      [6600, 6.6, -1.5],
    ],
  },
  lenador: {
    m: 2,
    s: 'tabla',
    g: 'bosque',
    pl: ['', '  #######', '  #.....#', '  #.....#', '  #.....#'],
    c: [
      ['s_lenera1', 2, 3, 8],
      ['s_mesa1', 2, 6, 8],
      ['caja', 3, 7],
      ['leno', 5, 4],
      ['p_lena', 6, 6],
      ['caido', 6, 8],
      ['seco2', 4, 0],
      ['tocon', 2, 10],
      ['mata2', 6, 1],
      ['madera', 5, 6],
    ],
    it: [['m_madera_3', 3, 6]],
    par: [['panel', 1, 5]],
    yo: [
      [0, 7, 9],
      [400, 7, 9],
      [1500, 5, 7.4],
      [2100, 4, 6],
      [2500, 3, 6],
      [4700, 3, 6, 'coge'],
      [5200, 4, 5],
      [6400, 7, 3],
      [7400, 7, 3],
    ],
  },
  caida: {
    m: 2,
    s: 'tabla',
    g: 'bosque',
    pl: ['', '  ##v#', '  #....', '  #.....#', '  #.....#', '  ####..#'],
    rota: 1,
    c: [
      ['seco5', 3, 3],
      ['mata1', 3, 6],
      ['pie1', 1, 7],
      ['zarza3', 6, 3],
      ['mata5', 4, 4],
      ['madera', 2, 7],
      ['mata2', 1, 9],
      ['arbol3', 4, 10],
      ['tocon', 6, 0],
    ],
    it: [['m_cuerda', 2, 5]],
    par: [['cuadro3', 1, 3]],
    es: [3, 6, 'mata1'],
    yo: [
      [0, 7, 7],
      [500, 7, 7],
      [1500, 4, 7],
      [1900, 3, 7],
      [2250, 3, 6],
      [6200, 3, 6, 'oculto'],
      [6550, 3, 7],
      [6900, 4, 7],
      [7900, 7, 7],
      [8400, 7, 7],
    ],
    z: [
      [2300, 2, 12],
      [3700, 2, 8],
      [4500, 2, 8],
      [6200, 2, 13],
    ],
  },
};
/* ARRIMAR. Fondo de cada mueble en pixeles: con el se calcula donde toca la pared de atras. Lo que no sale aqui se queda suelto en su sitio */
const FONDO = {
  sofa: 8,
  sofa2: 8,
  sofa3: 8,
  nevera: 4,
  armario: 4,
  libros: 4,
  reloj: 3,
  estufa: 5,
  cocina: 5,
  estante: 3,
  estante2: 3,
  estante3: 3,
  s_mesa1: 6,
  s_lenera1: 4,
  altar: 7,
  planta: 6,
  tele: 5,
  mesac: 7,
  mostrador: 6,
  banera: 7,
  caja: 6,
  barril: 5,
  paja: 7,
  basura: 5,
  esc3: 7,
  esc9: 5,
  esc12: 5,
  banca: 6,
  cama: 0,
  cama2: 0,
  cama3: 0,
  camaq: 0,
  cama4: 0,
  litera: 0,
  chimenea: 5,
  baul: 5,
  vater: 5,
  lavabo: 5,
  lavadora: 5,
  fregadero: 5,
  cuna: 6,
  lampara: 4,
  piano: 5,
  escritorio: 6,
  refrescos: 4,
  congelador: 7,
  bici: 3,
  aceite: 4,
  abrevadero: 6,
  horca: 7,
  sacos: 6,
  campana: 5,
  confesionario: 5,
  estatua: 5,
  candelabro: 4,
  sofaq: 8,
  neveraq: 4,
  escalera: 4,
  pianoq: 5,
};
const HOLGURA = /^(caja|barril|basura|esc|nevera)/; // estos no hace falta que queden clavados
function coloca(c) {
  const pl = c.pl,
    mu = (i, j) => '#Vv'.includes(pl[i]?.[j] ?? ' '),
    su = (i, j) => pl[i]?.[j] === '.';
  c.at = {};
  for (const o of c.c) {
    const [n, i, j, d0 = 0] = o;
    if (!su(i, j)) continue;
    const u = apoyo(cosa(n), n);
    let dx = d0,
      dy = 0;
    const f = FONDO[n],
      dos = u && u[1] > 19,
      z = HOLGURA.test(n) ? Math.floor(az(i * 5 + c.c.indexOf(o), j) * 4) : 0;
    if (f !== undefined && n !== 'altar') {
      const iz = mu(i, j - 1),
        de = mu(i, j + (dos ? 2 : 1));
      if (iz) dx = 5 - u[0] + z;
      else if (de) dx = 26 + (dos ? 16 : 0) - (u[0] + u[1] - 1) - z;
    }
    if (f !== undefined) {
      if (/^(cama|litera)/.test(n)) {
        if (mu(i - 2, j)) dy = -14;
      } else if (mu(i - 1, j)) dy = f - 18 + Math.floor(z / 2);
    }
    // tope: por alto que sea, siempre se ven 3 px de pared por encima (en el altar cuentan tambien las llamas)
    if (dy < 0 && !/^(cama|litera)/.test(n) && mu(i - 1, j)) dy = Math.min(0, Math.max(dy, 10 - u[2] + (n === 'altar' ? 4 : 0)));
    if (!dy && mu(i + 1, j)) dy = -5; // junto a la pared de delante: que no se entierre
    o[3] = dx;
    o[4] = dy;
    c.at[i + ',' + j] = [dx, dy, n];
  }
  for (const q of c.luz || []) {
    const a = c.at[q[0] + ',' + q[1]] || Object.values(c.at).find((e) => e[2] === 'altar');
    if (a) {
      q[5] = a[2] === 'altar' ? 0 : a[0] / 16;
      q[6] = a[1] / 16;
    }
  }
}
const OYC = { ermita: 11 };
const TIERRA = {
  bosque: ['#465f27', '#4d682b', '#6b8a35', '#35491d'],
  ciudad: ['#3d423a', '#454a41', '#5a6052', '#2f332c'],
  oscuro: ['#4c4a22', '#545227', '#76713a', '#38361a'],
};
let OY = 4;
const T = 16,
  X = (j) => j * T - 1,
  Y = (i) => i * T + OY,
  casa = {};
const dentro = (c, i, j) => {
  const q = c.pl[i]?.[j];
  return q && q !== ' ';
};
function monta(k) {
  OY = CASAS[k].oy || OYC[k] || 4;
  if (casa[k]) return casa[k];
  const c = CASAS[k],
    pl = Array.from({ length: 9 }, (_, i) => (c.pl[i] || '').padEnd(11, ' '));
  c.pl = pl;
  const antes = { ...PARED[3] };
  delete PARED[3].hiedra;
  Object.assign(PARED[3], MAT[c.m]);
  const mm = pl.map((f) => f.replace(/[^#Vv]/g, '.')),
    L = muros(mm);
  delete PARED[3].hiedra;
  Object.assign(PARED[3], antes); // la pared del resto del juego, como estaba
  const o = lienzo(175, 132),
    g = o.getContext('2d'),
    G = TIERRA[c.g];
  // suelo de dentro
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 11; j++)
      if (dentro(c, i, j)) {
        const x = X(j),
          y = Y(i),
          s = (c.bal || []).some((q) => q[0] === i && q[1] === j) ? 'baldosa' : c.s;
        const mu = '#Vv'.includes(pl[i][j]),
          a0 = mu && !dentro(c, i, j - 1) ? 5 : 0,
          a1 = mu && !dentro(c, i, j + 1) ? 11 : 16,
          b1 = !dentro(c, i + 1, j) ? (mu ? 12 : 14) : 16;
        for (let b = 0; b < b1; b++)
          for (let a = a0; a < a1; a++) {
            const u = j * 16 + a,
              v = i * 16 + b;
            let q;
            if (s === 'tabla') {
              const f = Math.floor(v / 5);
              q = v % 5 === 4 ? '#3a2c17' : (u + f * 11) % 26 === 0 ? '#3a2c17' : f % 3 ? '#5b4a2c' : '#655232';
            } else if (s === 'baldosa') q = u % 8 === 7 || v % 8 === 7 ? '#5a5f50' : ((u >> 3) + (v >> 3)) & 1 ? '#8d927c' : '#737864';
            else if (s === 'losa')
              q =
                v % 8 === 7 || (u + ((v >> 3) & 1) * 6) % 13 === 0
                  ? '#33372e'
                  : (((u + ((v >> 3) & 1) * 6) / 13) | 0) % 3
                    ? '#50554a'
                    : '#5a5f52';
            else if (s === 'paja') q = az(u >> 1, v) > 0.8 ? '#a8843a' : az(u >> 2, v >> 1) > 0.75 ? '#7c6029' : '#5e4a24';
            else q = az(u >> 1, v >> 1) > 0.86 ? '#4a453a' : az(u >> 2, v >> 2) > 0.7 ? '#1d1a14' : v % 5 === 4 ? '#16130e' : '#2a261e';
            p(g, q, x + a, y + b);
          }
        if (c.rota && !mu && az(i, j) > 0.55) {
          for (let q = 0; q < 9; q++) p(g, G[q & 1 ? 0 : 2], x + Math.floor(az(q, i + j) * 13), y + Math.floor(az(i * j, q) * 13), 3, 2);
        }
      }
  // sombra del muro sobre el suelo
  g.fillStyle = '#0a0c0650';
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 11; j++) if ('#Vv'.includes(pl[i][j]) && pl[i + 1][j] === '.') g.fillRect(X(j), Y(i + 1) - 2, 16, 5);
  if (c.alf) {
    const [i, j, w, h, a, b] = c.alf,
      x = X(j) + 1,
      y = Y(i) + 2,
      W = w * 16 - 2,
      H = h * 16 - 4;
    p(g, K, x - 1, y - 1, W + 2, H + 2);
    p(g, a, x, y, W, H);
    p(g, b, x + 2, y + 2, W - 4, 1);
    p(g, b, x + 2, y + H - 3, W - 4, 1);
    p(g, b, x + 2, y + 2, 1, H - 4);
    p(g, b, x + W - 3, y + 2, 1, H - 4);
  }
  for (const [k, i, j, s] of c.sue || []) PLANO[k](g, X(j), Y(i), s);
  // cristales
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 11; j++)
      if (pl[i][j] === 'v')
        for (let q = 0; q < 7; q++)
          p(g, q % 2 ? '#c6f7ff' : '#8fb0dd', X(j) + Math.floor(az(q, j) * 14), Y(i + 1) + 1 + Math.floor(az(j, q) * 9), 2, 1);
  coloca(c);
  return (casa[k] = { c, L, o });
}
/* al empezar otra partida se tiran las casas de la anterior */
const olvida = () => {
  for (const k in casa) {
    delete casa[k];
    if (k[0] === '~') delete CASAS[k];
  }
};
/* la casa, suelta en un mapa grande: devuelve lo que hay que pintar, con su orden, en casillas de la casa */
function casaMundo(g, k, t, est) {
  const { c, L, o } = monta(k),
    D = [],
    oy = OY,
    M = MAT[c.m];
  D.suelo = () => g.drawImage(o, 0, 0);
  D.oy = oy;
  L.forEach((l, i) => D.push([i + 0.2, () => g.drawImage(l, X(0) - 1, Y(i) - 12)]));
  c.pl.forEach((f, i) =>
    [...f].forEach((h, j) => {
      if ((c.tabl || []).some((v) => v[0] === i && v[1] === j)) return;
      if (h === 'V' || h === 'v') D.push([i + 0.21, () => vidrio(g, h, (i * 3 + j) % 5, X(j) + 3, Y(i) + 2, M)]);
    }),
  );
  if (c.pu) {
    const [i, j, w, , col, es] = c.pu,
      e = est.puerta;
    D.push([e === 'abierta' ? i - 0.45 : i + 0.02, () => puerta(g, X(j), Y(i), w, e, col, M, 0, 0, es)]);
    D.push([i + 0.3, () => puerta(g, X(j), Y(i), w, e, col, M, 1, est.sac || 0, es)]);
  }
  for (const [k, i, j] of c.par || []) D.push([i + 0.23, () => g.drawImage(cosa(k), X(j) - 8, Y(i))]);
  for (const [i, j] of c.tabl || []) D.push([i + 0.22, () => tablones(g, X(j), Y(i), Math.floor(az(j * 5 + i, c.c.length) * 3))]);
  for (const [n, i, j, dx = 0, dy = 0] of c.c) {
    D.push([
      -1,
      () => {
        const u = apoyo(cosa(n), n);
        if (u) {
          const x = X(j) - 8 + dx + u[0],
            b = Y(i) + 16 + dy;
          p(g, '#0a0c0648', x + 2, b - 5, u[1] + 2, 6);
          p(g, '#0a0c0648', x, b - 1, u[1] + 2, 3);
        }
      },
    ]);
    D.push([i + (/^(cama|litera)/.test(n) ? -0.4 : dy / 26), () => g.drawImage(cosa(n), X(j) - 8 + dx, Y(i) - 23 + dy)]);
  }
  if (c.velas)
    D.push([
      c.velas[0][0] + 0.05,
      () =>
        c.velas.forEach(([i, j, a, b_], n) => {
          const b = b_ + (c.at[i + ',' + j]?.[1] || 0),
            f = Math.floor(t / 110 + n * 3) % 3;
          p(g, '#ff9a3c', X(j) - 8 + a - 1, Y(i) - 23 + b - 4 - (f === 1 ? 1 : 0), 3, 4);
          p(g, '#fff0b0', X(j) - 8 + a, Y(i) - 23 + b - 2, 1, 2);
        }),
    ]);
  D.luz = () => {
    for (const [i_, j_, co, r, , ex = 0, ey = 0] of c.luz || []) {
      const f = 0.8 + 0.2 * S(t / 130 + j_ * 3),
        x = X(j_ + ex) + 8,
        b = Y(i_ + ey) + 10,
        G = g.createRadialGradient(x, b, 1, x, b, r);
      G.addColorStop(0, co + '66');
      G.addColorStop(1, co + '00');
      g.globalAlpha = f;
      g.fillStyle = G;
      g.fillRect(x - r, b - r, r * 2, r * 2);
    }
    for (const [i, j] of c.humo || [])
      for (let n = 0; n < 3; n++) {
        const v = (t / 2600 + n / 3 + j * 0.17) % 1;
        g.globalAlpha = 0.4 * (1 - v);
        p(g, '#8d8a7c', R(X(j) + 7 + S(v * 6 + n) * 4), R(Y(i) + 6 - v * 34), 2 + R(v * 3), 2 + R(v * 2));
      }
    g.globalAlpha = 1;
  };
  return D;
}
/* lo que no se puede pisar de una casa */
const BLANDO = /^(mata|zarza|pie1|rastrojo|brasas|alf|juguetes)/;
function firme(k) {
  const { c } = monta(k),
    F = new Map(),
    W = new Map();
  c.pl.forEach((f, i) =>
    [...f].forEach((h, j) => {
      if ('#Vv'.includes(h)) F.set(i + ',' + j, h === '#' || (c.tabl || []).some((v) => v[0] === i && v[1] === j) ? '#' : 'V');
    }),
  );
  for (const [n, i, j] of c.c) {
    if (/^mata[126]/.test(n)) {
      W.set(i + ',' + j, 's');
      continue;
    }
    if (/^zarza/.test(n)) {
      W.set(i + ',' + j, 'W');
      continue;
    }
    if (BLANDO.test(n)) continue;
    const u = apoyo(cosa(n), n),
      a = u ? Math.max(0, Math.floor((u[0] - 6) / 16)) : 0,
      b = u ? Math.floor((u[0] + u[1] - 12) / 16) : 0;
    for (let q = a; q <= Math.max(a, b); q++) {
      F.set(i + ',' + (j + q), /^(arbol|seco|armario|nevera|libros)/.test(n) ? 'T' : 'o');
      if (/^(cama|litera)/.test(n) && c.pl[i - 1]?.[j] === '.') F.set(i - 1 + ',' + j, 'o');
    }
  }
  return { F, W, c };
}

export { CASAS, casaMundo, firme, olvida };
