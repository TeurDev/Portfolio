# Retro Z-MD · El claro

El campamento y las salidas al bosque.

**Probarlo:** https://teurdev.github.io/Portfolio/retro-z-md/pruebas/ (página de pruebas, fuera de los buscadores)

El juego clásico no ha cambiado: todo vive en `public/retro-z-md/pruebas/`.

![El claro](img/claro.png) ![Mapa](img/mapa.png) ![Construir](img/construir.png) ![Taller](img/taller.png)

## Cómo se juega

- Sales del claro por abajo, buscas materiales y vuelves por la salida del bosque. Si te pillan, lo pierdes (en modo fácil salvas la mitad).
- Las 7 misiones van abriendo cosas: zurrón, hoguera, mapa, Las Espinas, tienda, mesa y hacha.
- Los montones se rebuscan: hacen ruido y solo dan lo que hay en ese bosque.
- Cada 35 o 40 turnos entra otro zombi, hasta 4.
- La partida se guarda sola en el navegador.
- Sin hoguera se oyen viento, un búho y un lobo. Con hoguera, el fuego y el búho de vez en cuando.

## Edificios

| Edificio | Para qué |
|---|---|
| Hoguera | Diario |
| Tienda | Ropa y color de la capucha |
| Mesa | Fabricar objetos, ropa y mochilas |
| Leñera | Una madera cada 3 salidas |
| Tendedero | Una tela cada 3 salidas |
| Banco | Sentarse junto al fuego y silbar (dos melodías) |

## Botones

- **Rayo**: en el claro, tu personaje: elige qué llevar en la mano y qué ropa ponerte. Fuera, usa lo que toque (recoger, rebuscar, talar); se enciende cuando puede.
- **Mazo**: construir. Fuera del claro es la mochila: una manta con lo que llevas y los huecos libres. Lo que sueltas se queda en el suelo.
- **Opciones, 5 toques en la versión**: Desarrollo, con «Más material» y otras ayudas para probar.

## Archivos

| Archivo | Qué tiene |
|---|---|
| `partida.js` | Misiones, biomas, precios y guardado |
| `mapas.js` | Los mapas |
| `juego.js` | Reglas y dibujo de cada fotograma |
| `claro.js` | Edificios y sus animaciones |
| `personaje.js` | Ficha de colores, ropa y gestos |
| `ambiente.js`, `sonido.js` | Ambiente del claro, silbidos y efectos |
| `materiales.js` | Materiales y montones |
| `inventario.js` | La manta y el personaje con sus objetos |
| `paneles.js`, `pagina.js` | Mapa, taller, tienda, diario y botones |

## Guardado para después

Tutorial, los otros biomas, y el dibujo de espaldas propio y la gorra ajustada de los otros 7 personajes.

## Tutorial (versión 3.4)

Las cuatro primeras misiones enseñan a jugar y tienen mapa propio, siempre igual y sin zombis que entren después.

| Misión | Pide | Mapa | Enseña |
| --- | --- | --- | --- |
| La primera noche | 2 madera, 2 piedra | `t1` | Ruido y ojo de arriba |
| Manos a la obra (mesa) | 2 madera | `t2` | Esconderse en arbustos |
| Manos vacías (zurrón, en la mesa) | 2 tela | `t3` | Soltar cosas |
| Trazar el camino (mapa, en la mesa) | 2 tela, 1 madera | `t4` | Minas |

- `tutorial.js`: el espíritu, su aparición y la guía. `PASOS` son los mapas (qué dice, adónde señala la flecha, qué botón y cuándo está hecho); `enClaro`, el claro; `AYUDA`, el repaso de botones de Ajustes.
- Los diálogos avanzan con el reloj de arena. Mientras habla no pasa el turno. La guía solo señala: no impide ir a ningún sitio.
- `sonido.js`: `lamento` (aparece) y `uuh` (habla, uno por palabra).
- `salida.js`: el farol del claro y la flecha con luciérnagas del bosque.
- Si te pillan en el tutorial se repite el mapa; no cuenta como salida.
- La misión actual es siempre la primera sin hacer (`avanza` en `partida.js`), también al cargar partidas con el orden antiguo.
