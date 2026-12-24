/**
 * The blog (vasija.app/blog/): one Markdown file per article in src/content/blog/. The schema holds the SEO and AEO
 * rules, so an article that breaks them fails the build: a title that fits in search results, a description of 140 to
 * 155 characters, a short direct answer at the top and at least three questions with their answers.
 * The editorial guide for whoever writes them (a person or the weekly task) is docs/blog.md.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const TEMAS = ['desarrollo-personal', 'emocional', 'profesional', 'espiritual', 'kabbalah'] as const;
const ENERGIAS = ['maljut', 'yesod', 'hod', 'netzaj', 'jesed', 'gevura', 'tiferet', 'bina', 'jojma', 'keter'] as const;

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    /** The h1. Can be longer than the <title>. */
    titulo: z.string().min(20).max(90),
    /** The <title>, without " | Vasija" (the page adds nothing): 60 characters at most. */
    tituloSeo: z.string().min(20).max(60),
    /** Meta description: 140 to 155 characters (scripts/check-seo.mjs). */
    descripcion: z.string().min(140).max(155),
    fecha: z.coerce.date(),
    actualizado: z.coerce.date().optional(),
    tema: z.enum(TEMAS),
    /** Energies of the Tree the article talks about: it links to their pages and they link back. */
    energias: z.array(z.enum(ENERGIAS)).default([]),
    /** The direct answer, first thing on the page (what answer engines quote): two to four sentences. */
    enCorto: z.string().min(160).max(480),
    /** Questions people ask, with short answers that stand alone. They are the FAQPage of the article. */
    preguntas: z
      .array(z.object({ pregunta: z.string().min(10).max(120).endsWith('?'), respuesta: z.string().min(60).max(600) }))
      .min(3)
      .max(6),
    /** Sources checked for facts and figures. Name and link. */
    fuentes: z.array(z.object({ nombre: z.string(), url: z.url() })).default([]),
    palabrasClave: z.array(z.string()).min(3).max(10),
  }),
});

export const collections = { blog };
