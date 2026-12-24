# vasija.app

Sitio de **Vasija - Crecimiento personal inspirado en la Kabbalah**, la app de delbueno SAS con el método y los textos
de Kevin Jakter. Astro estático en Cloudflare Pages, en español rioplatense.

| Ruta              | Qué es                                                                                                                  |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `/`               | La casa: el Árbol como menú, una situación del test, el agente y la frase del día animados, los 49 días                 |
| `/test/`          | Test de diez situaciones. Corre en el navegador: no guarda ni manda respuestas                                          |
| `/energias/`      | Índice de las diez energías, y una página por energía (`/energias/gevura/`). Texto en `src/datos/energias.json`         |
| `/descargar/`     | Landing de la app para campañas. Fuera de buscadores y del sitemap (`noindex`)                                          |
| `/blog/`          | Blog: un artículo nuevo cada lunes, por tema (`/blog/tema/<tema>/`) y con RSS (`/blog/rss.xml`). Guía en `docs/blog.md` |
| `/llms.txt`       | El sitio en Markdown para buscadores con IA; `/llms-full.txt` trae las energías y los artículos enteros                 |
| `/privacidad/`    | Política de privacidad (la piden App Store y Google Play)                                                               |
| `/soporte/`       | Soporte (URL de soporte de las tiendas)                                                                                 |
| `/terminos/`      | Términos de uso, con los planes del asistente (Apple los pide para vender suscripciones)                                |
| `/borrar-cuenta/` | Cómo borrar la cuenta (la pide Google Play)                                                                             |
| `/og.png`         | Tarjeta para redes, generada en el build (`src/og.ts`)                                                                  |
| `/app/`           | Link corto para redes y QR: abre la tienda de cada teléfono (`functions/app/index.ts`)                                  |
| `/tiendas/*`      | Badges oficiales de las tiendas, servidos desde vasija.app (`functions/tiendas/`)                                       |

## Comandos

```bash
npm install
npm run dev        # http://localhost:4321
npm run verify     # formato, tipos, build, copy, CSP y SEO: lo mismo que tiene que pasar antes de publicar
```

## Publicación

Cloudflare Pages, proyecto `vasija-web`, conectado a este repo: cada push a `main` se publica en https://vasija.app.
Build: `npm run build`, salida `dist`, Node 24 (`.nvmrc`). Las ramas generan vistas previas en `*.vasija-web.pages.dev`.

- `npm run build` también escribe `dist/_headers` con la Content-Security-Policy de `security/csp.json` y los
  encabezados de seguridad (`scripts/build-headers.mjs`).
- `wrangler.toml` define el binding `DB` a la base D1 `vasija-lista`.

## Lista de espera (cerrada)

La gente que se anotó antes del lanzamiento está en la tabla `lista_espera` de la base D1 `vasija-lista` (cuenta de
Cloudflare): email (único), nombre, si ya hizo algo con Kevin, origen (utm o referrer) y fecha. Ya se le avisó.

`/api/lista` se sacó el 24/12/2026: el formulario ya no existía, pero la dirección seguía abierta y sin límite. Cualquiera
podía hacer que Vasija mandara mails a direcciones ajenas, con un nombre a elección en el texto, y agotar el tope diario de
Resend, que es el mismo de los códigos para entrar a la app. Si vuelve a hacer falta un formulario que manda mails, va con
Turnstile y un tope por IP.

- **Verla:** Cloudflare → Storage & Databases → D1 → `vasija-lista` → Explore Data → `lista_espera`.
- **Sacar a alguien que lo pide:** `DELETE FROM lista_espera WHERE email = 'persona@correo.com';`

## La casa

- Componentes en `src/components/casa/`, scripts en `src/scripts/casa/`, estilos en `src/styles/casa.css`.
- `SECCIONES` en `src/vasija.ts` prende o apaga el agente, la frase del día y los 49 días sin tocar la página.
- El agente y la frase del día dicen que todavía no están en la app. Cuando salgan, cambiar ese texto.
- Las animaciones arrancan al entrar en pantalla, se pueden pausar y respetan "reducir movimiento".
- `src/datos/energias.json` sale del contenido de la app aprobado por Kevin: si cambia allá, cambiarlo acá.
- Campañas: `https://vasija.app/descargar/?utm_source=meta&utm_campaign=...`. El sitio no tiene Pixel ni ningún otro
  rastreo, y la política de privacidad lo dice; sumarlo obliga a cambiar la política, la CSP y pedir consentimiento.

## El blog

- Un archivo Markdown por artículo en `src/content/blog/`. El esquema (`src/content.config.ts`) frena el build si el
  título, la descripción, la respuesta corta ("En corto") o las preguntas no cumplen. `npm run check:blog` frena las
  palabras que Vasija no usa, el tuteo, las promesas y las fechas en el futuro.
- Cada artículo genera su página con BlogPosting, FAQPage y BreadcrumbList, su tarjeta para redes (`og.png`) y entra
  en el RSS, el sitemap, `llms.txt` y las páginas de sus energías.
- Lo escribe y lo publica cada lunes una tarea programada de Claude, siguiendo `docs/blog.md`.

## Reglas del contenido

- Vasija es **crecimiento personal inspirado en la Kabbalah**: la Kabbalah aparece como inspiración, no como lo que
  la app es. Nada de "Dios", "Creador", "mística" ni "judaísmo".
- En las tiendas: "Vasija: crecimiento personal", subtítulo "Inspirado en la Kabbalah".
- **El link al pack de Kevin en Gumroad va solo en la web, nunca en la app** (App Store y Google Play no permiten
  mandar a compras afuera desde la app).
- Sin rayas (— –) ni puntos medios en el copy (`npm run lint:copy`), y nunca la palabra "ensure".
- Testimonios: solo reales (`TESTIMONIOS` en `src/vasija.ts`); la sección no aparece mientras esté vacía.
- Las fotos son de Unsplash (licencia libre); las pantallas de `public/pantallas/` son capturas reales de la app.
