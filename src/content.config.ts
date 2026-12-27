// Define qué campos tiene cada proyecto (los archivos .md de src/content/proyectos/).
// Si a un proyecto le falta un campo obligatorio, `npm run dev` te dirá cuál.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { idsTecnologias } from './data/tecnologias';

const tecnologia = z.enum(idsTecnologias);

const proyectos = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(), // una frase: qué hace, en lenguaje normal
    tipo: z.string(), // "App móvil", "Web", "Juego"...
    etiquetas: z.array(z.string()).default([]),
    tecnologias: z.array(tecnologia),
    destacado: z.boolean().default(false), // true = sale en el inicio
    orden: z.number().default(99), // menor número = sale antes
    logo: z.string(), // ruta dentro de /public
    // Portada animada (src/components/PortadaProyecto.astro). Si la pones, sale en vez del logo y de la foto.
    arte: z.enum(['doorsentinel', 'contador', 'jota', 'vaelthor', 'retro', 'wiki', 'portfolio']).optional(),
    portada: z.string().optional(), // foto opcional: si la pones, sale en las tarjetas en vez del logo
    fondoLogo: z.string().default('var(--surf2)'),
    filtroLogo: z.string().optional(), // p. ej. "brightness(.55)" para oscurecer un logo gris
    enlaces: z
      .array(z.object({ texto: z.string(), url: z.string(), principal: z.boolean().default(false) }))
      .default([]),
    explicacionSencilla: z.string().optional(),
    explicacionTecnica: z.string().optional(),
    pasos: z
      .array(z.object({ titulo: z.string(), texto: z.string(), tecnologia: tecnologia.optional() }))
      .default([]),
    // Fotos o capturas del proyecto. formato: 'movil' (vertical) o 'ancho' (horizontal).
    capturas: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          formato: z.enum(['movil', 'ancho']).default('ancho'),
          pie: z.string().optional(),
        }),
      )
      .default([]),
    ficha: z.array(z.object({ campo: z.string(), valor: z.string() })).default([]),
    aprendizaje: z.string().optional(),
  }),
});

export const collections = { proyectos };
