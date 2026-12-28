// El mapa de la parte 1. Leyenda en el propio mapa.

// Y tu, Z zombi, # muro, T arbol, CC coche, B caja, s arbusto, l cristales, w madera, h chatarra, ~ mina enterrada, X salida
// Y tu, Z zombi, # muro, V ventana entera, v ventana rota, T arbol, CC coche, B caja, s arbusto, w madera, ~ mina, X salida
const MAPA = {
  prueba: [
    'Y........T....s.....',
    '....#..o.......s....',
    '.s..#..#V#.CC.......',
    '....#..#w#..o...T...',
    '..#v#..#.#...Z......',
    '..~.......ss...####.',
    '.T....Z...ss...#w.#.',
    '...##V##.......#..#.',
    '...#...#..T....#v.#.',
    's..#.w.#......~.....',
    '...#...#....s.....T.',
    '...#v.##..CC..s.Z...',
    '.T........~....LL...',
    '.....s...B..###..s..',
    '..s.....T...#.......',
    '.................X..',
  ],
};
const ZONA = {
  prueba: [
    [0, 0, 4, 4, 2],
    [7, 3, 11, 7, 1],
    [2, 7, 4, 9, 3],
    [5, 15, 8, 18, 2],
  ],
};
const zona = (k, i, j) => (ZONA[k] || []).find(([a, b, c, d]) => i >= a && i <= c && j >= b && j <= d)?.[4] || 3;
const PISO = {
  prueba: [
    [8, 4, 10, 6],
    [3, 8, 4, 8],
    [6, 16, 7, 17],
    [11, 5, 11, 5],
    [8, 17, 8, 17],
  ],
};

export { MAPA, PISO, zona };
