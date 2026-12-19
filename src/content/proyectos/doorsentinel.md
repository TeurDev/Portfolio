---
titulo: DoorSentinel
resumen: Te avisa en el móvil cuando alguien abre una puerta.
tipo: App móvil y dispositivo
etiquetas: [Proyecto fin de curso]
tecnologias: [reactnative, expo, typescript, node, mongodb, esp32]
destacado: true
orden: 1
logo: img/proyectos/doorsentinel.png
fondoLogo: '#141B3A'
enlaces:
  - texto: Descargar APK para Android
    url: https://github.com/TeurDev/DoorSentinel/releases/tag/1.0
    principal: true
  - texto: Ver el código
    url: https://github.com/TeurDev/DoorSentinel

explicacionSencilla: >
  Pones un pequeño sensor en la puerta. Cuando alguien la abre, el sensor avisa
  a un servidor por internet y te llega una notificación al móvil. Desde la app
  organizas tus puertas en grupos y eliges cuáles te avisan y cuáles no.
explicacionTecnica: >
  App multiplataforma en React Native y TypeScript con Expo. El backend es una
  API REST en Node.js con autenticación y gestión de usuarios, dispositivos y
  grupos, sobre MongoDB. Cada dispositivo es un ESP32 que informa al servidor
  cuando la puerta cambia de estado; el servidor comprueba si ese dispositivo o
  su grupo está bloqueado y, si lo está, envía la notificación al usuario.

pasos:
  - titulo: El sensor detecta la puerta
    texto: Un ESP32 en la puerta nota que se ha abierto.
    tecnologia: esp32
  - titulo: El servidor decide
    texto: Guarda el aviso y mira si esa puerta tiene las alertas activadas.
    tecnologia: node
  - titulo: Te llega el aviso
    texto: La app te manda una notificación al momento.
    tecnologia: reactnative

# Capturas: guarda las imágenes en public/img/proyectos/doorsentinel/ y descomenta.
# capturas:
#   - src: img/proyectos/doorsentinel/login.png
#     alt: Pantalla de inicio de sesión
#   - src: img/proyectos/doorsentinel/puertas.png
#     alt: Lista de puertas y grupos

ficha:
  - campo: Para quién
    valor: Casas y pequeños negocios
  - campo: Funciona en
    valor: Android e iOS (descarga disponible para Android)
  - campo: Contexto
    valor: Proyecto fin de curso
  # TODO: añade tu papel, por ejemplo:
  # - campo: Mi papel
  #   valor: Lo hice solo, de la app al sensor

# TODO: escribe 2 o 3 frases sobre lo que aprendiste y quita la almohadilla.
# aprendizaje: >
#   Aprendí a conectar un ESP32 con una API...
---
