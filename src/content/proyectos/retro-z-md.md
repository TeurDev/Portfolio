---
titulo: Retro Z-MD
resumen: Un juego de zombies por turnos que se juega en la consola.
tipo: Juego
tecnologias: [cpp]
destacado: false
orden: 5
logo: img/proyectos/retro-z-md.png
arte: retro # portada animada
fondoLogo: '#1E240C'
enlaces:
  - texto: Descargar para Windows
    url: files/RetroZMD.exe
    principal: true
  - texto: Ver el código
    url: https://github.com/TeurDev/Retro-Z-MD

explicacionSencilla: >
  Eres un superviviente en un tablero lleno de zombies. Cada vez que te mueves,
  ellos también. Tienes que aguantar hasta que todos los zombies caigan en las
  minas sin que te atrapen.
explicacionTecnica: >
  Minijuego en C que se ejecuta en la consola, con estética retro. El jugador
  elige la altura y la anchura del tablero. La S es el superviviente, las Z los
  zombies, los * minas y los @ teletransportadores. La dificultad va del 1 al 10:
  en el nivel 1 los zombies se mueven con un 10 % de probabilidad cada turno y en
  el 10 persiguen al jugador en cada movimiento.

pasos:
  - titulo: Eliges el tablero
    texto: Decides el alto, el ancho y la dificultad de la partida.
  - titulo: Te mueves
    texto: Cada turno avanzas una casilla; los portales @ te teletransportan.
  - titulo: Los zombies te persiguen
    texto: Ganas cuando todos han caído en las minas y sigues vivo.

ficha:
  - campo: Plataforma
    valor: Windows (consola)
  - campo: Dificultad
    valor: Ajustable del 1 al 10
---
