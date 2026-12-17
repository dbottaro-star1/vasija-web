/** "Preguntale a Vasija": the question is typed, a light walks the Tree to the energy that answers, the answer appears. */
import { entre, reloj } from './reloj';

interface Caso {
  pregunta: string;
  respuesta: string;
  ruta: string[];
}

export function initAgente(): void {
  const raiz = document.querySelector<HTMLElement>('[data-agente]');
  if (!raiz) return;
  const casos = JSON.parse(raiz.dataset.agente ?? '[]') as Caso[];
  const $ = <T extends Element>(s: string) => raiz.querySelector<T>(s)!;
  const pregunta = $<HTMLElement>('[data-pregunta]');
  const respuesta = $<HTMLElement>('[data-respuesta]');
  const fuentes = [...raiz.querySelectorAll<HTMLElement>('[data-fuente]')];
  const botones = [...raiz.querySelectorAll<HTMLButtonElement>('[data-tema]')];
  const rastro = $<SVGPolylineElement>('[data-rastro]');
  const luz = $<SVGCircleElement>('[data-luz]');
  const nodos = new Map([...raiz.querySelectorAll<SVGCircleElement>('[data-nodo]')].map((n) => [n.dataset.nodo!, n]));
  const punto = (id: string) => {
    const n = nodos.get(id)!;
    return [Number(n.getAttribute('cx')), Number(n.getAttribute('cy'))];
  };

  const ir = reloj(raiz, {
    duracion: 14500,
    casos: casos.length,
    quieto: 11000,
    pintar(i, ms) {
      const c = casos[i];
      const escrita = c.pregunta.slice(0, Math.floor(ms / 32));
      if (pregunta.textContent !== escrita) pregunta.textContent = escrita;
      const fin = c.pregunta.length * 32;
      const p = entre((ms - fin - 250) / 1300);
      const dicha = c.respuesta.slice(0, Math.max(0, Math.floor((ms - fin - 1750) / 22)));
      if (respuesta.textContent !== dicha) respuesta.textContent = dicha;

      const tramo = p * (c.ruta.length - 1);
      const k = Math.min(c.ruta.length - 2, Math.floor(tramo));
      const [ax, ay] = punto(c.ruta[k]);
      const [bx, by] = punto(c.ruta[k + 1]);
      const x = ax + (bx - ax) * (tramo - k);
      const y = ay + (by - ay) * (tramo - k);
      const pasos = c.ruta.slice(0, k + 1).map((n) => punto(n).join(','));
      rastro.setAttribute('points', p > 0 ? [...pasos, `${x},${y}`].join(' ') : '');
      luz.setAttribute('cx', String(x));
      luz.setAttribute('cy', String(y));
      luz.setAttribute('r', p > 0 && p < 1 ? '8' : '0');
      nodos.forEach((n, id) => {
        const orden = c.ruta.indexOf(id);
        n.classList.toggle('c-encendido', p > 0 && orden > -1 && orden <= tramo);
        n.classList.toggle('c-destino', p >= 1 && orden === c.ruta.length - 1);
      });
      fuentes.forEach((f, n) => (f.hidden = n !== i));
      raiz.classList.toggle('c-listo', dicha.length >= c.respuesta.length);
      botones.forEach((b, n) => {
        b.setAttribute('aria-pressed', String(n === i));
        b.style.setProperty('--avance', String(n === i ? entre(ms / 14500) : 0));
      });
    },
  });
  botones.forEach((b, n) => b.addEventListener('click', () => ir(n)));
}
