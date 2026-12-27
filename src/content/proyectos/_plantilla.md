---
# PLANTILLA PARA UN PROYECTO NUEVO
# 1. Copia este archivo y renómbralo SIN la barra baja, por ejemplo: mi-app.md
#    (el nombre del archivo será la dirección: /Portfolio/proyectos/mi-app/)
# 2. Rellena los campos. Los que llevan "opcional" puedes borrarlos.
# 3. Guarda el logo en public/img/proyectos/
# Los archivos que empiezan por _ (como este) no se publican.

titulo: Nombre del proyecto
resumen: Una frase que explique qué hace, como se lo dirías a tu abuela.
tipo: App móvil # o Web, Juego, Dispositivo...
etiquetas: [] # opcional, p. ej. [Proyecto de clase]
tecnologias: [typescript] # ids de src/data/tecnologias.ts
destacado: false # true = sale en el inicio (pon como mucho 4)
orden: 10 # menor número = sale antes
logo: img/proyectos/mi-logo.png
# arte: ... # opcional: portada animada (ver src/components/PortadaProyecto.astro)
# portada: img/proyectos/mi-app/portada.jpg # opcional: foto que sale en las tarjetas en vez del logo
fondoLogo: 'var(--surf2)' # color de fondo detrás del logo
# filtroLogo: brightness(.55) # opcional
enlaces:
  - texto: Ver el código
    url: https://github.com/TeurDev/mi-proyecto
    principal: true

explicacionSencilla: > # opcional
  Qué hace, sin tecnicismos.
explicacionTecnica: > # opcional
  Cómo está hecho.

pasos: [] # opcional, como en doorsentinel.md
# Fotos o capturas (opcional). Guárdalas en public/img/proyectos/mi-app/
# formato: movil (vertical) o ancho (horizontal). pie: texto debajo (opcional).
capturas: []
# capturas:
#   - src: img/proyectos/mi-app/inicio.png
#     alt: Pantalla de inicio
#     formato: movil
#     pie: Así se ve al abrir la app
#   - src: img/proyectos/mi-app/escritorio.png
#     alt: La web en el ordenador
#     formato: ancho
ficha: [] # opcional
# aprendizaje: > # opcional
#   Qué aprendiste.
---
