import { CLASSIC_DIFFICULTIES, SNAKE_3D_MODES, getFavoriteSkin } from '../state/storage.js';
import { mountClassicSnake } from './classicSnake.js';
import { mountSnake3D } from './snake3d.js';
import { mountTennisGame, TENNIS_MODES } from './tennisGame.js';

/**
 * Central Game Registry
 * ---------------------
 * To add a new game to the hub:
 * 1. Create its module under `src/games/<yourGame>.js` exporting `mount<YourGame>(container, navigate, onStatsChange)`.
 * 2. Add a descriptor object to `GAMES` below.
 * The homepage catalog, category filters, routing, in-game bar, and Stats page update automatically.
 */
export const GAMES = [
  {
    id: 'classic',
    title: 'Classic Snake',
    category: 'Retro',
    tags: ['Retro', 'Arcade'],
    badge: 'Retro Handheld',
    description:
      'Dot-matrix grid action inside a tactile retro handset with bonus fruit, three speeds, and classic screen themes.',
    highlights: ['Chill · Classic · Turbo', 'Bonus Fruit', '3 Themes'],
    accent: 'classic',
    accentColor: '#a3cc14',
    icon: 'classic',
    previewType: 'classic-snake',
    mount: mountClassicSnake,
    subModes: Object.values(CLASSIC_DIFFICULTIES).map((d) => ({
      id: d.id,
      label: d.label
    }))
  },
  {
    id: 'snake3d',
    title: 'Snake 3D',
    category: '3D',
    tags: ['3D', 'Arcade'],
    badge: '3D Arena',
    description:
      'Glide across a glowing 3D cyber grid with dynamic camera angles, tactical power-ups, and custom skins.',
    highlights: ['Arcade · Blitz 90s · Maze', 'Power-Ups', '5 Skins'],
    accent: 'neon',
    accentColor: '#00f5ff',
    icon: 'cube3d',
    previewType: 'snake-3d',
    mount: mountSnake3D,
    subModes: Object.values(SNAKE_3D_MODES).map((m) => ({
      id: m.id,
      label: m.label
    })),
    getExtraStats: (stats) => [
      { label: 'Power-Ups', value: String(stats.snake3d?.powerUpsCollected?.total || 0), tone: 'violet' },
      { label: 'Top Skin', value: getFavoriteSkin(stats), tone: 'neon' }
    ]
  },
  {
    id: 'tennis',
    title: 'Ace Tennis',
    category: 'Sports',
    tags: ['Sports', 'Arcade', 'Multiplayer'],
    badge: 'Online 1v1 & Solo',
    description:
      'Step onto Hard, Clay, or Grass courts solo or invite a friend via URL for live 1v1 stadium matches.',
    highlights: ['Online 1v1 Invite Link', 'Power Smashes', '3 Courts'],
    accent: 'emerald',
    accentColor: '#10b981',
    icon: 'tennis',
    previewType: 'tennis',
    mount: mountTennisGame,
    subModes: Object.values(TENNIS_MODES).map((m) => ({
      id: m.id,
      label: m.label
    }))
  }
];

export function getGameById(id) {
  return GAMES.find((g) => g.id === id) || null;
}

export function getGameCategories() {
  const set = new Set(['All']);
  for (const game of GAMES) {
    if (game.category) set.add(game.category);
    if (Array.isArray(game.tags)) {
      game.tags.forEach((t) => set.add(t));
    }
  }
  return Array.from(set);
}

export function getSubModeLabel(gameId, subModeId) {
  const game = getGameById(gameId);
  if (!game || !game.subModes) return subModeId || 'Standard';
  const found = game.subModes.find((m) => m.id === subModeId);
  return found ? found.label : subModeId || 'Standard';
}
