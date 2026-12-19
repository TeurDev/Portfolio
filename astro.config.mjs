// @ts-check
import { defineConfig } from 'astro/config';

// La web se publica en https://teurdev.github.io/Portfolio/
// - site: tu dominio de GitHub Pages.
// - base: el nombre del repositorio con barra delante.
// Si algún día cambias el nombre del repo, cambia `base`.
// Si usas un dominio propio, pon tu dominio en `site` y borra `base`.
export default defineConfig({
  site: 'https://teurdev.github.io',
  base: '/Portfolio',
  trailingSlash: 'always',
});
