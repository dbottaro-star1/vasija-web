# vasija.app

Sitio de **Vasija - Crecimiento personal inspirado en la Kabbalah**, la app de delbueno SAS con el método y los textos
de Kevin Jakter. Astro estático en Cloudflare Pages, en español rioplatense.

| Ruta              | Qué es                                                                                                          |
| ----------------- | --------------------------------------------------------------------------------------------------------------- |
| `/`               | La casa: el Árbol como menú, una situación del test, el agente y la frase del día animados, los 49 días         |
| `/test/`          | Test de diez situaciones. Corre en el navegador: no guarda ni manda respuestas                                  |
| `/energias/`      | Índice de las diez energías, y una página por energía (`/energias/gevura/`). Texto en `src/datos/energias.json` |
| `/descargar/`     | Landing de la app para campañas. Fuera de buscadores y del sitemap (`noindex`)                                  |
| `/privacidad/`    | Política de privacidad (la piden App Store y Google Play)                                                       |
| `/soporte/`       | Soporte (URL de soporte de las tiendas)                                                                         |
| `/borrar-cuenta/` | Cómo borrar la cuenta (la pide Google Play)                                                                     |
| `/og.png`         | Tarjeta para redes, generada en el build (`src/og.ts`)                                                          |
| `/app/`           | Link corto para redes y QR: abre la tienda de cada teléfono (`functions/app/index.ts`)                          |
| `/tiendas/*`      | Badges oficiales de las tiendas, servidos desde vasija.app (`functions/tiendas/`)                               |
| `/api/lista`      | Lista de espera de antes del lanzamiento (`functions/api/lista.ts`); la web ya no tiene el formulario           |

## Comandos

```bash
npm install
npm run dev        # http://localhost:4321 (sin la función de la lista)
npm run verify     # formato, tipos, build, copy, CSP y SEO: lo mismo que tiene que pasar antes de publicar
```

Para probar la lista de espera en local, con una base de prueba:

```bash
npm run build
npx wrangler d1 migrations apply vasija-lista --local
npx wrangler pages dev dist
```

## Publicación

Cloudflare Pages, proyecto `vasija-web`, conectado a este repo: cada push a `main` se publica en https://vasija.app.
Build: `npm run build`, salida `dist`, Node 24 (`.nvmrc`). Las ramas generan vistas previas en `*.vasija-web.pages.dev`.

- `npm run build` también escribe `dist/_headers` con la Content-Security-Policy de `security/csp.json` y los
  encabezados de seguridad (`scripts/build-headers.mjs`).
- `wrangler.toml` define el binding `DB` a la base D1 `vasija-lista`.

## Lista de espera

Cada persona que se anota queda en la tabla `lista_espera` de la base D1 `vasija-lista` (cuenta de Cloudflare):
email (único), nombre, si ya hizo algo con Kevin, origen (utm o referrer) y fecha.

- **Verla:** Cloudflare → Storage & Databases → D1 → `vasija-lista` → Explore Data → `lista_espera`.
- **Exportarla:** desde la consola de D1, `SELECT * FROM lista_espera ORDER BY creado;` y descargar el resultado, o
  `npx wrangler d1 export vasija-lista --remote --table lista_espera --output lista.sql`.
- **Sacar a alguien que lo pide:** `DELETE FROM lista_espera WHERE email = 'persona@correo.com';`
- Cambios en la tabla: un archivo nuevo en `migrations/` y `npx wrangler d1 migrations apply vasija-lista --remote`.

La primera vez que alguien se anota, la función le manda un mail de confirmación con Resend (dominio `send.vasija.app`,
remitente "Vasija - Crecimiento personal" `hola@send.vasija.app`, respuestas a `hola@vasija.app`). Necesita el secreto `RESEND_API_KEY` en Cloudflare
Pages (Settings → Variables and secrets, tipo Secret, en Production y Preview). Sin el secreto, se guarda igual y no se
manda nada. Si alguien se anota dos veces, no recibe otro mail. El mail está en `src/correo/confirmacion.ts`; su logo
(`public/correo/logo.png`, se regenera con `node scripts/correo-logo.mjs`) y sus fuentes (`public/correo/fuentes/`) se
sirven desde vasija.app con CORS abierto.

La función nunca escribe el email ni el nombre en los logs.

## La casa

- Componentes en `src/components/casa/`, scripts en `src/scripts/casa/`, estilos en `src/styles/casa.css`.
- `SECCIONES` en `src/vasija.ts` prende o apaga el agente, la frase del día y los 49 días sin tocar la página.
- El agente y la frase del día dicen que todavía no están en la app. Cuando salgan, cambiar ese texto.
- Las animaciones arrancan al entrar en pantalla, se pueden pausar y respetan "reducir movimiento".
- `src/datos/energias.json` sale del contenido de la app aprobado por Kevin: si cambia allá, cambiarlo acá.
- Campañas: `https://vasija.app/descargar/?utm_source=meta&utm_campaign=...`. El sitio no tiene Pixel ni ningún otro
  rastreo, y la política de privacidad lo dice; sumarlo obliga a cambiar la política, la CSP y pedir consentimiento.

## Reglas del contenido

- Vasija es **crecimiento personal inspirado en la Kabbalah**: la Kabbalah aparece como inspiración, no como lo que
  la app es. Nada de "Dios", "Creador", "mística" ni "judaísmo".
- En las tiendas: "Vasija: crecimiento personal", subtítulo "Inspirado en la Kabbalah".
- **El link al pack de Kevin en Gumroad va solo en la web, nunca en la app** (App Store y Google Play no permiten
  mandar a compras afuera desde la app).
- Sin rayas (— –) ni puntos medios en el copy (`npm run lint:copy`), y nunca la palabra "ensure".
- Testimonios: solo reales (`TESTIMONIOS` en `src/vasija.ts`); la sección no aparece mientras esté vacía.
- Las fotos son de Unsplash (licencia libre); las pantallas de `public/pantallas/` son capturas reales de la app.
