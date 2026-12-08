import { getStore, updateSettings, recordGameResult } from '../../state/storage.js';
import {
  getPuzzleProgress,
  markPuzzleCleared,
  nextPuzzleLevel,
  contiguousCleared
} from '../../state/puzzleProgress.js';
import { icons } from '../../ui/icons.js';
import { soundEngine } from '../../audio/soundEngine.js';

/**
 * Puzzle Kit
 * ----------
 * Shared shell for the level-based puzzle games (Arrow Escape, Queens, Tango, Zip).
 * A game supplies an `adapter` (levels, rules text, session factory) and the kit renders the
 * level picker, the play screen (board stage + hub side panel), timer, pause / win dialogs,
 * progress persistence and hub stats recording.
 */

export function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

/** Modal dialog in the hub's glass style. Returns { close }. */
export function openModal({ title, subtitle = '', badge = '', bodyHtml = '', actions = [], accent = 'neon', onClose = null }) {
  const backdrop = document.createElement('div');
  backdrop.className = `pz-modal-backdrop pz-${accent}`;
  backdrop.innerHTML = `
    <div class="pz-modal" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      ${badge ? `<span class="pill-tag pill-${accent} pz-modal-badge">${esc(badge)}</span>` : ''}
      <h2 class="pz-modal-title">${esc(title)}</h2>
      ${subtitle ? `<p class="pz-modal-sub">${esc(subtitle)}</p>` : ''}
      ${bodyHtml}
      <div class="pz-modal-actions"></div>
    </div>
  `;
  const actionsEl = backdrop.querySelector('.pz-modal-actions');
  let closed = false;

  function close() {
    if (closed) return;
    closed = true;
    window.removeEventListener('keydown', onKey, true);
    backdrop.remove();
  }

  function onKey(e) {
    if (e.key === 'Escape' && onClose) {
      e.preventDefault();
      e.stopPropagation();
      close();
      onClose();
    }
  }

  actions.forEach((action) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn ${action.kind === 'primary' ? `btn-${accent}` : 'btn-ghost'}`;
    btn.innerHTML = `${action.icon ? `<span class="icon icon-sm">${action.icon}</span>` : ''}<span>${esc(action.label)}</span>`;
    btn.addEventListener('click', () => {
      soundEngine.playUiClick();
      if (!action.keepOpen) close();
      action.onClick?.();
    });
    actionsEl.appendChild(btn);
  });

  if (onClose) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        close();
        onClose();
      }
    });
  }

  window.addEventListener('keydown', onKey, true);
  document.body.appendChild(backdrop);
  backdrop.querySelector('.pz-modal-actions button')?.focus({ preventScroll: true });
  return { close };
}

export function mountPuzzleGame(container, navigate, onStatsChange, adapter) {
  const { id, total } = adapter;
  const accent = adapter.accent;

  let screen = 'select';
  let levelNumber = 1;
  let session = null;
  let elapsed = 0;
  let timerId = 0;
  let won = false;
  let recorded = false;
  let modal = null;
  let destroyed = false;
  let sessionHost = null;
  let els = {};

  const progress = () => getPuzzleProgress(id, total);

  function isLocked(n, clearedIds) {
    if (adapter.lockMode !== 'sequential') return false;
    return n > contiguousCleared(clearedIds) + 1;
  }

  function nextLevel(clearedIds) {
    if (adapter.lockMode === 'sequential') return Math.min(contiguousCleared(clearedIds) + 1, total);
    return nextPuzzleLevel(clearedIds, total);
  }

  // ---------- timer ----------
  function stopTimer() {
    window.clearInterval(timerId);
    timerId = 0;
  }

  function startTimer() {
    stopTimer();
    timerId = window.setInterval(() => {
      if (won || modal) return;
      elapsed += 1;
      renderHud();
    }, 1000);
  }

  function destroySession() {
    stopTimer();
    if (modal) {
      modal.close();
      modal = null;
    }
    if (session) {
      session.destroy?.();
      session = null;
    }
    window.removeEventListener('keydown', onKeyDown);
  }

  // ---------- level select ----------
  function renderSelect() {
    destroySession();
    screen = 'select';
    const { clearedIds, bestTimes } = progress();
    const next = nextLevel(clearedIds);
    const pct = total > 0 ? Math.round((clearedIds.length / total) * 100) : 0;

    const tiles = [];
    for (let n = 1; n <= total; n++) {
      const level = adapter.getLevel(n);
      const cleared = clearedIds.includes(n);
      const locked = isLocked(n, clearedIds);
      const meta = adapter.levelTile(level, n);
      const best = bestTimes[n];
      const cls = ['pz-level-tile', cleared ? 'is-cleared' : '', locked ? 'is-locked' : '', n === next && !cleared ? 'is-next' : '']
        .filter(Boolean)
        .join(' ');
      tiles.push(`
        <li>
          <button class="${cls}" type="button" data-level="${n}" ${locked ? 'disabled' : ''}
            aria-label="${esc(adapter.title)} level ${n}${cleared ? ', cleared' : ''}${locked ? ', locked' : ''}">
            ${cleared ? `<span class="pz-tile-check icon icon-sm">${icons.check}</span>` : ''}
            ${locked ? `<span class="pz-tile-lock icon">${icons.lock}</span>` : `<span class="pz-tile-num">${n}</span>`}
            ${!locked && meta.sub ? `<span class="pz-tile-sub">${esc(meta.sub)}</span>` : ''}
            ${!locked && best !== undefined && adapter.showTimer ? `<span class="pz-tile-best">${formatTime(best)}</span>` : ''}
          </button>
        </li>
      `);
    }

    container.innerHTML = `
      <div class="pz-root pz-${accent}">
        <section class="pz-select side-panel">
          <div class="pz-select-head">
            <span class="pz-select-icon icon-lg">${icons[adapter.icon] || icons.gamepad}</span>
            <div class="pz-select-copy">
              <h1 class="panel-header-title">${esc(adapter.title)}</h1>
              <p class="panel-header-sub">${esc(adapter.blurb)}</p>
            </div>
          </div>

          <div class="pz-progress">
            <div class="panel-section-head">
              <span class="panel-section-title">Progress</span>
              <span class="panel-section-value">${clearedIds.length} / ${total} cleared</span>
            </div>
            <div class="pz-bar"><span style="width:${pct}%"></span></div>
          </div>

          <button class="btn btn-${accent}" id="pz-continue" type="button">
            <span class="icon icon-sm">${icons.play}</span>
            <span>${clearedIds.length > 0 ? `Continue #${next}` : `Play #1`}</span>
          </button>

          <div>
            <div class="panel-section-head">
              <span class="panel-section-title">Levels</span>
              <span class="panel-section-value">${esc(adapter.gridNote || '')}</span>
            </div>
            <ul class="pz-level-grid" style="--pz-tile-min:${adapter.tileMin || 104}px">${tiles.join('')}</ul>
          </div>
        </section>
      </div>
    `;

    container.querySelector('#pz-continue').addEventListener('click', () => {
      soundEngine.playUiClick();
      openLevel(next);
    });
    container.querySelectorAll('[data-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.playUiClick();
        openLevel(Number(btn.dataset.level));
      });
    });
  }

  // ---------- play screen ----------
  function openLevel(n) {
    destroySession();
    const level = adapter.getLevel(n);
    if (!level) {
      renderSelect();
      return;
    }
    screen = 'play';
    levelNumber = n;
    elapsed = 0;
    won = false;
    recorded = false;

    if (isLocked(n, progress().clearedIds)) {
      renderLocked(n);
      return;
    }

    const diff = level.difficulty ? `<span class="pill-tag pill-${accent}">${esc(level.difficulty)}</span>` : '';
    const helpItems = adapter.help.map((t) => `<li>${t}</li>`).join('');

    container.innerHTML = `
      <div class="pz-root pz-${accent}">
        <div class="pz-workspace">
          <div class="pz-stage">
            <div class="pz-status" id="pz-status" aria-live="polite"></div>
            <div class="pz-board-card" id="pz-board-host"></div>
          </div>

          <aside class="side-panel">
            <div>
              <div class="pz-title-row">
                <span class="pill-tag pill-${accent}">Level ${n}</span>${diff}
              </div>
              <h1 class="panel-header-title">${esc(adapter.title)}</h1>
              <p class="panel-header-sub">${esc(adapter.tagline)}</p>
            </div>

            <div>
              <div class="panel-section-head"><span class="panel-section-title">Status</span></div>
              <div class="pz-hud" id="pz-hud"></div>
            </div>

            <div>
              <div class="panel-section-head"><span class="panel-section-title">Actions</span></div>
              <div class="pz-actions">
                <button class="btn btn-ghost btn-sm" id="pz-undo" type="button"><span class="icon icon-sm">${icons.undo}</span><span>Undo</span></button>
                <button class="btn btn-ghost btn-sm" id="pz-hint" type="button"><span class="icon icon-sm">${icons.lightbulb}</span><span>Hint</span></button>
                <button class="btn btn-ghost btn-sm" id="pz-restart" type="button"><span class="icon icon-sm">${icons.restart}</span><span>Restart</span></button>
                ${
                  adapter.hasPause
                    ? `<button class="btn btn-ghost btn-sm" id="pz-pause" type="button"><span class="icon icon-sm">${icons.pause}</span><span>Pause</span></button>`
                    : `<button class="btn btn-ghost btn-sm" id="pz-levels" type="button"><span class="icon icon-sm">${icons.grid}</span><span>Levels</span></button>`
                }
              </div>
            </div>

            <div>
              <div class="panel-section-head"><span class="panel-section-title">How to play</span></div>
              <ul class="pz-rules">${helpItems}</ul>
            </div>

            <div class="panel-divider"></div>
            <button class="panel-switch-btn" id="pz-all-levels" type="button">
              <span>All ${esc(adapter.title)} levels</span>
              <span class="icon icon-sm">${icons.chevronRight}</span>
            </button>
          </aside>
        </div>
      </div>
    `;

    els = {
      status: container.querySelector('#pz-status'),
      hud: container.querySelector('#pz-hud'),
      undo: container.querySelector('#pz-undo'),
      hint: container.querySelector('#pz-hint'),
      restart: container.querySelector('#pz-restart'),
      pause: container.querySelector('#pz-pause'),
      levels: container.querySelector('#pz-levels')
    };
    sessionHost = container.querySelector('#pz-board-host');

    const api = {
      refresh: () => renderChrome(),
      elapsed: () => elapsed,
      sfx: (name) => soundEngine.playPuzzle(name),
      win: (result) => handleWin(result),
      lose: (result) => handleLose(result)
    };
    session = adapter.createSession(level, n, api);
    sessionHost.appendChild(session.el);

    els.undo.addEventListener('click', () => doUndo());
    els.hint.addEventListener('click', () => doHint());
    els.restart.addEventListener('click', () => doRestart());
    els.pause?.addEventListener('click', () => openPause());
    els.levels?.addEventListener('click', () => {
      soundEngine.playUiClick();
      renderSelect();
    });
    container.querySelector('#pz-all-levels').addEventListener('click', () => {
      soundEngine.playUiClick();
      renderSelect();
    });

    window.addEventListener('keydown', onKeyDown);
    renderChrome();
    startTimer();
  }

  function renderLocked(n) {
    container.innerHTML = `
      <div class="pz-root pz-${accent}">
        <section class="pz-select side-panel pz-locked">
          <span class="pz-select-icon icon-lg">${icons.lock}</span>
          <h1 class="panel-header-title">Level ${n} is locked</h1>
          <p class="panel-header-sub">Clear the earlier levels first.</p>
          <button class="btn btn-${accent}" id="pz-back" type="button">Back to levels</button>
        </section>
      </div>
    `;
    container.querySelector('#pz-back').addEventListener('click', () => renderSelect());
  }

  function renderHud() {
    if (!session || !els.hud) return;
    const pills = session.hud().slice();
    if (adapter.showTimer) pills.push({ label: 'Time', value: formatTime(elapsed), tone: 'accent' });
    els.hud.innerHTML = pills
      .map(
        (p) => `
        <div class="hud-pill">
          <span class="hud-pill-label">${esc(p.label)}</span>
          <span class="hud-pill-val ${p.tone || ''}">${p.html !== undefined ? p.html : esc(p.value)}</span>
        </div>`
      )
      .join('');
  }

  function renderChrome() {
    if (!session || !els.status) return;
    renderHud();
    const st = session.status();
    els.status.className = `pz-status ${st ? `is-${st.tone || 'info'}` : ''}`;
    els.status.textContent = st ? st.text : adapter.idleHint;
    els.undo.disabled = won || !session.canUndo();
    els.hint.disabled = won || !session.canHint();
    els.restart.disabled = false;
    if (els.pause) els.pause.disabled = won;
  }

  function doUndo() {
    if (!session || won || !session.canUndo()) return;
    session.undo();
    renderChrome();
  }

  function doHint() {
    if (!session || won || !session.canHint()) return;
    session.hint();
    renderChrome();
  }

  function doRestart() {
    if (!session) return;
    soundEngine.playUiClick();
    elapsed = 0;
    won = false;
    recorded = false;
    if (modal) {
      modal.close();
      modal = null;
    }
    session.restart();
    renderChrome();
    startTimer();
  }

  function onKeyDown(e) {
    if (modal || screen !== 'play') return;
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === 'z') {
      e.preventDefault();
      doUndo();
    } else if (!e.ctrlKey && !e.metaKey && !e.altKey && k === 'u') {
      doUndo();
    } else if (!e.ctrlKey && !e.metaKey && !e.altKey && k === 'h') {
      doHint();
    } else if (!e.ctrlKey && !e.metaKey && !e.altKey && k === 'p' && adapter.hasPause) {
      openPause();
    }
  }

  // ---------- dialogs ----------
  function openPause() {
    if (modal || won) return;
    const settings = getStore().settings;
    const audible = settings.sfxEnabled && settings.masterVolume > 0.01;
    modal = openModal({
      title: 'Paused',
      subtitle: `${adapter.title} · Level ${levelNumber}`,
      accent,
      bodyHtml: `
        <button class="panel-switch-btn pz-sound-row" id="pz-sound-toggle" type="button">
          <span>Sound effects</span>
          <strong>${audible ? 'On' : 'Off'}</strong>
        </button>
      `,
      actions: [
        { label: 'Resume', kind: 'primary', icon: icons.play, onClick: () => (modal = null) },
        { label: 'Restart', icon: icons.restart, onClick: () => { modal = null; doRestart(); } },
        { label: 'All levels', icon: icons.grid, onClick: () => { modal = null; renderSelect(); } }
      ],
      onClose: () => (modal = null)
    });
    const toggle = document.querySelector('#pz-sound-toggle');
    toggle?.addEventListener('click', () => {
      const s = getStore().settings;
      const next = !(s.sfxEnabled && s.masterVolume > 0.01);
      updateSettings({ sfxEnabled: next, masterVolume: next && s.masterVolume <= 0.01 ? 0.75 : s.masterVolume });
      toggle.querySelector('strong').textContent = next ? 'On' : 'Off';
      onStatsChange?.();
    });
  }

  function handleWin(result = {}) {
    if (won || destroyed) return;
    won = true;
    stopTimer();
    const level = adapter.getLevel(levelNumber);
    const seconds = Math.max(1, elapsed);
    let isNewBest = false;

    if (!recorded) {
      recorded = true;
      markPuzzleCleared(id, total, levelNumber, adapter.showTimer ? elapsed : undefined);
      const rec = recordGameResult({
        game: id,
        subMode: String(level.difficulty || 'standard').toLowerCase(),
        score: result.score ?? 100,
        durationSec: seconds,
        meta: result.meta || null
      });
      isNewBest = rec.isNewBest && (result.score ?? 0) > 0;
      onStatsChange?.();
    }

    soundEngine.playPuzzle('win');
    renderChrome();

    const isLast = levelNumber >= total;
    const actions = [];
    if (!isLast) {
      actions.push({
        label: 'Next level',
        kind: 'primary',
        icon: icons.arrowNext,
        onClick: () => { modal = null; openLevel(levelNumber + 1); }
      });
    }
    actions.push({ label: 'Replay', kind: isLast ? 'primary' : 'ghost', icon: icons.restart, onClick: () => { modal = null; doRestart(); } });
    actions.push({ label: 'All levels', icon: icons.grid, onClick: () => { modal = null; renderSelect(); } });

    modal = openModal({
      title: isLast ? adapter.allClearTitle : adapter.winTitle,
      subtitle: result.subtitle || '',
      badge: isNewBest ? `New best · ${(result.score ?? 0).toLocaleString()} pts` : `+${(result.score ?? 0).toLocaleString()} pts`,
      accent,
      actions
    });
  }

  function handleLose(result = {}) {
    if (won || destroyed) return;
    stopTimer();
    soundEngine.playPuzzle('lose');
    modal = openModal({
      title: result.title || 'Out of lives',
      subtitle: result.subtitle || '',
      accent,
      actions: [
        { label: 'Try again', kind: 'primary', icon: icons.restart, onClick: () => { modal = null; doRestart(); } },
        { label: 'All levels', icon: icons.grid, onClick: () => { modal = null; renderSelect(); } }
      ]
    });
  }

  renderSelect();

  return () => {
    destroyed = true;
    destroySession();
    container.innerHTML = '';
  };
}
