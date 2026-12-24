/** Topics, ordering and small helpers for the blog (src/content.config.ts has the schema). */
import { getCollection, type CollectionEntry } from 'astro:content';
import type { TEMAS } from '../content.config';

export type Tema = (typeof TEMAS)[number];
export type Articulo = CollectionEntry<'blog'>;

export const TEMA: Record<Tema, { nombre: string; titulo: string; descripcion: string }> = {
  'desarrollo-personal': {
    nombre: 'Desarrollo personal',
    titulo: 'Desarrollo personal: hábitos, propósito y cambio',
    descripcion:
      'Artículos de desarrollo personal para ordenar tu vida, sostener hábitos y encontrar propósito, con ejercicios concretos para hacer hoy mismo y sin culpa.',
  },
  emocional: {
    nombre: 'Bienestar emocional',
    titulo: 'Bienestar emocional: límites, vínculos y autoestima',
    descripcion:
      'Artículos sobre bienestar emocional: poner límites, cuidar la autoestima y vincularte mejor, con preguntas y ejercicios simples para la vida diaria.',
  },
  profesional: {
    nombre: 'Desarrollo profesional',
    titulo: 'Desarrollo profesional: trabajo, foco y vocación',
    descripcion:
      'Artículos de desarrollo profesional: foco, síndrome del impostor, vocación y decisiones de trabajo, con una mirada emocional y ejercicios para aplicar.',
  },
  espiritual: {
    nombre: 'Crecimiento espiritual',
    titulo: 'Crecimiento espiritual en la vida cotidiana',
    descripcion:
      'Artículos de crecimiento espiritual sin requisito de creer en nada: sentido, intuición, silencio y gratitud, llevados a tu vida diaria con práctica.',
  },
  kabbalah: {
    nombre: 'Kabbalah',
    titulo: 'Kabbalah y el Árbol de la Vida, explicados simple',
    descripcion:
      'Artículos para entender la Kabbalah y el Árbol de la Vida sin saber hebreo ni tener creencias previas: las diez energías y cómo aparecen en tu vida diaria.',
  },
};

/** Published articles, newest first. */
export async function articulos(): Promise<Articulo[]> {
  return (await getCollection('blog')).sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

export const rutaArticulo = (a: Articulo) => `/blog/${a.id}/`;
export const rutaTema = (t: Tema) => `/blog/tema/${t}/`;

/** Minutes of reading at 200 words a minute, for the byline and the schema. */
export function minutos(a: Articulo): number {
  return Math.max(1, Math.round((a.body ?? '').split(/\s+/).filter(Boolean).length / 200));
}

const MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
/** 28 de diciembre de 2026. Dates are written in UTC, like the frontmatter. */
export const fechaLarga = (d: Date) => `${d.getUTCDate()} de ${MESES[d.getUTCMonth()]} de ${d.getUTCFullYear()}`;
export const fechaIso = (d: Date) => d.toISOString().slice(0, 10);
