/**
 * Vasija, a personal growth app inspired by the Kabbalah (iOS and Android), published by delbueno SAS with the
 * method of Kevin Jakter. Positioning since 26 Nov 2026, after Kevin's feedback: personal growth first, the
 * Kabbalah as inspiration, no religious tone (no "Dios", "Creador", "mística" or "judaísmo" anywhere).
 * The site lives at https://vasija.app: the home (the Tree as a menu, the test, what the app does), one page per energy,
 * the landing for campaigns (/descargar/, sends people to the App Store and Google Play; the app is out since
 * 16 Dec 2026), and the privacy, support and account deletion pages the stores ask for. Spanish only (Rioplatense, "vos"), like the app.
 *
 * Name agreed with Kevin on 12 Nov 2026. Brand: the "Tikún" mark with the full name on the web and social media
 * (src/components/LogoVasija.astro), the "Recibir" mark as the app icon and favicon.
 */

export const APP = {
  name: 'Vasija',
  tagline: 'Crecimiento personal inspirado en la Kabbalah',
  /** Full name next to the logo, on the web and in social media materials. */
  fullName: 'Vasija - Crecimiento personal inspirado en la Kabbalah',
  /** Name and subtitle in the stores (App Store and Google Play). Use this form wherever the web names the app there. */
  storeName: 'Vasija: crecimiento personal',
  storeSubtitle: 'Inspirado en la Kabbalah',
  teacher: 'Kevin Jakter',
  /** Legal publisher of the app in the stores. */
  publisher: 'delbueno SAS',
  publisherCountry: 'Uruguay',
  /** Support, privacy requests and account deletion. */
  email: 'hola@vasija.app',
  /** Date shown on the legal pages. Update it whenever their content changes. */
  legalUpdated: '26 de noviembre de 2026',
} as const;

/**
 * Where to download the app. The badges are the official ones (Apple's "Descárgalo en el App Store" in es-MX and
 * Google's "Disponible en Google Play" in es-419); functions/tiendas/[badge].ts serves them from vasija.app.
 * `/app` (functions/app/index.ts) is the short link for social media and QR codes: it sends each phone to its store.
 */
export const TIENDAS = {
  ios: {
    nombre: 'App Store',
    url: 'https://apps.apple.com/app/vasija-crecimiento-personal/id6842563881',
    appId: '6842563881',
    badge: '/tiendas/app-store.svg',
    alt: 'Descargalo en el App Store',
  },
  android: {
    nombre: 'Google Play',
    url: 'https://play.google.com/store/apps/details?id=app.vasija',
    badge: '/tiendas/google-play.png',
    alt: 'Disponible en Google Play',
  },
} as const;

/** Short link that opens the right store on each phone (and the download section on a computer). */
export const LINK_APP = '/app/';

/** Mi Vasija: la plataforma con login (la app en el navegador), con la misma cuenta que el teléfono. */
export const LINK_PLATAFORMA = 'https://mi.vasija.app';

export const PATHS = {
  home: '/',
  /** The landing that only sends people to the stores: for campaigns. Out of search results. */
  landing: '/descargar/',
  test: '/test/',
  energias: '/energias/',
  /** Weekly articles (src/content/blog/, guide in docs/blog.md). */
  blog: '/blog/',
  privacy: '/privacidad/',
  /** Terms of use: Apple asks for them to sell the assistant's subscriptions. */
  terms: '/terminos/',
  support: '/soporte/',
  deleteAccount: '/borrar-cuenta/',
} as const;

export type EnergiaId =
  'keter' | 'jojma' | 'bina' | 'daat' | 'jesed' | 'gevura' | 'tiferet' | 'netzaj' | 'hod' | 'yesod' | 'maljut';

export interface Energia {
  id: EnergiaId;
  nombre: string;
  hebreo: string;
  /** The area of life it works on, as the workbook's radar names it. */
  area: string;
  zona: 1 | 2 | 3;
}

/** The ten energies of the Tree of Life, from the bottom up, plus Daat. */
export const ENERGIAS: readonly Energia[] = [
  { id: 'maljut', nombre: 'Maljut', hebreo: 'מלכות', area: 'Lo material', zona: 1 },
  { id: 'yesod', nombre: 'Yesod', hebreo: 'יסוד', area: 'Los vínculos', zona: 1 },
  { id: 'hod', nombre: 'Hod', hebreo: 'הוד', area: 'La palabra', zona: 1 },
  { id: 'netzaj', nombre: 'Netzaj', hebreo: 'נצח', area: 'La pasión', zona: 1 },
  { id: 'jesed', nombre: 'Jesed', hebreo: 'חסד', area: 'Dar', zona: 2 },
  { id: 'gevura', nombre: 'Gevurá', hebreo: 'גבורה', area: 'Los límites', zona: 2 },
  { id: 'tiferet', nombre: 'Tiferet', hebreo: 'תפארת', area: 'La autoestima', zona: 2 },
  { id: 'bina', nombre: 'Biná', hebreo: 'בינה', area: 'La mente', zona: 3 },
  { id: 'jojma', nombre: 'Jojmá', hebreo: 'חכמה', area: 'La intuición', zona: 3 },
  { id: 'keter', nombre: 'Keter', hebreo: 'כתר', area: 'El sentido', zona: 3 },
];

export const DAAT: Energia = { id: 'daat', nombre: 'Daat', hebreo: 'דעת', area: 'El hilo que une todo', zona: 3 };

export const ZONAS = [
  { n: 1, nombre: 'Tu yo con el mundo' },
  { n: 2, nombre: 'Tu yo interior emocional' },
  { n: 3, nombre: 'Tu yo mental y espiritual' },
] as const;

/**
 * Lines of Kevin's that the app shows and that he approved (docs/aprobaciones/2026-11-06-kevin-textos.md in the app
 * repo: welcome and "Somos una vasija"). Quote only approved text here.
 */
export const VOZ_DE_KEVIN = {
  lema: ['Esto no es para saber más.', 'Es para vivir mejor.'],
  vasija: 'Diseñados para recibir, sostener y compartir. La pregunta no es cuánto tenés, sino cuánto podés sostener.',
} as const;

export interface Testimonio {
  texto: string;
  /** As the person agreed to be named, for example "Laura, Montevideo". */
  nombre: string;
  /** Where it comes from, for example "Beta de la app" or "Curso de Kevin". */
  contexto: string;
}

/**
 * Real quotes only, from people who tried the app, the workbook or Kevin's course, with their permission to publish.
 * While the list is empty the testimonials section does not show.
 */
export const TESTIMONIOS: readonly Testimonio[] = [];

/**
 * Kevin's pack: his course plus the workbook (introduction to the Kabbalah for personal development), pay what you
 * want. WEB ONLY: never link it from inside the app. App Store and Google Play do not allow pointing to outside
 * purchases from an app.
 */
export const PACK_KEVIN = 'https://kevinjakter.gumroad.com/l/bundle';

/** The Vasija community on WhatsApp. */
export const COMUNIDAD_WHATSAPP = 'https://chat.whatsapp.com/KS7CNwaLXyuHm5c99BJYGV';

/** Instagram. */
export const INSTAGRAM = 'https://www.instagram.com/vasijaapp';

/**
 * Sections of the home that talk about something the app does not do yet (they carry a "Muy pronto" label) or about a
 * programme with a date. Turn one off here and it leaves the page; nothing else to touch.
 */
export const SECCIONES = { agente: true, frase: true, cuarentaYNueve: true } as const;
