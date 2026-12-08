import { mountPuzzleGame, formatTime } from '../puzzleKit/kit.js';
import { icons } from '../../ui/icons.js';
import {
  countFilledTangoCells,
  createTangoGame,
  cycleTangoCell,
  findTangoConflicts,
  getTangoHint,
  isGivenCell,
  restartTango,
  undoTango
} from './engine.js';
import { TOTAL_TANGO_LEVELS, getTangoLevel } from './levels.js';

function createTangoSession(level, levelNumber, api) {
  const { size, edges } = level;
  let state = createTangoGame(level);
  let hint = null;
  let prevBoard = null;

  const el = document.createElement('div');
  el.className = 'pz-grid-wrap';
  el.innerHTML = `
    <div class="pz-grid pz-t" role="grid" aria-label="Tango board" style="--pz-size:${size}">
      <div class="pz-t-cells" style="grid-template-columns:repeat(${size},minmax(0,1fr));grid-template-rows:repeat(${size},minmax(0,1fr))"></div>
      <div class="pz-t-edges" aria-hidden="true"></div>
    </div>
  `;
  const cellsEl = el.querySelector('.pz-t-cells');
  const edgesEl = el.querySelector('.pz-t-edges');

  const report = () => findTangoConflicts(level, state.board);

  function render() {
    const rep = report();
    const board = state.board;
    let html = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const cell = board[r][c];
        const given = isGivenCell(level, r, c);
        const conflict = rep.conflictingCells.has(`${r},${c}`);
        const isHint = hint && hint.r === r && hint.c === c;
        const changed = prevBoard && prevBoard[r]?.[c] !== cell && cell !== null;
        const glyph =
          cell === 'sun'
            ? `<span class="pz-glyph pz-sun ${changed ? 'pz-pop' : ''}">${icons.sun}</span>`
            : cell === 'moon'
              ? `<span class="pz-glyph pz-moon ${changed ? 'pz-pop' : ''}">${icons.moon}</span>`
              : '';
        html += `
          <button type="button" class="pz-cell pz-tcell ${given ? 'is-given' : ''} ${(r + c) % 2 === 1 ? 'is-alt' : ''}"
            data-r="${r}" data-c="${c}" role="gridcell" ${given || state.status === 'won' ? 'disabled' : ''}
            aria-label="Row ${r + 1} Column ${c + 1}, ${cell ?? 'empty'}${given ? ', locked' : ''}">
            ${isHint ? `<span class="pz-hint-box ${hint.type === 'fix' ? 'is-remove' : 'is-place'}"></span>` : ''}
            ${conflict ? '<span class="pz-conflict"></span>' : ''}
            ${glyph}
          </button>`;
      }
    }
    cellsEl.innerHTML = html;
    edgesEl.innerHTML = edges
      .map((edge, idx) => {
        const x = ((edge.a.c + edge.b.c + 1) / (2 * size)) * 100;
        const y = ((edge.a.r + edge.b.r + 1) / (2 * size)) * 100;
        return `<span class="pz-t-badge ${rep.conflictingEdges.has(idx) ? 'is-bad' : ''}" style="left:${x}%;top:${y}%">${edge.type === 'eq' ? '=' : '×'}</span>`;
      })
      .join('');
    prevBoard = state.board;
  }

  function onClick(e) {
    const btn = e.target.closest('[data-r]');
    if (!btn || btn.disabled) return;
    const r = Number(btn.dataset.r);
    const c = Number(btn.dataset.c);
    const next = cycleTangoCell(state, r, c);
    if (next === state) return;
    state = next;
    hint = null;
    render();

    if (next.status === 'won') {
      const t = api.elapsed();
      api.win({
        score: Math.max(50, size * size * 25 - t * 2),
        subtitle: `Balanced ${size}×${size} in ${formatTime(t)}`,
        meta: { size }
      });
    } else if (next.board[r][c] !== null && report().conflicts.length > 0) {
      api.sfx('blocked');
    } else {
      api.sfx(next.board[r][c] !== null ? 'place' : 'step');
    }
    api.refresh();
  }

  el.addEventListener('click', onClick);
  render();

  return {
    el,
    hud: () => [
      { label: 'Filled', value: `${countFilledTangoCells(state.board)} / ${size * size}`, tone: 'accent' },
      { label: 'Per row & col', value: `${size / 2} ☀ · ${size / 2} ☾` }
    ],
    status: () => {
      const msg = report().message;
      if (msg) return { text: msg, tone: 'error' };
      if (hint) {
        return {
          text: `${hint.type === 'fix' ? 'Fix' : 'Place'} ${hint.symbol === 'sun' ? 'Sun ☀' : 'Moon ☾'} at R${hint.r + 1} C${hint.c + 1}`,
          tone: 'ok'
        };
      }
      return null;
    },
    canUndo: () => state.history.length > 0 && state.status !== 'won',
    canHint: () => state.status !== 'won',
    undo() {
      api.sfx('undo');
      hint = null;
      state = undoTango(state);
      render();
    },
    hint() {
      const next = getTangoHint(state);
      if (!next) return;
      api.sfx('hint');
      hint = next;
      render();
    },
    restart() {
      hint = null;
      prevBoard = null;
      state = restartTango(state);
      render();
    },
    destroy() {
      el.removeEventListener('click', onClick);
    }
  };
}

export function mountTango(container, navigate, onStatsChange) {
  return mountPuzzleGame(container, navigate, onStatsChange, {
    id: 'tango',
    title: 'Tango',
    accent: 'gold',
    icon: 'tango',
    blurb: 'Fill the grid with Suns and Moons. Keep every row and column balanced and honour the = and × clues.',
    tagline: 'Balance Suns & Moons, no three in a row.',
    idleHint: 'Tap a cell to cycle ☀ and ☾ · Respect = and ×',
    total: TOTAL_TANGO_LEVELS,
    lockMode: 'free',
    showTimer: true,
    hasPause: false,
    gridNote: '4×4 to 8×8 grids',
    winTitle: 'Tango solved!',
    allClearTitle: 'All Tango cleared!',
    help: [
      'Fill the board with <strong>Suns ☀</strong> and <strong>Moons ☾</strong>.',
      'No more than 2 identical symbols may sit side by side in a row or column.',
      'Every row and column holds an equal number of Suns and Moons.',
      'Cells joined by <strong>=</strong> match; cells joined by <strong>×</strong> must differ.',
      'Shaded cells are locked starting clues.'
    ],
    getLevel: getTangoLevel,
    levelTile: (lvl) => ({ sub: `${lvl.size}×${lvl.size} · ${lvl.difficulty}` }),
    createSession: createTangoSession
  });
}
