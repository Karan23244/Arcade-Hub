const STORAGE_KEY = 'snake_universe_v1';

export const SNAKE_3D_SKINS = [
  {
    id: 'cyber-cyan',
    name: 'Cyber Cyan',
    tagline: 'Electric neon plasma core',
    primary: '#00f5ff',
    secondary: '#0b4f6c',
    emissive: '#00d9ff',
    accent: '#7df9ff',
    head: '#a5f3fc',
    swatch: ['#00f5ff', '#0284c7', '#082f49']
  },
  {
    id: 'solar-ember',
    name: 'Solar Ember',
    tagline: 'Molten flare & volcanic carbon',
    primary: '#ff6b00',
    secondary: '#7c2d12',
    emissive: '#ff8800',
    accent: '#fde047',
    head: '#fed7aa',
    swatch: ['#ff6b00', '#f59e0b', '#451a03']
  },
  {
    id: 'plasma-violet',
    name: 'Plasma Violet',
    tagline: 'Synthwave ultraviolet pulse',
    primary: '#d946ef',
    secondary: '#4c1d95',
    emissive: '#c026d3',
    accent: '#f0abfc',
    head: '#f5d0fe',
    swatch: ['#d946ef', '#7c3aed', '#2e1065']
  },
  {
    id: 'emerald-matrix',
    name: 'Emerald Matrix',
    tagline: 'Bio-digital phosphor alloy',
    primary: '#10b981',
    secondary: '#064e3b',
    emissive: '#34d399',
    accent: '#a7f3d0',
    head: '#d1fae5',
    swatch: ['#10b981', '#059669', '#022c22']
  },
  {
    id: 'obsidian-gold',
    name: 'Obsidian Gold',
    tagline: 'Matte carbon & liquid gold',
    primary: '#fbbf24',
    secondary: '#18181b',
    emissive: '#f59e0b',
    accent: '#fef08a',
    head: '#fef3c7',
    swatch: ['#fbbf24', '#d97706', '#18181b']
  }
];

export const CLASSIC_DIFFICULTIES = {
  easy: { id: 'easy', label: 'Chill', speedMs: 145, points: 10, desc: 'Relaxed classic pace' },
  medium: { id: 'medium', label: 'Classic', speedMs: 100, points: 15, desc: 'Authentic 3310 speed' },
  hard: { id: 'hard', label: 'Turbo', speedMs: 65, points: 25, desc: 'Lightning reflex mode' }
};

export const SNAKE_3D_MODES = {
  arcade: {
    id: 'arcade',
    label: 'Neon Arcade',
    shortDesc: 'Endless survival with escalating speed and dynamic power-ups.',
    badge: 'ENDLESS'
  },
  blitz: {
    id: 'blitz',
    label: 'Blitz 90s',
    shortDesc: 'Race the 90s clock. Orbs add +2s & build combo multipliers.',
    badge: 'TIME ATTACK'
  },
  maze: {
    id: 'maze',
    label: 'Cyber Maze',
    shortDesc: 'Laser monoliths materialize across the arena as you grow.',
    badge: 'OBSTACLES'
  }
};

export function createDefaultState() {
  return {
    settings: {
      masterVolume: 0.75,
      sfxEnabled: true,
      ambientEnabled: true,
      touchControls: 'auto',
      cameraMode: 'tilt',
      graphicsQuality: 'high',
      haptics: true,
      classicBacklight: 'olive',
      callsign: 'Guest Pilot',
      selectedSkin: 'cyber-cyan',
      classicDifficulty: 'medium',
      snake3dMode: 'arcade',
      tennisMode: 'tiebreak',
      tennisDifficulty: 'pro',
      tennisSurface: 'hard'
    },
    stats: {
      totalGames: 0,
      totalPlaySeconds: 0,
      totalFoodEaten: 0,
      longestSnake: 0,
      lastPlayedGameId: null,
      games: {},
      classic: {
        gamesPlayed: 0,
        bestScore: 0,
        byDifficulty: {
          easy: { best: 0, games: 0 },
          medium: { best: 0, games: 0 },
          hard: { best: 0, games: 0 }
        }
      },
      snake3d: {
        gamesPlayed: 0,
        bestScore: 0,
        byMode: {
          arcade: { best: 0, games: 0 },
          blitz: { best: 0, games: 0 },
          maze: { best: 0, games: 0 }
        },
        powerUpsCollected: {
          total: 0,
          shield: 0,
          overdrive: 0,
          magnet: 0
        },
        skinUsage: {}
      },
      history: []
    }
  };
}

let cachedState = null;
const listeners = new Set();

function deepMerge(defaults, saved) {
  if (!saved || typeof saved !== 'object') return structuredClone(defaults);
  const out = structuredClone(defaults);
  for (const key of Object.keys(out)) {
    if (saved[key] === undefined) continue;
    if (
      out[key] &&
      typeof out[key] === 'object' &&
      !Array.isArray(out[key]) &&
      typeof saved[key] === 'object' &&
      !Array.isArray(saved[key])
    ) {
      out[key] = deepMerge(out[key], saved[key]);
    } else {
      out[key] = saved[key];
    }
  }
  // Preserve dynamic keys inside saved.stats.games
  if (saved.stats && saved.stats.games && typeof saved.stats.games === 'object') {
    out.stats.games = structuredClone(saved.stats.games);
  }
  return out;
}

function hydrateLegacyGamesMap(state) {
  const s = state.stats;
  if (!s.games || typeof s.games !== 'object') s.games = {};

  if (!s.games.classic && s.classic) {
    s.games.classic = {
      gamesPlayed: s.classic.gamesPlayed || 0,
      bestScore: s.classic.bestScore || 0,
      byMode: structuredClone(s.classic.byDifficulty || {})
    };
  }
  if (!s.games.snake3d && s.snake3d) {
    s.games.snake3d = {
      gamesPlayed: s.snake3d.gamesPlayed || 0,
      bestScore: s.snake3d.bestScore || 0,
      byMode: structuredClone(s.snake3d.byMode || {})
    };
  }
  if (!s.lastPlayedGameId && s.history && s.history.length > 0) {
    s.lastPlayedGameId = s.history[0].game || null;
  }
}

export function getStore() {
  if (cachedState) return cachedState;
  const defaults = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      cachedState = deepMerge(defaults, JSON.parse(raw));
    } else {
      cachedState = defaults;
    }
  } catch {
    cachedState = defaults;
  }
  hydrateLegacyGamesMap(cachedState);
  return cachedState;
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cachedState));
  } catch {
    // Ignore storage quota / private mode issues gracefully
  }
  listeners.forEach((fn) => fn(cachedState));
}

export function subscribeStore(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function updateSettings(partial) {
  const store = getStore();
  store.settings = { ...store.settings, ...partial };
  persist();
  return store.settings;
}

export function getGameStats(gameId) {
  const { stats } = getStore();
  if (gameId === 'classic') {
    return {
      gamesPlayed: stats.classic.gamesPlayed || 0,
      bestScore: stats.classic.bestScore || 0,
      byMode: stats.classic.byDifficulty || {}
    };
  }
  if (gameId === 'snake3d') {
    return {
      gamesPlayed: stats.snake3d.gamesPlayed || 0,
      bestScore: stats.snake3d.bestScore || 0,
      byMode: stats.snake3d.byMode || {}
    };
  }
  const entry = stats.games?.[gameId];
  return {
    gamesPlayed: entry?.gamesPlayed || 0,
    bestScore: entry?.bestScore || 0,
    byMode: entry?.byMode || {}
  };
}

export function getHighestScoreAcrossGames(gameIds = []) {
  const { stats } = getStore();
  let best = Math.max(stats.classic?.bestScore || 0, stats.snake3d?.bestScore || 0);
  for (const id of gameIds) {
    const g = getGameStats(id);
    if (g.bestScore > best) best = g.bestScore;
  }
  if (stats.games) {
    for (const g of Object.values(stats.games)) {
      if ((g?.bestScore || 0) > best) best = g.bestScore;
    }
  }
  return best;
}

export function getGamesPlayedCount(gameIds = []) {
  const uniqueIds = new Set(gameIds);
  let played = 0;
  for (const id of uniqueIds) {
    if (getGameStats(id).gamesPlayed > 0) played += 1;
  }
  return played;
}

export function recordGameResult({
  game,
  subMode = 'standard',
  score = 0,
  length = 0,
  foodEaten = 0,
  durationSec = 1,
  skin = null,
  powerUps = null,
  meta = null
}) {
  const store = getStore();
  const s = store.stats;
  const cleanScore = Math.max(0, Math.round(score));
  const cleanLength = Math.max(0, Math.round(length));
  const cleanFood = Math.max(0, Math.round(foodEaten));
  const cleanDur = Math.max(1, Math.round(durationSec));

  s.totalGames += 1;
  s.totalPlaySeconds += cleanDur;
  s.totalFoodEaten += cleanFood;
  s.lastPlayedGameId = game;
  if (cleanLength > s.longestSnake) s.longestSnake = cleanLength;

  let isNewBest = false;

  // Generic per-game bucket (works automatically for every future game)
  if (!s.games || typeof s.games !== 'object') s.games = {};
  const bucket = s.games[game] || { gamesPlayed: 0, bestScore: 0, byMode: {} };
  bucket.gamesPlayed += 1;
  if (cleanScore > bucket.bestScore) {
    bucket.bestScore = cleanScore;
    isNewBest = true;
  }
  if (!bucket.byMode) bucket.byMode = {};
  const subBucket = bucket.byMode[subMode] || { best: 0, games: 0 };
  subBucket.games += 1;
  if (cleanScore > subBucket.best) {
    subBucket.best = cleanScore;
    isNewBest = true;
  }
  bucket.byMode[subMode] = subBucket;
  bucket.lastPlayedIso = new Date().toISOString();
  s.games[game] = bucket;

  // Keep legacy classic & snake3d fields synchronized
  if (game === 'classic') {
    s.classic.gamesPlayed += 1;
    if (cleanScore > s.classic.bestScore) {
      s.classic.bestScore = cleanScore;
      isNewBest = true;
    }
    const diffBucket = s.classic.byDifficulty[subMode] || { best: 0, games: 0 };
    diffBucket.games += 1;
    if (cleanScore > diffBucket.best) {
      diffBucket.best = cleanScore;
      isNewBest = true;
    }
    s.classic.byDifficulty[subMode] = diffBucket;
  } else if (game === 'snake3d') {
    s.snake3d.gamesPlayed += 1;
    if (cleanScore > s.snake3d.bestScore) {
      s.snake3d.bestScore = cleanScore;
      isNewBest = true;
    }
    const modeBucket = s.snake3d.byMode[subMode] || { best: 0, games: 0 };
    modeBucket.games += 1;
    if (cleanScore > modeBucket.best) {
      modeBucket.best = cleanScore;
      isNewBest = true;
    }
    s.snake3d.byMode[subMode] = modeBucket;

    if (powerUps) {
      const sh = powerUps.shield || 0;
      const ov = powerUps.overdrive || 0;
      const mg = powerUps.magnet || 0;
      s.snake3d.powerUpsCollected.shield += sh;
      s.snake3d.powerUpsCollected.overdrive += ov;
      s.snake3d.powerUpsCollected.magnet += mg;
      s.snake3d.powerUpsCollected.total += sh + ov + mg;
    }

    if (skin) {
      s.snake3d.skinUsage[skin] = (s.snake3d.skinUsage[skin] || 0) + 1;
    }
  }

  s.history.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    game,
    subMode,
    score: cleanScore,
    length: cleanLength,
    durationSec: cleanDur,
    skin,
    meta,
    dateIso: new Date().toISOString()
  });
  if (s.history.length > 25) s.history.length = 25;

  persist();
  return { isNewBest, stats: s };
}

export function resetStats() {
  const store = getStore();
  const defaults = createDefaultState();
  store.stats = defaults.stats;
  persist();
}

export function getBadges(stats, gameIds = ['classic', 'snake3d']) {
  const gamesExplored = getGamesPlayedCount(gameIds);
  const topScore = getHighestScoreAcrossGames(gameIds);

  return [
    {
      id: 'first-match',
      title: 'First Match',
      desc: 'Complete your first game in the hub.',
      unlocked: stats.totalGames >= 1,
      tone: 'cyan'
    },
    {
      id: 'multi-gamer',
      title: 'Hub Explorer',
      desc: 'Play at least 2 different games in the hub.',
      unlocked: gamesExplored >= 2,
      tone: 'gold'
    },
    {
      id: 'nokia-purist',
      title: 'Retro Master',
      desc: 'Score 120+ in Classic Snake.',
      unlocked: (stats.classic?.bestScore || 0) >= 120,
      tone: 'olive'
    },
    {
      id: 'neon-pioneer',
      title: 'Arena Pilot',
      desc: 'Score 250+ in Snake 3D.',
      unlocked: (stats.snake3d?.bestScore || 0) >= 250,
      tone: 'cyan'
    },
    {
      id: 'power-collector',
      title: 'Overcharged',
      desc: 'Collect 5+ power-ups in Snake 3D.',
      unlocked: (stats.snake3d?.powerUpsCollected?.total || 0) >= 5,
      tone: 'violet'
    },
    {
      id: 'arcade-veteran',
      title: 'Arcade Veteran',
      desc: 'Finish 10 total runs or hit 500+ points.',
      unlocked: stats.totalGames >= 10 || topScore >= 500,
      tone: 'gold'
    }
  ];
}

export function getFavoriteSkin(stats) {
  const usage = stats.snake3d?.skinUsage || {};
  let bestId = null;
  let bestCount = 0;
  for (const [id, count] of Object.entries(usage)) {
    if (count > bestCount) {
      bestCount = count;
      bestId = id;
    }
  }
  const skin = SNAKE_3D_SKINS.find((s) => s.id === bestId);
  return skin ? skin.name : 'Cyber Cyan';
}

export function formatDuration(seconds) {
  const sec = Math.max(0, Math.floor(seconds));
  if (sec < 60) return `${sec}s`;
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  if (mins < 60) return `${mins}m ${rem}s`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return `${hrs}h ${remMins}m`;
}
