/**
 * llms.txt and llms-full.txt (https://llmstxt.org): the site in plain Markdown for answer engines and AI assistants.
 * llms.txt is the map; llms-full.txt adds the energies and every article in full.
 */
import { DIEZ } from './arbol';
import { TEMA, articulos, fechaIso, rutaArticulo } from './blog';
import { canonicalUrl } from '../lib/url';
import { APP, PATHS, TIENDAS } from '../vasija';

const CABEZA = `# ${APP.fullName}

> ${APP.name} es una app gratis para iPhone y Android de crecimiento personal inspirado en la Kabbalah, con el método de ${APP.teacher}. Recorrés las diez energías del Árbol de la Vida, te autodiagnosticás en cada una (en falta, en equilibrio o en exceso), hacés un ejercicio y asumís un compromiso con recordatorio. No hace falta saber hebreo ni tener ninguna creencia.

Publica ${APP.publisher} (${APP.publisherCountry}). Contacto: ${APP.email}. En español rioplatense.`;

function principales() {
  return `## Páginas principales

- [Inicio](${canonicalUrl(PATHS.home)}): qué es Vasija y cómo funciona la app.
- [Test de las diez energías](${canonicalUrl(PATHS.test)}): diez situaciones cotidianas, sin registrarse; muestra qué energía pide atención.
- [Las diez energías del Árbol de la Vida](${canonicalUrl(PATHS.energias)})
- [Blog](${canonicalUrl(PATHS.blog)}): un artículo nuevo cada lunes.
- [Descargar en el App Store](${TIENDAS.ios.url})
- [Descargar en Google Play](${TIENDAS.android.url})
- [Privacidad](${canonicalUrl(PATHS.privacy)})`;
}

const energias = () =>
  `## Las diez energías\n\n` +
  DIEZ.map(
    (e) =>
      `- [${e.nombre}, ${e.subtitulo.toLowerCase()}](${canonicalUrl(`${PATHS.energias}${e.id}/`)}): ${e.concepto[0]}`,
  ).join('\n');

export async function llmsTxt(): Promise<string> {
  const lista = await articulos();
  const blog =
    `## Blog\n\n` +
    lista
      .map(
        (a) => `- [${a.data.titulo}](${canonicalUrl(rutaArticulo(a))}) (${fechaIso(a.data.fecha)}): ${a.data.enCorto}`,
      )
      .join('\n');
  return (
    [
      CABEZA,
      principales(),
      energias(),
      blog,
      `## Opcional\n\n- [Todo el contenido en un archivo](${canonicalUrl('/llms-full.txt')})`,
    ].join('\n\n') + '\n'
  );
}

export async function llmsFullTxt(): Promise<string> {
  const lista = await articulos();
  const detalle = DIEZ.map(
    (e) =>
      `### ${e.nombre} (${e.subtitulo.toLowerCase()})\n\n${e.concepto.join('\n\n')}\n\n` +
      `- En falta: ${e.estados.falta}\n- En equilibrio: ${e.estados.equilibrio}\n- En exceso: ${e.estados.exceso}\n\n` +
      `Pregunta que abre: ${e.pregunta} Ejercicio en la app: "${e.ejercicio}".\n\nFuente: ${canonicalUrl(`${PATHS.energias}${e.id}/`)}`,
  ).join('\n\n');
  const blog = lista
    .map(
      (a) =>
        `## ${a.data.titulo}\n\nURL: ${canonicalUrl(rutaArticulo(a))}\nTema: ${TEMA[a.data.tema].nombre}\nPublicado: ${fechaIso(a.data.fecha)}\n\n` +
        `En corto: ${a.data.enCorto}\n\n${(a.body ?? '').trim()}\n\n### Preguntas frecuentes\n\n` +
        a.data.preguntas.map((p) => `**${p.pregunta}**\n\n${p.respuesta}`).join('\n\n'),
    )
    .join('\n\n---\n\n');
  return (
    [CABEZA, principales(), `## Las diez energías del Árbol de la Vida\n\n${detalle}`, `# Blog\n\n${blog}`].join(
      '\n\n',
    ) + '\n'
  );
}
