import raw from './levels.json';

// Built once so every call hands back the same level objects.
const LEVELS = raw.map((l) => ({
  id: l.id,
  cols: l.cols,
  rows: l.rows,
  arrows: l.arrows.map((a) => ({
    id: a.id,
    status: 'active',
    cells: a.cells.map(([x, y]) => ({ x, y }))
  }))
}));

export const TOTAL_ARROW_LEVELS = LEVELS.length;

export function getArrowLevel(n) {
  return Number.isInteger(n) ? LEVELS[n - 1] ?? null : null;
}
