/** JSON-LD for the site: the website, its publisher and the breadcrumb of each page. */
import { APP, TIENDAS } from '../vasija';
import { PROD_ORIGIN, PUBLISHER } from './site';
import { canonicalUrl } from './url';

export type JsonLdNode = Record<string, unknown>;

export interface Crumb {
  name: string;
  /** Site-relative path, for example /soporte/. */
  path: string;
}

const PUBLISHER_ID = `${PROD_ORIGIN}/#publisher`;

/** The website, its publisher and the app, on every page. */
export function sitewideSchema(): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': PUBLISHER_ID,
        name: PUBLISHER.name,
        url: PUBLISHER.url,
        email: APP.email,
        address: { '@type': 'PostalAddress', addressCountry: 'UY' },
      },
      {
        '@type': 'WebSite',
        '@id': `${PROD_ORIGIN}/#website`,
        url: `${PROD_ORIGIN}/`,
        name: APP.name,
        alternateName: APP.fullName,
        inLanguage: 'es',
        publisher: { '@id': PUBLISHER_ID },
      },
      {
        '@type': 'MobileApplication',
        '@id': `${PROD_ORIGIN}/#app`,
        name: APP.name,
        alternateName: APP.storeName,
        description: APP.tagline,
        operatingSystem: 'iOS, Android',
        applicationCategory: 'LifestyleApplication',
        inLanguage: 'es',
        installUrl: TIENDAS.ios.url,
        downloadUrl: [TIENDAS.ios.url, TIENDAS.android.url],
        sameAs: [TIENDAS.ios.url, TIENDAS.android.url],
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': PUBLISHER_ID },
      },
    ],
  };
}

export function breadcrumbSchema(crumbs: Crumb[]): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: canonicalUrl(c.path),
    })),
  };
}

/** A blog article: BlogPosting with its FAQPage, both tied to the page and the publisher. */
export function articuloSchema(a: {
  path: string;
  titulo: string;
  descripcion: string;
  publicado: string;
  actualizado: string;
  imagen: string;
  seccion: string;
  palabrasClave: string[];
  palabras: number;
  enCorto: string;
  preguntas: { pregunta: string; respuesta: string }[];
  menciones: { nombre: string; path: string }[];
}): JsonLdNode {
  const url = canonicalUrl(a.path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#articulo`,
        mainEntityOfPage: url,
        url,
        headline: a.titulo,
        description: a.descripcion,
        abstract: a.enCorto,
        datePublished: a.publicado,
        dateModified: a.actualizado,
        inLanguage: 'es',
        image: { '@type': 'ImageObject', url: a.imagen, width: 1200, height: 630 },
        articleSection: a.seccion,
        keywords: a.palabrasClave.join(', '),
        wordCount: a.palabras,
        author: { '@type': 'Organization', name: APP.name, url: `${PROD_ORIGIN}/` },
        publisher: { '@id': PUBLISHER_ID },
        isPartOf: { '@id': `${PROD_ORIGIN}/#blog` },
        about: a.menciones.map((m) => ({ '@type': 'Thing', name: m.nombre, url: canonicalUrl(m.path) })),
        // The two blocks an answer engine or a voice assistant should read first.
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.b-encorto'] },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#preguntas`,
        mainEntity: a.preguntas.map((p) => ({
          '@type': 'Question',
          name: p.pregunta,
          acceptedAnswer: { '@type': 'Answer', text: p.respuesta },
        })),
      },
    ],
  };
}

/** The blog index and the topic pages: a Blog (or a collection) with its list of articles. */
export function blogSchema(a: {
  path: string;
  nombre: string;
  descripcion: string;
  articulos: { titulo: string; path: string; publicado: string }[];
}): JsonLdNode {
  const url = canonicalUrl(a.path);
  const esBlog = a.path === '/blog/';
  return {
    '@context': 'https://schema.org',
    '@type': esBlog ? 'Blog' : 'CollectionPage',
    '@id': esBlog ? `${PROD_ORIGIN}/#blog` : `${url}#tema`,
    url,
    name: a.nombre,
    description: a.descripcion,
    inLanguage: 'es',
    publisher: { '@id': PUBLISHER_ID },
    ...(esBlog ? {} : { isPartOf: { '@id': `${PROD_ORIGIN}/#blog` } }),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: a.articulos.map((x, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: canonicalUrl(x.path),
        name: x.titulo,
      })),
    },
  };
}
