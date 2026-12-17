/** The home: the Tree as a menu, the first situation of the test and the demos. */
import { initAgente } from './agente';
import { initFrase } from './frase';
import { initNoche } from './noche';

/** Tapping an energy turns the hero into that energy. Without scripts, each node is a plain link to its page. */
function initArbol(): void {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const nodos = [...hero.querySelectorAll<HTMLAnchorElement>('[data-energia]')];
  const paneles = [...hero.querySelectorAll<HTMLElement>('[data-panel]')];
  const titular = hero.querySelector<HTMLElement>('[data-titular]')!;
  const general = titular.textContent ?? '';
  const pausa = hero.querySelector<HTMLButtonElement>('[data-pausa]');
  const menos = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ORDEN = ['', 'gevura', 'tiferet', 'keter', 'yesod', 'bina'];
  let actual = '';
  let sola = !menos.matches;
  let visible = true;

  const elegir = (id: string) => {
    actual = id;
    const nodo = nodos.find((n) => n.dataset.energia === id);
    hero.dataset.zona = nodo?.dataset.zona ?? '0';
    nodos.forEach((n) => n.toggleAttribute('data-elegida', n === nodo));
    paneles.forEach((p) => (p.hidden = p.dataset.panel !== id));
    titular.textContent = nodo?.dataset.pregunta ?? general;
    if (!menos.matches)
      titular.animate(
        [
          { opacity: 0, transform: 'translateY(14px)' },
          { opacity: 1, transform: 'none' },
        ],
        {
          duration: 700,
          easing: 'cubic-bezier(.22,1,.36,1)',
        },
      );
  };
  const rotular = () => {
    if (pausa) pausa.textContent = sola ? 'Pausar la animación' : 'Seguir la animación';
  };
  const parar = () => {
    sola = false;
    rotular();
  };

  nodos.forEach((n) =>
    n.addEventListener('click', (ev) => {
      // A second tap on the same energy, or a new tab, follows the link.
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || (actual === n.dataset.energia && !sola)) return;
      ev.preventDefault();
      parar();
      elegir(n.dataset.energia ?? '');
    }),
  );
  hero.querySelectorAll('[data-volver]').forEach((b) =>
    b.addEventListener('click', () => {
      parar();
      elegir('');
      titular.focus();
    }),
  );
  hero.querySelector('.c-hero-texto')?.addEventListener('focusin', parar);
  if (pausa) {
    pausa.hidden = menos.matches;
    pausa.addEventListener('click', () => {
      sola = !sola;
      rotular();
    });
  }
  new IntersectionObserver((e) => (visible = e[0].isIntersecting), { threshold: 0.5 }).observe(hero);
  window.setInterval(() => {
    if (sola && visible && !menos.matches && !document.hidden)
      elegir(ORDEN[(ORDEN.indexOf(actual) + 1) % ORDEN.length]);
  }, 5200);
}

/** One situation of the test, on the home: the answer gets its reading and the bowl starts to fill. */
function initPregunta(): void {
  const raiz = document.querySelector<HTMLElement>('[data-primera]');
  if (!raiz) return;
  const lectura = raiz.querySelector<HTMLElement>('[data-lectura]')!;
  const seguir = raiz.querySelector<HTMLAnchorElement>('[data-seguir]')!;
  const opciones = [...raiz.querySelectorAll<HTMLButtonElement>('[data-opcion]')];
  opciones.forEach((o) =>
    o.addEventListener('click', () => {
      opciones.forEach((x) => x.setAttribute('aria-pressed', String(x === o)));
      lectura.textContent = o.dataset.opcion ?? '';
      seguir.hidden = false;
      raiz.querySelector<SVGElement>('.c-vaso')?.style.setProperty('--nivel', '0.3');
    }),
  );
}

initArbol();
initPregunta();
initAgente();
initFrase();
initNoche();
