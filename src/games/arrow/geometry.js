import { DIR_VECTOR, headDirection } from './arrow.js';

export const LINE = 0.26;
const TIP = 0.46;
const WING = 0.3;

export function centers(arrow) {
  return arrow.cells.map((c) => ({ x: c.x + 0.5, y: c.y + 0.5 }));
}

export function dirOf(arrow) {
  return DIR_VECTOR[headDirection(arrow)];
}

export function headPoints(h, dir) {
  const perp = { x: -dir.y, y: dir.x };
  const bx = h.x - dir.x * 0.08;
  const by = h.y - dir.y * 0.08;
  return [
    `${h.x + dir.x * TIP},${h.y + dir.y * TIP}`,
    `${bx + perp.x * WING},${by + perp.y * WING}`,
    `${bx - perp.x * WING},${by - perp.y * WING}`
  ].join(' ');
}

export function pathD(pts) {
  return pts.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
}
