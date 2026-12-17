/**
 * The test: ten situations, one per energy, and the Tree they paint. Everything happens in the browser: the answers are
 * not sent or stored anywhere.
 */
type Hacia = 'falta' | 'equilibrio' | 'exceso' | 'sin';
interface Paso {
  id: string;
  nombre: string;
  area: string;
  lectura: { falta: string; exceso: string };
}

const raiz = document.querySelector<HTMLElement>('[data-test]');
if (raiz) {
  const pasos = JSON.parse(raiz.dataset.test ?? '[]') as Paso[];
  const $ = <T extends Element = HTMLElement>(s: string) => raiz.querySelector<T>(s)!;
  const fichas = [...raiz.querySelectorAll<HTMLElement>('[data-situacion]')];
  const preguntas = $('[data-preguntas]');
  const resultado = $('[data-resultado]');
  const atras = $<HTMLButtonElement>('[data-atras]');
  const vaso = $<SVGElement>('.c-vaso');
  const menos = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const respuestas: Hacia[] = [];
  let i = 0;

  const lista = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs.at(-1)}`);

  const mostrar = (foco = true) => {
    fichas.forEach((f, n) => (f.hidden = n !== i));
    atras.hidden = i === 0;
    vaso.style.setProperty('--nivel', String(0.08 + i * 0.088));
    fichas[i].querySelectorAll<HTMLButtonElement>('[data-hacia]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.hacia === respuestas[i]));
    });
    if (!foco) return;
    if (!menos)
      fichas[i].animate(
        [
          { opacity: 0, transform: 'translateY(14px)' },
          { opacity: 1, transform: 'none' },
        ],
        {
          duration: 600,
          easing: 'cubic-bezier(.22,1,.36,1)',
        },
      );
    fichas[i].querySelector<HTMLElement>('[data-titulo]')?.focus({ preventScroll: true });
    raiz.scrollIntoView({ block: 'start', behavior: menos ? 'auto' : 'smooth' });
  };

  const terminar = () => {
    const de = (h: Hacia) => pasos.filter((_, n) => respuestas[n] === h);
    const falta = de('falta');
    const exceso = de('exceso');
    const equilibrio = de('equilibrio');
    const areas = (xs: Paso[]) => lista(xs.map((p) => p.area));

    let titulo = 'Tu Árbol está parejo.';
    if (falta.length) titulo = `Hoy ${falta[0].lectura.falta}.`;
    else if (exceso.length) titulo = `Hoy ${exceso[0].lectura.exceso}.`;
    else if (!equilibrio.length) titulo = 'Todavía no hay color.';

    const partes: string[] = [];
    if (falta.length) partes.push(`Lo que pide más lugar: ${areas(falta)}.`);
    if (exceso.length) partes.push(`Lo que se desborda: ${areas(exceso)}.`);
    if (equilibrio.length === 10)
      partes.push(
        'Ninguna energía pide más lugar y ninguna se desborda. Buen momento para entrar por la que más curiosidad te dé.',
      );
    else if (equilibrio.length) partes.push(`Lo que hoy te sostiene: ${areas(equilibrio)}.`);
    if (!partes.length)
      partes.push(
        'Ninguna de las situaciones te sonó. Probá de nuevo otro día, o entrá directo por la energía que te llame.',
      );

    const foco = falta[0] ?? exceso[0] ?? equilibrio[0] ?? pasos[0];
    $('[data-res-titulo]').textContent = titulo;
    $('[data-res-texto]').textContent = partes.join(' ');
    pasos.forEach((p, n) => {
      const nodo = raiz.querySelector<SVGGElement>(`[data-nodo="${p.id}"]`);
      nodo?.setAttribute('data-estado', respuestas[n] ?? 'sin');
      nodo?.toggleAttribute('data-foco', p === foco);
    });
    const entrar = $<HTMLAnchorElement>('[data-entrar]');
    entrar.textContent = `Leer sobre ${foco.nombre}`;
    entrar.href = (entrar.dataset.base ?? '') + `${foco.id}/`;
    preguntas.hidden = true;
    resultado.hidden = false;
    $('[data-res-titulo]').focus({ preventScroll: true });
    raiz.scrollIntoView({ block: 'start', behavior: menos ? 'auto' : 'smooth' });
  };

  const responder = (h: Hacia) => {
    respuestas[i] = h;
    i += 1;
    if (i > 9) terminar();
    else mostrar();
  };

  raiz
    .querySelectorAll<HTMLButtonElement>('[data-hacia]')
    .forEach((b) => b.addEventListener('click', () => responder(b.dataset.hacia as Hacia)));
  $('[data-saltar]').addEventListener('click', () => responder('sin'));
  atras.addEventListener('click', () => {
    i -= 1;
    mostrar();
  });
  $('[data-otra]').addEventListener('click', () => {
    i = 0;
    respuestas.length = 0;
    resultado.hidden = true;
    preguntas.hidden = false;
    mostrar();
  });

  // Share the test itself, never the result.
  const compartir = $<HTMLButtonElement>('[data-compartir]');
  compartir.addEventListener('click', async () => {
    const enlace = 'https://vasija.app/test/';
    const texto = 'Hice el test de Vasija: diez situaciones de todos los días y tu Árbol se pinta.';
    if (navigator.share) {
      await navigator.share({ text: texto, url: enlace }).catch(() => undefined);
      return;
    }
    try {
      await navigator.clipboard.writeText(enlace);
      compartir.textContent = 'Link copiado';
    } catch {
      compartir.textContent = enlace;
    }
  });
  raiz.classList.add('c-con-js');
  mostrar(false);
}
