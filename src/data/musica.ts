// Widget "Lo que escucho" del footer.
// Pega aquí la dirección de tu Worker de Cloudflare (la que acaba en .workers.dev).
// Mientras esté vacía, el widget no aparece. Los pasos para crearlo están en el README.
export const musica = {
  worker: 'https://portfolio-spotify.origenes-cangrejos-9h.workers.dev',
  // Cada cuánto vuelve a preguntar (en segundos). El Worker ya guarda la respuesta 30 s,
  // así que bajarlo de 30 no sirve de nada.
  cadaSegundos: 30,
};
