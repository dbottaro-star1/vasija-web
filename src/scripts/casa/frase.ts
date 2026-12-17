/** The phrase of the day: pick what you are working on and its notification drops in. */
import { reloj, suave } from './reloj';

interface Meta {
  dia: string;
  frase: string;
  nombre: string;
}

export function initFrase(): void {
  const raiz = document.querySelector<HTMLElement>('[data-frase]');
  if (!raiz) return;
  const metas = JSON.parse(raiz.dataset.frase ?? '[]') as Meta[];
  const $ = (s: string) => raiz.querySelector<HTMLElement>(s)!;
  const tarjeta = $('[data-aviso]');
  const vaso = raiz.querySelector<SVGElement>('.c-vaso')!;
  const botones = [...raiz.querySelectorAll<HTMLButtonElement>('[data-meta]')];
  let puesta = -1;

  const ir = reloj(raiz, {
    duracion: 5600,
    casos: metas.length,
    quieto: 4200,
    pintar(i, ms) {
      if (puesta !== i) {
        puesta = i;
        $('[data-dia]').textContent = metas[i].dia;
        $('[data-nombre]').textContent = metas[i].nombre;
        $('[data-texto]').textContent = metas[i].frase;
        botones.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
      }
      const baja = suave((ms - 350) / 650);
      const sale = Math.max(0, Math.min(1, (ms - 5200) / 350));
      tarjeta.style.opacity = String(baja * (1 - sale));
      tarjeta.style.transform = `translateY(${(1 - baja) * -70}px) scale(${0.94 + 0.06 * baja})`;
      vaso.style.setProperty('--nivel', String(0.14 + i * 0.11 + 0.11 * suave((ms - 900) / 1800)));
    },
  });
  botones.forEach((b, n) => b.addEventListener('click', () => ir(n)));
}
