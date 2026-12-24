/**
 * Social card for the Kabbalah app pages (/og.png), drawn at build time like the studio cards
 * (src/lib/og-render.ts): satori lays out the text, the Tree of Life is spliced in as SVG, and resvg makes the PNG.
 * Nothing here ships to the browser.
 */
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { APP } from './vasija';

const W = 1200;
const H = 630;
/** Side of the logo tile, bottom left. The text column runs from y 58 to 572. */
const LOGO = 60;
/** Height of the bottom row: the name over the tagline. */
const FILA = 96;

type Element = Parameters<typeof satori>[0];

const font = (pkg: string, file: string) =>
  readFileSync(resolve(process.cwd(), `node_modules/@fontsource/${pkg}/files/${file}`));

const h = (type: string, style: Record<string, unknown>, children?: unknown): unknown => ({
  type,
  props: { style, ...(children === undefined ? {} : { children }) },
});

/**
 * The tree as in src/components/Arbol.astro (320 by 450), with the same example states, as an SVG group
 * placed on the right of the card. It and the logo are spliced into satori's output, like the grain of the studio cards.
 */
function arbol(): string {
  const nodos: Record<string, [number, number, string]> = {
    keter: [160, 34, 'sin'],
    bina: [70, 104, 'sin'],
    jojma: [250, 104, 'sin'],
    gevura: [70, 214, 'falta'],
    jesed: [250, 214, 'z2'],
    tiferet: [160, 270, 'z2'],
    hod: [70, 334, 'z1'],
    netzaj: [250, 334, 'exceso'],
    yesod: [160, 382, 'falta'],
    maljut: [160, 428, 'z1'],
  };
  const senderos =
    'keter-jojma keter-bina keter-tiferet jojma-bina jojma-tiferet jojma-jesed jojma-gevura bina-tiferet bina-gevura ' +
    'bina-jesed jesed-gevura jesed-tiferet jesed-netzaj gevura-tiferet gevura-hod tiferet-netzaj tiferet-yesod ' +
    'tiferet-hod netzaj-hod netzaj-yesod hod-yesod yesod-maljut';
  const lineas = senderos
    .split(' ')
    .map((s) => {
      const [a, b] = s.split('-').map((id) => nodos[id]);
      return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
    })
    .join('');
  const circulos = Object.values(nodos)
    .map(([x, y, estado]) => {
      if (estado === 'falta')
        return `<circle cx="${x}" cy="${y}" r="17" fill="#F0F0EE" stroke="#2F4560" stroke-width="1.5"/>`;
      if (estado === 'exceso')
        return (
          `<circle cx="${x}" cy="${y}" r="28" fill="rgba(47,69,96,0.07)"/><circle cx="${x}" cy="${y}" r="22" fill="rgba(47,69,96,0.16)"/>` +
          `<circle cx="${x}" cy="${y}" r="17" fill="#2F4560" stroke="#2F4560" stroke-width="1.5"/>`
        );
      if (estado === 'sin')
        return `<circle cx="${x}" cy="${y}" r="17" fill="#FAFAF9" stroke="rgba(30,37,48,0.45)" stroke-width="1"/>`;
      const fill = estado === 'z1' ? '#A9C4DE' : '#D8C29E';
      return `<circle cx="${x}" cy="${y}" r="17" fill="${fill}" stroke="#1E2530" stroke-width="1.5"/>`;
    })
    .join('');
  const daat = `<circle cx="160" cy="152" r="13" fill="none" stroke="rgba(30,37,48,0.4)" stroke-dasharray="3 3"/>`;
  return (
    `<g transform="translate(${W - 72 - 300}, 58) scale(1.11) translate(-28, 0)">` +
    `<g stroke="rgba(30,37,48,0.22)" stroke-width="1">${lineas}</g>${daat}${circulos}</g>`
  );
}

/** The Tikún mark, light version (src/components/LogoVasija.astro), LOGO px wide at (x, y). */
function logo(x: number, y: number): string {
  const scale = LOGO / 24;
  return (
    `<g transform="translate(${x}, ${y}) scale(${scale}) translate(-4, -4)" fill="none" stroke-linecap="round">` +
    `<path d="M6 13 A10 10 0 0 0 10.1 21.1" stroke="#2F4560" stroke-width="1.6"/>` +
    `<path d="M12.2 22.2 A10 10 0 0 0 26 13" stroke="#2F4560" stroke-width="1.6"/>` +
    `<path d="M10.1 21.1 L12.2 22.2" stroke="#C9A75E" stroke-width="2.3"/>` +
    `<circle cx="16" cy="8" r="2.4" fill="#2B4FB3"/></g>`
  );
}

/** What the card says: the default one, or an article's topic and title. */
export interface TextoOg {
  etiqueta: string;
  titulo: string;
}

const POR_DEFECTO: TextoOg = { etiqueta: 'App para iPhone y Android', titulo: 'Un cuaderno para hacer, no para leer.' };

/** Long article titles get a smaller size so they fit in the column (680 by about 330). */
const tamanio = (titulo: string) => (titulo.length <= 40 ? 96 : titulo.length <= 62 ? 78 : 64);

function card(texto: TextoOg): Element {
  return h(
    'div',
    {
      display: 'flex',
      width: W,
      height: H,
      padding: '0 72px',
      backgroundColor: '#F0F0EE',
      color: '#1E2530',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    [
      h(
        'div',
        { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: H - 116, width: 680 },
        [
          h(
            'div',
            {
              display: 'flex',
              fontFamily: 'IBM Plex Mono',
              fontSize: 22,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#5C626C',
            },
            texto.etiqueta,
          ),
          h(
            'div',
            {
              display: 'flex',
              fontFamily: 'EB Garamond',
              fontWeight: 500,
              fontSize: tamanio(texto.titulo),
              lineHeight: 0.98,
              letterSpacing: '-0.02em',
            },
            texto.titulo,
          ),
          h('div', { display: 'flex', alignItems: 'center', gap: 20, width: '100%', height: FILA }, [
            // Room for the logo, drawn after layout.
            h('div', { display: 'flex', width: LOGO, height: (LOGO * 21) / 24 }),
            h('div', { display: 'flex', flexDirection: 'column', gap: 8 }, [
              h(
                'div',
                { display: 'flex', fontFamily: 'EB Garamond', fontWeight: 500, fontSize: 52, lineHeight: 1 },
                APP.name,
              ),
              h(
                'div',
                {
                  display: 'flex',
                  fontFamily: 'EB Garamond',
                  fontWeight: 500,
                  fontSize: 28,
                  lineHeight: 1,
                  color: '#4A5260',
                },
                APP.tagline,
              ),
            ]),
          ]),
        ],
      ),
      // Room for the tree, drawn after layout.
      h('div', { display: 'flex', width: 300, height: 514 }),
    ],
  ) as Element;
}

export async function renderOg(texto: TextoOg = POR_DEFECTO): Promise<Uint8Array<ArrayBuffer>> {
  const svg = await satori(card(texto), {
    width: W,
    height: H,
    fonts: [
      {
        name: 'EB Garamond',
        data: font('eb-garamond', 'eb-garamond-latin-500-normal.woff'),
        weight: 500,
        style: 'normal',
      },
      {
        name: 'IBM Plex Mono',
        data: font('ibm-plex-mono', 'ibm-plex-mono-latin-500-normal.woff'),
        weight: 500,
        style: 'normal',
      },
    ],
  });
  const withArt = svg.replace(
    /<\/svg>\s*$/,
    `${arbol()}${logo(72, H - 58 - FILA + (FILA - (LOGO * 21) / 24) / 2)}</svg>`,
  );
  const png = new Resvg(withArt, { fitTo: { mode: 'width', value: W } }).render().asPng();
  return sharp(png)
    .png({ palette: true, quality: 90, effort: 10 })
    .toBuffer()
    .then((buffer) => new Uint8Array(buffer));
}
