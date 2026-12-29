// Las reglas de la partida: misiones, biomas, edificios, lo que se fabrica y el guardado.

/* Tablon de construir: planos en papel, a tinta hasta que los levantas */
const EDIFICIO = [
  { k: 'hoguera', n: 'Hoguera', d: 'Te calienta y abre lo demás', pide: { madera: 2, piedra: 2 } },
  { k: 'tienda', n: 'Tienda', d: 'Para cambiar de aspecto', pide: { madera: 4, tela: 4 } },
  { k: 'mesa', n: 'Mesa de trabajo', d: 'Para fabricar herramientas', pide: { madera: 2 } },
  { k: 'banco', n: 'Banco', d: 'Para sentarte junto al fuego', pide: { madera: 3 } },
  { k: 'lenera', n: 'Leñera', d: 'Da 1 madera cada 3 salidas', pide: { madera: 6 } },
  { k: 'tendedero', n: 'Tendedero', d: 'Da 1 tela cada 3 salidas', pide: { madera: 2, cuerda: 2 } },
];
const puedeEd = (pt, b) =>
  !pt.hecho[b.k] && (b.k === 'hoguera' || pt.hecho.hoguera) && Object.entries(b.pide).every(([k, v]) => (pt.alm[k] || 0) >= v);
/* Todo lo que se fabrica en la mesa */
const HACE = [
  { k: 'mapa', t: 0, n: 'Mapa', d: 'Eliges adónde ir', pide: { tela: 2, madera: 1 }, fijo: 1 },
  { k: 'hacha', t: 0, n: 'Hacha', d: 'Corta troncos caídos', pide: { madera: 2, piedra: 2 } },
  { k: 'tirachinas', t: 0, n: 'Tirachinas', d: 'Hace ruido lejos y los distrae', pide: { madera: 2, cuerda: 2 } },
  { k: 'gancho', t: 0, n: 'Gancho', d: 'Coge un material a 2 casillas', pide: { cuerda: 4, piedra: 1 } },
  { k: 'palanca', t: 0, n: 'Palanca', d: 'Abre maleteros', pide: { chatarra: 3 }, z: 1 },
  { k: 'alicates', t: 0, n: 'Alicates', d: 'Cortan vallas', pide: { chatarra: 2, cable: 1 }, z: 1 },
  { k: 'linterna', t: 0, n: 'Linterna', d: 'Alumbra lo oscuro', pide: { chatarra: 2, cable: 2, plastico: 1 }, z: 1 },
  { k: 'detector', t: 0, n: 'Detector', d: 'Las minas cercanas brillan', pide: { chatarra: 3, cable: 3 }, z: 1 },
  { k: 'escudo', t: 0, n: 'Escudo de señal', d: 'Para un mordisco', pide: { chatarra: 4, tornillos: 2 }, z: 1 },
  { k: 'despertador', t: 0, n: 'Despertador', d: 'Suena a los 3 turnos y los atrae', pide: { plastico: 2, tornillos: 2 }, z: 1 },
  { k: 'prismaticos', t: 0, n: 'Prismáticos', d: 'Ves lo que ve un zombi lejano', pide: { plastico: 3, cuerda: 1 }, z: 1 },
  { k: 'botas', t: 1, n: 'Botas', d: 'Pisar cristales se oye menos', pide: { tela: 4 } },
  { k: 'guantes', t: 1, n: 'Guantes', d: 'Rebuscar se oye menos', pide: { tela: 2, cuerda: 2 } },
  { k: 'chubasquero', t: 1, n: 'Chubasquero', d: 'Te ven desde más cerca', pide: { plastico: 4, tela: 2 }, z: 1 },
  { k: 'gorra', t: 1, n: 'Gorra con luz', d: 'Ves mejor en lo oscuro', pide: { plastico: 2, cable: 2 }, z: 1 },
  { k: 'zurron', t: 2, n: 'Zurrón', d: '2 huecos de 2', pide: { tela: 2 } },
  { k: 'mochila', t: 2, n: 'Mochila', d: '3 huecos de 3', pide: { tela: 6, madera: 2 } },
  { k: 'monte', t: 2, n: 'Mochila de monte', d: '4 huecos de 4', pide: { tela: 6, cuerda: 4, plastico: 4 }, z: 1 },
  { k: 'mochilon', t: 2, n: 'Mochilón', d: '5 huecos de 5', pide: { tela: 8, goma: 4, tornillos: 4 }, z: 2 },
];
const BOLSA = { zurron: 1, mochila: 2, monte: 3, mochilon: 4 };
const cosaH = (k) => HACE.find((h) => h.k === k);
const tieneM = (pt, o) => Object.entries(o.pide).every(([k, v]) => (pt.alm[k] || 0) >= v);
const previa = (pt, o) => o.t !== 2 || !BOLSA[o.k] || BOLSA[o.k] === 1 || !!pt.hecho[Object.keys(BOLSA)[BOLSA[o.k] - 2]];
const puedeH = (pt, o) => !pt.hecho[o.k] && !o.z && previa(pt, o) && tieneM(pt, o);
const bolsaDe = (pt) => (pt.hecho.mochilon ? 4 : pt.hecho.monte ? 3 : pt.hecho.mochila ? 2 : pt.hecho.zurron ? 1 : 0);
/* La partida se guarda sola en este navegador: al construir, fabricar, cambiarte o volver */
const CAJON = 'retro-zmd-partida';
const guardaP = (n) => {
  const pt = { ...n.pt, alm: { ...n.pt.alm } };
  for (const k of n.casa ? n.trae : n.contada ? n.guarda : []) if (k) pt.alm[k]++;
  try {
    localStorage.setItem(CAJON, JSON.stringify({ v: 1, pt, vista: n.vista }));
  } catch {}
};
const cargaP = (n) => {
  try {
    const d = JSON.parse(localStorage.getItem(CAJON));
    if (d?.v !== 1) return null;
    const b = nueva();
    d.pt.duda ??= 1; // las partidas de antes de la pregunta ya iban con tutorial
    n.vista = d.vista;
    const pt = { ...b, ...d.pt, traje: { ...b.traje, ...d.pt.traje }, alm: { ...b.alm, ...d.pt.alm }, prod: { ...b.prod, ...d.pt.prod } };
    avanza(pt);
    return pt;
  } catch {
    return null;
  }
};
/* Mapa: 3 zonas con 4 biomas. pide: materiales; reto: lo que hay que conseguir */
const BIOMAS = [
  { id: '1.1', n: 'Bosque Callado', ic: 'i_bosque1', m: 'madera', tb: ['tela', 'piedra'], z: 1 },
  {
    id: '1.2',
    n: 'Las Espinas',
    ic: 'i_espinas1',
    m: 'tela',
    tb: ['madera'],
    z: 1,
    pide: { madera: 2 },
    reto: ['Despista a un zombi', 1, 'desp'],
  },
  {
    id: '1.3',
    n: 'El Precipicio',
    ic: 'i_precipicio2',
    m: 'piedra',
    tb: ['madera', 'tela'],
    z: 1,
    pide: { tela: 3 },
    reto: ['Despista a 3 zombis', 3, 'desp'],
  },
  {
    id: '1.4',
    n: 'La Alambrada',
    ic: 'i_alambrada',
    m: 'cuerda',
    tb: ['madera', 'piedra'],
    z: 1,
    pide: { piedra: 3 },
    reto: ['Escapa sin que te vean', 1, 'limpio'],
  },
  {
    id: '2.1',
    n: 'Autovía Muerta',
    ic: 'i_autovia',
    m: 'chatarra',
    tb: ['tela', 'plastico'],
    z: 2,
    pide: { cuerda: 3, madera: 3 },
    reto: ['Techo y paredes en la casa', 2, 'casa'],
  },
  {
    id: '2.2',
    n: 'Calle Fantasma',
    ic: 'i_calle',
    m: 'cable',
    tb: ['chatarra'],
    z: 3,
    pide: { chatarra: 4 },
    reto: ['Que suene una alarma y escapes', 1, 'alarma'],
  },
  {
    id: '2.3',
    n: 'Barrio Vacío',
    ic: 'i_barrio',
    m: 'plastico',
    tb: ['tela', 'madera', 'cable'],
    z: 3,
    pide: { cable: 4 },
    reto: ['Despista a 5 en una salida', 5, 'cinco'],
  },
  {
    id: '2.4',
    n: 'El Callejón',
    ic: 'i_callejon',
    m: 'tornillos',
    tb: ['madera', 'piedra', 'chatarra'],
    z: 3,
    pide: { plastico: 5 },
    reto: ['Abre 3 maleteros', 3, 'maletero'],
  },
  {
    id: '3.1',
    n: 'Carretera Perdida',
    ic: 'i_carretera',
    m: 'goma',
    tb: ['chatarra', 'cuerda'],
    z: 2,
    pide: { tornillos: 5 },
    reto: ['Ten la linterna', 1, 'linterna'],
  },
  {
    id: '3.2',
    n: 'Maizal Maldito',
    ic: 'i_maizal',
    m: 'gasolina',
    tb: ['cuerda', 'tela', 'madera'],
    z: 2,
    pide: { goma: 6 },
    reto: ['Escapa 3 veces seguidas', 3, 'racha'],
  },
  {
    id: '3.3',
    n: 'Aguas Negras',
    ic: 'i_aguas',
    m: 'acero',
    tb: ['goma', 'madera'],
    z: 2,
    pide: { gasolina: 6 },
    reto: ['Escapa sin que te vean', 1, 'oscuro'],
  },
  {
    id: '3.4',
    n: 'Fin del Mundo',
    ic: 'i_fin',
    m: 'baterias',
    tb: [],
    z: 2,
    pide: { acero: 8 },
    reto: ['Aguanta 100 turnos', 100, 'cien'],
  },
];
const bio = (id) => BIOMAS.find((b) => b.id === id);
const tieneTodo = (pt, b) => Object.entries(b.pide || {}).every(([k, v]) => (pt.alm[k] || 0) >= v);
const sigue_ = (pt, b) => {
  const i = BIOMAS.indexOf(b);
  return i < 1 || pt.abiertos.includes(BIOMAS[i - 1].id);
};
const puede = (pt, b) => sigue_(pt, b) && tieneTodo(pt, b) && (pt.retos[b.reto?.[2]] || 0) >= (b.reto?.[1] || 0);
/* El claro: misiones y reparto. Bioma: zombis al empezar, cada cuantos turnos entra otro y maximo a la vez */
const SITIO = {
  1.1: { mapas: ['linde', 'claro1'], combo: [1, 14], zs: 2, cada: 40, max: 4, hay: ['madera', 'madera', 'tela', 'piedra', 'madera'] },
  1.2: { mapas: ['zarzal'], combo: [3], zs: 2, cada: 35, max: 4, hay: ['tela', 'tela', 'madera', 'tela', 'madera'] },
  // el tutorial: siempre iguales y sin que entre nadie mas. zombi: quieto o de ronda
  t1: { tuto: 1, mapas: ['t1'], lados: [2, 10, 2, 2], sue: 9, zombi: 'quieto' },
  t2: { tuto: 2, mapas: ['t2'], lados: [5, 5, 5, 5], sue: 1, zombi: 'ronda' },
  t3: { tuto: 3, mapas: ['t3'], lados: [2, 2, 10, 2], sue: 3, zombi: 'quieto' },
  t4: { tuto: 4, mapas: ['t4'], lados: [10, 3, 10, 3], sue: 4, zombi: 'quieto' },
};
const MISION = [
  { t: 'La primera noche', d: 'Enciende una hoguera', k: 'hoguera', ed: 1, pide: { madera: 2, piedra: 2 }, ya: 'Ya no tiemblas' },
  { t: 'Manos a la obra', d: 'Monta la mesa de trabajo', k: 'mesa', ed: 1, pide: { madera: 2 }, ya: 'Ya puedes fabricar' },
  { t: 'Manos vacías', d: 'Hazte un zurrón en la mesa', k: 'zurron', mesa: 1, pide: { tela: 2 }, ya: 'Ahora caben dos cosas distintas' },
  { t: 'Trazar el camino', d: 'Dibuja un mapa en la mesa', k: 'mapa', mesa: 1, pide: { tela: 2, madera: 1 }, ya: 'Ahora eliges adónde ir' },
  {
    t: 'Tierra de espinas',
    d: 'Abre Las Espinas en el mapa',
    k: '1.2',
    pide: { madera: 2 },
    reto: ['Despista a un zombi', 1, 'desp'],
    ya: 'Las Espinas, abierto',
  },
  { t: 'Bajo la lona', d: 'Levanta la tienda', k: 'tienda', ed: 1, pide: { madera: 4, tela: 4 }, ya: 'Ya puedes cambiarte' },
  { t: 'El filo', d: 'Hazte un hacha en la mesa', k: 'hacha', mesa: 1, pide: { madera: 2, piedra: 2 }, ya: 'Corta los troncos caídos' },
];
/* La mision que toca es siempre la primera sin hacer, aunque te hayas adelantado con alguna de despues */
const avanza = (pt) => {
  const i = MISION.findIndex((m) => !pt.hecho[m.k] && !pt.abiertos.includes(m.k));
  pt.mis = i < 0 ? MISION.length : i;
};
/* Lo que falta para la mision, contando lo que llevas encima: [[material, cuanto]] */
const faltan = (pt, lista) =>
  Object.entries(MISION[pt.mis]?.pide || {})
    .map(([k, v]) => [k, v - (pt.alm[k] || 0) - lista.filter((x) => x === k).length])
    .filter((f) => f[1] > 0);
const nueva = () => ({
  alm: { madera: 0, chatarra: 0, tela: 0, piedra: 0 },
  hecho: {},
  mis: 0,
  retos: {},
  abiertos: ['1.1'],
  traje: { color: 0 },
  mano: '',
  sal: 0,
  esc: 0,
  racha: 0,
  mejor: 0,
  mat: 0,
  diario: [],
  prod: { lenera: 0, tendedero: 0 },
  duda: 0, // si ya has contestado a la pregunta del espiritu
  salta: 0, // si has dicho que te apanas solo
});
const LEVANTA = { e: 'tienda', n: 'lenera', b: 'banco', d: 'tendedero', m: 'mesa' };
const ZONA_N = ['', 'la ciudad', 'lo oscuro'];

export {
  BIOMAS,
  BOLSA,
  EDIFICIO,
  HACE,
  LEVANTA,
  MISION,
  SITIO,
  ZONA_N,
  avanza,
  bio,
  bolsaDe,
  cargaP,
  cosaH,
  faltan,
  guardaP,
  nueva,
  previa,
  puede,
  puedeEd,
  puedeH,
  sigue_,
};
