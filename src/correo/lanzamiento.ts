/**
 * The launch email for the waitlist ("Vasija ya está en las tiendas"), sent once on 16 Dec 2026 to the 46 people on the
 * list through Resend, by a one-off function (functions/api/lanzamiento.ts, removed after the send; see git history).
 * The table avisos_lanzamiento in D1 records who got it. Same look as the confirmation email (src/correo/confirmacion.ts): paper, ink, the Tikún mark and
 * yellow buttons. Gmail does not show SVG, so the store links are buttons, not badges.
 */

import { BAJADA, C, COMUNIDAD, MONO, NOMBRE, SERIF, escapar } from './confirmacion';

export const ASUNTO_LANZAMIENTO = 'Vasija ya está en las tiendas';

const APP_STORE = 'https://apps.apple.com/app/vasija-crecimiento-personal/id6842563881';
const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=app.vasija';

/**
 * @param nombre the person's name, if they wrote one
 * @param origen where the logo and fonts are served from (https://vasija.app, or a local server for a preview)
 */
export function lanzamiento(nombre: string | null, origen = 'https://vasija.app') {
  const saludo = nombre ? `Hola, ${nombre}:` : 'Hola:';
  const parrafos = [
    'Te anotaste para que te avisemos, así que acá estamos: Vasija ya está en el App Store y en Google Play. Es gratis y no tiene publicidad.',
    'Se empieza por los cimientos, Maljut. Te autodiagnosticás, hacés un ejercicio y asumís un compromiso. A medida que respondés, tu Árbol se pinta.',
    'Si algo no funciona o tenés una duda, respondé este correo: lo leemos nosotros.',
  ];
  const pie =
    'Te escribimos porque te anotaste en la lista de espera de vasija.app. Si no querés recibir más correos nuestros, respondé este mail y te sacamos.';

  const texto = [
    `${NOMBRE} - ${BAJADA}`,
    '',
    saludo,
    '',
    parrafos[0],
    '',
    `Para iPhone: ${APP_STORE}`,
    `Para Android: ${GOOGLE_PLAY}`,
    '',
    parrafos[1],
    '',
    parrafos[2],
    '',
    `La comunidad de Vasija en WhatsApp: ${COMUNIDAD}`,
    '',
    pie,
    '',
    'https://vasija.app',
  ].join('\n');

  const p = `margin:0 0 18px;font-family:${SERIF};font-size:19px;line-height:1.5;color:${C.cuerpo};`;
  const fuente = (archivo: string, familia: string, peso: number) =>
    `@font-face{font-family:'${familia}';font-style:normal;font-weight:${peso};font-display:swap;src:url('${origen}/correo/fuentes/${archivo}') format('woff2');}`;
  const boton = (
    href: string,
    etiqueta: string,
  ) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 12px;">
              <tr>
                <td style="background:${C.sol};border-radius:4px;">
                  <a href="${href}" style="display:inline-block;padding:19px 26px;font-family:${MONO};font-size:13px;line-height:1;font-weight:500;letter-spacing:0.14em;text-transform:uppercase;color:${C.tinta};text-decoration:none;">${etiqueta} &#8599;</a>
                </td>
              </tr>
            </table>`;

  const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${escapar(ASUNTO_LANZAMIENTO)}</title>
<style>
${fuente('eb-garamond-400.woff2', 'EB Garamond', 400)}
${fuente('eb-garamond-500.woff2', 'EB Garamond', 500)}
${fuente('ibm-plex-mono-500.woff2', 'IBM Plex Mono', 500)}
body{margin:0;padding:0;background:${C.papel};}
a{color:${C.tinta};}
</style>
</head>
<body style="margin:0;padding:0;background:${C.papel};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Lo prometido: ya podés descargarla gratis para iPhone y Android.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.papel};">
  <tr>
    <td align="center" style="padding:40px 24px 48px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;">
        <tr>
          <td align="center" style="padding:0 0 30px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
              <tr>
                <td valign="middle" style="padding:0 12px 0 0;">
                  <img src="${origen}/correo/logo.png" width="44" height="39" alt="" style="display:block;border:0;width:44px;height:39px;">
                </td>
                <td valign="middle" style="font-family:${SERIF};font-size:32px;line-height:1;font-weight:500;letter-spacing:-0.01em;color:${C.tinta};">${NOMBRE}</td>
              </tr>
            </table>
            <div style="padding-top:10px;font-family:${SERIF};font-size:16px;line-height:1.3;color:${C.suave};text-align:center;">${BAJADA}</div>
          </td>
        </tr>
        <tr>
          <td style="border-top:1px solid ${C.borde};padding:32px 0 0;">
            <p style="${p}">${escapar(saludo)}</p>
            <p style="${p}">Te anotaste para que te avisemos, así que acá estamos: <strong style="font-weight:500;color:${C.tinta};">Vasija ya está en el App Store y en Google Play.</strong> Es gratis y no tiene publicidad.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:6px 0 24px;">
            ${boton(APP_STORE, 'Descargar para iPhone')}
            ${boton(GOOGLE_PLAY, 'Descargar para Android')}
          </td>
        </tr>
        <tr>
          <td>
            <p style="${p}">${parrafos[1]}</p>
            <p style="${p}">${parrafos[2]}</p>
            <p style="${p}">Y si querés compartir el camino, está la <a href="${COMUNIDAD}" style="color:${C.tinta};">comunidad de Vasija en WhatsApp</a>.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0 28px;">
            <p style="margin:0;font-family:${SERIF};font-size:16px;line-height:1.5;color:${C.secundaria};">${pie}</p>
          </td>
        </tr>
        <tr>
          <td style="border-top:1px solid ${C.borde};padding:20px 0 0;">
            <a href="https://vasija.app" style="font-family:${MONO};font-size:11px;line-height:1;font-weight:500;letter-spacing:0.14em;text-transform:uppercase;color:${C.secundaria};text-decoration:none;">vasija.app</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

  return { asunto: ASUNTO_LANZAMIENTO, texto, html };
}
