import raw from './levels.json';

const LEVELS = raw;

export const TOTAL_QUEENS_LEVELS = LEVELS.length;

export function getQueensLevel(n) {
  return Number.isInteger(n) ? LEVELS[n - 1] ?? null : null;
}
