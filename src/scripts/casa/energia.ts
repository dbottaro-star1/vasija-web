/** The page of an energy: the bowl shows what it looks like when it is missing, in balance or overflowing. */
import { reloj } from './reloj';

const raiz = document.querySelector<HTMLElement>('[data-estados]');
if (raiz) {
  const NIVEL = ['0.2', '0.78', '1'];
  const botones = [...raiz.querySelectorAll<HTMLButtonElement>('[data-estado]')];
  const textos = [...raiz.querySelectorAll<HTMLElement>('[data-texto]')];
  const vaso = raiz.querySelector<SVGElement>('.c-vaso');
  let puesto = -1;
  raiz.classList.add('c-con-js');
  const ir = reloj(raiz, {
    duracion: 5600,
    casos: 3,
    quieto: 0,
    pintar(i) {
      if (i === puesto) return;
      puesto = i;
      botones.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
      textos.forEach((t, n) => (t.hidden = n !== i));
      vaso?.style.setProperty('--nivel', NIVEL[i]);
      raiz.toggleAttribute('data-desborda', i === 2);
    },
  });
  const pausa = raiz.querySelector<HTMLButtonElement>('[data-pausa]');
  botones.forEach((b, n) =>
    b.addEventListener('click', () => {
      ir(n);
      if (pausa?.textContent?.startsWith('Pausar')) pausa.click();
    }),
  );
}
