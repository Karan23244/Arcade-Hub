import {
  getStore,
  updateSettings,
  recordGameResult,
  CLASSIC_DIFFICULTIES
} from '../state/storage.js';
import { icons } from '../ui/icons.js';
import { soundEngine } from '../audio/soundEngine.js';

const GRID_SIZE = 20;

const PALETTES = {
  olive: { bg: '#9bbc0f', grid: '#8bac0f', dim: '#86a70d', ink: '#0f380f' },
  mint: { bg: '#88d8b0', grid: '#72c49c', dim: '#6bb892', ink: '#0a2e22' },
  amber: { bg: '#e5b73b', grid: '#d4a428', dim: '#c99920', ink: '#362204' }
};

export function mountClassicSnake(container, navigate, onGlobalStatsChange) {
  const store = getStore();
  let difficulty = store.settings.classicDifficulty || 'medium';
  let backlight = store.settings.classicBacklight || 'olive';

  // Game state
  let snake = [];
  let dir = { x: 1, y: 0 };
  let dirQueue = [];
  let food = { x: 14, y: 10 };
  let bonusFood = null; // { x, y, expiresAt }
  let score = 0;
  let foodEaten = 0;
  let status = 'ready'; // ready | playing | paused | gameover
  let startTimeMs = 0;
  let pausedDurationMs = 0;
  let pauseStartedMs = 0;
  let lastTickMs = 0;
  let rafId = 0;
  let isNewHighScore = false;

  function getDiffBest(diffId = difficulty) {
    return getStore().stats.classic.byDifficulty[diffId]?.best || 0;
  }

  container.innerHTML = `
    <div class="classic-workspace">
      <div class="nokia-stage">
        <div class="nokia-handset">
          <div class="nokia-speaker" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
          <div class="nokia-brand-plate">SERPENT 3310</div>

          <div class="nokia-bezel">
            <div class="nokia-lcd-wrap backlight-${backlight}" id="nokia-lcd-wrap">
              <div class="nokia-lcd-hud">
                <span id="classic-hud-score">SC:0000</span>
                <span id="classic-hud-lvl">LV:${difficulty === 'easy' ? '1' : difficulty === 'medium' ? '2' : '3'}</span>
                <span id="classic-hud-hi">HI:${String(getDiffBest()).padStart(4, '0')}</span>
              </div>

              <div class="nokia-canvas-box">
                <canvas class="nokia-canvas" id="classic-canvas" width="400" height="400"></canvas>
                <div class="nokia-scanlines" aria-hidden="true"></div>

                <div class="nokia-overlay" id="classic-overlay">
                  <div class="nokia-overlay-box">
                    <div class="nokia-overlay-title" id="classic-overlay-title">CLASSIC SNAKE</div>
                    <div class="nokia-overlay-sub" id="classic-overlay-sub">
                      ${CLASSIC_DIFFICULTIES[difficulty].label.toUpperCase()} MODE &middot; +${CLASSIC_DIFFICULTIES[difficulty].points} PTS
                    </div>
                    <button class="nokia-lcd-btn" id="classic-start-btn">PRESS START</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="nokia-keypad">
            <div class="nokia-softkeys">
              <button class="nokia-key" id="classic-btn-pause" type="button">PAUSE</button>
              <button class="nokia-key nokia-key-primary" id="classic-btn-action" type="button">START</button>
              <button class="nokia-key" id="classic-btn-reset" type="button">RESET</button>
            </div>

            <div class="nokia-dpad" aria-label="Directional controls">
              <span></span>
              <button class="dpad-btn" data-dir="up" aria-label="Move Up" type="button">
                <span class="icon">${icons.arrowUp}</span>
              </button>
              <span></span>

              <button class="dpad-btn" data-dir="left" aria-label="Move Left" type="button">
                <span class="icon">${icons.arrowLeft}</span>
              </button>
              <button class="dpad-center" id="classic-dpad-ok" type="button">OK</button>
              <button class="dpad-btn" data-dir="right" aria-label="Move Right" type="button">
                <span class="icon">${icons.arrowRight}</span>
              </button>

              <span></span>
              <button class="dpad-btn" data-dir="down" aria-label="Move Down" type="button">
                <span class="icon">${icons.arrowDown}</span>
              </button>
              <span></span>
            </div>
          </div>
        </div>
      </div>

      <aside class="side-panel">
        <div>
          <h1 class="panel-header-title">Classic Snake</h1>
          <p class="panel-header-sub">
            Eat apples to grow. Every 5th apple spawns a bonus fruit for +50 pts.
          </p>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Difficulty</span>
          </div>
          <div class="option-stack" id="classic-diff-list"></div>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Screen Theme</span>
          </div>
          <div class="backlight-row" id="classic-backlight-row">
            <button class="backlight-chip ${backlight === 'olive' ? 'active' : ''}" data-bl="olive" type="button">
              <span class="swatch-dot" style="background:#9bbc0f"></span>Olive
            </button>
            <button class="backlight-chip ${backlight === 'mint' ? 'active' : ''}" data-bl="mint" type="button">
              <span class="swatch-dot" style="background:#88d8b0"></span>Mint
            </button>
            <button class="backlight-chip ${backlight === 'amber' ? 'active' : ''}" data-bl="amber" type="button">
              <span class="swatch-dot" style="background:#e5b73b"></span>Amber
            </button>
          </div>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Controls</span>
          </div>
          <div class="key-hints">
            <span><span class="kbd">Arrows</span> / <span class="kbd">WASD</span> Move</span>
            <span><span class="kbd">Space</span> Pause</span>
            <span><span class="kbd">R</span> Restart</span>
          </div>
        </div>
      </aside>
    </div>
  `;

  const canvas = container.querySelector('#classic-canvas');
  const ctx = canvas.getContext('2d');
  const lcdWrap = container.querySelector('#nokia-lcd-wrap');
  const hudScore = container.querySelector('#classic-hud-score');
  const hudLvl = container.querySelector('#classic-hud-lvl');
  const hudHi = container.querySelector('#classic-hud-hi');
  const overlay = container.querySelector('#classic-overlay');
  const overlayTitle = container.querySelector('#classic-overlay-title');
  const overlaySub = container.querySelector('#classic-overlay-sub');
  const startBtn = container.querySelector('#classic-start-btn');
  const actionBtn = container.querySelector('#classic-btn-action');
  const diffListEl = container.querySelector('#classic-diff-list');

  function renderDifficultyButtons() {
    const stats = getStore().stats.classic.byDifficulty;
    diffListEl.innerHTML = Object.values(CLASSIC_DIFFICULTIES)
      .map((d) => {
        const best = stats[d.id]?.best || 0;
        const active = d.id === difficulty ? 'active-classic' : '';
        return `
          <button class="choice-card ${active}" data-diff="${d.id}" type="button">
            <div class="choice-main">
              <span class="choice-title">${d.label}</span>
              <span class="choice-sub">${d.desc} (+${d.points} pts)</span>
            </div>
            <div class="choice-meta">
              HI ${best}
            </div>
          </button>
        `;
      })
      .join('');

    diffListEl.querySelectorAll('[data-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.diff;
        if (next === difficulty) return;
        soundEngine.playUiClick();
        difficulty = next;
        updateSettings({ classicDifficulty: next });
        resetGame('ready');
        renderDifficultyButtons();
      });
    });
  }

  function spawnFreeCell(excludeBonus = false) {
    const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
    if (!excludeBonus && bonusFood) occupied.add(`${bonusFood.x},${bonusFood.y}`);
    if (food) occupied.add(`${food.x},${food.y}`);
    const free = [];
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        if (!occupied.has(`${x},${y}`)) free.push({ x, y });
      }
    }
    if (free.length === 0) return null;
    return free[Math.floor(Math.random() * free.length)];
  }

  function syncHud() {
    const best = Math.max(getDiffBest(), score);
    hudScore.textContent = `SC:${String(score).padStart(4, '0')}`;
    hudHi.textContent = `HI:${String(best).padStart(4, '0')}`;
    hudLvl.textContent = `LV:${difficulty === 'easy' ? '1' : difficulty === 'medium' ? '2' : '3'}`;

    if (status === 'playing') {
      actionBtn.textContent = 'PAUSE';
    } else if (status === 'paused') {
      actionBtn.textContent = 'RESUME';
    } else if (status === 'gameover') {
      actionBtn.textContent = 'RETRY';
    } else {
      actionBtn.textContent = 'START';
    }
  }

  function showOverlay(title, sub, btnText) {
    overlayTitle.textContent = title;
    overlaySub.textContent = sub;
    startBtn.textContent = btnText;
    overlay.classList.remove('hidden');
  }

  function hideOverlay() {
    overlay.classList.add('hidden');
  }

  function resetGame(targetStatus = 'ready') {
    snake = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
      { x: 7, y: 10 }
    ];
    dir = { x: 1, y: 0 };
    dirQueue = [];
    bonusFood = null;
    score = 0;
    foodEaten = 0;
    isNewHighScore = false;
    food = { x: 15, y: 10 };
    status = targetStatus;
    pausedDurationMs = 0;
    startTimeMs = performance.now();
    lastTickMs = performance.now();
    syncHud();

    if (targetStatus === 'ready') {
      const cfg = CLASSIC_DIFFICULTIES[difficulty];
      showOverlay('CLASSIC SNAKE', `${cfg.label.toUpperCase()} MODE · +${cfg.points} PTS`, 'PRESS START');
    } else if (targetStatus === 'playing') {
      hideOverlay();
      soundEngine.playClassicStart();
    }
  }

  function startOrTogglePause() {
    if (status === 'ready' || status === 'gameover') {
      resetGame('playing');
      return;
    }
    if (status === 'playing') {
      status = 'paused';
      pauseStartedMs = performance.now();
      showOverlay('PAUSED', `SCORE ${score} · LENGTH ${snake.length}`, 'RESUME');
      syncHud();
      soundEngine.playUiClick();
    } else if (status === 'paused') {
      status = 'playing';
      pausedDurationMs += performance.now() - pauseStartedMs;
      lastTickMs = performance.now();
      hideOverlay();
      syncHud();
      soundEngine.playUiClick();
    }
  }

  function queueDirection(dx, dy) {
    if (status === 'ready') {
      resetGame('playing');
    }
    if (status !== 'playing') return;

    const lastDir = dirQueue.length > 0 ? dirQueue[dirQueue.length - 1] : dir;
    // Prevent 180 reversal or duplicate
    if ((dx === -lastDir.x && dy === -lastDir.y) || (dx === lastDir.x && dy === lastDir.y)) {
      return;
    }
    if (dirQueue.length < 2) {
      dirQueue.push({ x: dx, y: dy });
      soundEngine.playClassicTurn();
    }
  }

  function handleGameOver() {
    status = 'gameover';
    soundEngine.playClassicGameOver();
    const durationSec = Math.max(1, (performance.now() - startTimeMs - pausedDurationMs) / 1000);
    const result = recordGameResult({
      game: 'classic',
      subMode: difficulty,
      score,
      length: snake.length,
      foodEaten,
      durationSec
    });
    isNewHighScore = result.isNewBest && score > 0;
    renderDifficultyButtons();
    syncHud();
    if (onGlobalStatsChange) onGlobalStatsChange();

    showOverlay(
      isNewHighScore ? 'NEW HIGH SCORE!' : 'GAME OVER',
      `SCORE ${score} · BEST ${getDiffBest()} · LEN ${snake.length}`,
      'PLAY AGAIN'
    );
  }

  function stepGame(now) {
    if (dirQueue.length > 0) {
      dir = dirQueue.shift();
    }

    const head = snake[0];
    const next = { x: head.x + dir.x, y: head.y + dir.y };

    // Wall collision
    if (next.x < 0 || next.x >= GRID_SIZE || next.y < 0 || next.y >= GRID_SIZE) {
      handleGameOver();
      return;
    }

    const ateFood = next.x === food.x && next.y === food.y;
    const ateBonus = bonusFood && next.x === bonusFood.x && next.y === bonusFood.y;

    // Self collision (tail tip moves away unless growing)
    const checkLen = ateFood ? snake.length : snake.length - 1;
    for (let i = 0; i < checkLen; i++) {
      if (snake[i].x === next.x && snake[i].y === next.y) {
        handleGameOver();
        return;
      }
    }

    snake.unshift(next);

    if (ateFood) {
      const pts = CLASSIC_DIFFICULTIES[difficulty].points;
      score += pts;
      foodEaten += 1;
      soundEngine.playClassicEat();
      const nextFood = spawnFreeCell();
      if (!nextFood) {
        // Board filled victory!
        score += 500;
        handleGameOver();
        return;
      }
      food = nextFood;

      // Spawn Nokia Snake II style bonus fruit every 5 apples
      if (foodEaten % 5 === 0 && !bonusFood) {
        const bf = spawnFreeCell(true);
        if (bf) {
          bonusFood = { ...bf, expiresAt: now + 7000 };
        }
      }
      syncHud();
    } else {
      snake.pop();
    }

    if (ateBonus) {
      score += 50;
      foodEaten += 1;
      bonusFood = null;
      soundEngine.playClassicBonus();
      syncHud();
    }

    if (bonusFood && now >= bonusFood.expiresAt) {
      bonusFood = null;
    }
  }

  function drawBoard(now) {
    const pal = PALETTES[backlight] || PALETTES.olive;
    const w = canvas.width;
    const cell = w / GRID_SIZE;

    // LCD background
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, w);

    // Subtle unlit dot-matrix cells
    ctx.fillStyle = pal.grid;
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        ctx.fillRect(x * cell + 2, y * cell + 2, cell - 4, cell - 4);
      }
    }

    // Crisp classic pixel food (Nokia cross/diamond pattern)
    const fx = food.x * cell;
    const fy = food.y * cell;
    const blink = Math.floor(now / 260) % 2 === 0;
    ctx.fillStyle = pal.ink;
    const u = cell / 4;
    ctx.fillRect(fx + u, fy + 1, u * 2, cell - 2);
    ctx.fillRect(fx + 1, fy + u, cell - 2, u * 2);
    if (blink) {
      ctx.fillStyle = pal.bg;
      ctx.fillRect(fx + u * 1.45, fy + u * 1.45, u * 1.1, u * 1.1);
    }

    // Bonus Retro Fruit (flashing hollow square + core)
    if (bonusFood) {
      const timeLeft = Math.max(0, bonusFood.expiresAt - now);
      const flashFast = timeLeft < 2200 ? Math.floor(now / 90) % 2 === 0 : true;
      if (flashFast) {
        const bx = bonusFood.x * cell;
        const by = bonusFood.y * cell;
        ctx.fillStyle = pal.ink;
        ctx.fillRect(bx + 1, by + 1, cell - 2, cell - 2);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(bx + 4, by + 4, cell - 8, cell - 8);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(bx + 7, by + 7, cell - 14, cell - 14);
      }
    }

    // Draw Snake segments
    for (let i = snake.length - 1; i >= 0; i--) {
      const seg = snake[i];
      const sx = seg.x * cell;
      const sy = seg.y * cell;
      const isHead = i === 0;
      const isTail = i === snake.length - 1;

      ctx.fillStyle = pal.ink;
      if (isTail) {
        ctx.fillRect(sx + 4, sy + 4, cell - 8, cell - 8);
      } else if (isHead) {
        ctx.fillRect(sx + 1, sy + 1, cell - 2, cell - 2);
        // Pixel eyes facing direction
        ctx.fillStyle = pal.bg;
        const eyeSz = Math.max(2, Math.floor(cell * 0.18));
        if (dir.x === 1) {
          ctx.fillRect(sx + cell - 6, sy + 4, eyeSz, eyeSz);
          ctx.fillRect(sx + cell - 6, sy + cell - 4 - eyeSz, eyeSz, eyeSz);
        } else if (dir.x === -1) {
          ctx.fillRect(sx + 4, sy + 4, eyeSz, eyeSz);
          ctx.fillRect(sx + 4, sy + cell - 4 - eyeSz, eyeSz, eyeSz);
        } else if (dir.y === -1) {
          ctx.fillRect(sx + 4, sy + 4, eyeSz, eyeSz);
          ctx.fillRect(sx + cell - 4 - eyeSz, sy + 4, eyeSz, eyeSz);
        } else {
          ctx.fillRect(sx + 4, sy + cell - 6, eyeSz, eyeSz);
          ctx.fillRect(sx + cell - 4 - eyeSz, sy + cell - 6, eyeSz, eyeSz);
        }
      } else {
        // Connected retro block with tiny inner pattern
        ctx.fillRect(sx + 2, sy + 2, cell - 4, cell - 4);
        if (i % 2 === 0) {
          ctx.fillStyle = pal.bg;
          ctx.fillRect(sx + cell * 0.42, sy + cell * 0.42, cell * 0.16, cell * 0.16);
        }
      }
    }
  }

  function loop(now) {
    if (status === 'playing') {
      const tickMs = CLASSIC_DIFFICULTIES[difficulty].speedMs;
      if (now - lastTickMs >= tickMs) {
        lastTickMs = now;
        stepGame(now);
      }
    }
    drawBoard(now);
    rafId = requestAnimationFrame(loop);
  }

  // Event handlers
  function onKeyDown(e) {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault();
    }
    const key = e.key.toLowerCase();
    if (key === 'arrowup' || key === 'w') queueDirection(0, -1);
    else if (key === 'arrowdown' || key === 's') queueDirection(0, 1);
    else if (key === 'arrowleft' || key === 'a') queueDirection(-1, 0);
    else if (key === 'arrowright' || key === 'd') queueDirection(1, 0);
    else if (e.key === ' ') startOrTogglePause();
    else if (key === 'r') resetGame('playing');
  }

  // Touch swipe on LCD canvas
  let touchStartX = 0;
  let touchStartY = 0;
  function onTouchStart(e) {
    if (!e.touches.length) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }
  function onTouchEnd(e) {
    if (!e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.hypot(dx, dy) < 22) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      queueDirection(dx > 0 ? 1 : -1, 0);
    } else {
      queueDirection(0, dy > 0 ? 1 : -1);
    }
  }

  canvas.addEventListener('touchstart', onTouchStart, { passive: true });
  canvas.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('keydown', onKeyDown);

  startBtn.addEventListener('click', startOrTogglePause);
  actionBtn.addEventListener('click', startOrTogglePause);
  container.querySelector('#classic-dpad-ok').addEventListener('click', startOrTogglePause);
  container.querySelector('#classic-btn-pause').addEventListener('click', () => {
    if (status === 'playing' || status === 'paused') startOrTogglePause();
  });
  container.querySelector('#classic-btn-reset').addEventListener('click', () => {
    soundEngine.playUiClick();
    resetGame('ready');
  });

  container.querySelectorAll('[data-dir]').forEach((btn) => {
    const trigger = (ev) => {
      ev.preventDefault();
      const d = btn.dataset.dir;
      if (d === 'up') queueDirection(0, -1);
      else if (d === 'down') queueDirection(0, 1);
      else if (d === 'left') queueDirection(-1, 0);
      else if (d === 'right') queueDirection(1, 0);
    };
    btn.addEventListener('pointerdown', trigger);
  });

  container.querySelectorAll('[data-bl]').forEach((chip) => {
    chip.addEventListener('click', () => {
      backlight = chip.dataset.bl;
      updateSettings({ classicBacklight: backlight });
      lcdWrap.className = `nokia-lcd-wrap backlight-${backlight}`;
      container.querySelectorAll('[data-bl]').forEach((c) => c.classList.toggle('active', c === chip));
      soundEngine.playUiClick();
    });
  });

  renderDifficultyButtons();
  resetGame('ready');
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
    canvas.removeEventListener('touchstart', onTouchStart);
    canvas.removeEventListener('touchend', onTouchEnd);
  };
}

