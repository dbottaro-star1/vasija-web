/**
 * The clock of the demos on the home. It runs `pintar(caso, ms)` while the section is on screen, loops over the cases
 * and stops with the section's pause button. With prefers-reduced-motion nothing moves: each case shows its last frame.
 */
interface Opciones {
  duracion: number;
  casos?: number;
  /** The moment that shows everything: drawn at load and with reduced motion. */
  quieto: number;
  pintar: (caso: number, ms: number) => void;
}

export function reloj(raiz: HTMLElement, { duracion, casos = 1, quieto, pintar }: Opciones) {
  const menos = window.matchMedia('(prefers-reduced-motion: reduce)');
  const boton = raiz.querySelector<HTMLButtonElement>('[data-pausa]');
  let caso = 0;
  let ms = quieto;
  let pausa = false;
  let visible = false;
  let antes = 0;
  let cuadro = 0;

  const correr = (ahora: number) => {
    ms += Math.min(80, ahora - antes);
    antes = ahora;
    if (ms > duracion) {
      ms = 0;
      caso = (caso + 1) % casos;
    }
    pintar(caso, ms);
    cuadro = requestAnimationFrame(correr);
  };
  const actualizar = () => {
    cancelAnimationFrame(cuadro);
    if (menos.matches) {
      ms = quieto;
      pintar(caso, ms);
    } else if (visible && !pausa) {
      antes = performance.now();
      cuadro = requestAnimationFrame(correr);
    }
    if (boton) boton.hidden = menos.matches;
  };

  if (boton) {
    boton.hidden = false;
    boton.addEventListener('click', () => {
      pausa = !pausa;
      boton.textContent = pausa ? 'Seguir la animación' : 'Pausar la animación';
      actualizar();
    });
  }
  menos.addEventListener('change', actualizar);
  let estreno = true;
  new IntersectionObserver(
    (entradas) => {
      visible = entradas[entradas.length - 1].isIntersecting;
      if (visible && estreno) {
        estreno = false;
        ms = 0;
      }
      actualizar();
    },
    { threshold: 0.2 },
  ).observe(raiz);
  pintar(caso, ms);

  return (nuevo: number, desde = 0) => {
    caso = nuevo;
    ms = menos.matches || (pausa && desde === 0) ? quieto : desde;
    pintar(caso, ms);
    actualizar();
  };
}

export const entre = (x: number) => Math.max(0, Math.min(1, x));
export const suave = (x: number) => 1 - Math.pow(1 - entre(x), 4);
