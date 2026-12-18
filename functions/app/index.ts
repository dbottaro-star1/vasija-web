/**
 * vasija.app/app (and /app/): the short link for social media, bios and QR codes. It opens the App Store on an iPhone or iPad,
 * Google Play on Android, and the download section of the landing (/descargar/) anywhere else. Store links: src/vasija.ts.
 */

interface Context {
  request: Request;
}

const APP_STORE = 'https://apps.apple.com/app/vasija-crecimiento-personal/id6842563881';
const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=app.vasija';

export function onRequest(context: Context): Response {
  const agente = context.request.headers.get('user-agent') ?? '';
  let destino = new URL('/descargar/#descargar', context.request.url).toString();
  if (/iPhone|iPad|iPod/i.test(agente)) destino = APP_STORE;
  else if (/Android/i.test(agente)) destino = GOOGLE_PLAY;

  return new Response(null, {
    status: 302,
    headers: { Location: destino, 'Cache-Control': 'no-store', Vary: 'User-Agent' },
  });
}
