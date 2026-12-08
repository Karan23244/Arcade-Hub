import { mountPuzzleGame, formatTime } from '../puzzleKit/kit.js';
import { icons } from '../../ui/icons.js';
import {
  applyCellMark,
  createQueensGame,
  cycleCell,
  findConflicts,
  getQueensCoords,
  getQueensHint,
  pushQueensSnapshot,
  restartQueens,
  undoQueens
} from './engine.js';
import { TOTAL_QUEENS_LEVELS, getQueensLevel } from './levels.js';

// Jewel-toned region palette tuned for the hub's dark theme (up to 9 regions)
const REGION_COLORS = [
  '#6d4cd1', // violet
  '#c2691f', // amber
  '#1f9d78', // emerald
  '#2b78c9', // azure
  '#c23a72', // magenta
  '#b89a1c', // gold
  '#c2503a', // coral
  '#5f9a3c', // moss
  '#4a5fc9' // indigo
];
const regionColor = (id) => REGION_COLORS[id % REGION_COLORS.length];
const EDGE_STRONG = '2.5px solid #05070e';
const EDGE_SOFT = '1px solid rgba(5, 7, 14, 0.38)';

function createQueensSession(level, levelNumber, api) {
  const { size, regions } = level;
  let state = createQueensGame(level);
  let autoX = true;
  let hint = null;
  let prevBoard = null;
  let drag = null;

  const el = document.createElement('div');
  el.className = 'pz-grid-wrap';
  el.innerHTML = `
    <div class="pz-grid pz-q" role="grid" aria-label="Queens board"
      style="grid-template-columns:repeat(${size},minmax(0,1fr));grid-template-rows:repeat(${size},minmax(0,1fr))"></div>
    <button class="pz-toggle" type="button" id="pz-autox"></button>
  `;
  const grid = el.querySelector('.pz-grid');
  const autoBtn = el.querySelector('#pz-autox');

  const report = () => findConflicts(level, state.board);

  function renderAutoBtn() {
    autoBtn.classList.toggle('is-on', autoX);
    autoBtn.innerHTML = `<span class="icon icon-sm">${icons.sparkles}</span><span>Auto-X ${autoX ? 'On' : 'Off'}</span>`;
    autoBtn.setAttribute('aria-pressed', String(autoX));
  }

  function render() {
    const conflictKeys = report().conflictingKeys;
    const board = state.board;
    let html = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const mark = board[r][c];
        const reg = regions[r][c];
        const top = r > 0 && regions[r - 1][c] !== reg ? EDGE_STRONG : r > 0 ? EDGE_SOFT : 'none';
        const left = c > 0 && regions[r][c - 1] !== reg ? EDGE_STRONG : c > 0 ? EDGE_SOFT : 'none';
        const bottom = r < size - 1 && regions[r + 1][c] !== reg ? '1px solid #05070e' : 'none';
        const right = c < size - 1 && regions[r][c + 1] !== reg ? '1px solid #05070e' : 'none';
        const conflict = conflictKeys.has(`${r},${c}`);
        const hintPlace = hint?.type === 'place' && hint.r === r && hint.c === c;
        const hintRemove = hint?.type === 'remove' && hint.r === r && hint.c === c;
        const changed = prevBoard && prevBoard[r]?.[c] !== mark && mark !== 'empty';
        const glyph =
          mark === 'queen'
            ? `<span class="pz-glyph pz-queen ${conflict ? 'is-conflict' : ''} ${changed ? 'pz-pop' : ''}">${icons.crown}</span>`
            : mark === 'x'
              ? `<span class="pz-glyph pz-xmark ${changed ? 'pz-pop' : ''}">${icons.x}</span>`
              : '';
        html += `
          <div class="pz-cell" role="gridcell" data-r="${r}" data-c="${c}" aria-label="Row ${r + 1} Column ${c + 1}, ${mark}"
            style="background:${regionColor(reg)};border-top:${top};border-left:${left};border-bottom:${bottom};border-right:${right}">
            ${(r + c) % 2 === 1 ? '<span class="pz-checker"></span>' : ''}
            ${hintPlace ? '<span class="pz-hint-box is-place"></span>' : ''}
            ${hintRemove ? '<span class="pz-hint-box is-remove"></span>' : ''}
            ${conflict ? '<span class="pz-conflict"></span>' : ''}
            ${glyph}
          </div>`;
      }
    }
    grid.innerHTML = html;
    prevBoard = state.board;
  }

  function cellFromPointer(clientX, clientY) {
    const rect = grid.getBoundingClientRect();
    if (clientX < rect.left || clientX >= rect.right || clientY < rect.top || clientY >= rect.bottom) return null;
    const c = Math.min(size - 1, Math.max(0, Math.floor(((clientX - rect.left) / rect.width) * size)));
    const r = Math.min(size - 1, Math.max(0, Math.floor(((clientY - rect.top) / rect.height) * size)));
    return { r, c };
  }

  function finishMove(next, placedQueen) {
    state = next;
    hint = null;
    render();
    if (next.status === 'won') {
      const t = api.elapsed();
      api.win({
        score: Math.max(50, size * size * 25 - t * 2),
        subtitle: `Cleared ${size}×${size} in ${formatTime(t)}`,
        meta: { size }
      });
    } else if (report().conflicts.length > 0 && placedQueen) {
      api.sfx('blocked');
    } else {
      api.sfx(placedQueen ? 'place' : 'step');
    }
    api.refresh();
  }

  function tapCell(r, c) {
    const prevMark = state.board[r][c];
    const next = cycleCell(state, r, c, autoX);
    if (next === state) return;
    finishMove(next, prevMark === 'x');
  }

  function onDown(e) {
    if (state.status === 'won' || e.button > 0) return;
    const cell = cellFromPointer(e.clientX, e.clientY);
    if (!cell) return;
    const startMark = state.board[cell.r][cell.c];
    drag = {
      pointerId: e.pointerId,
      startR: cell.r,
      startC: cell.c,
      targetMark: startMark === 'empty' ? 'x' : startMark === 'x' ? 'empty' : null,
      dragged: false,
      lastKey: `${cell.r},${cell.c}`
    };
    grid.setPointerCapture?.(e.pointerId);
  }

  function paint(r, c, mark) {
    const cur = state.board[r][c];
    if (cur === 'queen' || cur === mark) return;
    state = applyCellMark(state, r, c, mark, false, false);
  }

  function onMove(e) {
    if (!drag || drag.pointerId !== e.pointerId || state.status === 'won' || !drag.targetMark) return;
    const cell = cellFromPointer(e.clientX, e.clientY);
    if (!cell) return;
    const key = `${cell.r},${cell.c}`;
    if (key === drag.lastKey) return;
    drag.lastKey = key;
    if (!drag.dragged) {
      drag.dragged = true;
      hint = null;
      state = pushQueensSnapshot(state);
      paint(drag.startR, drag.startC, drag.targetMark);
    }
    paint(cell.r, cell.c, drag.targetMark);
    render();
    api.refresh();
  }

  function onUp(e) {
    if (!drag || drag.pointerId !== e.pointerId) return;
    const session = drag;
    drag = null;
    if (state.status === 'won') return;
    if (!session.dragged) tapCell(session.startR, session.startC);
  }

  function onCancel() {
    drag = null;
  }

  grid.addEventListener('pointerdown', onDown);
  grid.addEventListener('pointermove', onMove);
  grid.addEventListener('pointerup', onUp);
  grid.addEventListener('pointercancel', onCancel);
  autoBtn.addEventListener('click', () => {
    autoX = !autoX;
    renderAutoBtn();
  });

  renderAutoBtn();
  render();

  return {
    el,
    hud: () => [{ label: 'Queens', value: `${getQueensCoords(state.board).length} / ${size}`, tone: 'accent' }],
    status: () => {
      const msg = report().message;
      if (msg) return { text: msg, tone: 'error' };
      if (hint) {
        return {
          text:
            hint.type === 'remove'
              ? `Remove the misplaced queen at R${hint.r + 1} C${hint.c + 1}`
              : `Try placing a queen at R${hint.r + 1} C${hint.c + 1}`,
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
      state = undoQueens(state);
      render();
    },
    hint() {
      const next = getQueensHint(state);
      if (!next) return;
      api.sfx('hint');
      hint = next;
      render();
    },
    restart() {
      hint = null;
      prevBoard = null;
      state = restartQueens(state);
      render();
    },
    destroy() {
      grid.removeEventListener('pointerdown', onDown);
      grid.removeEventListener('pointermove', onMove);
      grid.removeEventListener('pointerup', onUp);
      grid.removeEventListener('pointercancel', onCancel);
    }
  };
}

export function mountQueens(container, navigate, onStatsChange) {
  return mountPuzzleGame(container, navigate, onStatsChange, {
    id: 'queens',
    title: 'Queens',
    accent: 'violet',
    icon: 'queens',
    blurb: 'Place one queen in every row, column and colour region — and no two may touch, even diagonally.',
    tagline: 'One crown per row, column & region.',
    idleHint: 'Tap to cycle × and ♛ · Drag to mark ×',
    total: TOTAL_QUEENS_LEVELS,
    lockMode: 'free',
    showTimer: true,
    hasPause: false,
    gridNote: '5×5 to 8×8 grids',
    winTitle: 'Puzzle solved!',
    allClearTitle: 'All Queens cleared!',
    help: [
      'Place exactly <strong>1 queen</strong> in every row, column and coloured region.',
      'No two queens may touch — not even diagonally.',
      'Tap once for <strong>×</strong> (ruled out), twice for <strong>♛</strong>.',
      'Drag across empty cells to paint × marks quickly.'
    ],
    getLevel: getQueensLevel,
    levelTile: (lvl) => ({ sub: `${lvl.size}×${lvl.size} · ${lvl.difficulty}` }),
    createSession: createQueensSession
  });
}
