#!/usr/bin/env node
/**
 * Editorial gate for the blog (src/content/blog/*.md). The weekly articles go out without a human review, so this
 * fails the build on what the schema cannot see (docs/blog.md has the full guide):
 *   - words Vasija does not use: "Dios", "Creador", "mística" (and místico, misticismo), "judaísmo", "ensure"
 *   - dashes and middle dots (house rule, also checked in the build by lint:copy)
 *   - "tú" forms instead of rioplatense "vos": tú, tienes, puedes, quieres, eres, sabes, debes
 *   - promises the app does not make: cura, curar, sanar tu, garantiza, milagro
 *   - a date in the future
 *   - an article shorter than 700 words or longer than 2200
 *   - a slug that is not lowercase words joined by hyphens
 * Kevin Jakter may be named as the author of the method, never as the author of an article.
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIR = 'src/content/blog';
/** Whole words, accents included (\b does not see "á" or "ú" as letters). */
const palabra = (alternativas, banderas = 'iu') =>
  new RegExp(`(?<![\\p{L}\\p{N}])(?:${alternativas})(?![\\p{L}\\p{N}])`, banderas);
const PROHIBIDAS = [
  [palabra('Dios|Dioses', 'u'), 'Dios'],
  [palabra('Creador', 'u'), 'Creador'],
  [palabra('m[ií]stic(?:a|o|as|os|ismo)'), 'mística'],
  [palabra('juda[ií]smo'), 'judaísmo'],
  [palabra('ensure'), 'ensure'],
  [/[\u2014\u2013\u2015\u00b7]/u, 'raya o punto medio'],
  [palabra('tú|tienes|puedes|quieres|eres|sabes|debes|sientes|necesitas|haces|vives'), 'tuteo (va con vos)'],
  [palabra('cura|curar|curarte|sanar tu|garantiza|garantizado|milagro|milagros'), 'promesa que no hacemos'],
  [/(?:escrito|escribe|por)\s+Kevin/iu, 'Kevin como autor del artículo'],
];

const archivos = (await readdir(DIR)).filter((f) => f.endsWith('.md') && !f.startsWith('_'));
const problemas = [];
const hoy = new Date();
hoy.setUTCHours(23, 59, 59, 999);

for (const f of archivos) {
  const texto = await readFile(join(DIR, f), 'utf8');
  const slug = f.replace(/\.md$/, '');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
    problemas.push(`${f}: el nombre del archivo tiene que ser palabras-con-guiones`);
  const [, frente = '', cuerpo = ''] = texto.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  if (!frente) problemas.push(`${f}: falta el frontmatter`);
  for (const [re, nombre] of PROHIBIDAS) {
    const m = texto.match(re);
    if (m) problemas.push(`${f}: ${nombre} ("${m[0]}")`);
  }
  const fecha = frente.match(/^fecha:\s*['"]?(\d{4}-\d{2}-\d{2})/m)?.[1];
  if (!fecha) problemas.push(`${f}: falta fecha (AAAA-MM-DD)`);
  else {
    if (new Date(`${fecha}T00:00:00Z`) > hoy) problemas.push(`${f}: la fecha ${fecha} está en el futuro`);
  }
  const palabras = cuerpo.split(/\s+/).filter(Boolean).length;
  if (palabras < 700 || palabras > 2200) problemas.push(`${f}: ${palabras} palabras (entre 700 y 2200)`);
  if (!/^## /m.test(cuerpo)) problemas.push(`${f}: el cuerpo no tiene subtítulos ## (hacen el índice)`);
}

if (problemas.length) {
  console.error(`check:blog: ${problemas.length} problema(s)\n  ${problemas.join('\n  ')}`);
  process.exit(1);
}
console.log(`check:blog ok: ${archivos.length} artículos.`);
