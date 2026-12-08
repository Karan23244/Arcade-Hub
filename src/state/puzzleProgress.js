// Level progress for the puzzle games (Arrow Escape, Queens, Tango, Zip).
// Kept separate from the hub's score stats so clearing the stats page never wipes level unlocks.
const KEY = 'arcade_hub_puzzle_progress_v1';

let cache = null;

function read() {
  if (cache) return cache;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    cache = raw && typeof raw === 'object' ? raw : {};
  } catch {
    cache = {};
  }
  return cache;
}

function write() {
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // storage full / private mode: progress just won't persist
  }
}

function sanitizeIds(v, total) {
  if (!Array.isArray(v)) return [];
  const ok = v.filter((n) => Number.isInteger(n) && n >= 1 && n <= total);
  return Array.from(new Set(ok)).sort((a, b) => a - b);
}

function sanitizeTimes(v, total) {
  const out = {};
  if (!v || typeof v !== 'object') return out;
  for (const [k, val] of Object.entries(v)) {
    const id = Number(k);
    if (Number.isInteger(id) && id >= 1 && id <= total && typeof val === 'number' && val >= 0) {
      out[id] = Math.round(val);
    }
  }
  return out;
}

export function getPuzzleProgress(gameId, total) {
  const entry = read()[gameId] || {};
  return {
    clearedIds: sanitizeIds(entry.clearedIds, total),
    bestTimes: sanitizeTimes(entry.bestTimes, total)
  };
}

export function markPuzzleCleared(gameId, total, level, seconds) {
  const cur = getPuzzleProgress(gameId, total);
  if (!cur.clearedIds.includes(level)) cur.clearedIds = [...cur.clearedIds, level].sort((a, b) => a - b);
  if (typeof seconds === 'number' && seconds >= 0) {
    const rounded = Math.round(seconds);
    if (cur.bestTimes[level] === undefined || rounded < cur.bestTimes[level]) cur.bestTimes[level] = rounded;
  }
  read()[gameId] = cur;
  write();
  return cur;
}

export function nextPuzzleLevel(clearedIds, total) {
  for (let i = 1; i <= total; i++) if (!clearedIds.includes(i)) return i;
  return total;
}

// Levels 1..n cleared in a row; the next one is unlocked (used by Arrow Escape).
export function contiguousCleared(clearedIds) {
  let n = 0;
  while (clearedIds.includes(n + 1)) n++;
  return n;
}
