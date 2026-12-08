import { mountPuzzleGame } from '../puzzleKit/kit.js';
import { icons } from '../../ui/icons.js';
import { arrowsLeft, canUndo, createGame, findHint, restart as restartGame, tapArrow, undo as undoGame } from './game.js';
import { head } from './arrow.js';
import { LINE, centers, dirOf, headPoints, pathD } from './geometry.js';
import { TOTAL_ARROW_LEVELS, getArrowLevel } from './levels.js';

const ARROW_COLOR = '#dbe4f0';
const BLOCKED_COLOR = '#fb7185';

function sampleAt(pts, cum, t) {
  let i = 0;
  while (i < pts.length - 2 && cum[i + 1] < t) i++;
  const span = cum[i + 1] - cum[i] || 1;
  const f = Math.min(1, Math.max(0, (t - cum[i]) / span));
  return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * f, y: pts[i].y + (pts[i + 1].y - pts[i].y) * f };
}

function createArrowSession(level, levelNumber, api) {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const { cols, rows } = level;
  let state = createGame(level);
  let hintId = null;
  let blockedId = null;
  let leaving = [];
  const cancelers = new Map(); // arrow id -> cancel fn for its escape animation
  const timeouts = new Set();

  const el = document.createElement('div');
  el.className = 'pz-arrow-board';

  let dots = '';
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) dots += `<circle cx="${x + 0.5}" cy="${y + 0.5}" r="0.05"/>`;
  }
  el.innerHTML = `
    <svg viewBox="0 0 ${cols} ${rows}" role="group" aria-label="Game board">
      <g class="pz-arrow-dots" aria-hidden="true">${dots}</g>
      <g class="pz-arrow-layer"></g>
      <g class="pz-arrow-leaving" pointer-events="none"></g>
    </svg>
  `;
  const layer = el.querySelector('.pz-arrow-layer');
  const leavingLayer = el.querySelector('.pz-arrow-leaving');

  function render() {
    const gone = new Set(state.escaped);
    layer.innerHTML = level.arrows
      .filter((a) => !gone.has(a.id))
      .map((arrow) => {
        const pts = centers(arrow);
        const d = pathD(pts);
        const h = head(arrow);
        const cls = [
          'pz-arrow',
          blockedId === arrow.id ? 'is-blocked' : '',
          hintId === arrow.id ? 'is-hint' : ''
        ]
          .filter(Boolean)
          .join(' ');
        return `
          <g class="${cls}" data-arrow="${arrow.id}" role="button" tabindex="0" aria-label="Arrow at ${h.x + 1}, ${h.y + 1}">
            <path d="${d}" stroke="transparent" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            <path d="${d}" stroke="currentColor" stroke-width="${LINE}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            <polygon points="${headPoints(pts[pts.length - 1], dirOf(arrow))}" fill="currentColor" stroke="currentColor" stroke-width="0.08" stroke-linejoin="round"/>
          </g>`;
      })
      .join('');
  }

  function later(fn, ms) {
    const id = window.setTimeout(() => {
      timeouts.delete(id);
      fn();
    }, ms);
    timeouts.add(id);
  }

  // snake slide: head runs straight out, body follows its own track
  function animateLeave(arrow) {
    const pts = centers(arrow);
    const dir = dirOf(arrow);
    const h = pts[pts.length - 1];

    let len = 0;
    for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);

    const toEdge = dir.x > 0 ? cols - h.x : dir.x < 0 ? h.x : dir.y > 0 ? rows - h.y : h.y;
    const travel = toEdge + len + 0.6;
    const ext = [...pts, { x: h.x + dir.x * travel, y: h.y + dir.y * travel }];
    const cum = [0];
    for (let i = 1; i < ext.length; i++) {
      cum.push(cum[i - 1] + Math.hypot(ext[i].x - ext[i - 1].x, ext[i].y - ext[i - 1].y));
    }

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('style', `color:${ARROW_COLOR}`);
    g.innerHTML = `
      <polyline points="${pts.map((p) => `${p.x},${p.y}`).join(' ')}" stroke="currentColor" stroke-width="${LINE}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <polygon points="${headPoints(h, dir)}" fill="currentColor" stroke="currentColor" stroke-width="0.08" stroke-linejoin="round"/>
    `;
    leavingLayer.appendChild(g);
    const line = g.querySelector('polyline');
    const headEl = g.querySelector('polygon');

    const duration = (reduceMotion ? 0.01 : 0.3 + travel * 0.05) * 1000;
    const t0 = performance.now();
    let raf = 0;

    const finish = () => {
      cancelers.delete(arrow.id);
      g.remove();
      leaving = leaving.filter((x) => x !== arrow.id);
      settle();
    };

    const step = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const s = p * p * travel; // ease-in
      const a = s;
      const b = s + len;
      const win = [sampleAt(ext, cum, a)];
      for (let i = 0; i < ext.length; i++) if (cum[i] > a && cum[i] < b) win.push(ext[i]);
      const front = sampleAt(ext, cum, b);
      win.push(front);
      line.setAttribute('points', win.map((q) => `${q.x},${q.y}`).join(' '));
      headEl.setAttribute('points', headPoints(front, dir));
      if (p < 1) raf = requestAnimationFrame(step);
      else finish();
    };
    raf = requestAnimationFrame(step);
    cancelers.set(arrow.id, () => {
      cancelAnimationFrame(raf);
      g.remove();
    });
  }

  function clearLeaving() {
    cancelers.forEach((cancel) => cancel());
    cancelers.clear();
    leaving = [];
    leavingLayer.innerHTML = '';
  }

  // win / lose dialogs only appear once every escaping arrow has left the board
  function settle() {
    if (leaving.length > 0) return;
    if (state.status === 'won') {
      const mistakes = state.mistakes;
      api.win({
        score: Math.max(50, level.arrows.length * 20 - mistakes * 25),
        subtitle: mistakes === 0 ? 'Perfect, no mistakes' : `${mistakes} mistake${mistakes === 1 ? '' : 's'}`,
        meta: { mistakes }
      });
    } else if (state.status === 'lost') {
      api.lose({ title: 'Out of lives', subtitle: 'Too many blocked taps' });
    }
    api.refresh();
  }

  function tap(id) {
    const r = tapArrow(state, id);
    if (r.outcome === 'ignored') return;
    state = r.state;
    hintId = null;
    api.sfx(r.outcome === 'escaped' ? 'escape' : 'blocked');

    if (r.outcome === 'escaped') {
      blockedId = null;
      leaving.push(id);
      render();
      animateLeave(level.arrows.find((a) => a.id === id));
    } else {
      blockedId = id;
      render();
      if (state.status === 'lost') later(settle, 380);
    }
    api.refresh();
  }

  function onClick(e) {
    const g = e.target.closest('[data-arrow]');
    if (g) tap(g.dataset.arrow);
  }

  function onKey(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const g = e.target.closest?.('[data-arrow]');
    if (!g) return;
    e.preventDefault();
    tap(g.dataset.arrow);
  }

  function onAnimEnd(e) {
    if (e.target.classList?.contains('is-blocked')) {
      blockedId = null;
      e.target.classList.remove('is-blocked');
    }
  }

  el.addEventListener('click', onClick);
  el.addEventListener('keydown', onKey);
  el.addEventListener('animationend', onAnimEnd);
  render();

  function livesHtml() {
    const max = state.config.maxMistakes;
    if (max === null) return `<span class="icon" aria-label="Unlimited lives">${icons.infinity}</span>`;
    const left = max - state.mistakes;
    return `<span class="pz-lives" aria-label="${left} lives left">${Array.from({ length: max }, (_, i) =>
      `<span class="pz-heart ${i < left ? 'is-full' : ''}">${icons.heart}</span>`
    ).join('')}</span>`;
  }

  return {
    el,
    hud: () => [
      { label: 'Arrows left', value: String(arrowsLeft(state)), tone: 'accent' },
      { label: 'Lives', html: livesHtml(), tone: 'danger' }
    ],
    status: () => null,
    canUndo: () => canUndo(state),
    canHint: () => state.status === 'playing',
    undo() {
      api.sfx('undo');
      clearLeaving();
      state = undoGame(state);
      hintId = null;
      blockedId = null;
      render();
    },
    hint() {
      const id = findHint(state);
      if (id) api.sfx('hint');
      hintId = id;
      render();
    },
    restart() {
      clearLeaving();
      timeouts.forEach((t) => clearTimeout(t));
      timeouts.clear();
      state = restartGame(state);
      hintId = null;
      blockedId = null;
      render();
    },
    destroy() {
      clearLeaving();
      timeouts.forEach((t) => clearTimeout(t));
      timeouts.clear();
      el.removeEventListener('click', onClick);
      el.removeEventListener('keydown', onKey);
      el.removeEventListener('animationend', onAnimEnd);
    }
  };
}

export function mountArrowEscape(container, navigate, onStatsChange) {
  return mountPuzzleGame(container, navigate, onStatsChange, {
    id: 'arrow',
    title: 'Arrow Escape',
    accent: 'emerald',
    icon: 'arrowEscape',
    blurb: 'Tap the arrows that have a clear path to the edge. Clear the whole board without running out of lives.',
    tagline: 'Tap unblocked arrows in the right order.',
    idleHint: 'Tap an arrow with a clear path out',
    total: TOTAL_ARROW_LEVELS,
    lockMode: 'sequential',
    showTimer: false,
    hasPause: true,
    tileMin: 72,
    gridNote: 'Clear in order',
    winTitle: 'Level cleared!',
    allClearTitle: 'All levels cleared!',
    help: [
      'Every arrow slides in the direction its head points.',
      'An arrow escapes only if nothing blocks the path to the edge.',
      'Tapping a blocked arrow costs a life — three misses and the level ends.',
      'Undo rewinds escapes, but mistakes stay counted. Hint shows a safe arrow.'
    ],
    getLevel: getArrowLevel,
    levelTile: () => ({ sub: '' }),
    createSession: createArrowSession
  });
}
