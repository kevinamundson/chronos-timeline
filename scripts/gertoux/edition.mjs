// Gérard Gertoux, Examination of anachronisms in biblical and Neo-Assyrian
// chronologies. 4th Oxford Postgraduate Conference in Assyriology, April 2015.
// HAL deposit hal-03207471, version 4 (submitted 17 Jan 2023). 97 pages.
// Printed page N is PDF page N+1 (HAL cover is PDF page 1).
// The PDF is a private working copy and is not committed.

export const SRC = 'gertoux-2015';
export const CHRON = 'gertoux';
export const MARK = 'Added from the Gertoux import';
export const HAL = 'https://hal.science/hal-03207471v4';

const CHAPTERS = new Set(['Abstract', '1', '2', '3', '4', '5', '6', '7', '8', '9']);

export function citation(ch, pages) {
  if (!CHAPTERS.has(ch)) throw new Error(`bad chapter ${ch}`);
  if (!pages || /^\s|\s$/.test(pages)) throw new Error(`bad pages for ch. ${ch}`);
  const where = ch === 'Abstract' ? 'Abstract' : `ch. ${ch}`;
  const p = /[–,]/.test(pages) ? `pp. ${pages}` : `p. ${pages}`;
  return `Gertoux, Examination of anachronisms in biblical and Neo-Assyrian chronologies, 4th Oxford Postgraduate Conference in Assyriology (2015), HAL hal-03207471v4, ${where}, ${p}`;
}
