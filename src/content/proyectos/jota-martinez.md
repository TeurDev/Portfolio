---
titulo: Jota Martínez
resumen: La web de un guitarrista que cambia entera según lo que suene, jazz, blues o rock.
tipo: Web
tecnologias: [astro, typescript, css]
destacado: true
orden: 3
logo: img/proyectos/jota-martinez/logo.svg
arte: jota # portada animada
fondoLogo: transparent
enlaces:
  - texto: Abrir la web
    url: https://jotamartinez.es/
    principal: true

explicacionSencilla: >
  La web de Jota Martínez, guitarrista. Arriba te pregunta "¿Qué suena esta
  noche?" y, según elijas jazz, blues o rock, cambian los colores, las letras y
  las fotos de toda la página. Puedes escuchar un riff, ver sus próximos
  conciertos, mirar la galería, pedir clases de guitarra o escribirle por
  WhatsApp.
explicacionTecnica: >
  Web estática con Astro, TypeScript y CSS. Los tres estilos son variables de
  CSS que se cambian con una animación entre vistas, y el elegido se recuerda al
  cambiar de página. Conciertos, clases y fotos están en archivos JSON aparte:
  se comprueban al generar la web y, si hay una fecha o un enlace mal escritos,
  avisa de qué línea arreglar. Los conciertos pasados se quitan solos al volver
  a generarla. El formulario no necesita servidor, porque prepara el mensaje y
  abre WhatsApp o el correo.

pasos:
  - titulo: Eliges qué suena
    texto: Jazz, blues o rock. La web entera cambia de colores, letras y fotos.
    tecnologia: css
  - titulo: Miras dónde toca
    texto: La agenda enseña los próximos conciertos, con su enlace a las entradas.
    tecnologia: astro
  - titulo: Le escribes
    texto: Dices si es para un concierto o para clases y el mensaje se abre ya escrito.
    tecnologia: typescript

capturas:
  - src: img/proyectos/jota-martinez/jazz.webp
    alt: Inicio de la web con el estilo jazz
    pie: "Jazz: luz cálida y letra elegante"
  - src: img/proyectos/jota-martinez/blues.webp
    alt: Inicio de la web con el estilo blues
    pie: "Blues: blanco, negro y siluetas"
  - src: img/proyectos/jota-martinez/rock.webp
    alt: Inicio de la web con el estilo rock
    pie: "Rock: azul gastado y letra con peso"
  - src: img/proyectos/jota-martinez/movil-jazz.webp
    alt: La web en el móvil con el estilo jazz
    formato: movil
    pie: En el móvil, estilo jazz
  - src: img/proyectos/jota-martinez/movil-blues.webp
    alt: La web en el móvil con el estilo blues
    formato: movil
    pie: En el móvil, estilo blues
  - src: img/proyectos/jota-martinez/galeria.webp
    alt: Galería de fotos con forma de carrete
    pie: La galería, como una hoja de contactos de carrete
  - src: img/proyectos/jota-martinez/en-directo.webp
    alt: Lista de próximos conciertos
    pie: La agenda de conciertos

ficha:
  - campo: Para quién
    valor: Jota Martínez, guitarrista
  - campo: Dirección
    valor: jotamartinez.es
  - campo: Estilos
    valor: Jazz, blues y rock
---
