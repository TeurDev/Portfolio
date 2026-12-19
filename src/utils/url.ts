// Construye enlaces internos respetando el `base` de astro.config.mjs (/Portfolio/).
// Úsalo SIEMPRE para enlaces a tus páginas y a archivos de /public:
//   url('proyectos/')          -> /Portfolio/proyectos/
//   url('#contacto')           -> /Portfolio/#contacto
//   url('icons/react.svg')     -> /Portfolio/icons/react.svg
const base = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function url(path = ''): string {
  return base + path.replace(/^\/+/, '');
}

// Para enlaces que pueden ser externos (https://...) o internos (archivo de /public).
export function enlace(destino: string): string {
  return /^(https?:|mailto:)/.test(destino) ? destino : url(destino);
}
