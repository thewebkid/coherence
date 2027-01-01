import sevenMovements from './seven-movements.js';
import sevenApertures from './seven-apertures.js';
import wordsOfDrawings from './words-of-drawings.js';
import thePointOfPower from './the-point-of-power.js';

export const works = [
  sevenMovements,
  sevenApertures,
  wordsOfDrawings,
  thePointOfPower,
];

export function getWorkBySlug(slug) {
  return works.find((w) => w.slug === slug) ?? null;
}
