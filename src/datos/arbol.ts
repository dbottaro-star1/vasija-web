/** The Tree of Life as the app draws it: positions on a 320 by 450 canvas and the 22 channels Kevin uses. */
import { ENERGIAS, type EnergiaId } from '../vasija';
import datos from './energias.json';

/**
 * Content of each energy, exported from content/energias.json in the app repo, with the texts Kevin approved for the app
 * (only the punctuation changed: no dashes). If he corrects one there, export it again here.
 */
export type Estado = 'falta' | 'equilibrio' | 'exceso';

export const POS: Record<EnergiaId, readonly [number, number]> = {
  keter: [160, 34],
  bina: [70, 104],
  jojma: [250, 104],
  daat: [160, 152],
  gevura: [70, 214],
  jesed: [250, 214],
  tiferet: [160, 270],
  hod: [70, 334],
  netzaj: [250, 334],
  yesod: [160, 382],
  maljut: [160, 428],
};

const SENDEROS =
  'keter-jojma keter-bina keter-tiferet jojma-bina jojma-tiferet jojma-jesed jojma-gevura bina-tiferet bina-gevura bina-jesed jesed-gevura jesed-tiferet jesed-netzaj gevura-tiferet gevura-hod tiferet-netzaj tiferet-yesod tiferet-hod netzaj-hod netzaj-yesod hod-yesod yesod-maljut';

/** Every channel as one SVG path. */
export const LINEAS = SENDEROS.split(' ')
  .map((s) => {
    const [a, b] = s.split('-') as [EnergiaId, EnergiaId];
    return `M${POS[a].join(' ')}L${POS[b].join(' ')}`;
  })
  .join('');

/** The ten energies from the bottom up, with their content and their place in the Tree. */
export const DIEZ = ENERGIAS.map((e) => {
  const d = datos.find((x) => x.id === e.id);
  if (!d) throw new Error(`src/datos/energias.json has no content for ${e.id}`);
  return { ...e, ...d, id: e.id, x: POS[e.id][0], y: POS[e.id][1] };
});

export type Diez = (typeof DIEZ)[number];
