// Dibujos de Retro Z-MD. Lo usan el juego (index.html de esta carpeta) y la página del portfolio.
// Pinta solo cada <canvas data-zmd="escena"> que haya en la página:
//   inicio            la noche con la hoguera          modo:aguantar / modo:todos   tarjetas de los modos
//   tablero:aguantar  un tablero de muestra            var:A ... var:H              un personaje haciendo gestos
//   cosa:mina, gesto:come, mapa:24x12, cara:si...      y con "|cmd" al final, la versión de consola
// Cada personaje son 16 filas de 16 letras y cada letra es un color de PAL: cambia una letra y cambia un píxel.
(() => {
const T = 16;
const PAL = {h:'#5b3420',H:'#7a4a2c',s:'#f2bd8d',S:'#d18f63',k:'#15180a',j:'#c8f53c',J:'#8fb51f',y:'#f6ffd0',p:'#3f5a8a',b:'#2a1d14',
 g:'#9ccb7a',G:'#6b9a55',w:'#fff6d8',r:'#d8261c',t:'#e2504a',T:'#9c2b2e',q:'#4b4460',
 m:'#e8892b',M:'#ffd08a',n:'#9a4d17',o:'#fff3a0',c:'#b9bda6',C:'#7d826c',d:'#3a2c16',D:'#251b0d',a:'#35507a',A:'#5b82b8',x:'#a06a3a',X:'#4e3019',B:'#5a4030'};
const Z = ['................','.....gggggg.....','....ggggGggg....','....gGgggggg....','....gwwggwwg....','....gwrggrwg....','....gggggggg....','.....gkkkkg.....','...tttttttttt...','.ggttttTTttttgg.','.GGtTttttttTtGG.','.G..ttTttttt..G.','....tt.tttTt....','....qqqqqqqq....','....qqq..qqq....','....GGG..GGG....'];
const MINA = ['................','................','................','.......mm.......','...mm..mm..mm...','...mmmmmmmmmm...','....mMMmmmmm....','....mMmoommm....','..mmmmmoommmmm..','..nnmmmmmmmmnn..','....nmmmmmmn....','...nnnnnnnnnn...','...nn..nn..nn...','.......nn.......','................','................'];
const TUMBA = ['................','................','.....cccccc.....','....cccccccc....','...cccccccccC...','...cccCCcccCC...','...cCCCCCCcCC...','...cccCCcccCC...','...cccCCcccCC...','...cccCCcccCC...','...cccccccccC...','...cccccccccC...','..ddddddddddDD..','.dddDddddDddddD.','..DDDDDDDDDDDD..','................'];

/* Poses: cada una cambia unas filas del zombi */
const con = (base, ch) => base.map((r, i) => ch[i] ?? r);
const lado = (base, n) => base.map((r, i) => i > 0 && i < 8 ? (n > 0 ? '.' + r.slice(0, 15) : r.slice(1) + '.') : r);
const baja = base => base.map((r, i) => i === 0 ? r : i <= 12 ? (i === 1 ? '................' : base[i - 1]) : r);
const OJOS = {4: '....gggggggg....', 5: '....gGGggGGg....'};
const MEDIO = {8: '...tttttttttt.gg', 9: '.ggttttTTttttgG.', 10: '.GGtTttttttTt...', 11: '.G..ttTttttt....'};
const ALTO = {5: '....gwrggrwg..gg', 6: '....gggggggg..gg', 7: '.....gkkkkg..gG.', 8: '...ttttttttttgG.', 9: '.ggttttTTttttt..', 10: '.GGtTttttttTt...', 11: '.G..ttTttttt....'};
const POSE = {
  base: Z, baja: baja(Z), ojos: con(Z, OJOS), izq: lado(con(Z, {5: '....grwggrwg....'}), -1), der: lado(con(Z, {5: '....gwrggwrg....'}), 1),
  brazo1: con(Z, MEDIO), brazo2: con(Z, ALTO),
  brazo3: con(Z, {...ALTO, 5: '....gwrggrwg.gg.', 6: '....gggggggg.gg.', 7: '.....gkkkkg.gG..'}),
  boca1: con(Z, {4: '....gGGggGGg....', 5: '....gggggggg....', 6: '....gggkkggg....', 7: '.....gkrrkg.....'}),
  boca2: con(Z, {3: '....gGGggGGg....', 4: '....gggggggg....', 5: '....ggkkkkgg....', 6: '....gkkrrkkg....', 7: '.....gkkkkg.....', 8: 'gg.tttttttttt.gg', 9: '.GGttttTTttttGG.', 10: '...tTttttttTt...', 11: '....ttTttttt....'}),
  rasca1: lado(con(Z, {3: '....gGgggggg....', 4: '....gwwggwwggg..', 5: '....gwrggrwgGg..', 6: '....gggggggg.gG.', 7: '.....gkkkkg..gG.', 8: '...ttttttttttgG.', 9: '.ggttttTTttttt..', 10: '.GGtTttttttTt...', 11: '.G..ttTttttt....'}), -1),
  rasca2: lado(con(Z, {2: '....ggggGggg....', 3: '....gGgggggggg..', 4: '....gGGggGGgGg..', 5: '....gggggggg.gg.', 6: '....gggggggg.gG.', 7: '.....gkkkkg..gG.', 8: '...ttttttttttgG.', 9: '.ggttttTTttttt..', 10: '.GGtTttttttTt...', 11: '.G..ttTttttt....'}), -1),
  paso1: con(Z, {9: '..gttttTTttttgg.', 10: '.ggtTttttttTtgG.', 11: '.GG.ttTttttt..GG', 14: '....GGG..qqq....', 15: '.........GGG....'}),
  paso2: con(Z, {9: '.ggttttTTttttg..', 10: '.GgtTttttttTtgg.', 11: 'GG..ttTttttt.GG.', 14: '....qqq..GGG....', 15: '....GGG.........'})
};
Object.assign(POSE, {
  come1: con(Z, {3: 'g.g.gGgggggg.g.g', 4: 'ggg.gwwggwwg.ggg', 5: '.gG.gwrggrwg.Gg.', 6: '.gG.gkwkkwkg.Gg.', 7: '.gGg.krrrrk.gGg.', 8: '..gttttttttttg..', 9: '...ttttTTtttt...', 10: '...tTttttttTt...', 11: '....ttTttttt....'}),
  come2: con(Z, {1: '................', 2: '.....gggggg.....', 3: '....ggggGggg....', 4: '....gwwggwwg....', 5: '....gwrggrwg....', 6: 'g.g.gkwkkwkg.g.g', 7: 'ggg.gkrrrrkg.ggg', 8: '.GGgtkwkkwktgGG.', 9: '...tttkkkkttt...', 10: '...tTttttttTt...', 11: '....ttTttttt....'})
});
/* Gestos: [pose, milisegundos] */
const RESPIRA = [['base', 700], ['baja', 500]];
const GESTO = {
  respira: [...RESPIRA, ...RESPIRA, ['ojos', 140]],
  brazo: [...RESPIRA, ['brazo1', 130], ['brazo2', 220], ['brazo3', 220], ['brazo2', 220], ['brazo3', 220], ['brazo1', 130]],
  bosteza: [...RESPIRA, ['ojos', 260], ['boca1', 260], ['boca2', 1300], ['boca1', 220], ['ojos', 180]],
  rasca: [...RESPIRA, ['brazo1', 120], ['rasca1', 160], ['rasca2', 160], ['rasca1', 160], ['rasca2', 160], ['rasca1', 160], ['rasca2', 160], ['brazo1', 120]],
  mira: [...RESPIRA, ['izq', 800], ['base', 260], ['der', 800], ['base', 200]],
  come: [['base', 700], ['come1', 420], ['come2', 170], ['come1', 230], ['come2', 170], ['come1', 230], ['come2', 420]],
  anda: [['paso1', 190], ['base', 110], ['paso2', 190], ['base', 110]]
};
const RY = [['base', 760], ['baja', 480]], SU = [['susto1', 70], ['susto2', 70]];
const GYO = {
  respira: [...RY, ...RY, ['ojos', 130]],
  gorro: [...RY, ['gorro1', 260], ['gorro2', 240], ['gorro1', 160], ['gorro2', 420], ['base', 300]],
  mira: [['base', 400], ['izq', 850], ['base', 220], ['der', 850], ['base', 200]],
  manos: [['manos1', 230], ['manos2', 230], ['manos1', 230], ['manos2', 230], ['manos1', 230], ['manos2', 900]],
  susto: [['base', 700], ...Array(9).fill(SU).flat()],
  anda: [['paso1', 170], ['base', 90], ['paso2', 170], ['base', 90]]
};
const sigue = (lista, t) => { t %= lista.reduce((a, x) => a + x[1], 0); for (const [p, d] of lista) { if (t < d) return p; t -= d; } return 'base'; };
const VIDA_YO = ['respira', 'mira', 'respira', 'gorro', 'respira'].flatMap(g => GYO[g]);
const largo = g => GESTO[g].reduce((a, x) => a + x[1], 0);
function enGesto(g, t) { t %= largo(g); for (const [p, d] of GESTO[g]) { if (t < d) return p; t -= d; } return 'base'; }
// En la partida casi siempre respiran, y cada uno suelta un gesto distinto a su ritmo
const ORDEN = ['brazo', 'bosteza', 'mira', 'rasca', 'come'];
function vida(id, t) {
  const lista = ['respira', ORDEN[id % 5], 'respira', 'respira', ORDEN[(id * 3 + 4) % 5], 'respira'];
  const total = lista.reduce((a, g) => a + largo(g), 0); t = (t + id * 1730) % total;
  for (const g of lista) { if (t < largo(g)) return enGesto(g, t); t -= largo(g); }
}

/* Sprites */
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function sprite(filas, pal) {
  const c = lienzo(18, 18), g = c.getContext('2d');
  const cada = f => filas.forEach((l, y) => [...l].forEach((ch, x) => ch !== '.' && f(ch, x + 1, y + 1)));
  g.fillStyle = '#12150a'; cada((_, x, y) => { g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); });
  cada((ch, x, y) => { g.fillStyle = pal[ch]; g.fillRect(x, y, 1, 1); }); return c;
}
const PIEL = [PAL, {...PAL, t: '#c9447e', T: '#81275a', g: '#a9c98a'}, {...PAL, t: '#b8643a', T: '#76361f', q: '#3b4a4a', g: '#8dc48a', G: '#5c9468'}];
const memo = {};
const zombi = (pose, k) => memo[pose + k] ??= sprite(POSE[pose], PIEL[k % 3]);
/* Personaje elegido: se recuerda en este navegador y cambia en todas las pantallas */
let pj = 'A';
const leePj = () => { try { const k = localStorage.getItem('zmd-personaje'); if (k && VAR[k]) pj = k; } catch {} };
addEventListener('storage', leePj);
const elYo = pose => elVar(pj, pose);
const mina = sprite(MINA, PAL), tumba = sprite(TUMBA, PAL);
const portal = Array.from({length: 8}, (_, f) => {
  const c = lienzo(18, 18), g = c.getContext('2d');
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const dx = x - 7.5, dy = (y - 7.5) * 1.12, d = Math.hypot(dx, dy); if (d > 7.6) continue;
    const v = Math.sin(Math.atan2(dy, dx) * 2 + d * 1.1 - f * Math.PI / 4);
    g.fillStyle = d > 6.6 ? '#1b7fa6' : d < 1.6 ? '#fff' : v > .5 ? '#c6f7ff' : v > -.2 ? '#5bdcff' : '#1b6f9c'; g.fillRect(x + 1, y + 1, 1, 1);
  } return c;
});
/* Variantes del superviviente. Cabeza (8 filas), cuerpo (5) y piernas (3).
   La "e" son los ojos, "j" la manga y "B" la mano: las animaciones se montan solas encima. */
const PIERNAS = ['....pppppppp....', '....ppp..ppp....', '....bbb..bbb....'];
const VAR = {
  A: {pal: {N: '#1c2110', e: '#f6ffd0', B: '#5a4030'}, f: ['......jjjj......', '....jjjjjjjj....', '...jjyjjjjjjj...', '...jjJJJJJJjj...', '...jJNNNNNNJj...', '...jJNeNNeNJj...', '...jJNssssNJj...', '....jJJJJJJj....', '..XjjjjyyjjjjX..', '..jjjjjyyjjjjj..', '..jjJjjyyjjJjj..', '..BBJjjyyjjJBB..', '....JJJJJJJJ....']},
  B: {pal: {h: '#a8402a', H: '#d8683c', j: '#efe6c6', J: '#c2b68c', v: '#c8f53c', V: '#8fb51f', f: '#ffd45a', p: '#8a7a4a', B: '#f2bd8d'}, f: ['................', '.....hhhhhh.....', '....hHHhhhhh.h..', '....hhhhhhhhhhh.', '....hssssshh.hh.', '....sesssses.hh.', '....ssssssss.h..', '.....ssSSss.....', '...jvvffffvvj...', '..jjvvvffvvvjj..', '..JjvVvvvvVvjJ..', '..BBvvvvvvvvBB..', '....xxxooxxx....']},
  C: {pal: {a: '#f0cf6a', A: '#c99a3a', H: '#7a4a2c', j: '#f3ead0', J: '#c8bb94', p: '#3f6fa8', P: '#2b4f7e', B: '#f2bd8d'}, f: ['......aaaa......', '.....aaaaaa.....', '.....xxxxxx.....', '..AaaaaaaaaaaA..', '....hssssssh....', '....sesssses....', '....ssssssss....', '.....sHHHHs.....', '...jjpjjjjpjj...', '..jjjppppppjjj..', '..jJjpPppPpjJj..', '..BB.pppppp.BB..', '....pppppppp....']},
  D: {pal: {h: '#2a2433', H: '#51466a', g: '#dcf7ff', j: '#f1f3e6', J: '#b4bba6', t: '#2f9c8f', p: '#46506a', B: '#f2bd8d'}, f: ['......hhhh......', '.....hhhhhh.....', '....hhhhhhhh....', '....hHHhhhhh....', '....hssssssh....', '....gegkkgeg....', '....hssssssh....', '....hsSSSSsh....', '...jjjttttjjj...', '..jjjjttttjjjj..', '..jjJjjttjjJjj..', '..BBJjjttjjJBB..', '....jjjjjjjj....'], l: ['....jjJppJjj....', '....ppp..ppp....', '....bbb..bbb....']},
  E: {pal: {a: '#eceedd', A: '#b4bba6', V: '#1d4058', e: '#8fe6ff', v: '#c8f53c', j: '#4a5060', J: '#30343f', y: '#c8f53c', w: '#eceedd', p: '#2f3340', B: '#23262e'}, f: ['................', '.....avvaaa.....', '....aavvaaaa....', '...aaavvaaaaa...', '...aVVVVVVVVa...', '...aVeVVVVeVa...', '...aVVVVVVVVa...', '....aaAAAAaa....', '...jjyjjjjyjj...', '..jjjyjwwjyjjj..', '..jjJyjwwjyJjj..', '..BBJjjwwjjJBB..', '....xxxooxxx....']},
  F: {pal: {a: '#3f8a58', A: '#2b6140', h: '#b5622a', H: '#d8864a', j: '#5b9be0', J: '#2f5f9c', p: '#5a4632', B: '#f2bd8d'}, f: ['................', '.....aaaaaa.....', '....aaaaaaaa....', '....AAAAAAAA....', '....hssssssh....', '....sesssses....', '....hhhsshhh....', '....hHhhhhHh....', '...jjhhhhhhjj...', '..jJjjhhhhjjJj..', '..JjJjJjJjJjJj..', '..BBjJjJjJjJBB..', '....xxxooxxx....']},
  G: {pal: {s: '#b0744a', S: '#875230', v: '#c8f53c', V: '#8fb51f', j: '#3b404f', J: '#272b36', w: '#f3f6df', p: '#6b3f4a', B: '#b0744a', o: '#e9ecd8'}, f: ['......vvvv......', '......vVvv......', '.....svvvvs.....', '....ssvVvvss....', '....ssssssss....', '....sesssses....', '....ssssssss....', '.....ssSSss.....', '...jjjwwwwjjj...', '..jjjjwkkwjjjj..', '..jjJjwwwwjJjj..', '..BBJjwwwwjJBB..', '....xxoxxoxx....']},
  H: {pal: {B: '#f2bd8d'}, f: ['................', '.....hhhhhh.....', '....hHHhhhhh....', '....hhhhsssh....', '....hsssssss....', '....sesssses....', '....ssssssss....', '.....ssSSss.....', '...jjjjyyjjjj...', '..jjjjjyyjjjjj..', '..jjJjjyyjjJjj..', '..BBJjjyyjjJBB..', '....JjjjjjjJ....']}
};
function poseVar(v, pose) {
  let m = [...VAR[v].f, ...(VAR[v].l || PIERNAS)].map(x => [...x]);
  const pon = (y, x, txt) => [...txt].forEach((ch, i) => { m[y][x + i] = ch; }), ojo = m[5].map((c, i) => c === 'e' ? i : -1).filter(i => i >= 0);
  const cabeza = d => { for (let y = 0; y < 8; y++) m[y] = d < 0 ? [...m[y].slice(1), '.'] : ['.', ...m[y].slice(0, 15)]; };
  const juntas = y => { for (const f of [10, 11]) { pon(f, 2, '..'); pon(f, 12, '..'); } pon(10, 4, 'jj'); pon(10, 10, 'jj'); pon(y, 6, 'BBBB'); pon(y + 1, 6, 'BBBB'); };
  if (pose === 'ojos') ojo.forEach(i => { m[5][i] = v === 'A' ? 'N' : v === 'E' ? 'V' : 'S'; });
  if (pose === 'izq') cabeza(-1); if (pose === 'der') cabeza(1);
  if (pose === 'manos1') juntas(9); if (pose === 'manos2') juntas(10);
  if (pose === 'gorro1' || pose === 'gorro2') { for (const y of [9, 10, 11]) pon(y, 12, '....'); const s = pose === 'gorro2' ? 1 : 0; pon(3, 13 - s, 'BB'); pon(4, 13 - s, 'BB'); pon(5, 13, 'jj'); pon(6, 13, 'jJ'); pon(7, 12, 'jjJ'); pon(8, 12, 'jJ'); }
  if (pose === 'paso1') { pon(14, 4, 'bbb'); pon(15, 4, '...'); } if (pose === 'paso2') { pon(14, 9, 'bbb'); pon(15, 9, '...'); }
  if (pose.startsWith('susto')) { juntas(9); ojo.forEach(i => { const d = i < 8 ? 1 : -1; if (v === 'E') { m[4][i] = m[4][i + d] = m[5][i + d] = 'e'; return; } m[4][i] = m[4][i + d] = m[5][i + d] = 'W'; m[5][i] = 'k'; }); if (v !== 'E') pon(7, 7, 'kk'); }
  let f = m.map(x => x.join(''));
  if (pose === 'baja') f = f.map((x, i) => i === 0 ? '.'.repeat(16) : i <= 12 ? f[i - 1] : x);
  if (pose === 'susto1') f = f.map(x => x.slice(1) + '.'); if (pose === 'susto2') f = f.map(x => '.' + x.slice(0, 15));
  return f;
}
const elVar = (v, pose) => memo['var' + v + pose] ??= sprite(poseVar(v, pose), {...PAL, e: '#15180a', W: '#fff6d8', ...VAR[v].pal});
const VIDA_VAR = ['respira', 'gorro', 'mira', 'manos', 'respira', 'susto', 'anda', 'anda', 'anda'].flatMap(g => GYO[g]);
const LETRA = {S: ['.###.','#...#','#....','.###.','....#','#...#','.###.'], Z: ['#####','....#','...#.','..#..','.#...','#....','#####'], '*': ['.....','..#..','#.#.#','.###.','#.#.#','..#..','.....'], '@': ['.###.','#...#','#.###','#.#.#','#.##.','#....','.###.'], '^': ['..#..','..##.','.###.','.####','#####','#####','.###.'], M: ['#...#','##.##','#.#.#','#.#.#','#...#','#...#','#...#'], x: ['.....','.....','#...#','.#.#.','..#..','.#.#.','#...#']};
const TONO = {S: '#c8f53c', Z: '#ff6a5e', '*': '#ffac3b', '@': '#6fdcff', '^': '#ff8a3b', M: '#fff', x: '#7d8a44'};
function letra(g, l, x, y, col) { g.fillStyle = col || TONO[l]; LETRA[l].forEach((f, b) => [...f].forEach((q, a) => q === '#' && g.fillRect(x + 3 + a * 2, y + 1 + b * 2, 2, 2))); }
const azar = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function luz(g, x, y, r, c) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, '#0000'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
const pinta = (g, c, x, y, a = 1, b = 1) => { g.fillStyle = c; g.fillRect(x, y, a, b); };

/* Tablero visto desde arriba, como en el juego */
const suelos = {};
function suelo(W, H, borde) {
  const id = W + 'x' + H + borde; if (suelos[id]) return suelos[id];
  const w = (W + 2) * T, h = (H + 2) * T, c = lienzo(w, h), g = c.getContext('2d'), R = azar(W * 97 + H), el = a => a[Math.floor(R() * a.length)], n = k => Math.floor(R() * k);
  pinta(g, '#29310f', 0, 0, w, h);
  for (let r = 0; r < H + 2; r++) for (let k = 0; k < W + 2; k++) {
    const x = k * T, y = r * T, den = !borde || (r > 0 && k > 0 && r <= H && k <= W);
    if (den) pinta(g, (r + k) % 2 ? '#526426' : '#4b5c22', x, y, T, T);
    for (let i = 0; i < 5; i++) pinta(g, el(den ? ['#5f7330', '#435219', '#6b8038'] : ['#343d15', '#222909']), x + n(14), y + n(14), 1 + n(2), 1);
    if (den && R() < .13) { const a = x + 3 + n(8), b = y + 4 + n(8); pinta(g, '#7f9a3f', a, b, 1, 3); pinta(g, '#93b04a', a + 2, b - 1, 1, 4); pinta(g, '#7f9a3f', a + 4, b + 1, 1, 2); }
  }
  if (borde) {
    const al = '#aeb59a', po = (x, y) => { pinta(g, '#1a130a', x - 2, y - 1, 5, 15); pinta(g, '#7a5530', x - 1, y, 3, 13); pinta(g, '#a47743', x - 1, y, 1, 13); };
    [T - 10, T - 5, h - T + 4, h - T + 9].forEach((y, k) => { pinta(g, al, 8, y, w - 16, 1); for (let x = 12 + k % 2 * 5; x < w - 10; x += 8) { pinta(g, al, x, y - 1); pinta(g, al, x + 1, y + 1); } });
    [6, 10, w - 11, w - 7].forEach((x, k) => { pinta(g, al, x, 8, 1, h - 16); for (let y = 14 + k % 2 * 3; y < h - 10; y += 8) { pinta(g, al, x - 1, y); pinta(g, al, x + 1, y + 1); } });
    for (let k = 0; k <= W + 1; k += 3) { po(k * T + 8, 1); po(k * T + 8, h - T + 1); } po(w - 8, 1); po(w - 8, h - T + 1);
    for (let r = 3; r < H + 1; r += 3) { po(8, r * T + 1); po(w - 8, r * T + 1); }
  }
  return suelos[id] = c;
}
const TAB = {
  aguantar: {W: 15, H: 7, yo: [4, 3], z: [[1, 9], [4, 12], [6, 7]], m: [[2, 5], [0, 13], [5, 10], [3, 1]], t: [[1, 1], [6, 13]]},
  todos: {W: 20, H: 10, yo: [6, 8], z: [[1, 3], [2, 15], [4, 12], [0, 9], [8, 17], [9, 5], [5, 1], [3, 18]], m: [[2, 6], [1, 12], [4, 9], [5, 14], [7, 11], [8, 2], [3, 1], [9, 9], [6, 18], [0, 16], [7, 5], [9, 14], [2, 10], [5, 4]], t: [[8, 12], [1, 18]]},
  fin: {W: 15, H: 7, muerto: 1, yo: [3, 6], z: [[3, 7], [1, 11], [5, 3]], m: [[2, 4], [0, 13], [5, 10]], t: [[1, 1]]}
};
function tablero(c, g, t, k, cmd) {
  const b = TAB[k], w = (b.W + 2) * T, h = (b.H + 2) * T; talla(c, w, h);
  if (cmd) {
    pinta(g, '#14180a', 0, 0, w, h);
    for (let r = 0; r < b.H; r++) for (let q = 0; q < b.W; q++) pinta(g, '#56612a', (q + 1) * T + 7, (r + 1) * T + 7, 2, 2);
    for (let q = 0; q < b.W + 2; q++) { letra(g, 'x', q * T, 0); letra(g, 'x', q * T, h - T); } for (let r = 1; r <= b.H; r++) { letra(g, 'x', 0, r * T); letra(g, 'x', w - T, r * T); }
    const L = (l, [r, q]) => { pinta(g, '#14180a', (q + 1) * T, (r + 1) * T, T, T); letra(g, l, (q + 1) * T, (r + 1) * T); };
    b.t.forEach(o => L('@', o)); b.m.forEach(o => L('*', o)); b.z.forEach(o => L('Z', o)); L(b.muerto ? 'M' : 'S', b.yo); return;
  }
  g.drawImage(suelo(b.W, b.H, true), 0, 0);
  const P = (s, [r, q]) => g.drawImage(s, (q + 1) * T - 1, (r + 1) * T - 1), som = ([r, q]) => sombra(g, (q + 1.5) * T, (r + 2) * T - 1);
  b.t.forEach(o => P(portal[Math.floor(t / 110) % 8], o)); b.m.forEach(o => P(mina, o));
  [...b.z.map((o, i) => [o, () => { som(o); P(zombi(vida(i, t), i), o); }]), [b.yo, () => { som(b.yo); P(b.muerto ? tumba : elYo(sigue(VIDA_YO, t)), b.yo); }]].sort((x, y) => x[0][0] - y[0][0]).forEach(x => x[1]());
  const x = (b.yo[1] + 1.5) * T, y = (b.yo[0] + 1.5) * T, n = g.createRadialGradient(x, y, T * 1.5, x, y, T * 9);
  n.addColorStop(0, '#0a0e1c00'); n.addColorStop(1, '#0a0e1c80'); g.fillStyle = n; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'lighter'; luz(g, x, y, T * 3.4, '#e8ff9018');
  b.t.forEach(([r, q]) => luz(g, (q + 1.5) * T, (r + 1.5) * T, 16, '#2fb8ff66'));
  b.m.forEach(([r, q]) => (Math.floor(t / 450) + r + q) % 2 === 0 && luz(g, (q + 1.5) * T, (r + 1.5) * T, 9, '#ff9a2b88'));
  g.globalCompositeOperation = 'source-over';
}
const sombra = (g, x, y) => { g.fillStyle = '#0d110577'; g.fillRect(x - 5, y - 2, 10, 4); g.fillRect(x - 7, y - 1, 14, 2); };
function talla(c, w, h) { if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } }

/* Noche de lado, para la portada */
let noche;
function fondoNoche() {
  if (noche) return noche; const w = 320, h = 180, c = lienzo(w, h), g = c.getContext('2d'), R = azar(7), n = k => Math.floor(R() * k);
  const cielo = ['#12160b', '#171c0d', '#1e2410', '#272e13', '#323b17', '#3f4a1b'];
  for (let y = 0; y < 128; y++) for (let x = 0; x < w; x++) { const v = y / 128 * 5.4 + ((x + y) % 2 ? .28 : -.02) + ((x % 4 === y % 4) ? .12 : 0); pinta(g, cielo[Math.min(5, Math.floor(v))], x, y); }
  for (let i = 0; i < 46; i++) pinta(g, ['#5f6b34', '#8f9c55', '#d7e29a'][n(3)], n(w), n(70));
  const mx = 172, my = 21;
  for (let y = -34; y < 35; y++) for (let x = -34; x < 35; x++) { const d = Math.hypot(x, y); if (d < 18) pinta(g, x + y > 13 ? '#c9d38a' : '#eaf2b4', mx + x, my + y); else if (d < 24 && (x + y) % 2) pinta(g, '#3f4a1b', mx + x, my + y); }
  [[-7, -6, 4], [4, 4, 5], [-6, 8, 3], [8, -8, 3]].forEach(([x, y, r]) => { for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) if (Math.hypot(a, b) < r) pinta(g, a + b < -r * .6 ? '#aeb972' : '#cfd993', mx + x + a, my + y + b); });
  for (let x = 0; x < w; x++) { const y = 112 + Math.round(Math.sin(x / 31) * 5 + Math.sin(x / 13) * 2); pinta(g, '#1d230f', x, y, 1, 40); }
  const arbol = (x, y, l, a, gr) => { if (l < 3) return; for (let i = 0; i < l; i++) pinta(g, '#10140a', Math.round(x + Math.cos(a) * i), Math.round(y + Math.sin(a) * i), gr, gr); const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; arbol(X, Y, l * .68, a - .55 - R() * .3, Math.max(1, gr - 1)); arbol(X, Y, l * .62, a + .45 + R() * .4, Math.max(1, gr - 1)); };
  arbol(14, 132, 34, -1.5, 4); arbol(300, 134, 38, -1.65, 4); arbol(236, 122, 16, -1.5, 2); arbol(90, 121, 14, -1.6, 2);
  pinta(g, '#3d4a1b', 0, 132, w, 48); for (let i = 0; i < 900; i++) { const y = 133 + n(47); pinta(g, ['#4b5c22', '#526426', '#34400f', '#5f7330'][n(4)], n(w), y, 1 + n(3), 1); }
  for (let i = 0; i < 70; i++) { const a = n(w), b = 136 + n(40); pinta(g, '#7f9a3f', a, b, 1, 3); pinta(g, '#93b04a', a + 2, b - 1, 1, 4); }
  for (const y of [121, 126, 131]) { pinta(g, '#8d957a', 0, y, w, 1); for (let x = y % 7; x < w; x += 8) { pinta(g, '#8d957a', x, y - 1); pinta(g, '#8d957a', x + 1, y + 1); } }
  for (let x = 6; x < w; x += 34) { pinta(g, '#1a130a', x - 2, 115, 6, 23); pinta(g, '#6b4a2a', x - 1, 116, 4, 21); pinta(g, '#93683a', x - 1, 116, 1, 21); }
  return noche = c;
}
function hoguera(g, x, y, t) { // x, y: centro del suelo
  const f = Math.floor(t / 100), n = k => ((Math.sin(k * 12.9898 + f * 4.137) * 43758.5453) % 1 + 1) % 1;
  sombra(g, x, y);
  [[-9, 0], [-6, 2], [-2, 3], [3, 3], [6, 2], [8, 0]].forEach(([a, b]) => { pinta(g, '#12150a', x + a - 1, y + b - 2, 5, 4); pinta(g, '#8b8f78', x + a, y + b - 1, 3, 2); pinta(g, '#b9bda6', x + a, y + b - 1, 2, 1); });
  for (let i = -7; i < 8; i++) { const a = Math.round(i / 3.5); pinta(g, '#5b3420', x + i, y - 2 + a, 1, 2); pinta(g, '#7a4a2c', x + i, y - 2 - a, 1, 2); }
  const capa = (alto, ancho, col, k) => { for (let h = 0; h < alto; h++) { const q = h / alto, w = Math.max(1, Math.round(ancho * Math.sin(Math.PI * (.32 + q * .68)) + (n(h + k) - .5) * 1.6)), d = Math.round(Math.sin(f * .9 + h * .55) * q * 2); pinta(g, col, x - (w >> 1) + d, y - 2 - h, w, 1); } };
  capa(17 + Math.round(n(1) * 3), 11, '#e8512b', 3); capa(12 + Math.round(n(2) * 3), 8, '#ffa531', 40); capa(7 + Math.round(n(5) * 2), 5, '#fff3a0', 80);
  for (let i = 0; i < 4; i++) { const v = (t / 1500 + i * .27) % 1; if (t) pinta(g, v < .5 ? '#ffd08a' : '#e8612b', Math.round(x + Math.sin(i * 9 + v * 7) * 6), Math.round(y - 16 - v * 26), 1, 1); }
}
function inicio(c, g, t, cmd, quieto) {
  talla(c, 320, 180);
  const fila = [[22, 142], [58, 152], [100, 143], [140, 154], [204, 146]], y0 = 148;
  if (cmd) {
    pinta(g, '#14180a', 0, 0, 320, 180); for (let y = 0; y < 11; y++) for (let x = 0; x < 20; x++) pinta(g, '#333b18', x * 16 + 7, y * 16 + 7, 2, 2);
    const L = (l, x, y) => { pinta(g, '#14180a', x * 16, y * 16, 16, 16); letra(g, l, x * 16, y * 16); };
    [[1, 9], [3, 9], [6, 9], [9, 9], [11, 9]].forEach(([x, y], i) => L('Z', x + (Math.floor(t / 900 + i * .4) % 2), y)); L('^', 15, 9); L('S', 17, 9); return;
  }
  g.drawImage(fondoNoche(), 0, 0);
  // cada 11 segundos el zombi más cercano se asoma a la hoguera y le da un susto
  const ciclo = t % 11000, sus = !quieto && ciclo > 8300;
  fila.forEach(([x, y], i) => { const a = i === 1, d = a && !quieto ? Math.round(Math.sin(t / 2600 + i) * 9) : 0; sombra(g, x + d + 8, y + 16); g.drawImage(zombi(a ? enGesto('anda', t) : i === 4 ? (sus ? enGesto('come', ciclo - 8300 + 700) : vida(0, t)) : vida(i, t), i), x + d - 1, y - 1); });
  const x = 267, pose = quieto ? 'manos2' : sus ? (ciclo < 8900 ? 'izq' : sigue(SU, t)) : ciclo < 3900 ? sigue(GYO.manos, ciclo) : ciclo < 6100 ? sigue(GYO.gorro.slice(2), ciclo - 3900) : sigue(GYO.manos, ciclo - 6100);
  sombra(g, x + 9, y0 + 16); g.drawImage(elYo(pose), x, y0 - 1); hoguera(g, 248, y0 + 15, t);
  g.globalCompositeOperation = 'lighter'; const v = quieto ? 0 : Math.sin(t / 130) * 2 + Math.sin(t / 47); luz(g, 248, y0 + 6, 74 + v * 2, '#ff8a2b52'); luz(g, 248, y0 + 6, 26 + v, '#ffd06040'); g.globalCompositeOperation = 'source-over';
}
/* Dibujos de las dos tarjetas de modo: 132 x 56 */
function modo(c, g, t, k, cmd) {
  talla(c, 132, 56); const L = (l, x, y) => letra(g, l, x, y);
  const esc = k === 'aguantar' ? {yo: [58, 20], z: [[22, 8], [98, 14], [30, 34]], m: [], t: []} : {yo: [104, 20], z: [[8, 6], [26, 30], [50, 10]], m: [[74, 30], [78, 4]], t: []};
  if (cmd) { pinta(g, '#14180a', 0, 0, 132, 56); for (let y = 0; y < 4; y++) for (let x = 0; x < 9; x++) pinta(g, '#333b18', x * 16 + 5, y * 16 + 3, 2, 2); esc.z.forEach(p => L('Z', ...p)); esc.m.forEach(p => L('*', ...p)); L('S', ...esc.yo); return; }
  g.drawImage(suelo(9, 4, false), -6, -6);
  esc.m.forEach(([x, y]) => g.drawImage(mina, x, y));
  [...esc.z.map((p, i) => [p, 1, i]), [esc.yo, 0]].sort((a, b) => a[0][1] - b[0][1]).forEach(([p, z, i]) => { sombra(g, p[0] + 9, p[1] + 17); g.drawImage(z ? zombi(vida(i + 4, t), i) : elYo(sigue(VIDA_YO, t)), ...p); });
  if (k === 'todos') { // explosión sobre la mina
    const f = Math.floor(t / 120) % 14, x = 83, y = 39; if (f < 5) { const r = [5, 10, 13, 14, 12][f]; for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { const d = Math.hypot(a, b) / r; if (d < 1 && (f < 3 || (a * 7 + b * 13 & 3) > f - 3)) pinta(g, d < .4 && f < 3 ? '#fff3a0' : d < .7 ? '#ffb13b' : '#e8612b', x + a, y + b); } }
  }
  const [x, y] = esc.yo, n = g.createRadialGradient(x + 9, y + 9, 14, x + 9, y + 9, 90); n.addColorStop(0, '#0a0e1c00'); n.addColorStop(1, '#0a0e1ca0'); g.fillStyle = n; g.fillRect(0, 0, 132, 56);
}
function mapa(c, g, W, H) { // miniatura a escala, 4 pixeles por casilla
  if (c.dataset.hecho === W + 'x' + H) return; c.dataset.hecho = W + 'x' + H;
  talla(c, W * 4, H * 4); const R = azar(W * 31 + H), a = W * H; pinta(g, '#4b5c22', 0, 0, W * 4, H * 4);
  const p = (n, col) => { for (let i = 0; i < n; i++) pinta(g, col, 4 * Math.floor(R() * W), 4 * Math.floor(R() * H), 3, 3); };
  p(Math.floor(a * .1), '#ffac3b'); p(Math.max(1, Math.floor(a * .05)), '#ff6a5e'); p(Math.max(1, Math.floor(a * .01)), '#6fdcff'); pinta(g, '#f6ffd0', 4 * (W >> 1), 4 * (H >> 1), 4, 4);
}

function dibuja(c, t, quieto) {
  const g = c.getContext('2d'), [que, cmd] = c.dataset.zmd.split('|'), [a, b] = que.split(':'); if (!g || !a || a[0] === '{') return;
  g.imageSmoothingEnabled = false;
  if (a === 'inicio') return inicio(c, g, t, cmd, quieto);
  if (a === 'tablero' && TAB[b]) return tablero(c, g, t, b, cmd);
  if (a === 'modo') return modo(c, g, t, b, cmd);
  if (a === 'mapa') return mapa(c, g, ...b.split('x').map(Number));
  talla(c, 18, 18); g.clearRect(0, 0, 18, 18);
  if (a === 'gesto') g.drawImage(zombi(quieto ? {brazo: 'brazo2', bosteza: 'boca2', rasca: 'rasca2', mira: 'izq', anda: 'paso1', come: 'come1'}[b] || 'base' : enGesto(b, t), +(c.dataset.piel || 0)), 0, 0);
  if (a === 'var') g.drawImage(elVar(b, quieto ? 'base' : sigue(VIDA_VAR, t + b.charCodeAt(0) * 1700)), 0, 0);
  if (a === 'cara') { g.drawImage(zombi('base', 0), 1, 1, 16, 9, 1, 5, 16, 9); if (b === 'no') { g.globalCompositeOperation = 'source-atop'; pinta(g, '#3a4319', 0, 0, 18, 18); g.globalCompositeOperation = 'source-over'; } }
  if (a === 'cosa') g.drawImage({mina, portal: portal[Math.floor(t / 110) % 8], yo: elYo('base'), zombi: zombi('base', 0), tumba}[b], 0, 0);
}
const calma = matchMedia('(prefers-reduced-motion: reduce)'); let antes = -1e9;
function bucle(t) {
  requestAnimationFrame(bucle); if (t - antes < 60) return; antes = t;
  document.querySelectorAll('canvas[data-zmd]').forEach(c => {
    // lo que no se ve no gasta batería
    const r = c.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
    try { dibuja(c, calma.matches ? 0 : t, calma.matches); } catch (e) { console.error(e); } });
}
// Lo que usan juego.js y la página del portfolio
window.ZMD = {
  T, NOMBRES: {A: 'Capucha', B: 'Exploradora', C: 'Granjero', D: 'Científica', E: 'Motorista', F: 'Leñador', G: 'Punk', H: 'Clásico'},
  zombi, elYo, mina, tumba, portal, VIDA_YO, SU, vida, enGesto, sigue, letra, luz, sombra, suelo, talla,
  actual: () => { leePj(); return pj; }, elige: k => { pj = k; try { localStorage.setItem('zmd-personaje', k); } catch {} } };
leePj(); requestAnimationFrame(bucle);
})();
