/** The end of the day in the app: the check-in, the energy in the Tree and the two questions of the diary. */
import { entre, reloj, suave } from './reloj';

const CORTES = [0, 3600, 7400, 14600];

export function initNoche(): void {
  const raiz = document.querySelector<HTMLElement>('[data-noche]');
  if (!raiz) return;
  const $ = <T extends Element>(s: string) => raiz.querySelector<T>(s)!;
  const pantallas = [...raiz.querySelectorAll<HTMLElement>('[data-pantalla]')];
  const pasos = [...raiz.querySelectorAll<HTMLButtonElement>('[data-paso]')];
  const hecho = $<HTMLElement>('[data-hecho]');
  const dedo = $<HTMLElement>('[data-dedo]');
  const pinta = $<SVGCircleElement>('[data-pinta]');
  const onda = $<SVGCircleElement>('[data-onda]');
  const notas = [...raiz.querySelectorAll<HTMLElement>('[data-nota]')];
  const textos = notas.map((n) => n.dataset.nota ?? '');

  const ir = reloj(raiz, {
    duracion: 14600,
    quieto: 14000,
    pintar(_, ms) {
      const s = ms < CORTES[1] ? 0 : ms < CORTES[2] ? 1 : 2;
      const u = ms - CORTES[s];
      pantallas.forEach((p, n) => {
        const entra = suave(u / 450);
        p.style.opacity = String(n === s ? entra : n === s - 1 && u < 450 ? 1 - entra : 0);
        p.style.transform = n === s ? `translateY(${(1 - entra) * 24}px)` : '';
      });
      pasos.forEach((p, n) => {
        p.setAttribute('aria-pressed', String(n === s));
        p.style.setProperty('--avance', String(n === s ? entre(u / (CORTES[s + 1] - CORTES[s])) : 0));
      });
      hecho.classList.toggle('c-elegida', s > 0 || u > 2300);
      dedo.style.opacity = String(s === 0 ? entre((u - 900) / 300) * (1 - entre((u - 2900) / 300)) : 0);
      const toque = u > 2200 && u < 2450 ? 0.78 : 1;
      dedo.style.transform = `translateY(${(1 - suave((u - 1100) / 1000)) * 190}px) scale(${toque})`;
      const v = s === 1 ? u : s > 1 ? 9999 : 0;
      pinta.setAttribute('r', String(17 * suave((v - 700) / 900)));
      onda.setAttribute('r', String(17 + 46 * suave((v - 900) / 1500)));
      onda.setAttribute('opacity', String(v > 0 ? 0.55 * (1 - entre((v - 1500) / 1300)) : 0));
      notas.forEach((n, i) => {
        const letras = Math.floor((s === 2 ? u - 500 - i * 2900 : 0) / 52);
        const t = textos[i].slice(0, Math.max(0, letras));
        if (n.textContent !== t) n.textContent = t;
      });
    },
  });
  pasos.forEach((p, n) => p.addEventListener('click', () => ir(0, CORTES[n])));
}
