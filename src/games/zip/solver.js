// Wall / coordinate helpers shared by the Zip engine.
export function coordKey(r, c) {
  return `${r},${c}`;
}

export function wallKey(a, b) {
  const k1 = coordKey(a.r, a.c);
  const k2 = coordKey(b.r, b.c);
  return k1 < k2 ? `${k1}|${k2}` : `${k2}|${k1}`;
}

export function buildWallSet(walls) {
  const set = new Set();
  for (const [a, b] of walls) set.add(wallKey(a, b));
  return set;
}
