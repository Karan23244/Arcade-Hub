import raw from './levels.json';

const LEVELS = raw;

export const TOTAL_TANGO_LEVELS = LEVELS.length;

export function getTangoLevel(n) {
  return Number.isInteger(n) ? LEVELS[n - 1] ?? null : null;
}
