---
titulo: Contador de campaña
resumen: Una extensión de Chrome que lee el informe de ventas de la tienda y te da los números ya contados.
tipo: Extensión de Chrome
etiquetas: [Publicada en Chrome Web Store]
tecnologias: [javascript, html, css, chrome]
destacado: true
orden: 2
logo: img/proyectos/contador-de-campana/logo.svg
arte: contador # portada animada
fondoLogo: '#21705D'
enlaces:
  - texto: Ver en Chrome Web Store
    url: https://chromewebstore.google.com/detail/contador-de-campa%C3%B1a/apepjmaelodemldilhhmaplhhjpmbgpb
    principal: true

explicacionSencilla: >
  Al cerrar el día, en una tienda hay que apuntar cuánto se ha vendido por la
  mañana, cuánto por la tarde y cuántas bebidas de campaña han salido. Antes se
  contaba a mano. Con esta extensión abres el informe, pulsas un botón y tienes
  las dos columnas listas para copiar y pegar en el Excel. Y si te apetece,
  coleccionas tazas pixel art que se disfrazan en cada temporada.
explicacionTecnica: >
  Extensión de Chrome en JavaScript, HTML y CSS. Lee el informe de ventas de
  Oracle Simphony que tienes abierto en la pestaña, despliega solo las familias
  plegadas que necesita y calcula el turno de tarde restando el informe de la
  mañana al de cierre. Si un dato no aparece, avisa en vez de dar un número
  falso. Los datos se guardan en el navegador y no se envían a ningún servidor.
  Se activa con una clave, que puede valer para una tienda o para varias.

pasos:
  - titulo: Abres el informe
    texto: La extensión lee el informe de ventas que ya tienes en pantalla.
    tecnologia: chrome
  - titulo: Pulsas "Hacer informe"
    texto: Cuenta ventas, tickets, comida y bebidas, y separa la mañana de la tarde.
    tecnologia: javascript
  - titulo: Copias y pegas
    texto: Copias la columna del turno y la pegas tal cual en el Excel de la tienda.

capturas:
  - src: img/proyectos/contador-de-campana/turnos.webp
    alt: La extensión con las columnas de mañana y tarde
    pie: Mañana y tarde, separadas y listas para copiar
  - src: img/proyectos/contador-de-campana/bebidas.webp
    alt: Desglose de cada bebida de campaña por turno
    pie: Cada bebida de campaña, contada por turno
  - src: img/proyectos/contador-de-campana/album.webp
    alt: Álbum de tazas pixel art por temporadas
    pie: "La parte divertida: un álbum de tazas para cada temporada"
  - src: img/proyectos/contador-de-campana/clave.webp
    alt: Pantalla para activar la extensión con una clave
    pie: Se activa con una clave

ficha:
  - campo: Para quién
    valor: Tiendas que trabajan con los informes de Oracle Simphony
  - campo: Funciona en
    valor: Google Chrome
  - campo: Privacidad
    valor: Los datos no salen de tu ordenador
---
