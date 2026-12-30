// TODOS LOS PORCENTAJES de los mapas sin fin. Para cambiar el juego, cambia estos numeros.
// POR REPASAR con Jorge: no le cuadran algunos, por ejemplo que las baterias salgan solo en Fin del Mundo.
const GENERAL = {
  salidaCada: 2, // tramos entre salidas
  salidaLejos: 3, // y desde el tramo 8
  zombiMas: 1, // zombis de mas en cada tramo por cada salida que dejas pasar
  tope: 12, // zombis despiertos a la vez
  bueno: 5, // cuanto sube el material principal por cada salida que dejas pasar
  buenoTope: 80,
  ancho: 50, // % de mapas a lo ancho; el resto, a lo largo
  aMano: 10, // % de casas hechas a mano
  tocon: 10, // % de tramos con un tocon hueco
  dormido: 25, // % de casas con alguien dormido (una de cada cuatro)
  oye: { zarza: 3, puerta: 2, rompe: 4, tropiezo: 4 }, // a cuantas casillas se oye
};
/* mat: % de cada material. cosas: de cuantas a cuantas por tramo. zombis: [cuantos, %]. cada: turnos hasta que llega otro.
   casaCada: una casa cada tantos tramos. casas: % de cada tipo */
const NUMEROS = {
  // Bosque Callado
  1.1: {
    mat: { madera: 60, tela: 20, piedra: 20 },
    cosas: [2, 4],
    zombis: [
      [1, 20],
      [2, 45],
      [3, 25],
      [4, 10],
    ],
    cada: 16,
    casaCada: 3,
    casas: { cabana: 40, lenador: 35, caida: 25 },
  },
  // Las Espinas
  1.2: {
    mat: { tela: 60, madera: 40 },
    cosas: [2, 4],
    zombis: [
      [1, 15],
      [2, 40],
      [3, 30],
      [4, 15],
    ],
    cada: 15,
    casaCada: 3,
    casas: { caida: 45, cabana: 30, lenador: 25 },
  },
  // El Precipicio
  1.3: {
    mat: { piedra: 60, madera: 20, tela: 20 },
    cosas: [2, 4],
    zombis: [
      [2, 40],
      [3, 35],
      [4, 20],
      [5, 5],
    ],
    cada: 15,
    casaCada: 3,
    casas: { caida: 50, lenador: 30, ermita: 20 },
  },
  // La Alambrada
  1.4: {
    mat: { cuerda: 50, madera: 30, piedra: 20 },
    cosas: [2, 4],
    zombis: [
      [2, 35],
      [3, 35],
      [4, 20],
      [5, 10],
    ],
    cada: 14,
    casaCada: 3,
    casas: { lenador: 45, cabana: 35, caida: 20 },
  },
  // Autovía Muerta
  2.1: {
    mat: { chatarra: 50, tela: 25, plastico: 25 },
    cosas: [3, 5],
    zombis: [
      [2, 20],
      [3, 35],
      [4, 30],
      [5, 15],
    ],
    cada: 12,
    casaCada: 2,
    casas: { garaje: 50, barrio: 30, tienda: 20 },
  },
  // Calle Fantasma
  2.2: {
    mat: { cable: 55, chatarra: 45 },
    cosas: [3, 5],
    zombis: [
      [3, 30],
      [4, 40],
      [5, 20],
      [6, 10],
    ],
    cada: 11,
    casaCada: 1,
    casas: { tienda: 50, barrio: 30, garaje: 20 },
  },
  // Barrio Vacío
  2.3: {
    mat: { plastico: 50, tela: 20, madera: 15, cable: 15 },
    cosas: [3, 5],
    zombis: [
      [3, 25],
      [4, 40],
      [5, 20],
      [6, 15],
    ],
    cada: 10,
    casaCada: 1,
    casas: { barrio: 60, tienda: 20, garaje: 20 },
  },
  // El Callejón
  2.4: {
    mat: { tornillos: 50, chatarra: 20, madera: 15, piedra: 15 },
    cosas: [3, 5],
    zombis: [
      [3, 25],
      [4, 35],
      [5, 25],
      [6, 15],
    ],
    cada: 10,
    casaCada: 1,
    casas: { garaje: 45, tienda: 35, barrio: 20 },
  },
  // Carretera Perdida
  3.1: {
    mat: { goma: 50, chatarra: 30, cuerda: 20 },
    cosas: [3, 5],
    zombis: [
      [1, 20],
      [2, 40],
      [3, 30],
      [4, 10],
    ],
    cada: 15,
    casaCada: 3,
    casas: { granero: 40, garaje: 35, quemada: 25 },
  },
  // Maizal Maldito
  3.2: {
    mat: { gasolina: 45, cuerda: 20, tela: 20, madera: 15 },
    cosas: [3, 5],
    zombis: [
      [1, 15],
      [2, 40],
      [3, 30],
      [4, 15],
    ],
    cada: 14,
    casaCada: 3,
    casas: { granero: 60, quemada: 25, lenador: 15 },
  },
  // Aguas Negras
  3.3: {
    mat: { acero: 45, goma: 30, madera: 25 },
    cosas: [3, 5],
    zombis: [
      [2, 40],
      [3, 35],
      [4, 20],
      [5, 5],
    ],
    cada: 14,
    casaCada: 3,
    casas: { quemada: 40, caida: 35, ermita: 25 },
  },
  // Fin del Mundo
  3.4: {
    mat: { baterias: 40, acero: 20, gasolina: 20, goma: 20 },
    cosas: [3, 6],
    zombis: [
      [2, 30],
      [3, 35],
      [4, 25],
      [5, 10],
    ],
    cada: 12,
    casaCada: 3,
    casas: { quemada: 50, ermita: 30, granero: 20 },
  },
};
/* lo que se toca desde Ajustes, Desarrollo: se suma a los numeros de arriba */
const PRUEBA = { zombis: 0, cada: 0, casaCada: 0 };

export { GENERAL, NUMEROS, PRUEBA };
