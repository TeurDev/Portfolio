---
titulo: Retro Z-MD
resumen: Un juego de zombies por turnos. Empezó en la consola y ahora se juega aquí.
tipo: Juego
tecnologias: [cpp, javascript]
destacado: false
orden: 5
logo: img/proyectos/retro-z-md.png
arte: retro # portada animada
fondoLogo: '#1E240C'
enlaces:
  # La página de este juego es especial (src/pages/proyectos/retro-z-md.astro) y tiene sus propios botones;
  # estos enlaces son los que salen en la lista de proyectos.
  - texto: Jugar
    url: proyectos/retro-z-md/#jugar
    principal: true
  - texto: Descargar para Windows
    url: proyectos/retro-z-md/#descargas
  - texto: Ver el código
    url: https://github.com/TeurDev/Retro-Z-MD

explicacionSencilla: >
  Eres un superviviente en un tablero lleno de zombies. Cada vez que te mueves,
  ellos también. Tienes que aguantar hasta que todos los zombies caigan en las
  minas sin que te atrapen.
explicacionTecnica: >
  Nació como un minijuego en C para la consola: la S es el superviviente, las Z los
  zombies, los * minas y los @ teletransportadores. La versión nueva para Windows
  sigue en C, ahora con raylib, y la web usa las mismas reglas en JavaScript,
  dibujadas en un canvas y sin servidor. La dificultad va del 1 al 10 y es la
  probabilidad de que cada zombie se mueva en su turno, del 10 % al 100 %.

pasos:
  - titulo: Eliges el tablero
    texto: Decides el modo, el tamaño y la dificultad de la partida.
  - titulo: Te mueves
    texto: Cada turno avanzas una casilla; los portales te teletransportan.
  - titulo: Los zombies te persiguen
    texto: Ganas cuando todos han caído en las minas y sigues vivo.

ficha:
  - campo: Se juega en
    valor: Navegador, móvil y Windows
  - campo: Modos
    valor: Aguantar 20 turnos o acabar con todos
  - campo: Dificultad
    valor: Ajustable del 1 al 10
---
