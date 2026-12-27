// ─────────────────────────────────────────────────────────────
//  TECNOLOGÍAS
//  Para añadir una nueva:
//   1. Guarda su icono .svg en /public/icons/
//   2. Añádela abajo en `tecnologias` con un id corto (sin espacios).
//   3. Si quieres que salga en "Lo que sé", añade su id a una categoría.
//  Los proyectos usan estos mismos ids, así que si escribes mal uno,
//  `npm run dev` te avisará con un error.
// ─────────────────────────────────────────────────────────────

export type Tecnologia = {
  nombre: string;
  icono: string; // archivo dentro de /public/icons/
  iconoOscuro?: string; // opcional: versión clara del icono para el modo oscuro
};

export const tecnologias = {
  cpp: { nombre: 'C / C++', icono: 'cplusplus.svg' },
  java: { nombre: 'Java', icono: 'java.svg' },
  javascript: { nombre: 'JavaScript', icono: 'javascript.svg' },
  typescript: { nombre: 'TypeScript', icono: 'typescript.svg' },

  reactnative: { nombre: 'React Native', icono: 'react.svg' },
  expo: { nombre: 'Expo', icono: 'expo.svg', iconoOscuro: 'expo-blanco.svg' },
  androidstudio: { nombre: 'Android Studio', icono: 'androidstudio.svg' },

  html: { nombre: 'HTML', icono: 'html5.svg' },
  css: { nombre: 'CSS', icono: 'css3.svg' },
  react: { nombre: 'React', icono: 'react.svg' },
  vite: { nombre: 'Vite', icono: 'vite.svg' },
  chrome: { nombre: 'Extensiones de Chrome', icono: 'chrome.svg' },
  tailwind: { nombre: 'Tailwind CSS', icono: 'tailwindcss.svg' },
  astro: { nombre: 'Astro', icono: 'astro.svg', iconoOscuro: 'astro-blanco.svg' },
  mkdocs: { nombre: 'MkDocs', icono: 'materialformkdocs.svg' },

  node: { nombre: 'Node.js', icono: 'nodejs.svg' },
  mongodb: { nombre: 'MongoDB', icono: 'mongodb.svg' },
  mysql: { nombre: 'MySQL', icono: 'mysql.svg' },

  esp32: { nombre: 'ESP32', icono: 'espressif.svg' },
} satisfies Record<string, Tecnologia>;

export type IdTecnologia = keyof typeof tecnologias;

export const idsTecnologias = Object.keys(tecnologias) as [IdTecnologia, ...IdTecnologia[]];

// Filtro de la página Proyectos: estas salen siempre a la vista, al lado de "Todas". Pon 3 (en el móvil van de dos en dos).
// Las demás están en "Más tecnologías". Si ningún proyecto usa una de estas, no sale.
export const destacadasFiltro: IdTecnologia[] = ['cpp', 'typescript', 'esp32'];

// Columnas de la sección "Lo que sé" (en este orden).
export const categorias: { nombre: string; tecnologias: IdTecnologia[] }[] = [
  { nombre: 'Lenguajes', tecnologias: ['cpp', 'java', 'javascript', 'typescript'] },
  { nombre: 'Apps móviles', tecnologias: ['reactnative', 'expo', 'androidstudio'] },
  { nombre: 'Web', tecnologias: ['html', 'css', 'react', 'tailwind', 'astro', 'vite', 'chrome', 'mkdocs'] },
  { nombre: 'Servidor y datos', tecnologias: ['node', 'mongodb', 'mysql'] },
  { nombre: 'Hardware', tecnologias: ['esp32'] },
];
