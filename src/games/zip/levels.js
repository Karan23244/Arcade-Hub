import raw from './levels.json';

const LEVELS = raw;

export const TOTAL_ZIP_LEVELS = LEVELS.length;

export function getZipLevel(n) {
  return Number.isInteger(n) ? LEVELS[n - 1] ?? null : null;
}
