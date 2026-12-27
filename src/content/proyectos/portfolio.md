---
titulo: Este portfolio
resumen: La web que estás viendo, con su código abierto.
tipo: Web
tecnologias: [astro, typescript, css]
orden: 7
logo: img/proyectos/teurdev.png
arte: portfolio # portada animada
fondoLogo: '#0F1830'
enlaces:
  - texto: Ver el código
    url: https://github.com/TeurDev/Portfolio
    principal: true

explicacionSencilla: >
  Mi carta de presentación: quién soy, qué sé hacer y mis proyectos explicados de
  forma sencilla. Tiene modo claro y oscuro, olas que se apartan cuando pasas el
  ratón y, abajo del todo, un CD que enseña la música que estoy escuchando. Y sí,
  este texto está dentro de la propia web, así que es un proyecto que se
  documenta a sí mismo.
explicacionTecnica: >
  Web estática hecha con Astro, TypeScript y CSS, sin librerías de animación. Cada
  proyecto es un archivo Markdown y las páginas se generan solas a partir de esos
  archivos. Las olas se dibujan en directo y las portadas son logos animados con
  CSS. La música llega de Spotify a través de un pequeño servidor en Cloudflare
  Workers, que guarda las claves para que no estén en la web. Se publica en
  GitHub Pages con una GitHub Action cada vez que subo cambios.

pasos:
  - titulo: Escribo el proyecto
    texto: Relleno un archivo de texto con el nombre, las capturas y la explicación.
  - titulo: La página se crea sola
    texto: Astro la monta y la añade al inicio, a la lista y a los filtros.
    tecnologia: astro
  - titulo: Se publica al momento
    texto: Subo los cambios a GitHub y la web se actualiza sola.

capturas:
  - src: img/proyectos/portfolio/inicio-claro.webp
    alt: Inicio del portfolio en modo claro
    pie: El inicio, en modo claro
  - src: img/proyectos/portfolio/inicio-oscuro.webp
    alt: Inicio del portfolio en modo oscuro
    pie: Y en modo oscuro
  - src: img/proyectos/portfolio/destacados.webp
    alt: Proyectos destacados en el inicio
    pie: Los proyectos destacados, con sus portadas animadas
  - src: img/proyectos/portfolio/proyectos.webp
    alt: Página de proyectos con filtros por tecnología
    pie: Todos los proyectos, con filtros por tecnología
  - src: img/proyectos/portfolio/sobre-mi.webp
    alt: Sección Sobre mí con las tecnologías
    pie: Lo que sé, por grupos
  - src: img/proyectos/portfolio/movil-claro.webp
    alt: El portfolio en el móvil, en modo claro
    formato: movil
    pie: En el móvil
  - src: img/proyectos/portfolio/movil-oscuro.webp
    alt: El portfolio en el móvil, en modo oscuro
    formato: movil
    pie: En el móvil, a oscuras

ficha:
  - campo: Para quién
    valor: Quien quiera saber qué hago
  - campo: Publicado en
    valor: GitHub Pages
---
