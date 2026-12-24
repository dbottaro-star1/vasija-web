import type { APIRoute, GetStaticPaths } from 'astro';
import { TEMA, articulos } from '../../../datos/blog';
import { renderOg } from '../../../og';

/** Social card of each article: its topic and its title, with the Tree. */
export const getStaticPaths: GetStaticPaths = async () =>
  (await articulos()).map((a) => ({
    params: { slug: a.id },
    props: { etiqueta: `Blog de Vasija, ${TEMA[a.data.tema].nombre}`, titulo: a.data.titulo },
  }));

export const GET: APIRoute = async ({ props }) =>
  new Response(await renderOg({ etiqueta: props.etiqueta, titulo: props.titulo }), {
    headers: { 'Content-Type': 'image/png' },
  });
