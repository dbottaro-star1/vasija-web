/**
 * The official store badges, served from vasija.app (GET /tiendas/app-store.svg and /tiendas/google-play.png).
 *
 * Apple and Google ask for their own, current artwork, so the function fetches it from them and Cloudflare keeps a
 * copy for a week. Visitors never load anything from Apple or Google, and the CSP stays "img-src 'self'".
 * Sizes in src/components/Tiendas.astro depend on these files: Apple's SVG has no margin, Google's PNG (646x250)
 * has 29px of transparent margin above and below the badge.
 */

interface Context {
  request: Request;
  params: { badge?: string | string[] };
  waitUntil: (promise: Promise<unknown>) => void;
}

const ORIGENES: Record<string, { url: string; tipo: string }> = {
  'app-store.svg': {
    url: 'https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/es-mx',
    tipo: 'image/svg+xml',
  },
  'google-play.png': {
    url: 'https://play.google.com/intl/es-419/badges/static/images/badges/es-419_badge_web_generic.png',
    tipo: 'image/png',
  },
};

const UNA_SEMANA = 60 * 60 * 24 * 7;

export async function onRequestGet(context: Context): Promise<Response> {
  const nombre = String(context.params.badge ?? '');
  const origen = ORIGENES[nombre];
  if (!origen) return new Response('No encontrado', { status: 404 });

  const cache = (caches as unknown as { default: Cache }).default;
  const clave = new Request(new URL(context.request.url).origin + '/tiendas/' + nombre);
  const guardada = await cache.match(clave);
  if (guardada) return guardada;

  const respuesta = await fetch(origen.url, { cf: { cacheTtl: UNA_SEMANA, cacheEverything: true } } as RequestInit);
  if (!respuesta.ok) return new Response('No se pudo traer el badge', { status: 502 });

  const lista = new Response(await respuesta.arrayBuffer(), {
    headers: {
      'Content-Type': origen.tipo,
      'Cache-Control': `public, max-age=${UNA_SEMANA}`,
      'X-Content-Type-Options': 'nosniff',
    },
  });
  context.waitUntil(cache.put(clave, lista.clone()));
  return lista;
}
