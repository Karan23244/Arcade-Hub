import {
  getStore,
  getGameStats,
  getHighestScoreAcrossGames,
  getGamesPlayedCount,
  formatDuration
} from '../state/storage.js';
import { GAMES, getGameById, getGameCategories } from '../games/registry.js';
import { icons } from './icons.js';
import { soundEngine } from '../audio/soundEngine.js';
import { createArrowPreview, createQueensPreview, createTangoPreview, createZipPreview } from './puzzlePreviews.js';

export function mountHomeView(container, navigate) {
  const { stats } = getStore();
  const categories = getGameCategories();
  const gameIds = GAMES.map((g) => g.id);
  const lastGame = stats.lastPlayedGameId ? getGameById(stats.lastPlayedGameId) : null;
  const featuredGame = lastGame || GAMES[0];

  let activeCategory = 'All';
  let searchQuery = '';

  const highestScore = getHighestScoreAcrossGames(gameIds);
  const gamesExplored = getGamesPlayedCount(gameIds);

  container.innerHTML = `
    <section class="hub-hero">
      <div class="hub-intro">
        <div class="hub-eyebrow">
          <span class="hero-dot"></span>
          <span>${GAMES.length} ${GAMES.length === 1 ? 'Game' : 'Games'} Ready to Play</span>
        </div>
        <h1 class="hub-title">
          Your Instant <span class="grad-neon">Game Hub</span>
        </h1>
        <p class="hub-subtitle">
          Jump straight into classic favorites and glowing 3D originals — all in one place.
        </p>
        <div class="hub-hero-actions">
          ${
            featuredGame
              ? `
                <button class="btn btn-${featuredGame.accent}" id="hub-hero-primary" type="button">
                  <span class="icon icon-sm">${icons.play}</span>
                  <span>${lastGame ? `Continue ${lastGame.title}` : `Play ${featuredGame.title}`}</span>
                </button>
              `
              : ''
          }
          ${
            GAMES.length > 1
              ? `
                <button class="btn btn-ghost" id="hub-hero-random" type="button">
                  <span class="icon icon-sm">${icons.shuffle}</span>
                  <span>Surprise Me</span>
                </button>
              `
              : ''
          }
        </div>
      </div>
    </section>

    <section class="catalog-toolbar" aria-label="Filter games">
      <div class="filter-pills" id="hub-filter-pills">
        ${categories
          .map((cat) => {
            const count =
              cat === 'All'
                ? GAMES.length
                : GAMES.filter((g) => g.category === cat || g.tags?.includes(cat)).length;
            return `
              <button class="filter-pill ${cat === activeCategory ? 'active' : ''}" data-cat="${cat}" type="button">
                <span>${cat}</span>
                <span class="filter-pill-count">${count}</span>
              </button>
            `;
          })
          .join('')}
      </div>

      <label class="catalog-search">
        <span class="icon icon-sm catalog-search-icon">${icons.search}</span>
        <input
          type="search"
          id="hub-search-input"
          placeholder="Search games..."
          autocomplete="off"
          aria-label="Search games"
        />
      </label>
    </section>

    <section class="game-catalog-grid" id="hub-game-grid" aria-label="Game catalog"></section>

    <section class="player-ribbon" aria-label="Your quick stats">
      <div class="ribbon-metrics">
        <div class="ribbon-metric">
          <span class="ribbon-metric-label">Games Played</span>
          <span class="ribbon-metric-val">${stats.totalGames}</span>
        </div>
        <div class="ribbon-metric">
          <span class="ribbon-metric-label">Games Tried</span>
          <span class="ribbon-metric-val tone-violet">${gamesExplored} / ${GAMES.length}</span>
        </div>
        <div class="ribbon-metric">
          <span class="ribbon-metric-label">Top Score</span>
          <span class="ribbon-metric-val tone-classic">${highestScore.toLocaleString()}</span>
        </div>
        <div class="ribbon-metric">
          <span class="ribbon-metric-label">Time Played</span>
          <span class="ribbon-metric-val tone-neon">${formatDuration(stats.totalPlaySeconds)}</span>
        </div>
      </div>

      <button class="ribbon-link" id="hub-view-stats" type="button">
        <span>Full Stats</span>
        <span class="icon icon-sm">${icons.chevronRight}</span>
      </button>
    </section>
  `;

  function launchGame(gameId) {
    soundEngine.playUiClick();
    navigate(`game/${gameId}`);
  }

  const primaryHeroBtn = container.querySelector('#hub-hero-primary');
  if (primaryHeroBtn && featuredGame) {
    primaryHeroBtn.addEventListener('click', () => launchGame(featuredGame.id));
  }

  const randomBtn = container.querySelector('#hub-hero-random');
  if (randomBtn && GAMES.length > 0) {
    randomBtn.addEventListener('click', () => {
      const pick = GAMES[Math.floor(Math.random() * GAMES.length)];
      launchGame(pick.id);
    });
  }

  container.querySelector('#hub-view-stats').addEventListener('click', () => {
    soundEngine.playUiClick();
    navigate('stats');
  });

  const gridEl = container.querySelector('#hub-game-grid');
  const filterBar = container.querySelector('#hub-filter-pills');
  const searchInput = container.querySelector('#hub-search-input');

  // Active preview canvas animations for currently rendered cards
  let previewControllers = [];
  let rafId = 0;

  function teardownPreviews() {
    previewControllers = [];
  }

  function resizeAllPreviews() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const ctrl of previewControllers) {
      const rect = ctrl.canvas.getBoundingClientRect();
      ctrl.w = Math.max(1, Math.floor(rect.width));
      ctrl.h = Math.max(1, Math.floor(rect.height));
      ctrl.canvas.width = ctrl.w * dpr;
      ctrl.canvas.height = ctrl.h * dpr;
      ctrl.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function getFilteredGames() {
    const q = searchQuery.trim().toLowerCase();
    return GAMES.filter((g) => {
      const matchesCat =
        activeCategory === 'All' || g.category === activeCategory || g.tags?.includes(activeCategory);
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${g.title} ${g.category} ${(g.tags || []).join(' ')} ${g.description}`.toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderCatalog() {
    teardownPreviews();
    const list = getFilteredGames();
    const showComingSoon = activeCategory === 'All' && !searchQuery.trim();

    if (list.length === 0) {
      gridEl.innerHTML = `
        <div class="catalog-empty">
          <p>No games match "<strong>${escapeHtml(searchQuery)}</strong>".</p>
          <button class="btn btn-ghost btn-sm" id="clear-catalog-search" type="button">Show All Games</button>
        </div>
      `;
      gridEl.querySelector('#clear-catalog-search').addEventListener('click', () => {
        searchQuery = '';
        activeCategory = 'All';
        searchInput.value = '';
        syncFilterPills();
        renderCatalog();
      });
      return;
    }

    const cardsHtml = list
      .map((game) => {
        const gStats = getGameStats(game.id);
        const isClassic = game.previewType === 'classic-snake';
        return `
          <article
            class="portal-card portal-${game.accent}"
            data-launch-game="${game.id}"
            role="button"
            tabindex="0"
            aria-label="Play ${escapeHtml(game.title)}"
          >
            <div class="portal-preview portal-preview-${game.accent}">
              <span class="portal-preview-badge badge-${game.accent}">${escapeHtml(game.badge)}</span>
              <canvas data-preview-canvas="${game.id}"></canvas>
              ${isClassic ? '<div class="nokia-scanlines" aria-hidden="true"></div>' : ''}
            </div>

            <div class="portal-body">
              <div class="portal-header">
                <h2 class="portal-title">${escapeHtml(game.title)}</h2>
              </div>
              <p class="portal-desc">${escapeHtml(game.description)}</p>
              <div class="portal-tags">
                ${(game.highlights || [])
                  .map((item) => `<span class="portal-chip">${escapeHtml(item)}</span>`)
                  .join('')}
              </div>
            </div>

            <div class="portal-footer">
              <div class="portal-best">
                Best Score
                <strong class="tone-${game.accent}">${gStats.bestScore.toLocaleString()}</strong>
              </div>
              <button class="btn btn-${game.accent} btn-play-card" data-play-btn="${game.id}" type="button">
                <span class="icon icon-sm">${icons.play}</span>
                Play
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    const comingSoonHtml = showComingSoon
      ? `
        <article class="portal-card coming-soon-card" aria-label="More games coming soon">
          <div class="coming-soon-inner">
            <div class="coming-soon-icon">
              <span class="icon icon-lg">${icons.plus}</span>
            </div>
            <span class="pill-tag pill-violet">Coming Soon</span>
            <h2 class="coming-soon-title">More Games Dropping Soon</h2>
            <p class="coming-soon-desc">
              New arcade, puzzle, and 3D challenges are joining the hub one by one.
            </p>
          </div>
        </article>
      `
      : '';

    gridEl.innerHTML = cardsHtml + comingSoonHtml;

    // Bind card launch events
    gridEl.querySelectorAll('[data-launch-game]').forEach((card) => {
      const id = card.dataset.launchGame;
      card.addEventListener('click', () => launchGame(id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          launchGame(id);
        }
      });
    });

    gridEl.querySelectorAll('[data-play-btn]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        launchGame(btn.dataset.playBtn);
      });
    });

    // Attach animated preview renderers for each visible game card
    list.forEach((game) => {
      const canvas = gridEl.querySelector(`[data-preview-canvas="${game.id}"]`);
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const ctrl = {
        canvas,
        ctx,
        w: 1,
        h: 1,
        draw: createPreviewRenderer(game)
      };
      previewControllers.push(ctrl);
    });

    resizeAllPreviews();
  }

  function syncFilterPills() {
    filterBar.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cat === activeCategory);
    });
  }

  filterBar.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.cat;
      if (next === activeCategory) return;
      soundEngine.playUiClick();
      activeCategory = next;
      syncFilterPills();
      renderCatalog();
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });

  renderCatalog();
  window.addEventListener('resize', resizeAllPreviews);

  function animate(now) {
    for (const ctrl of previewControllers) {
      ctrl.draw(ctrl.ctx, ctrl.w, ctrl.h, now);
    }
    rafId = requestAnimationFrame(animate);
  }
  rafId = requestAnimationFrame(animate);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resizeAllPreviews);
    teardownPreviews();
  };
}

// --- Extensible Card Preview Renderers ---
function createPreviewRenderer(game) {
  if (game.previewType === 'classic-snake') {
    return createClassicSnakePreview();
  }
  if (game.previewType === 'snake-3d') {
    return createSnake3DPreview();
  }
  if (game.previewType === 'tennis') {
    return createTennisPreview();
  }
  if (game.previewType === 'queens') return createQueensPreview();
  if (game.previewType === 'tango') return createTangoPreview();
  if (game.previewType === 'zip') return createZipPreview();
  if (game.previewType === 'arrow-escape') return createArrowPreview();
  return createGenericArcadePreview(game.accentColor || '#00f5ff');
}

function createClassicSnakePreview() {
  const COLS = 18;
  const ROWS = 10;
  const demoLoop = [];
  for (let x = 2; x <= 14; x++) demoLoop.push({ x, y: 2 });
  for (let y = 3; y <= 7; y++) demoLoop.push({ x: 14, y });
  for (let x = 13; x >= 8; x--) demoLoop.push({ x, y: 7 });
  for (let y = 6; y >= 5; y--) demoLoop.push({ x: 8, y });
  for (let x = 7; x >= 2; x--) demoLoop.push({ x, y: 5 });
  for (let y = 4; y >= 3; y--) demoLoop.push({ x: 2, y });

  const demoFoodIdx = 15;
  const demoLen = 9;
  let stepIdx = 0;
  let lastStep = 0;

  return (ctx, w, h, now) => {
    if (now - lastStep > 140) {
      lastStep = now;
      stepIdx = (stepIdx + 1) % demoLoop.length;
    }

    ctx.fillStyle = '#9bbc0f';
    ctx.fillRect(0, 0, w, h);

    const cell = Math.floor(Math.min(w / COLS, h / ROWS));
    const offsetX = Math.floor((w - cell * COLS) / 2);
    const offsetY = Math.floor((h - cell * ROWS) / 2);

    ctx.fillStyle = '#8bac0f';
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        ctx.fillRect(offsetX + x * cell + 2, offsetY + y * cell + 2, cell - 4, cell - 4);
      }
    }

    const foodPos = demoLoop[(stepIdx + demoFoodIdx) % demoLoop.length];
    const fx = offsetX + foodPos.x * cell;
    const fy = offsetY + foodPos.y * cell;
    const u = cell / 4;
    ctx.fillStyle = '#0f380f';
    ctx.fillRect(fx + u, fy + 1, u * 2, cell - 2);
    ctx.fillRect(fx + 1, fy + u, cell - 2, u * 2);
    if (Math.floor(now / 260) % 2 === 0) {
      ctx.fillStyle = '#9bbc0f';
      ctx.fillRect(fx + u * 1.45, fy + u * 1.45, u * 1.1, u * 1.1);
    }

    for (let i = demoLen - 1; i >= 0; i--) {
      const pos = demoLoop[(stepIdx - i + demoLoop.length) % demoLoop.length];
      const sx = offsetX + pos.x * cell;
      const sy = offsetY + pos.y * cell;
      ctx.fillStyle = '#0f380f';
      if (i === demoLen - 1) {
        ctx.fillRect(sx + 4, sy + 4, cell - 8, cell - 8);
      } else if (i === 0) {
        ctx.fillRect(sx + 1, sy + 1, cell - 2, cell - 2);
        ctx.fillStyle = '#9bbc0f';
        ctx.fillRect(sx + cell * 0.3, sy + cell * 0.3, Math.max(2, cell * 0.16), Math.max(2, cell * 0.16));
      } else {
        ctx.fillRect(sx + 2, sy + 2, cell - 4, cell - 4);
        if (i % 2 === 0) {
          ctx.fillStyle = '#9bbc0f';
          ctx.fillRect(sx + cell * 0.42, sy + cell * 0.42, cell * 0.16, cell * 0.16);
        }
      }
    }
  };
}

function createSnake3DPreview() {
  const sparks = Array.from({ length: 22 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.0005,
    vy: -0.0004 - Math.random() * 0.0008,
    r: 1.2 + Math.random() * 2,
    phase: Math.random() * Math.PI * 2
  }));

  return (ctx, w, h, now) => {
    const t = now * 0.001;
    ctx.clearRect(0, 0, w, h);

    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#070b1a');
    bgGrad.addColorStop(0.55, '#0b1430');
    bgGrad.addColorStop(1, '#120d2a');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const horizon = h * 0.34;
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 245, 255, 0.22)';
    ctx.lineWidth = 1;

    const hLines = 9;
    const scroll = (t * 0.45) % 1;
    for (let i = 0; i < hLines; i++) {
      const p = (i + scroll) / hLines;
      const y = horizon + Math.pow(p, 1.85) * (h - horizon);
      ctx.globalAlpha = 0.12 + p * 0.45;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const vpX = w * 0.5;
    ctx.globalAlpha = 0.28;
    for (let i = -7; i <= 7; i++) {
      ctx.beginPath();
      ctx.moveTo(vpX + i * 16, horizon);
      ctx.lineTo(vpX + i * (w * 0.17), h + 10);
      ctx.stroke();
    }
    ctx.restore();

    const glow = ctx.createRadialGradient(w * 0.5, horizon + 18, 6, w * 0.5, horizon + 18, w * 0.48);
    glow.addColorStop(0, 'rgba(0, 245, 255, 0.24)');
    glow.addColorStop(0.5, 'rgba(168, 85, 247, 0.12)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    for (const s of sparks) {
      s.x += s.vx;
      s.y += s.vy;
      if (s.y < 0) {
        s.y = 1;
        s.x = Math.random();
      }
      if (s.x < 0) s.x = 1;
      if (s.x > 1) s.x = 0;
      const alpha = 0.3 + 0.55 * Math.sin(t * 2.5 + s.phase);
      ctx.fillStyle = `rgba(103, 232, 249, ${alpha})`;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const segCount = 10;
    const baseY = h * 0.62;
    for (let i = segCount - 1; i >= 0; i--) {
      const phase = t * 2.2 - i * 0.32;
      const x = w * 0.52 - i * (w * 0.042) + Math.sin(t * 0.9) * 14;
      const y = baseY + Math.sin(phase) * 18;
      const scale = 1 - (i / segCount) * 0.42;
      const sz = Math.max(11, Math.min(23, w * 0.052)) * scale;

      ctx.save();
      ctx.fillStyle = 'rgba(0, 245, 255, 0.16)';
      ctx.beginPath();
      ctx.ellipse(x, y + sz * 0.92, sz * 0.55, sz * 0.2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowColor = i === 0 ? '#00f5ff' : '#38bdf8';
      ctx.shadowBlur = i === 0 ? 20 : 12;
      const grad = ctx.createLinearGradient(x - sz / 2, y - sz / 2, x + sz / 2, y + sz / 2);
      if (i === 0) {
        grad.addColorStop(0, '#e0f2fe');
        grad.addColorStop(0.5, '#00f5ff');
        grad.addColorStop(1, '#2563eb');
      } else {
        grad.addColorStop(0, '#38bdf8');
        grad.addColorStop(1, '#6366f1');
      }
      ctx.fillStyle = grad;
      roundRect(ctx, x - sz / 2, y - sz / 2, sz, sz, Math.max(4, sz * 0.26));
      ctx.fill();

      if (i === 0) {
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(x + sz * 0.18, y - sz * 0.14, sz * 0.1, 0, Math.PI * 2);
        ctx.arc(x + sz * 0.18, y + sz * 0.14, sz * 0.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    const orbX = w * 0.74;
    const orbY = baseY - 6 + Math.sin(t * 3.4) * 8;
    const orbR = 10 + Math.sin(t * 4) * 1.4;

    ctx.save();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(orbX, orbY + 11, orbR * 1.6, orbR * 0.45, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.shadowColor = '#fbbf24';
    ctx.shadowBlur = 24;
    const orbGrad = ctx.createRadialGradient(orbX - 3, orbY - 3, 1, orbX, orbY, orbR);
    orbGrad.addColorStop(0, '#ffffff');
    orbGrad.addColorStop(0.45, '#fde047');
    orbGrad.addColorStop(1, '#f97316');
    ctx.fillStyle = orbGrad;
    ctx.beginPath();
    ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
}

function createTennisPreview() {
  return (ctx, w, h, now) => {
    const t = now * 0.001;

    // Stadium night sky & outer apron
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#071022');
    bg.addColorStop(0.28, '#13274a');
    bg.addColorStop(1, '#1a3562');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle grandstand bokeh lights
    for (let i = 0; i < 24; i++) {
      ctx.fillStyle = i % 3 === 0 ? 'rgba(56,189,248,0.22)' : 'rgba(255,255,255,0.14)';
      ctx.beginPath();
      ctx.arc((i + 0.5) * (w / 24), h * 0.1 + Math.sin(i * 2.1) * 7, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Broadcast perspective court trapezoid
    const topY = h * 0.28;
    const botY = h * 0.92;
    const topHalf = w * 0.27;
    const botHalf = w * 0.44;
    const cx = w * 0.5;

    ctx.fillStyle = '#1d4ed8';
    ctx.beginPath();
    ctx.moveTo(cx - topHalf, topY);
    ctx.lineTo(cx + topHalf, topY);
    ctx.lineTo(cx + botHalf, botY);
    ctx.lineTo(cx - botHalf, botY);
    ctx.closePath();
    ctx.fill();

    // Crisp perspective court lines
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.9)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    const netY = h * 0.54;
    const netHalf = topHalf + (botHalf - topHalf) * ((netY - topY) / (botY - topY));

    // Singles sidelines & center line
    ctx.beginPath();
    ctx.moveTo(cx - topHalf * 0.78, topY);
    ctx.lineTo(cx - botHalf * 0.78, botY);
    ctx.moveTo(cx + topHalf * 0.78, topY);
    ctx.lineTo(cx + botHalf * 0.78, botY);
    ctx.moveTo(cx, topY + (botY - topY) * 0.22);
    ctx.lineTo(cx, topY + (botY - topY) * 0.74);
    ctx.stroke();

    // Far CPU human silhouette
    const botX = cx + Math.sin(t * 1.9 + 0.4) * topHalf * 0.45;
    drawMiniPlayer(ctx, botX, topY + 2, 0.62, '#e11d48', '#fda4af');

    // 3D Net
    ctx.fillStyle = 'rgba(10, 16, 28, 0.35)';
    ctx.fillRect(cx - netHalf - 6, netY - 12, (netHalf + 6) * 2, 12);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - netHalf - 6, netY - 12);
    ctx.lineTo(cx + netHalf + 6, netY - 12);
    ctx.stroke();

    // Rallying tennis ball with realistic parabolic arc
    const cycle = (t * 0.92) % 2;
    const towardPlayer = cycle < 1;
    const p = towardPlayer ? cycle : 2 - cycle;
    const by = topY + 6 + p * (botY - topY - 18);
    const bx = cx + Math.sin(t * 1.9) * (topHalf * 0.45 + p * 22);
    const arcZ = Math.sin(p * Math.PI) * 32;

    // Near player silhouette
    const playerX = cx + Math.sin(t * 1.9 - 0.35) * botHalf * 0.38;
    drawMiniPlayer(ctx, playerX, botY - 2, 1.0, '#0284c7', '#38bdf8');

    // Ball shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(bx, by + 3, 5 + p * 2, 2.5 + p, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ball body
    ctx.save();
    ctx.shadowColor = '#bef264';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#d9f99d';
    ctx.beginPath();
    ctx.arc(bx, by - arcZ, 3.6 + p * 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
}

function drawMiniPlayer(ctx, x, y, sc, shirt, racketCol) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc, sc);
  ctx.fillStyle = 'rgba(0,0,0,0.34)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 10, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs
  ctx.strokeStyle = '#e5b894';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-3.5, -14);
  ctx.lineTo(-4.5, -1);
  ctx.moveTo(3.5, -14);
  ctx.lineTo(4.5, -1);
  ctx.stroke();
  // Torso
  ctx.fillStyle = shirt;
  ctx.fillRect(-6, -28, 12, 14);
  // Head
  ctx.fillStyle = '#f1c29b';
  ctx.beginPath();
  ctx.arc(0, -33, 4.8, 0, Math.PI * 2);
  ctx.fill();
  // Racket
  ctx.strokeStyle = racketCol;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(6, -24);
  ctx.lineTo(15, -31);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(18, -34, 4.5, 3, -0.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function createGenericArcadePreview(accentColor) {
  const dots = Array.from({ length: 18 }, (_, i) => ({
    angle: (i / 18) * Math.PI * 2,
    radius: 0.18 + (i % 4) * 0.09,
    speed: 0.4 + (i % 3) * 0.25,
    size: 2.5 + (i % 3) * 1.4
  }));

  return (ctx, w, h, now) => {
    const t = now * 0.001;
    ctx.fillStyle = '#080d1c';
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.5;
    const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(w, h) * 0.55);
    glow.addColorStop(0, `${accentColor}38`);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.strokeStyle = `${accentColor}26`;
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.fillStyle = accentColor;
    ctx.shadowColor = accentColor;
    ctx.shadowBlur = 14;
    for (const d of dots) {
      const a = d.angle + t * d.speed;
      const px = cx + Math.cos(a) * w * d.radius;
      const py = cy + Math.sin(a) * h * d.radius;
      ctx.beginPath();
      ctx.arc(px, py, d.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}
