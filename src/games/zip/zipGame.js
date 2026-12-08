import { mountPuzzleGame, formatTime } from '../puzzleKit/kit.js';
import {
  createZipGame,
  extendZipLine,
  getCheckpointAt,
  getMaxCheckpoint,
  getZipHint,
  nextExpectedCheckpoint,
  pushZipSnapshot,
  restartZip,
  rewindZipTo,
  sameCoord,
  stepZip,
  undoZip
} from './engine.js';
import { coordKey } from './solver.js';
import { TOTAL_ZIP_LEVELS, getZipLevel } from './levels.js';

let gradientCounter = 0;

function createZipSession(level, levelNumber, api) {
  const { size, walls } = level;
  const gradId = `pz-zip-grad-${++gradientCounter}`;
  let state = createZipGame(level);
  let hint = null;
  let feedback = null;
  let blockedCell = null;
  let blockedTimer = 0;

  let gesture = null;
  let strokeSnapshotTaken = false;
  let strokeAnchorIndex = null;

  const el = document.createElement('div');
  el.className = 'pz-grid-wrap';
  el.innerHTML = `
    <div class="pz-grid pz-z" role="grid" aria-label="Zip board" style="--pz-size:${size}">
      <div class="pz-z-cells" style="grid-template-columns:repeat(${size},minmax(0,1fr));grid-template-rows:repeat(${size},minmax(0,1fr))"></div>
      <svg class="pz-z-path" viewBox="0 0 ${size} ${size}" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f43f5e"/>
            <stop offset="55%" stop-color="#a855f7"/>
            <stop offset="100%" stop-color="#00f5ff"/>
          </linearGradient>
        </defs>
        <polyline class="pz-z-line" fill="none" stroke="url(#${gradId})" stroke-width="0.44" stroke-linecap="round" stroke-linejoin="round"/>
        <circle class="pz-z-halo" r="0.3"/>
        <circle class="pz-z-tip" r="0.14"/>
      </svg>
      <div class="pz-z-walls" aria-hidden="true"></div>
      <div class="pz-z-cps" style="grid-template-columns:repeat(${size},minmax(0,1fr));grid-template-rows:repeat(${size},minmax(0,1fr))" aria-hidden="true"></div>
    </div>
  `;
  const grid = el.querySelector('.pz-grid');
  const cellsEl = el.querySelector('.pz-z-cells');
  const lineEl = el.querySelector('.pz-z-line');
  const haloEl = el.querySelector('.pz-z-halo');
  const tipEl = el.querySelector('.pz-z-tip');
  const cpsEl = el.querySelector('.pz-z-cps');

  // walls never change, so draw them once
  el.querySelector('.pz-z-walls').innerHTML = walls
    .map(([a, b], idx) => {
      if (a.c === b.c) {
        const row = Math.max(a.r, b.r);
        return `<span class="pz-zwall is-h" data-i="${idx}" style="left:calc(${(a.c / size) * 100}% + 1%);width:calc(${100 / size}% - 2%);top:${(row / size) * 100}%"></span>`;
      }
      const col = Math.max(a.c, b.c);
      return `<span class="pz-zwall is-v" data-i="${idx}" style="top:calc(${(a.r / size) * 100}% + 1%);height:calc(${100 / size}% - 2%);left:${(col / size) * 100}%"></span>`;
    })
    .join('');

  function setFeedback(text) {
    feedback = text;
  }

  function render() {
    const path = state.path;
    const visited = new Set(path.map((p) => coordKey(p.r, p.c)));
    const tip = path[path.length - 1];
    const nextCp = nextExpectedCheckpoint(level, path);

    let cells = '';
    let cps = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const isVisited = visited.has(coordKey(r, c));
        const isBlocked = blockedCell?.r === r && blockedCell?.c === c;
        const hintTarget =
          (hint?.type === 'step' && hint.coord.r === r && hint.coord.c === c) ||
          (hint?.type === 'rewind' && hint.nextCoord.r === r && hint.nextCoord.c === c);
        const hintRewind =
          hint?.type === 'rewind' && path[hint.rewindToIndex]?.r === r && path[hint.rewindToIndex]?.c === c;
        cells += `
          <div class="pz-zcell ${isVisited ? 'is-visited' : ''} ${isBlocked ? 'is-blocked' : ''}" role="gridcell"
            aria-label="Row ${r + 1} Column ${c + 1}${isVisited ? ', visited' : ''}">
            ${hintTarget ? '<span class="pz-hint-box is-place"></span>' : ''}
            ${hintRewind ? '<span class="pz-hint-box is-warn"></span>' : ''}
          </div>`;

        const cp = getCheckpointAt(level, r, c);
        if (cp === null) {
          cps += '<div></div>';
        } else {
          const cls = isVisited ? 'is-visited' : cp === nextCp ? 'is-next' : '';
          cps += `<div class="pz-zcp-wrap"><span class="pz-zcp ${cls}">${cp}</span></div>`;
        }
      }
    }
    cellsEl.innerHTML = cells;
    cpsEl.innerHTML = cps;
    lineEl.setAttribute('points', path.length >= 2 ? path.map((p) => `${p.c + 0.5},${p.r + 0.5}`).join(' ') : '');
    lineEl.style.display = path.length >= 2 ? '' : 'none';
    haloEl.setAttribute('cx', tip.c + 0.5);
    haloEl.setAttribute('cy', tip.r + 0.5);
    tipEl.setAttribute('cx', tip.c + 0.5);
    tipEl.setAttribute('cy', tip.r + 0.5);
  }

  function showBlocked(coord, reason) {
    blockedCell = coord;
    if (reason) setFeedback(reason);
    api.sfx('blocked');
    render();
    api.refresh();
    window.clearTimeout(blockedTimer);
    blockedTimer = window.setTimeout(() => {
      if (blockedCell && sameCoord(blockedCell, coord)) {
        blockedCell = null;
        render();
      }
    }, 350);
  }

  function commit(next, sound) {
    state = next;
    hint = null;
    feedback = null;
    render();
    if (next.status === 'won') {
      const t = api.elapsed();
      api.win({
        score: Math.max(50, size * size * 25 - t * 2),
        subtitle: `Filled all ${size * size} cells in ${formatTime(t)}`,
        meta: { size }
      });
    } else if (sound) {
      api.sfx(sound);
    }
    api.refresh();
  }

  function ensureSnapshot(cur) {
    if (strokeSnapshotTaken) return cur;
    strokeSnapshotTaken = true;
    return pushZipSnapshot(cur);
  }

  function onStartCell(coord) {
    strokeSnapshotTaken = false;
    strokeAnchorIndex = null;
    const cur = state;
    if (cur.status === 'won') return;

    const existingIdx = cur.path.findIndex((p) => sameCoord(p, coord));
    if (existingIdx !== -1 && existingIdx < cur.path.length - 1) {
      strokeAnchorIndex = existingIdx;
      return;
    }

    const tip = cur.path[cur.path.length - 1];
    if (Math.abs(tip.r - coord.r) + Math.abs(tip.c - coord.c) === 1) {
      const snapped = ensureSnapshot(cur);
      const res = stepZip(snapped, coord, false);
      if (res.action === 'extended') commit(res.state, res.state.status === 'won' ? 'win' : 'step');
      else if (res.action === 'blocked') showBlocked(coord, res.reason);
    }
  }

  function onMoveCell(coord) {
    let cur = state;
    if (cur.status === 'won') return;

    if (strokeAnchorIndex !== null) {
      const idx = strokeAnchorIndex;
      strokeAnchorIndex = null;
      cur = ensureSnapshot(cur);
      cur = rewindZipTo(cur, idx, false);
      commit(cur, null);
    }

    const tip = cur.path[cur.path.length - 1];
    if (sameCoord(tip, coord)) return;

    if (cur.path.length >= 2 && sameCoord(cur.path[cur.path.length - 2], coord)) {
      const snapped = ensureSnapshot(cur);
      const res = stepZip(snapped, coord, false);
      if (res.action === 'backtracked') commit(res.state, 'step');
      return;
    }

    const dr = coord.r - tip.r;
    const dc = coord.c - tip.c;

    if (dr === 0 || dc === 0) {
      const snapped = ensureSnapshot(cur);
      const ext = extendZipLine(snapped, coord, false);
      if (ext.changed) commit(ext.state, ext.state.status === 'won' ? 'win' : 'step');
      else if (Math.abs(dr) + Math.abs(dc) === 1 && ext.blockedReason) showBlocked(coord, ext.blockedReason);
      return;
    }

    // diagonal corner smoothing: cut a corner by stepping through either neighbour
    if (Math.abs(dr) === 1 && Math.abs(dc) === 1) {
      const corners = [
        { r: tip.r + dr, c: tip.c },
        { r: tip.r, c: tip.c + dc }
      ];
      for (const mid of corners) {
        const first = stepZip(cur, mid, false);
        if (first.action !== 'extended') continue;
        const second = stepZip(first.state, coord, false);
        if (second.action !== 'extended') continue;
        const snapped = ensureSnapshot(cur);
        const r1 = stepZip(snapped, mid, false);
        const r2 = stepZip(r1.state, coord, false);
        commit(r2.state, r2.state.status === 'won' ? 'win' : 'step');
        return;
      }
    }
  }

  function onEndCell(dragged) {
    const cur = state;
    if (cur.status === 'won') return;
    if (!dragged && strokeAnchorIndex !== null) {
      const idx = strokeAnchorIndex;
      strokeAnchorIndex = null;
      commit(rewindZipTo(cur, idx, true), 'undo');
      return;
    }
    strokeAnchorIndex = null;
  }

  function cellFromPointer(clientX, clientY) {
    const rect = grid.getBoundingClientRect();
    if (clientX < rect.left || clientX >= rect.right || clientY < rect.top || clientY >= rect.bottom) return null;
    const c = Math.min(size - 1, Math.max(0, Math.floor(((clientX - rect.left) / rect.width) * size)));
    const r = Math.min(size - 1, Math.max(0, Math.floor(((clientY - rect.top) / rect.height) * size)));
    return { r, c };
  }

  function onDown(e) {
    if (state.status === 'won' || e.button > 0) return;
    const cell = cellFromPointer(e.clientX, e.clientY);
    if (!cell) return;
    gesture = { pointerId: e.pointerId, lastCell: cell, dragged: false };
    grid.setPointerCapture?.(e.pointerId);
    onStartCell(cell);
  }

  function onMove(e) {
    const g = gesture;
    if (!g || g.pointerId !== e.pointerId || state.status === 'won') return;
    const cell = cellFromPointer(e.clientX, e.clientY);
    if (!cell || sameCoord(cell, g.lastCell)) return;
    g.lastCell = cell;
    g.dragged = true;
    onMoveCell(cell);
  }

  function onUp(e) {
    const g = gesture;
    if (!g || g.pointerId !== e.pointerId) return;
    gesture = null;
    if (state.status === 'won') return;
    onEndCell(g.dragged);
  }

  function onCancel() {
    gesture = null;
  }

  grid.addEventListener('pointerdown', onDown);
  grid.addEventListener('pointermove', onMove);
  grid.addEventListener('pointerup', onUp);
  grid.addEventListener('pointercancel', onCancel);
  render();

  const maxCp = getMaxCheckpoint(level);
  const sortedCps = [...level.checkpoints].sort((a, b) => a.num - b.num);

  return {
    el,
    hud: () => {
      const visited = new Set(state.path.map((p) => coordKey(p.r, p.c)));
      const nextCp = nextExpectedCheckpoint(level, state.path);
      const chips = sortedCps
        .map((cp) => {
          const cls = visited.has(coordKey(cp.r, cp.c)) ? 'is-visited' : cp.num === nextCp ? 'is-next' : '';
          return `<span class="pz-chip ${cls}">${cp.num}</span>`;
        })
        .join('');
      return [
        { label: 'Cells', value: `${state.path.length} / ${size * size}`, tone: 'accent' },
        { label: 'Next', value: nextCp <= maxCp ? `#${nextCp}` : 'All hit!' },
        { label: 'Checkpoints', html: `<span class="pz-chips">${chips}</span>` }
      ];
    },
    status: () => (feedback ? { text: feedback, tone: 'warn' } : null),
    canUndo: () => state.history.length > 0 && state.status !== 'won',
    canHint: () => state.status !== 'won',
    undo() {
      hint = null;
      feedback = null;
      state = undoZip(state);
      api.sfx('undo');
      render();
    },
    hint() {
      const next = getZipHint(state);
      if (!next) return;
      api.sfx('hint');
      hint = next;
      feedback =
        next.type === 'rewind'
          ? 'Backtrack to the amber cell, then move to green'
          : `Step to R${next.coord.r + 1} C${next.coord.c + 1}`;
      render();
    },
    restart() {
      state = restartZip(state);
      hint = null;
      feedback = null;
      blockedCell = null;
      render();
    },
    destroy() {
      window.clearTimeout(blockedTimer);
      grid.removeEventListener('pointerdown', onDown);
      grid.removeEventListener('pointermove', onMove);
      grid.removeEventListener('pointerup', onUp);
      grid.removeEventListener('pointercancel', onCancel);
    }
  };
}

export function mountZip(container, navigate, onStatsChange) {
  return mountPuzzleGame(container, navigate, onStatsChange, {
    id: 'zip',
    title: 'Zip',
    accent: 'rose',
    icon: 'zip',
    blurb: 'Draw one path from 1 to the last number, through every checkpoint in order, covering every cell.',
    tagline: 'Connect 1 → N and fill the whole grid.',
    idleHint: 'Drag from 1 through every cell · Tap your path to rewind',
    total: TOTAL_ZIP_LEVELS,
    lockMode: 'free',
    showTimer: true,
    hasPause: false,
    gridNote: '5×5 to 8×8 grids',
    winTitle: 'Zip completed!',
    allClearTitle: 'All Zip puzzles cleared!',
    help: [
      'Draw one continuous path starting at <strong>1</strong> and ending on the last number.',
      'Visit the numbered checkpoints in ascending order.',
      'Every cell on the grid must be visited exactly once.',
      'Bright bars are walls — your path cannot cross them.',
      'Drag backwards or tap any cell on your line to rewind.'
    ],
    getLevel: getZipLevel,
    levelTile: (lvl) => ({ sub: `${lvl.size}×${lvl.size} · ${lvl.difficulty}` }),
    createSession: createZipSession
  });
}
