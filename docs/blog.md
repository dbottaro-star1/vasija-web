# Blog de vasija.app: guía editorial

Un artículo nuevo cada lunes. Lo escribe una tarea programada de Claude y se publica solo, sin revisión humana: por eso
esta guía es estricta y `npm run verify` (que incluye `check:blog`, el esquema de `src/content.config.ts` y `check:seo`)
tiene que pasar antes de publicar. Si algo no pasa, se corrige el artículo; nunca se afloja un chequeo.

## Para qué existe

Traer a vasija.app a gente que busca respuestas sobre crecimiento personal, emocional, profesional y espiritual, y sobre
la Kabbalah, en Google y en los buscadores con IA (ChatGPT, Perplexity, Gemini, los resúmenes de Google). Cada
artículo responde una pregunta real, deja algo para hacer y lleva al test y a la energía del Árbol que corresponde.

## Temas, en rotación

Los cinco temas se turnan en este orden: `kabbalah`, `emocional`, `profesional`, `desarrollo-personal`, `espiritual`.
El artículo de cada semana es del tema que sigue al del artículo más reciente. Dentro del tema, se toma el primer
pendiente de la lista de abajo; si no queda ninguno, se elige una pregunta nueva con búsqueda real (lo que la gente
pregunta en español) y se suma a la lista como hecha.

## Voz

- Español rioplatense, con vos: tenés, podés, querés, sabés. Nunca tú, tienes, puedes.
- Directo, cálido y concreto. Frases cortas. Ejemplos de la vida diaria (el trabajo, la pareja, la familia, la plata).
- "A tu ritmo y sin culpa": nada de culpar, apurar ni prometer resultados.
- Crecimiento personal **inspirado** en la Kabbalah. Lenguaje universal: no hace falta creer en nada.
- Nunca: "Dios", "Creador", "mística" (ni místico ni misticismo), "judaísmo", "ensure", rayas (— –) ni puntos medios (·).
  Los rangos se escriben "del 9 al 82 por ciento".
- Nunca prometer curar, sanar ni garantizar. No es terapia ni consejo médico: si el tema toca angustia, ansiedad,
  tristeza que no se va o algo de salud, el artículo dice que conviene hablarlo con un profesional.
- Kevin Jakter es el autor del método y del cuaderno de trabajo. Se lo puede nombrar así ("en el cuaderno de trabajo de
  Kevin Jakter, Gevurá tiene un ejercicio que se llama..."). Nunca se le atribuyen frases que no dijo ni se lo presenta
  como autor del artículo. El autor del blog es Vasija.
- Lo que dice cada energía sale de `src/datos/energias.json` (los textos que Kevin aprobó para la app). No inventar
  estados, ejercicios ni nombres de ejercicios que no estén ahí.
- La interpretación se presenta como interpretación ("desde el Árbol de la Vida, esto tiene que ver con..."), no como
  un hecho de la ciencia.

## Hechos y fuentes

- Todo dato, cifra, estudio, fecha o nombre propio se verifica con búsqueda antes de escribirlo, y va en `fuentes` con
  su link (preferir fuentes originales: revistas científicas, organismos oficiales, PubMed o PMC).
- Sin cifras de memoria. Si no se puede verificar, no va.
- Nada copiado: todo escrito con palabras propias. Citas textuales, solo si hacen falta, cortas y con fuente.

## Estructura (SEO y AEO)

1. **Archivo**: `src/content/blog/<slug>.md`, con el slug en minúsculas y guiones, corto y con la palabra clave
   (`como-poner-limites-sin-culpa`). El slug no cambia nunca después de publicar.
2. **Frontmatter** (lo valida `src/content.config.ts`):
   - `titulo`: el h1, de 20 a 90 caracteres, con la pregunta o la palabra clave al principio.
   - `tituloSeo`: el `<title>`, de 20 a 60 caracteres, distinto de todos los demás.
   - `descripcion`: de 140 a 155 caracteres exactos, distinta de todas las demás. Dice qué vas a encontrar.
   - `fecha`: el día de publicación (AAAA-MM-DD, hora de Uruguay). Nunca en el futuro.
   - `tema`: uno de los cinco.
   - `energias`: de 1 a 3 energías del Árbol que trabaja el artículo (ids de `src/datos/arbol.ts`).
   - `enCorto`: la respuesta directa, de 160 a 480 caracteres, que se entiende sola. Es lo primero que se lee y lo que
     citan los buscadores con IA: responde la pregunta del título en la primera oración.
   - `preguntas`: de 3 a 6 preguntas que la gente hace de verdad, cada una terminada en "?", con una respuesta que se
     entiende sola (de 60 a 600 caracteres). Son el FAQPage. No repetir textual el cuerpo.
   - `fuentes`: nombre y link de lo verificado. Puede quedar vacío si el artículo no tiene datos de afuera.
   - `palabrasClave`: de 3 a 10, en minúsculas, la principal primero.
3. **Cuerpo**: de 800 a 1500 palabras (el chequeo acepta de 700 a 2200).
   - Arranca con un párrafo que pinta la situación con un ejemplo cotidiano. Sin "En este artículo vamos a...".
   - Subtítulos `##` claros, muchos como pregunta ("Qué es...", "Por qué...", "Cómo...", "Cuándo..."): arman el índice.
     `###` para los pasos.
   - Una definición clara en una o dos oraciones bajo el primer `##`.
   - Al menos una lista o una tabla (falta, equilibrio y exceso funciona muy bien en tabla).
   - Un ejercicio para esta semana, con pasos numerados. Si la energía tiene ejercicio en la app, se nombra.
   - Al final, links internos a la energía o las energías (`/energias/<id>/`) y al test (`/test/`). Links internos
     siempre con barra final. Si sirve, un link a otro artículo del blog (`/blog/<slug>/`).
   - Sin h1 en el cuerpo (el título ya es el h1). Sin imágenes por ahora: la tarjeta para redes se genera sola.

## Cómo se publica (la tarea semanal)

1. Leer esta guía, `src/content.config.ts`, `src/datos/energias.json` y los artículos existentes (para no repetir
   ni contradecir).
2. Elegir el tema y la pregunta según "Temas, en rotación".
3. Buscar en la web lo que haga falta verificar.
4. Escribir el archivo, marcar el tema como hecho abajo (con la fecha) y correr `npm ci` y `npm run verify`.
5. Rama `blog/<fecha>-<slug>`, commit, PR a `main` y merge (squash). Cloudflare publica `main` en vasija.app.
6. Comprobar en vivo, unos minutos después, que `https://vasija.app/blog/<slug>/` abre.

## Lista de temas

Formato: `- [x] AAAA-MM-DD tema: pregunta (slug)` para los hechos, `- [ ] tema: pregunta` para los pendientes.

### Hechos

- [x] 2026-12-24 kabbalah: ¿Qué es el Árbol de la Vida? (que-es-el-arbol-de-la-vida)
- [x] 2026-12-24 emocional: ¿Cómo poner límites sin culpa? (como-poner-limites-sin-culpa)
- [x] 2026-12-24 profesional: ¿Qué es el síndrome del impostor? (sindrome-del-impostor)
- [x] 2026-12-24 desarrollo-personal: ¿Cómo encontrar tu propósito? (como-encontrar-tu-proposito)
- [x] 2026-12-24 espiritual: ¿Cómo escuchar tu intuición? (como-escuchar-tu-intuicion)
- [x] 2026-12-28 kabbalah: ¿Qué es Maljut y cómo se relaciona con el dinero y el cuerpo? (que-es-maljut)

### Pendientes

- [ ] emocional: ¿Cómo dejar de depender de la aprobación de los demás? (Yesod)
- [ ] profesional: ¿Cómo recuperar el foco en el trabajo cuando todo es urgente? (Gevurá, Biná)
- [ ] desarrollo-personal: ¿Cómo empezar un hábito y sostenerlo sin rachas ni culpa? (Gevurá)
- [ ] espiritual: ¿Qué es la gratitud como práctica diaria y cómo se hace? (Maljut)
- [ ] kabbalah: ¿Qué son las tres columnas del Árbol de la Vida?
- [ ] emocional: ¿Cómo dar sin vaciarte? Generosidad y autocuidado (Jesed)
- [ ] profesional: ¿Cómo hablar claro en una reunión difícil? (Hod)
- [ ] desarrollo-personal: ¿Cómo salir de la apatía y volver a disfrutar? (Netzaj)
- [ ] espiritual: ¿Cómo hacer silencio si la cabeza no para? (Biná, Jojmá)
- [ ] kabbalah: ¿Qué es la Cuenta del Omer y por qué dura 49 días?
- [ ] emocional: ¿Qué es la autoestima sana y cómo se diferencia de la soberbia? (Tiferet)
- [ ] profesional: ¿Cómo saber si es momento de cambiar de trabajo? (Keter, Jojmá)
- [ ] desarrollo-personal: ¿Cómo ordenar tu semana para que entre lo importante? (Biná)
- [ ] espiritual: ¿Qué significa encontrarle sentido a lo cotidiano? (Keter, Maljut)
- [ ] kabbalah: ¿Qué es Tiferet y por qué está en el centro del Árbol?
- [ ] emocional: ¿Cómo manejar los pensamientos en bucle de la noche? (Biná)
- [ ] profesional: ¿Cómo poner límites con tu jefe o tus clientes? (Gevurá, Hod)
- [ ] desarrollo-personal: ¿Cómo hacer un inventario de tu vida a fin de año? (las diez)
- [ ] espiritual: ¿Qué es una vasija en la Kabbalah y por qué la app se llama así?
