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

## Edificios

| Edificio | Para qué |
|---|---|
| Hoguera | Diario |
| Tienda | Ropa y color de la capucha |
| Mesa | Fabricar objetos, ropa y mochilas |
| Leñera | Una madera cada 3 salidas |
| Tendedero | Una tela cada 3 salidas |
| Banco | Sentarse junto al fuego |

## Botones

- **Rayo**: en el claro, tus objetos. Fuera, usa lo que toque (recoger, rebuscar, talar); se enciende cuando puede.
- **Mazo**: construir. Fuera del claro es la mochila.
- **Opciones, 5 toques en la versión**: Desarrollo, con «Más material» y otras ayudas para probar.

## Archivos

| Archivo | Qué tiene |
|---|---|
| `partida.js` | Misiones, biomas, precios y guardado |
| `mapas.js` | Los mapas |
| `juego.js` | Reglas y dibujo de cada fotograma |
| `claro.js` | Edificios y sus animaciones |
| `personaje.js` | Ficha de colores, ropa y gestos |
| `materiales.js` | Materiales y montones |
| `paneles.js`, `pagina.js` | Mapa, taller, tienda, diario y botones |

## Guardado para después

Tutorial, los otros biomas, y el dibujo de espaldas propio y la gorra ajustada de los otros 7 personajes.
