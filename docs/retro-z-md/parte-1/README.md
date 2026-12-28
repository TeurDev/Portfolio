# Retro Z-MD · Parte 1: sigilo

Todo lo que hay en la parte 1, para revisarlo de un vistazo. Las animaciones se mueven solas.

**Probarlo:** https://teurdev.github.io/Portfolio/retro-z-md/pruebas/ (página de pruebas, sin enlaces desde la web y fuera de los buscadores)

El juego de siempre no ha cambiado: esta parte vive aparte, en `public/retro-z-md/pruebas/`.

- [Lo que ha cambiado](#lo-que-ha-cambiado)
- [Mecánicas](#mecánicas)
- [Choques](#choques)
- [Escondites](#escondites)
- [Suelos](#suelos)
- [Combinaciones](#combinaciones)
- [Plantas](#plantas)
- [Pantallas y mando](#pantallas-y-mando)
- [Guardado para después](#guardado-para-después)

## Lo que ha cambiado

| Antes (clásico) | Ahora (parte 1) |
|---|---|
| Los zombis siempre saben dónde estás | Solo te persiguen si te ven o te oyen |
| Tablero vacío | Muros, ventanas, árboles, coches y escondites |
| Minas a la vista | Minas enterradas, cada vez más difíciles de ver |
| Ganas al aguantar o al acabar con todos | Ganas al llegar a la salida con lo que hayas recogido |
| Valla en el borde | El mundo sigue más allá: 14 combinaciones de paisajes |
| Un porrazo igual en todas partes | Una reacción distinta en cada borde |

## Mecánicas

### Te ven, te buscan, te escondes

Al verte, el zombi levanta los brazos y se queda **un turno parado**: es tu ventaja. Después te persigue, pero cojea y pierde un paso de cada cuatro. Si te pierde de vista, va al último sitio donde te vio y busca unos turnos antes de rendirse.

- Ojo rojo: te ve.
- Ojo amarillo: te busca.

![Un zombi te ve, corres a un arbusto y te pierde](img/sigilo-verte.gif)

### Hasta dónde ven

Ven a **5 casillas**. Los muros, los árboles, los coches, las cajas y los arbustos les tapan la vista. Toca a un zombi (o pasa el ratón) y verás su zona un par de segundos.

![Zona de visión de un zombi](img/vision.gif)

### Esconderse

Dentro de un arbusto no te ven, salvo que estén **pegados a ti**. Se sacude al entrar y al salir.

![Entrar y salir de un arbusto](img/esconderse.gif)

### Recoger hace ruido

Sobre la madera, el botón del centro se convierte en una mano. Recoger cuesta un turno y se oye a **4 casillas**: los zombis van a mirar.

![Recoger madera y que un zombi lo oiga](img/recoger-y-ruido.gif)

### Ventanas

Se ve lo que hay detrás. Si chocas con una entera, la rompes y suena a **6 casillas**. Por una rota puedes pasar, pero pisar los cristales suena a **5**.

![Romper una ventana y pasar por ella](img/ventanas.gif)

### Minas enterradas

La luz late más fuerte y más rápido cuanto más te acercas. La explosión se oye a **8 casillas**. Los zombis también las pisan si van detrás de ti.

![Los tres tipos de mina](img/minas.gif)

### Obstáculos

| | Corta el paso | Tapa la vista |
|---|---|---|
| Muro | Sí | Sí |
| Árbol, coche, caja | Sí | Sí |
| Ventana entera | Sí | No |
| Ventana rota | No | No |
| Tocón, tronco, boca de incendio, barrera | Sí | No |
| Arbusto o escondite | No | Sí |

Ningún muro toca el borde del mapa, así que siempre se puede rodear.

### Salir, perder y volver a casa

- **Salida:** te quedas con lo que llevas.
- **Te pillan o pisas una mina:** lo pierdes todo. Con el modo fácil, conservas la mitad.
- **Casita:** vuelves a la hoguera cuando quieras, pero pierdes lo que llevas.

## Choques

![Un choque distinto en cada borde](img/choques.gif)

| Borde | Qué pasa |
|---|---|
| Bosque | Porrazo y caen hojas |
| Niebla | Entra, unos ojos le miran, sale corriendo y dice que no |
| Maizal | Se mete y sale con paja en la cabeza |
| Zarzas | Se pincha y da un bote |
| Barranco | Se tambalea en el borde y caen piedras |
| Pantano | Se hunde y sale chorreando |
| Ciudad, tapia y valla rendida | El porrazo clásico |
| Carreteras | Porrazo, y salta la alarma del coche más cercano |

### La alarma

Suena y parpadea **el coche que tengas más cerca**, con las luces en su sitio. Se oye a **9 casillas**, más que una explosión, y el círculo naranja marca hasta dónde llega. Los zombis que estén dentro van a mirar junto al coche, así que toca correr o esconderse.

![La alarma atrae a los zombis](img/alarma-zombis.gif)

![Alarma en las tres carreteras](img/alarma.gif)

## Escondites

En la ciudad, los arbustos se cambian por estos ocho:

![Escondites de ciudad](img/escondites-ciudad.gif)

## Suelos

![Los nueve suelos](img/suelos.png)

## Combinaciones

Las plantas del borde se mecen despacio, sin parar. De vez en cuando, un lado de casas sale como tapia, o aparece la valla rendida en el campo.

| | Combinación | Bordes | Suelo |
|---|---|---|---|
| 1 | La granja | Maizal, valla, bosque | Tierra y hierba |
| 2 | Linde del bosque | Bosque, zarzas, niebla | Hojarasca |
| 3 | Maizal perdido | Maizal, niebla | Campo arado |
| 4 | El zarzal | Zarzas, bosque | Césped |
| 5 | Cerca vieja | Valla, bosque | Pasto seco |
| 6 | Orilla del pantano | Pantano, bosque, niebla | Barro |
| 7 | El acantilado | Barranco, zarzas, bosque | Pasto seco |
| 8 | Fin del mundo | Barranco, niebla | Césped |
| 9 | El barrio | Casas | Adoquín |
| 10 | La avenida | Casas, calle | Asfalto roto |
| 11 | Las afueras | Casas, autovía, bosque | Tierra y hierba |
| 12 | Carretera comarcal | Maizal, comarcal, valla | Pasto seco |
| 13 | Tras la tapia | Tapia, calle, casas | Baldosas |
| 14 | El solar | Casas, tapia, bosque | Tierra y hierba |

![Combinaciones 1 a 4](img/combinaciones-1.gif)
![Combinaciones 5 a 8](img/combinaciones-2.gif)
![Combinaciones 9 a 12](img/combinaciones-3.gif)
![Combinaciones 13 y 14](img/combinaciones-4.gif)

## Plantas

**Arbustos**

![Arbustos](img/arbustos.png)

**Árboles**

![Árboles](img/arboles.png)

**Maíz**

![Maíz](img/maiz.png)

## Pantallas y mando

![Juego, mochila, desarrollo y casita](img/pantallas.png)

- **Flechas:** mover. También puedes deslizar el dedo por el mapa, o usar las flechas del teclado.
- **Reloj de arena:** esperar un turno. Encima de la madera es una mano para recoger. En el teclado, espacio.
- **Mochila:** toca un objeto y aparece la papelera para tirarlo.
- **Casita:** volver a la hoguera.
- **Rueda:** opciones. Ahí se cambian la combinación y el suelo.
- **Desarrollo:** en Opciones, toca cinco veces el número de versión. Tiene invencible, ver siempre lo que ven, ver las minas, más zombis, más madera e ir a la salida.

## Guardado para después

Estas dos formas de recoger están listas para los materiales de la parte 2:

![El tirón y Al hombro](img/guardadas.gif)

- **Parte 2:** materiales (con la madera nueva), minas y la casita guardando lo que consigues.
- La madera de ahora es provisional.
