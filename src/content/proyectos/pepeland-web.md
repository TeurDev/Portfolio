---
titulo: Pepeland Web
resumen: La web de un servidor de Minecraft, con una ambientación distinta en cada temporada.
tipo: Web
tecnologias: [react, javascript, vite, css]
destacado: true
orden: 4
logo: img/proyectos/pepeland-web/logo.webp
arte: vaelthor # portada animada
fondoLogo: '#1A0A26'
enlaces:
  - texto: Abrir la web
    url: https://teurdev.github.io/pepeland-web/vaelthor
    principal: true
  - texto: Ver el código
    url: https://github.com/TeurDev/pepeland-web
  - texto: Ver la primera versión
    url: proyectos/pepeland-2-wiki/

explicacionSencilla: >
  Es la segunda versión de la web de Pepeland, un servidor de Minecraft con
  historia propia. La primera era una wiki muy básica y esta es mucho más
  elaborada. Cada temporada del servidor tiene su propio mundo. Vaelthor va en
  morado y Pepeland 2 en dorado, cada una con su historia, sus tres facciones,
  su galería y sus tutoriales. Además, cada jugador mete su código y ve las
  misiones que le tocan.
explicacionTecnica: >
  Aplicación de una sola página con React, React Router y Vite. Cada temporada
  es una carpeta con su configuración, sus colores, sus datos y sus páginas, y
  todas comparten la misma base de componentes, así que añadir una temporada
  nueva es copiar una carpeta y registrarla. Los colores son variables de CSS
  que se cambian al entrar en cada edición, las fotos de la galería se cargan
  solas desde su carpeta y los botones sueltan partículas dibujadas en canvas.
  Se publica en GitHub Pages.

pasos:
  - titulo: Entras en una temporada
    texto: Vaelthor o Pepeland 2. Cada una tiene sus colores y su ambiente.
    tecnologia: react
  - titulo: Descubres su mundo
    texto: Lees la historia por capítulos y conoces las tres facciones.
  - titulo: Metes tu código
    texto: Aparecen las misiones de tu facción, con sus detalles y recompensas.
    tecnologia: javascript

capturas:
  - src: img/proyectos/pepeland-web/vaelthor-inicio.webp
    alt: Portada de la edición Vaelthor
    pie: "Edición Vaelthor: la portada"
  - src: img/proyectos/pepeland-web/vaelthor-facciones.webp
    alt: Las tres facciones de Vaelthor
    pie: "Vaelthor: las tres facciones"
  - src: img/proyectos/pepeland-web/vaelthor-misiones.webp
    alt: Misiones de una facción en Vaelthor
    pie: "Vaelthor: las misiones que salen al meter tu código"
  - src: img/proyectos/pepeland-web/vaelthor-historia.webp
    alt: La historia de Vaelthor por capítulos
    pie: "Vaelthor: la historia, por capítulos"
  - src: img/proyectos/pepeland-web/pepeland2-inicio.webp
    alt: Portada de la edición Pepeland 2
    pie: "Edición Pepeland 2: la portada"
  - src: img/proyectos/pepeland-web/pepeland2-galeria.webp
    alt: Galería de fotos de Pepeland 2
    pie: "Pepeland 2: la galería de la temporada"
  - src: img/proyectos/pepeland-web/ediciones.webp
    alt: Página para elegir temporada
    pie: Todas las temporadas, en una página
  - src: img/proyectos/pepeland-web/movil-vaelthor.webp
    alt: Vaelthor en el móvil
    formato: movil
    pie: Vaelthor en el móvil
  - src: img/proyectos/pepeland-web/movil-pepeland2.webp
    alt: Pepeland 2 en el móvil
    formato: movil
    pie: Pepeland 2 en el móvil

ficha:
  - campo: Para quién
    valor: Los jugadores del servidor
  - campo: Temporadas
    valor: Vaelthor y Pepeland 2
  - campo: Antes era
    valor: Pepeland Wiki, la primera versión
---
