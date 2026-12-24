import type { APIRoute } from 'astro';
import { TEMA, articulos, rutaArticulo } from '../../datos/blog';
import { canonicalUrl } from '../../lib/url';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** RSS 2.0 feed of the blog, newest first. */
export const GET: APIRoute = async () => {
  const lista = await articulos();
  const items = lista
    .map(
      (a) => `    <item>
      <title>${esc(a.data.titulo)}</title>
      <link>${canonicalUrl(rutaArticulo(a))}</link>
      <guid isPermaLink="true">${canonicalUrl(rutaArticulo(a))}</guid>
      <pubDate>${a.data.fecha.toUTCString()}</pubDate>
      <category>${esc(TEMA[a.data.tema].nombre)}</category>
      <description>${esc(a.data.enCorto)}</description>
    </item>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog de Vasija</title>
    <link>${canonicalUrl('/blog/')}</link>
    <atom:link href="${canonicalUrl('/blog/rss.xml')}" rel="self" type="application/rss+xml" />
    <description>Un artículo nuevo cada lunes sobre crecimiento personal, emocional, profesional y espiritual, y la Kabbalah.</description>
    <language>es</language>
${lista[0] ? `    <lastBuildDate>${lista[0].data.fecha.toUTCString()}</lastBuildDate>\n` : ''}${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
