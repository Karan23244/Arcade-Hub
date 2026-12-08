import {
  getStore,
  getGameStats,
  updateSettings,
  recordGameResult
} from '../state/storage.js';
import { icons } from '../ui/icons.js';
import { soundEngine } from '../audio/soundEngine.js';
import {
  TennisRoomSession,
  generateRoomCode,
  normalizeRoomCode,
  getRoomCodeFromLocation,
  buildInviteUrl
} from '../net/tennisMultiplayer.js';

export const TENNIS_MODES = {
  tiebreak: {
    id: 'tiebreak',
    label: 'Tiebreak 5',
    badge: 'FIRST TO 5',
    shortDesc: 'Fast stadium tiebreak. First to 5 points (win by 2) takes the match.'
  },
  proset: {
    id: 'proset',
    label: 'Pro Set',
    badge: '15 · 30 · 40',
    shortDesc: 'Official tennis scoring with Deuce & Advantage. First to 2 games wins the set.'
  },
  rally: {
    id: 'rally',
    label: 'Rally Rush',
    badge: 'SOLO ENDLESS',
    shortDesc: 'Keep the rally alive across 3 balls. Longer streaks and smashes multiply your score.'
  }
};

const DIFFICULTIES = {
  rookie: {
    id: 'rookie',
    label: 'Rookie',
    botSpeed: 4.9,
    errorMargin: 0.72,
    shotPace: 0.96,
    powerChance: 0.14
  },
  pro: {
    id: 'pro',
    label: 'Pro',
    botSpeed: 6.4,
    errorMargin: 0.42,
    shotPace: 1.08,
    powerChance: 0.28
  },
  champion: {
    id: 'champion',
    label: 'Champion',
    botSpeed: 7.9,
    errorMargin: 0.2,
    shotPace: 1.2,
    powerChance: 0.44
  }
};

const SURFACES = {
  hard: {
    id: 'hard',
    label: 'Hard',
    swatch: '#2563eb',
    stadiumTop: '#0b152b',
    apronTop: '#162c54',
    apronBottom: '#1c3766',
    courtA: '#1d4ed8',
    courtB: '#1b47c4',
    wall: '#0f2247',
    wallAccent: '#38bdf8',
    line: 'rgba(248, 250, 252, 0.95)',
    dust: 'rgba(191, 219, 254, 0.75)',
    bounceRestitution: 0.74
  },
  clay: {
    id: 'clay',
    label: 'Clay',
    swatch: '#c2592b',
    stadiumTop: '#1c0f0a',
    apronTop: '#612814',
    apronBottom: '#783219',
    courtA: '#bf4e22',
    courtB: '#b3461d',
    wall: '#4a1d0d',
    wallAccent: '#fb923c',
    line: 'rgba(255, 247, 237, 0.95)',
    dust: 'rgba(253, 186, 116, 0.85)',
    bounceRestitution: 0.78
  },
  grass: {
    id: 'grass',
    label: 'Grass',
    swatch: '#15803d',
    stadiumTop: '#071a11',
    apronTop: '#0d3b23',
    apronBottom: '#11472a',
    courtA: '#166534',
    courtB: '#14582e',
    wall: '#092b19',
    wallAccent: '#4ade80',
    line: 'rgba(240, 253, 244, 0.95)',
    dust: 'rgba(187, 247, 208, 0.72)',
    bounceRestitution: 0.68
  }
};

// Real Tennis World Dimensions
const WORLD = {
  halfW: 5.5,
  singlesHalfW: 4.2,
  halfL: 12.0,
  serviceL: 6.4,
  netH: 1.05,
  apronW: 9.2,
  apronFar: -16.8,
  apronNear: 16.5,
  gravity: 16.8
};

const W = 880;
const H = 620;

// 3D Broadcast Camera Projection
const CAM = {
  y: 30.5,
  z: 15.2,
  focal: 1020,
  centerY: 278,
  pitchCos: Math.cos(0.46),
  pitchSin: Math.sin(0.46)
};

function project(wx, wy, wz = 0) {
  const dy = CAM.y - wy;
  const dz = wz - CAM.z;
  const camZ = dy * CAM.pitchCos - dz * CAM.pitchSin;
  const camY = dy * CAM.pitchSin + dz * CAM.pitchCos;
  const safeZ = Math.max(2.0, camZ);
  const scale = CAM.focal / safeZ;
  return {
    x: W * 0.5 + wx * scale,
    y: CAM.centerY - camY * scale,
    scale,
    depth: safeZ
  };
}

function screenToCourt(sx, sy) {
  let lo = -16;
  let hi = 16;
  for (let i = 0; i < 16; i++) {
    const mid = (lo + hi) * 0.5;
    const p = project(0, mid, 0);
    if (p.y < sy) lo = mid;
    else hi = mid;
  }
  const wy = (lo + hi) * 0.5;
  const ref = project(0, wy, 0);
  const wx = (sx - W * 0.5) / Math.max(1, ref.scale);
  return { x: wx, y: wy };
}

const TENNIS_POINTS = ['0', '15', '30', '40'];

export function mountTennisGame(container, _navigate, onGlobalStatsChange) {
  const store = getStore();
  let mode = store.settings.tennisMode || 'tiebreak';
  let difficulty = store.settings.tennisDifficulty || 'pro';
  let surface = store.settings.tennisSurface || 'hard';

  if (!TENNIS_MODES[mode]) mode = 'tiebreak';
  if (!DIFFICULTIES[difficulty]) difficulty = 'pro';
  if (!SURFACES[surface]) surface = 'hard';

  function getLocalPlayerName() {
    const raw = (getStore().settings.callsign || '').trim();
    return raw && raw !== 'Guest Pilot' ? raw.slice(0, 14) : 'YOU';
  }

  function getModeBest(m = mode) {
    return getGameStats('tennis').byMode?.[m]?.best || 0;
  }

  // Multiplayer state
  let playType = 'cpu'; // 'cpu' | 'online'
  let mpRole = null; // 'host' | 'guest' | null
  let mpStatus = 'idle'; // 'idle' | 'waiting' | 'connecting' | 'connected' | 'error'
  let mpRoomCode = '';
  let mpOpponentName = 'FRIEND';
  let mpStatusMsg = '';
  let mpSession = null;
  let netSendAcc = 0;

  const remoteGuestInput = { x: 0, y: -12, vx: 0, vy: 0, active: false };
  const remoteHostTarget = { x: 0, y: -12, vx: 0, vy: 0, active: false };

  function isOnlineHost() {
    return playType === 'online' && mpRole === 'host' && mpStatus === 'connected';
  }
  function isOnlineGuest() {
    return playType === 'online' && mpRole === 'guest' && mpStatus === 'connected';
  }
  function isOnlineMatch() {
    return isOnlineHost() || isOnlineGuest();
  }

  container.innerHTML = `
    <div class="tennis-workspace">
      <div class="tennis-stage-shell">
        <div class="tennis-canvas-wrap" id="tennis-canvas-wrap">
          <canvas id="tennis-canvas" width="${W}" height="${H}"></canvas>

          <!-- Broadcast TV Scorebug (Top Left) -->
          <div class="tv-scorebug" aria-label="Match scoreboard">
            <div class="tv-bug-row tv-row-player">
              <span class="tv-serve-dot" id="tn-serve-player"></span>
              <span class="tv-color-bar bar-player"></span>
              <span class="tv-player-name" id="tn-player-label">${escapeHtml(getLocalPlayerName().toUpperCase())}</span>
              <span class="tv-games-col" id="tn-player-games" style="display:none;">0</span>
              <span class="tv-pts-col" id="tn-player-score">0</span>
            </div>
            <div class="tv-bug-row tv-row-bot">
              <span class="tv-serve-dot" id="tn-serve-bot"></span>
              <span class="tv-color-bar bar-bot"></span>
              <span class="tv-player-name" id="tn-bot-label">PRO CPU</span>
              <span class="tv-games-col" id="tn-bot-games" style="display:none;">0</span>
              <span class="tv-pts-col" id="tn-bot-score">0</span>
            </div>
          </div>

          <!-- Broadcast Telemetry Pill (Top Right) -->
          <div class="tv-telemetry">
            <div class="tv-tel-pill" id="tn-radar-pill">
              <span class="tv-tel-label">SPEED</span>
              <span class="tv-tel-val" id="tn-speed-val">-- MPH</span>
            </div>
            <div class="tv-tel-pill">
              <span class="tv-tel-label" id="tn-center-label">RALLY</span>
              <span class="tv-tel-val gold" id="tn-rally-val">0</span>
            </div>
            <div class="tv-tel-pill">
              <span class="tv-tel-label">SCORE</span>
              <span class="tv-tel-val emerald" id="tn-pts-total">0</span>
            </div>
          </div>

          <div class="tennis-callout" id="tn-callout"></div>

          <div class="tennis-overlay" id="tn-overlay">
            <div class="tennis-overlay-card">
              <span class="pill-tag pill-emerald" id="tn-ov-badge">${TENNIS_MODES[mode].badge}</span>
              <h2 class="tennis-overlay-title" id="tn-ov-title">${TENNIS_MODES[mode].label.toUpperCase()}</h2>
              <p class="tennis-overlay-sub" id="tn-ov-sub">${TENNIS_MODES[mode].shortDesc}</p>

              <!-- Invite URL box inside overlay when host is waiting -->
              <div class="ov-invite-box" id="tn-ov-invite" style="display:none;">
                <div class="ov-invite-url" id="tn-ov-invite-url"></div>
                <button class="btn btn-emerald btn-sm" id="tn-ov-copy-btn" type="button" style="width:100%;">
                  <span class="icon icon-sm">${icons.copy}</span>
                  <span>Copy Invite Link</span>
                </button>
              </div>

              <div class="tennis-overlay-stats" id="tn-ov-stats" style="display:none;">
                <div class="overlay3d-stat"><span>Score</span><strong id="tn-stat-score" style="color:#6ee7b7;">0</strong></div>
                <div class="overlay3d-stat"><span>Best Rally</span><strong id="tn-stat-rally" style="color:#fde047;">0</strong></div>
                <div class="overlay3d-stat"><span>Top Speed</span><strong id="tn-stat-speed" style="color:#67e8f9;">0 MPH</strong></div>
              </div>

              <div class="ov-action-row" id="tn-ov-actions">
                <button class="btn btn-emerald" id="tn-start-btn" type="button">
                  <span class="icon icon-sm">${icons.play}</span>
                  <span id="tn-start-text">Start Match</span>
                </button>
                <button class="btn btn-ghost" id="tn-ov-invite-trigger" type="button">
                  <span class="icon icon-sm">${icons.users}</span>
                  <span>Invite Friend</span>
                </button>
              </div>

              <p class="tennis-overlay-hint">
                Move with Arrows / WASD or Mouse / Touch &middot; Space or Click to Serve &amp; Smash
              </p>
            </div>
          </div>
        </div>
      </div>

      <aside class="side-panel">
        <div>
          <h1 class="panel-header-title">Ace Tennis</h1>
          <div class="mp-seg-toggle" role="tablist" aria-label="Play mode">
            <button class="mp-seg-btn active" id="tn-tab-cpu" type="button">vs CPU</button>
            <button class="mp-seg-btn" id="tn-tab-online" type="button">
              <span class="icon icon-sm">${icons.users}</span>
              <span>Online 1v1</span>
            </button>
          </div>
        </div>

        <!-- Online 1v1 Lobby Panel -->
        <div class="mp-lobby-card" id="tn-mp-panel" style="display:none;"></div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Match Mode</span>
          </div>
          <div class="option-stack" id="tn-mode-list"></div>
        </div>

        <div id="tn-diff-section">
          <div class="panel-section-head">
            <span class="panel-section-title">Opponent</span>
          </div>
          <div class="backlight-row" id="tn-diff-row">
            ${Object.values(DIFFICULTIES)
              .map(
                (d) => `
                <button class="backlight-chip ${d.id === difficulty ? 'active-emerald' : ''}" data-tn-diff="${d.id}" type="button">
                  ${d.label}
                </button>
              `
              )
              .join('')}
          </div>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Court Surface</span>
          </div>
          <div class="backlight-row" id="tn-surface-row">
            ${Object.values(SURFACES)
              .map(
                (s) => `
                <button class="backlight-chip ${s.id === surface ? 'active-emerald' : ''}" data-tn-surface="${s.id}" type="button">
                  <span class="swatch-dot" style="background:${s.swatch}"></span>${s.label}
                </button>
              `
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex;gap:8px;">
          <button class="btn btn-ghost btn-sm" id="tn-btn-pause" type="button" style="flex:1;">
            <span class="icon icon-sm" id="tn-pause-icon">${icons.pause}</span>
            <span id="tn-pause-label">Pause</span>
          </button>
          <button class="btn btn-ghost btn-sm" id="tn-btn-restart" type="button" style="flex:1;">
            <span class="icon icon-sm">${icons.restart}</span>
            <span>Restart</span>
          </button>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Controls</span>
          </div>
          <div class="key-hints">
            <span><span class="kbd">WASD</span> / <span class="kbd">Arrows</span> Move</span>
            <span><span class="kbd">Space</span> / <span class="kbd">Click</span> Serve &amp; Smash</span>
            <span><span class="kbd">P</span> Pause</span>
          </div>
        </div>
      </aside>
    </div>
  `;

  // DOM refs
  const canvas = container.querySelector('#tennis-canvas');
  const ctx = canvas.getContext('2d');
  const playerLabelEl = container.querySelector('#tn-player-label');
  const playerScoreEl = container.querySelector('#tn-player-score');
  const botScoreEl = container.querySelector('#tn-bot-score');
  const playerGamesEl = container.querySelector('#tn-player-games');
  const botGamesEl = container.querySelector('#tn-bot-games');
  const servePlayerDot = container.querySelector('#tn-serve-player');
  const serveBotDot = container.querySelector('#tn-serve-bot');
  const botLabelEl = container.querySelector('#tn-bot-label');
  const centerLabelEl = container.querySelector('#tn-center-label');
  const rallyValEl = container.querySelector('#tn-rally-val');
  const speedValEl = container.querySelector('#tn-speed-val');
  const ptsTotalEl = container.querySelector('#tn-pts-total');
  const calloutEl = container.querySelector('#tn-callout');
  const overlayEl = container.querySelector('#tn-overlay');
  const ovBadgeEl = container.querySelector('#tn-ov-badge');
  const ovTitleEl = container.querySelector('#tn-ov-title');
  const ovSubEl = container.querySelector('#tn-ov-sub');
  const ovInviteEl = container.querySelector('#tn-ov-invite');
  const ovInviteUrlEl = container.querySelector('#tn-ov-invite-url');
  const ovCopyBtn = container.querySelector('#tn-ov-copy-btn');
  const ovStatsEl = container.querySelector('#tn-ov-stats');
  const ovActionsEl = container.querySelector('#tn-ov-actions');
  const ovInviteTrigger = container.querySelector('#tn-ov-invite-trigger');
  const statScoreEl = container.querySelector('#tn-stat-score');
  const statRallyEl = container.querySelector('#tn-stat-rally');
  const statSpeedEl = container.querySelector('#tn-stat-speed');
  const startBtn = container.querySelector('#tn-start-btn');
  const startTextEl = container.querySelector('#tn-start-text');
  const pauseBtn = container.querySelector('#tn-btn-pause');
  const pauseIconEl = container.querySelector('#tn-pause-icon');
  const pauseLabelEl = container.querySelector('#tn-pause-label');
  const restartBtn = container.querySelector('#tn-btn-restart');
  const modeListEl = container.querySelector('#tn-mode-list');
  const diffSectionEl = container.querySelector('#tn-diff-section');
  const tabCpuBtn = container.querySelector('#tn-tab-cpu');
  const tabOnlineBtn = container.querySelector('#tn-tab-online');
  const mpPanelEl = container.querySelector('#tn-mp-panel');

  // HiDPI canvas setup
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Pre-generate subtle stadium crowd
  const crowdDots = [];
  for (let row = 0; row < 5; row++) {
    const y = 12 + row * 15;
    const count = 56;
    for (let i = 0; i < count; i++) {
      const seed = (row * 97 + i * 31) % 100;
      const palette = ['#38bdf8', '#f43f5e', '#fbbf24', '#e2e8f0', '#a855f7', '#34d399', '#94a3b8'];
      crowdDots.push({
        x: (i + 0.5) * (W / count) + ((seed % 7) - 3),
        y: y + ((seed % 5) - 2),
        r: 3.0 + row * 0.4,
        color: palette[seed % palette.length],
        phase: seed * 0.13
      });
    }
  }

  // Input state
  const keys = new Set();
  let pointerTarget = null;

  // Game State
  let status = 'ready'; // ready | serving | serve_toss | playing | point_pause | paused | gameover
  let statusBeforePause = 'playing';
  let server = 'player';
  let serveDelay = 0;
  let tossTimer = 0;
  let tossPendingPower = false;
  let tossPendingAim = 0;
  let pointPauseTimer = 0;
  let matchStartMs = 0;
  let pausedTotalMs = 0;
  let pauseStartMs = 0;

  let playerPts = 0;
  let botPts = 0;
  let playerGames = 0;
  let botGames = 0;
  let rallyLives = 3;

  let arcadeScore = 0;
  let guestArcadeScore = 0;
  let currentRally = 0;
  let bestRally = 0;
  let powerSmashes = 0;
  let topSpeedMph = 0;
  let lastSpeedMph = 0;
  let shakeMag = 0;
  let netRipple = 0;
  let calloutTimer = null;

  const player = {
    x: 1.4,
    y: 12.2,
    vx: 0,
    vy: 0,
    stride: 0,
    swingTimer: 0,
    swingDuration: 0.34,
    swingType: 'forehand',
    powerWindow: 0,
    hitCooldown: 0,
    facing: 1
  };

  const bot = {
    x: -1.4,
    y: -12.0,
    vx: 0,
    vy: 0,
    stride: 0,
    swingTimer: 0,
    swingDuration: 0.34,
    swingType: 'forehand',
    powerWindow: 0,
    hitCooldown: 0,
    facing: 1
  };

  const ball = {
    x: 1.2,
    y: 11.6,
    z: 1.0,
    vx: 0,
    vy: 0,
    vz: 0,
    spin: 0,
    lastHitBy: 'player',
    bouncesOnSide: 0,
    side: 'player',
    isPower: false,
    predictedLanding: null,
    trail: []
  };

  const effects = [];

  function copyToClipboard(text, btnEl) {
    const done = () => {
      if (!btnEl) return;
      const prev = btnEl.innerHTML;
      btnEl.innerHTML = `<span class="icon icon-sm">${icons.check}</span><span>Copied Link!</span>`;
      setTimeout(() => {
        btnEl.innerHTML = prev;
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {
      // ignore
    }
    document.body.removeChild(ta);
    onDone();
  }

  function showCallout(text, accent = '#10b981') {
    calloutEl.textContent = text;
    calloutEl.style.borderColor = accent;
    calloutEl.classList.add('show');
    clearTimeout(calloutTimer);
    calloutTimer = setTimeout(() => calloutEl.classList.remove('show'), 1250);
  }

  function spawnBounceEffect(wx, wy) {
    const pal = SURFACES[surface];
    effects.push({
      type: 'ring',
      x: wx,
      y: wy,
      z: 0.02,
      r: 0.14,
      maxR: 0.72,
      color: pal.dust,
      life: 0.42,
      maxLife: 0.42
    });
    const puffCount = surface === 'clay' ? 10 : 6;
    for (let i = 0; i < puffCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 0.8 + Math.random() * 1.8;
      effects.push({
        type: 'spark',
        x: wx,
        y: wy,
        z: 0.06,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        vz: 1.5 + Math.random() * 1.8,
        color: pal.dust,
        size: 3.5 + Math.random() * 2.5,
        life: 0.38,
        maxLife: 0.38
      });
    }
  }

  function spawnHitSparks(wx, wy, wz, color, count = 12) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 1.8 + Math.random() * 4.5;
      effects.push({
        type: 'spark',
        x: wx,
        y: wy,
        z: wz,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        vz: 1.2 + Math.random() * 3.0,
        color,
        size: 2.8 + Math.random() * 2.8,
        life: 0.34,
        maxLife: 0.34
      });
    }
  }

  function computePredictedLanding() {
    if (status !== 'playing' || ball.bouncesOnSide > 0) {
      ball.predictedLanding = null;
      return;
    }
    const g = WORLD.gravity + ball.spin;
    const disc = ball.vz * ball.vz + 2 * g * Math.max(0, ball.z);
    if (disc < 0) {
      ball.predictedLanding = null;
      return;
    }
    const tLand = (ball.vz + Math.sqrt(disc)) / g;
    if (tLand <= 0.02 || tLand > 2.2) {
      ball.predictedLanding = null;
      return;
    }
    ball.predictedLanding = {
      x: ball.x + ball.vx * tLand,
      y: ball.y + ball.vy * tLand
    };
  }

  function formatProSetPoint(p, o) {
    if (p >= 3 && o >= 3) {
      if (p === o) return '40';
      return p > o ? 'AD' : '40';
    }
    return TENNIS_POINTS[Math.min(3, p)];
  }

  function syncScoreboard() {
    playerLabelEl.textContent = getLocalPlayerName().toUpperCase();
    servePlayerDot.classList.toggle('active', server === 'player' && mode !== 'rally');
    serveBotDot.classList.toggle('active', server === 'bot' && mode !== 'rally');

    const oppName = isOnlineMatch()
      ? (mpOpponentName || 'FRIEND').toUpperCase()
      : `${DIFFICULTIES[difficulty].label.toUpperCase()} CPU`;

    if (mode === 'proset') {
      playerScoreEl.textContent = formatProSetPoint(playerPts, botPts);
      botScoreEl.textContent = formatProSetPoint(botPts, playerPts);
      playerGamesEl.style.display = 'inline-flex';
      botGamesEl.style.display = 'inline-flex';
      playerGamesEl.textContent = String(playerGames);
      botGamesEl.textContent = String(botGames);
      botLabelEl.textContent = oppName;
      centerLabelEl.textContent =
        playerPts >= 3 && botPts >= 3 && playerPts === botPts ? 'DEUCE' : 'RALLY';
      rallyValEl.textContent = String(currentRally);
    } else if (mode === 'rally') {
      playerScoreEl.textContent = String(currentRally);
      botScoreEl.textContent = '●'.repeat(Math.max(0, rallyLives)) || '0';
      playerGamesEl.style.display = 'none';
      botGamesEl.style.display = 'none';
      botLabelEl.textContent = 'BALLS LEFT';
      centerLabelEl.textContent = 'BEST';
      rallyValEl.textContent = String(bestRally);
    } else {
      playerScoreEl.textContent = String(playerPts);
      botScoreEl.textContent = String(botPts);
      playerGamesEl.style.display = 'none';
      botGamesEl.style.display = 'none';
      botLabelEl.textContent = oppName;
      centerLabelEl.textContent = 'RALLY';
      rallyValEl.textContent = String(currentRally);
    }

    speedValEl.textContent = lastSpeedMph > 0 ? `${lastSpeedMph} MPH` : '-- MPH';
    ptsTotalEl.textContent = arcadeScore.toLocaleString();
    pauseIconEl.innerHTML = status === 'paused' ? icons.play : icons.pause;
    pauseLabelEl.textContent = status === 'paused' ? 'Resume' : 'Pause';
  }

  // --- Multiplayer Session Management ---
  function clearRoomHash() {
    if (window.location.hash.includes('room=')) {
      window.history.replaceState(null, '', '#game/tennis');
    }
  }

  function closeMultiplayerSession(resetToIdle = true) {
    if (mpSession) {
      mpSession.destroy(true);
      mpSession = null;
    }
    remoteGuestInput.active = false;
    remoteHostTarget.active = false;
    if (resetToIdle) {
      mpRole = null;
      mpStatus = 'idle';
      mpRoomCode = '';
      mpStatusMsg = '';
      clearRoomHash();
    }
    renderMpPanel();
    syncScoreboard();
  }

  function setPlayType(nextType) {
    if (nextType === playType) return;
    playType = nextType;
    tabCpuBtn.classList.toggle('active', playType === 'cpu');
    tabOnlineBtn.classList.toggle('active', playType === 'online');
    mpPanelEl.style.display = playType === 'online' ? 'flex' : 'none';
    diffSectionEl.style.display = playType === 'cpu' ? 'block' : 'none';

    if (playType === 'online') {
      if (mode === 'rally') {
        mode = 'tiebreak';
        updateSettings({ tennisMode: mode });
      }
      renderModeList();
      renderMpPanel();
      if (mpStatus === 'idle') {
        showOnlineIdleOverlay();
      }
    } else {
      closeMultiplayerSession(true);
      renderModeList();
      resetMatch('ready');
    }
  }

  function showOnlineIdleOverlay() {
    status = 'ready';
    ovBadgeEl.textContent = 'ONLINE 1v1';
    ovTitleEl.textContent = 'PLAY WITH A FRIEND';
    ovSubEl.textContent = 'Create an invite link to send to a friend, or paste their link in the panel to join.';
    ovInviteEl.style.display = 'none';
    ovStatsEl.style.display = 'none';
    ovActionsEl.style.display = 'flex';
    startTextEl.textContent = 'Create Invite Link';
    ovInviteTrigger.style.display = 'none';
    overlayEl.classList.remove('hidden');
  }

  function showHostWaitingOverlay() {
    status = 'ready';
    const inviteUrl = buildInviteUrl(mpRoomCode);
    ovBadgeEl.textContent = `ROOM ${mpRoomCode}`;
    ovTitleEl.textContent = 'WAITING FOR FRIEND';
    ovSubEl.textContent = 'Send this invite URL to your friend. The match starts automatically once they open it.';
    ovInviteEl.style.display = 'flex';
    ovInviteUrlEl.textContent = inviteUrl;
    ovStatsEl.style.display = 'none';
    ovActionsEl.style.display = 'none';
    overlayEl.classList.remove('hidden');
  }

  function showGuestConnectingOverlay() {
    status = 'ready';
    ovBadgeEl.textContent = `ROOM ${mpRoomCode}`;
    ovTitleEl.textContent = 'JOINING MATCH...';
    ovSubEl.textContent = `Connecting to room ${mpRoomCode}. Make sure your friend has their invite open.`;
    ovInviteEl.style.display = 'none';
    ovStatsEl.style.display = 'none';
    ovActionsEl.style.display = 'none';
    overlayEl.classList.remove('hidden');
  }

  function createOnlineRoom() {
    closeMultiplayerSession(false);
    playType = 'online';
    tabCpuBtn.classList.remove('active');
    tabOnlineBtn.classList.add('active');
    mpPanelEl.style.display = 'flex';
    diffSectionEl.style.display = 'none';
    if (mode === 'rally') {
      mode = 'tiebreak';
      updateSettings({ tennisMode: mode });
      renderModeList();
    }

    mpRole = 'host';
    mpRoomCode = generateRoomCode();
    mpStatus = 'waiting';
    mpStatusMsg = 'Waiting for friend to open the link...';
    window.history.replaceState(null, '', `#game/tennis?room=${encodeURIComponent(mpRoomCode)}`);

    mpSession = new TennisRoomSession({
      role: 'host',
      roomCode: mpRoomCode,
      playerName: getLocalPlayerName(),
      onStatus: handleMpStatus,
      onMessage: handleMpMessage
    });

    renderMpPanel();
    showHostWaitingOverlay();
  }

  function joinOnlineRoom(rawCodeOrUrl) {
    const code = normalizeRoomCode(rawCodeOrUrl);
    if (!code) {
      showCallout('ENTER A VALID LINK OR ROOM CODE', '#fb7185');
      return;
    }

    closeMultiplayerSession(false);
    playType = 'online';
    tabCpuBtn.classList.remove('active');
    tabOnlineBtn.classList.add('active');
    mpPanelEl.style.display = 'flex';
    diffSectionEl.style.display = 'none';
    if (mode === 'rally') {
      mode = 'tiebreak';
      updateSettings({ tennisMode: mode });
      renderModeList();
    }

    mpRole = 'guest';
    mpRoomCode = code;
    mpStatus = 'connecting';
    mpStatusMsg = `Connecting to ${code}...`;
    window.history.replaceState(null, '', `#game/tennis?room=${encodeURIComponent(code)}`);

    mpSession = new TennisRoomSession({
      role: 'guest',
      roomCode: code,
      playerName: getLocalPlayerName(),
      onStatus: handleMpStatus,
      onMessage: handleMpMessage
    });

    renderMpPanel();
    showGuestConnectingOverlay();
  }

  function handleMpStatus(event, info = {}) {
    if (event === 'waiting') {
      mpStatus = 'waiting';
      mpStatusMsg = info.message || 'Waiting for friend...';
      renderMpPanel();
      showHostWaitingOverlay();
    } else if (event === 'connecting') {
      mpStatus = 'connecting';
      mpStatusMsg = info.message || 'Connecting...';
      renderMpPanel();
      showGuestConnectingOverlay();
    } else if (event === 'opponent_name') {
      mpOpponentName = info.opponentName || 'FRIEND';
      renderMpPanel();
      syncScoreboard();
    } else if (event === 'connected') {
      mpStatus = 'connected';
      mpOpponentName = info.opponentName || (mpRole === 'host' ? 'FRIEND' : 'HOST');
      mpStatusMsg = `Connected (${info.transport === 'local' ? 'Local' : 'WebRTC'})`;
      renderMpPanel();
      syncScoreboard();
      showCallout(`CONNECTED · VS ${mpOpponentName.toUpperCase()}`, '#10b981');

      if (mpRole === 'host') {
        // Sync current settings and start match immediately!
        mpSession.send({ type: 'config', mode, surface });
        resetMatch('playing');
      } else {
        ovBadgeEl.textContent = 'CONNECTED';
        ovTitleEl.textContent = 'GET READY!';
        ovSubEl.textContent = `Connected to ${mpOpponentName}. Starting match...`;
        ovInviteEl.style.display = 'none';
        ovActionsEl.style.display = 'none';
        overlayEl.classList.remove('hidden');
      }
    } else if (event === 'disconnected' || event === 'error') {
      mpStatus = 'error';
      mpStatusMsg = info.message || 'Disconnected.';
      mpSession = null;
      remoteGuestInput.active = false;
      remoteHostTarget.active = false;
      renderMpPanel();
      syncScoreboard();

      status = 'ready';
      ovBadgeEl.textContent = 'ONLINE 1v1';
      ovTitleEl.textContent = event === 'disconnected' ? 'OPPONENT LEFT' : 'COULD NOT CONNECT';
      ovSubEl.textContent = mpStatusMsg;
      ovInviteEl.style.display = 'none';
      ovStatsEl.style.display = 'none';
      ovActionsEl.style.display = 'flex';
      startTextEl.textContent = 'Create New Link';
      ovInviteTrigger.style.display = 'none';
      overlayEl.classList.remove('hidden');
    }
  }

  function handleMpMessage(msg) {
    if (!msg || typeof msg !== 'object') return;

    // --- HOST RECEIVES FROM GUEST ---
    if (mpRole === 'host') {
      if (msg.type === 'input') {
        // Mirror Guest's local bottom-court coords to Host's far-court `bot`
        remoteGuestInput.x = clamp(-msg.x, -WORLD.halfW - 1.2, WORLD.halfW + 1.2);
        remoteGuestInput.y = clamp(-msg.y, -WORLD.halfL - 2.6, -1.7);
        remoteGuestInput.vx = -msg.vx;
        remoteGuestInput.vy = -msg.vy;
        remoteGuestInput.active = true;
      } else if (msg.type === 'action') {
        if (msg.action === 'serve' && status === 'serving' && server === 'bot') {
          startServeToss(false, true, -(msg.aimX || 0));
        } else if (msg.action === 'serve_boost' && status === 'serve_toss' && server === 'bot') {
          tossPendingPower = true;
        } else if (msg.action === 'swing' && status === 'playing') {
          bot.powerWindow = 0.28;
          bot.swingType = ball.x <= bot.x ? 'forehand' : 'backhand';
          bot.swingDuration = 0.3;
          bot.swingTimer = 0.3;
        }
      } else if (msg.type === 'cmd') {
        if (msg.cmd === 'start') {
          resetMatch('playing');
        } else if (msg.cmd === 'pause') {
          togglePause();
        }
      }
      return;
    }

    // --- GUEST RECEIVES FROM HOST ---
    if (mpRole === 'guest') {
      if (msg.type === 'config') {
        if (msg.mode && TENNIS_MODES[msg.mode]) {
          mode = msg.mode;
          renderModeList();
        }
        if (msg.surface && SURFACES[msg.surface]) {
          surface = msg.surface;
          container.querySelectorAll('[data-tn-surface]').forEach((b) =>
            b.classList.toggle('active-emerald', b.dataset.tnSurface === surface)
          );
        }
        syncScoreboard();
      } else if (msg.type === 'state') {
        const prevStatus = status;
        status = msg.st;
        server = msg.srv === 'bot' ? 'player' : 'bot';
        playerPts = msg.bPts;
        botPts = msg.pPts;
        playerGames = msg.bG;
        botGames = msg.pG;
        currentRally = msg.rally;
        bestRally = msg.bestR;
        lastSpeedMph = msg.spd;
        topSpeedMph = Math.max(topSpeedMph, msg.gTopSpd || 0);
        arcadeScore = msg.gScore || 0;

        if (status === 'playing' || status === 'serving' || status === 'serve_toss' || status === 'point_pause') {
          overlayEl.classList.add('hidden');
        } else if (status === 'paused' && prevStatus !== 'paused') {
          ovBadgeEl.textContent = 'PAUSED';
          ovTitleEl.textContent = 'MATCH PAUSED';
          ovSubEl.textContent = 'Paused by player.';
          ovInviteEl.style.display = 'none';
          ovStatsEl.style.display = 'none';
          ovActionsEl.style.display = 'flex';
          startTextEl.textContent = 'Resume Match';
          ovInviteTrigger.style.display = 'none';
          overlayEl.classList.remove('hidden');
        }

        // Mirror Host's near player -> Guest's far opponent (`bot`)
        if (msg.h) {
          remoteHostTarget.x = -msg.h[0];
          remoteHostTarget.y = -msg.h[1];
          remoteHostTarget.vx = -msg.h[2];
          remoteHostTarget.vy = -msg.h[3];
          remoteHostTarget.active = true;
          bot.swingTimer = msg.h[4];
          bot.swingDuration = msg.h[5] || 0.32;
          bot.swingType = msg.h[6] || 'forehand';
          bot.powerWindow = msg.h[7] || 0;
        }

        // Sync serve / hit swing confirmation on Guest's own athlete if triggered remotely
        if (msg.g && msg.g[2] === 'serve' && msg.g[0] > player.swingTimer) {
          player.swingTimer = msg.g[0];
          player.swingDuration = msg.g[1] || 0.48;
          player.swingType = 'serve';
        }

        // Mirror ball 180 degrees for Guest's perspective
        if (msg.ball) {
          const prevBallVy = ball.vy;
          ball.x = -msg.ball[0];
          ball.y = -msg.ball[1];
          ball.z = msg.ball[2];
          ball.vx = -msg.ball[3];
          ball.vy = -msg.ball[4];
          ball.vz = msg.ball[5];
          ball.spin = msg.ball[6];
          ball.isPower = Boolean(msg.ball[7]);
          ball.bouncesOnSide = msg.ball[8];
          ball.side = msg.ball[9] === 'bot' ? 'player' : 'bot';

          if (status === 'playing' && ball.vy > 0 && ball.bouncesOnSide === 0) {
            if (prevBallVy <= 0 || !ball.predictedLanding) {
              computePredictedLanding();
            }
          } else {
            ball.predictedLanding = null;
          }
        }

        syncScoreboard();
      } else if (msg.type === 'evt') {
        if (msg.kind === 'hit') {
          soundEngine.playTennisHit(msg.isPower);
          if (msg.isPower) {
            shakeMag = msg.by === 'guest' ? 5.5 : 3.2;
            spawnHitSparks(-msg.x, -msg.y, msg.z, '#fde047', 16);
          } else {
            spawnHitSparks(-msg.x, -msg.y, msg.z, '#d9f99d', 8);
          }
          ball.trail = [];
        } else if (msg.kind === 'bounce') {
          soundEngine.playTennisBounce();
          spawnBounceEffect(-msg.x, -msg.y);
          ball.predictedLanding = null;
        } else if (msg.kind === 'callout') {
          showCallout(msg.text, msg.color || '#10b981');
        } else if (msg.kind === 'point') {
          const iWon = msg.winner === 'bot';
          soundEngine.playTennisPoint(iWon);
          showCallout(iWon ? msg.winText || 'POINT YOU!' : msg.loseText || `POINT ${mpOpponentName.toUpperCase()}`, iWon ? '#10b981' : '#fb7185');
        } else if (msg.kind === 'matchEnd') {
          const iWon = msg.winner === 'bot';
          status = 'gameover';
          arcadeScore = msg.gScore || arcadeScore;
          bestRally = msg.bestR || bestRally;
          topSpeedMph = msg.gTopSpd || topSpeedMph;
          soundEngine.playTennisMatchEnd(iWon);

          const res = recordGameResult({
            game: 'tennis',
            subMode: mode,
            score: arcadeScore,
            length: bestRally,
            foodEaten: powerSmashes,
            durationSec: msg.durSec || 15
          });
          renderModeList();
          syncScoreboard();
          if (onGlobalStatsChange) onGlobalStatsChange();

          ovBadgeEl.textContent = res.isNewBest && arcadeScore > 0 ? 'NEW HIGH SCORE!' : 'ONLINE 1v1';
          ovTitleEl.textContent = iWon ? 'MATCH VICTORY!' : 'MATCH OVER';
          ovSubEl.textContent = iWon
            ? `You defeated ${mpOpponentName}!`
            : `${mpOpponentName} won this match.`;
          ovInviteEl.style.display = 'none';
          ovStatsEl.style.display = 'grid';
          statScoreEl.textContent = arcadeScore.toLocaleString();
          statRallyEl.textContent = String(bestRally);
          statSpeedEl.textContent = `${topSpeedMph || lastSpeedMph || 0} MPH`;
          ovActionsEl.style.display = 'flex';
          startTextEl.textContent = 'Rematch';
          ovInviteTrigger.style.display = 'none';
          overlayEl.classList.remove('hidden');
        }
      }
    }
  }

  function renderMpPanel() {
    if (playType !== 'online') return;

    if (mpStatus === 'waiting') {
      const inviteUrl = buildInviteUrl(mpRoomCode);
      mpPanelEl.innerHTML = `
        <div class="mp-status-row">
          <span class="mp-dot dot-waiting"></span>
          <span class="mp-status-text">Waiting for friend…</span>
          <span class="mp-room-pill">${escapeHtml(mpRoomCode)}</span>
        </div>
        <div class="mp-url-field" title="${escapeAttr(inviteUrl)}">${escapeHtml(inviteUrl)}</div>
        <div style="display:flex;gap:7px;">
          <button class="btn btn-emerald btn-sm" id="mp-copy-link" type="button" style="flex:1;">
            <span class="icon icon-sm">${icons.copy}</span>
            <span>Copy Link</span>
          </button>
          <button class="btn btn-ghost btn-sm" id="mp-leave-btn" type="button">Cancel</button>
        </div>
      `;
      const copyBtn = mpPanelEl.querySelector('#mp-copy-link');
      copyBtn.addEventListener('click', () => {
        soundEngine.playUiClick();
        copyToClipboard(inviteUrl, copyBtn);
      });
      mpPanelEl.querySelector('#mp-leave-btn').addEventListener('click', () => {
        soundEngine.playUiClick();
        closeMultiplayerSession(true);
        showOnlineIdleOverlay();
      });
      return;
    }

    if (mpStatus === 'connecting') {
      mpPanelEl.innerHTML = `
        <div class="mp-status-row">
          <span class="mp-dot dot-connecting"></span>
          <span class="mp-status-text">Joining ${escapeHtml(mpRoomCode)}…</span>
        </div>
        <button class="btn btn-ghost btn-sm" id="mp-leave-btn" type="button" style="width:100%;">Cancel</button>
      `;
      mpPanelEl.querySelector('#mp-leave-btn').addEventListener('click', () => {
        soundEngine.playUiClick();
        closeMultiplayerSession(true);
        showOnlineIdleOverlay();
      });
      return;
    }

    if (mpStatus === 'connected') {
      mpPanelEl.innerHTML = `
        <div class="mp-status-row">
          <span class="mp-dot dot-live"></span>
          <span class="mp-status-text">vs <strong>${escapeHtml(mpOpponentName)}</strong></span>
          <span class="mp-room-pill">${escapeHtml(mpRoomCode)}</span>
        </div>
        <button class="btn btn-danger btn-sm" id="mp-leave-btn" type="button" style="width:100%;">Leave Match</button>
      `;
      mpPanelEl.querySelector('#mp-leave-btn').addEventListener('click', () => {
        soundEngine.playUiClick();
        closeMultiplayerSession(true);
        showOnlineIdleOverlay();
      });
      return;
    }

    // Idle or error state: Create Invite Link OR Paste Invite Link / Room Code
    mpPanelEl.innerHTML = `
      ${mpStatus === 'error' && mpStatusMsg ? `<p class="mp-error-note">${escapeHtml(mpStatusMsg)}</p>` : ''}
      <button class="btn btn-emerald btn-sm" id="mp-create-btn" type="button" style="width:100%;">
        <span class="icon icon-sm">${icons.link}</span>
        <span>Create Invite Link</span>
      </button>
      <div class="mp-or-divider"><span>or join via invite link</span></div>
      <div class="mp-join-row">
        <input
          type="text"
          class="text-input mp-join-input"
          id="mp-join-input"
          placeholder="Paste link or ACE-XXXX"
          autocomplete="off"
        />
        <button class="btn btn-ghost btn-sm" id="mp-join-btn" type="button">Join</button>
      </div>
    `;

    mpPanelEl.querySelector('#mp-create-btn').addEventListener('click', () => {
      soundEngine.playUiClick();
      createOnlineRoom();
    });

    const joinInput = mpPanelEl.querySelector('#mp-join-input');
    const doJoin = () => {
      soundEngine.playUiClick();
      joinOnlineRoom(joinInput.value);
    };
    mpPanelEl.querySelector('#mp-join-btn').addEventListener('click', doJoin);
    joinInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') doJoin();
    });
  }

  function broadcastStateSnapshot() {
    if (!isOnlineHost() || !mpSession) return;
    mpSession.send({
      type: 'state',
      st: status,
      srv: server,
      pPts: playerPts,
      bPts: botPts,
      pG: playerGames,
      bG: botGames,
      rally: currentRally,
      bestR: bestRally,
      spd: lastSpeedMph,
      gTopSpd: topSpeedMph,
      gScore: guestArcadeScore,
      h: [
        round2(player.x),
        round2(player.y),
        round2(player.vx),
        round2(player.vy),
        round2(player.swingTimer),
        round2(player.swingDuration),
        player.swingType,
        round2(player.powerWindow)
      ],
      g: [round2(bot.swingTimer), round2(bot.swingDuration), bot.swingType],
      ball: [
        round2(ball.x),
        round2(ball.y),
        round2(ball.z),
        round2(ball.vx),
        round2(ball.vy),
        round2(ball.vz),
        round2(ball.spin),
        ball.isPower ? 1 : 0,
        ball.bouncesOnSide,
        ball.side
      ]
    });
  }

  function setupServe(nextServer = 'player') {
    server = nextServer;
    currentRally = 0;
    ball.trail = [];
    ball.bouncesOnSide = 0;
    ball.isPower = false;
    ball.predictedLanding = null;
    ball.vx = 0;
    ball.vy = 0;
    ball.vz = 0;
    ball.spin = 0;
    player.hitCooldown = 0;
    bot.hitCooldown = 0;
    player.swingTimer = 0;
    bot.swingTimer = 0;

    const deuceSide = (playerPts + botPts) % 2 === 0;
    if (server === 'player') {
      player.x = deuceSide ? 1.55 : -1.55;
      player.y = WORLD.halfL + 0.55;
      if (!isOnlineHost()) {
        bot.x = deuceSide ? -1.85 : 1.85;
        bot.y = -WORLD.halfL - 0.1;
      }
      ball.x = player.x - 0.35;
      ball.y = player.y - 0.25;
      ball.z = 1.05;
      ball.side = 'player';
      ball.lastHitBy = 'player';
      serveDelay = 0;
    } else {
      if (!isOnlineHost()) {
        bot.x = deuceSide ? -1.55 : 1.55;
        bot.y = -WORLD.halfL - 0.4;
      }
      player.x = deuceSide ? 1.8 : -1.8;
      player.y = WORLD.halfL + 0.3;
      ball.x = bot.x + 0.3;
      ball.y = bot.y + 0.25;
      ball.z = 1.05;
      ball.side = 'bot';
      ball.lastHitBy = 'bot';
      serveDelay = 0.8;
    }

    status = 'serving';
    syncScoreboard();
    if (isOnlineHost()) {
      broadcastStateSnapshot();
      mpSession.send({
        type: 'evt',
        kind: 'callout',
        text: server === 'bot' ? 'YOUR SERVE — SPACE OR CLICK' : `${getLocalPlayerName().toUpperCase()} TO SERVE`,
        color: server === 'bot' ? '#6ee7b7' : '#38bdf8'
      });
    }
  }

  function startServeToss(isPlayer, isPower = false, aimX = 0) {
    status = 'serve_toss';
    tossTimer = 0.36;
    tossPendingPower = isPower;
    tossPendingAim = aimX;
    const actor = isPlayer ? player : bot;
    actor.swingType = 'serve';
    actor.swingDuration = 0.48;
    actor.swingTimer = 0.48;
    ball.x = actor.x + (isPlayer ? -0.22 : 0.22);
    ball.y = actor.y + (isPlayer ? -0.25 : 0.25);
    ball.z = 1.25;
    ball.vx = 0;
    ball.vy = 0;
    ball.vz = 6.2;
  }

  function launchShot(fromEntity, isPlayer, isPower, aimOffset = 0, isServe = false) {
    const diffCfg = DIFFICULTIES[difficulty];
    const online = isOnlineHost();
    const rallyBoost = Math.min(0.28, currentRally * 0.016);

    let targetX;
    let targetY;

    if (isPlayer) {
      if (isServe) {
        const crossSide = player.x > 0 ? -1 : 1;
        targetX = crossSide * (1.2 + Math.random() * 2.3) + aimOffset * 1.1;
        targetY = -(WORLD.serviceL * 0.45 + Math.random() * (WORLD.serviceL * 0.45));
      } else {
        const spread = isPower ? 3.85 : 3.45;
        targetX = aimOffset * spread + (Math.random() - 0.5) * 0.65;
        const isVolley = player.y < WORLD.serviceL + 1.5;
        targetY = isPower
          ? -(WORLD.halfL - 1.3 - Math.random() * 2.2)
          : isVolley
          ? -(WORLD.serviceL * 0.72 + Math.random() * 2.6)
          : -(WORLD.halfL - 2.4 - Math.random() * 3.6);
      }
      targetX = clamp(targetX, -WORLD.singlesHalfW + 0.35, WORLD.singlesHalfW - 0.35);
    } else if (online) {
      // Guest player's human shot (mirrored symmetrically with Host!)
      if (isServe) {
        const crossSide = bot.x < 0 ? 1 : -1;
        targetX = crossSide * (1.2 + Math.random() * 2.3) + aimOffset * 1.1;
        targetY = WORLD.serviceL * 0.45 + Math.random() * (WORLD.serviceL * 0.45);
      } else {
        const spread = isPower ? 3.85 : 3.45;
        targetX = aimOffset * spread + (Math.random() - 0.5) * 0.65;
        const isVolley = bot.y > -WORLD.serviceL - 1.5;
        targetY = isPower
          ? WORLD.halfL - 1.3 - Math.random() * 2.2
          : isVolley
          ? WORLD.serviceL * 0.72 + Math.random() * 2.6
          : WORLD.halfL - 2.4 - Math.random() * 3.6;
      }
      targetX = clamp(targetX, -WORLD.singlesHalfW + 0.35, WORLD.singlesHalfW - 0.35);
    } else {
      // CPU AI Shot
      if (isServe) {
        const crossSide = bot.x < 0 ? 1 : -1;
        targetX = crossSide * (1.1 + Math.random() * 2.2);
        targetY = WORLD.serviceL * 0.45 + Math.random() * (WORLD.serviceL * 0.45);
      } else if (mode === 'rally') {
        targetX = clamp((Math.random() - 0.5) * 6.4, -WORLD.singlesHalfW + 0.55, WORLD.singlesHalfW - 0.55);
        targetY = WORLD.halfL - 2.6 - Math.random() * 3.2;
      } else {
        const openX = player.x > 0 ? -WORLD.singlesHalfW + 0.95 : WORLD.singlesHalfW - 0.95;
        const blend = difficulty === 'champion' ? 0.76 : difficulty === 'pro' ? 0.56 : 0.34;
        targetX = clamp(
          openX * blend + (Math.random() - 0.5) * diffCfg.errorMargin * 4.2,
          -WORLD.singlesHalfW + 0.4,
          WORLD.singlesHalfW - 0.4
        );
        targetY = isPower
          ? WORLD.halfL - 1.2 - Math.random() * 2.2
          : WORLD.halfL - 2.6 - Math.random() * 4.0;
      }
    }

    const dx = targetX - ball.x;
    const dy = targetY - ball.y;
    const dist = Math.hypot(dx, dy);

    const paceMult = online ? 1.04 : isPlayer ? 1.03 : diffCfg.shotPace;
    const basePace = (isServe ? 22.0 : 18.8) * paceMult;
    const speed = basePace * (1 + rallyBoost) * (isPower ? 1.22 : 1.0);
    const flightTime = clamp(dist / speed, 0.46, 1.18);

    ball.spin = isPower ? 5.2 : 2.1;
    const effGravity = WORLD.gravity + ball.spin;

    ball.vx = dx / flightTime;
    ball.vy = dy / flightTime;

    const startZ = isServe ? Math.max(2.3, ball.z) : clamp(ball.z, 0.75, 1.85);
    ball.vz = (0.5 * effGravity * flightTime * flightTime - startZ) / flightTime;

    const timeToNet = -ball.y / (ball.vy || 0.001);
    if (timeToNet > 0 && timeToNet < flightTime) {
      const zAtNet = startZ + ball.vz * timeToNet - 0.5 * effGravity * timeToNet * timeToNet;
      const minClear = isPower ? WORLD.netH + 0.24 : WORLD.netH + 0.52;
      if (zAtNet < minClear) {
        ball.vz += (minClear - zAtNet) / timeToNet;
      }
    }

    ball.z = startZ;
    ball.lastHitBy = isPlayer ? 'player' : 'bot';
    ball.bouncesOnSide = 0;
    ball.isPower = isPower;
    ball.trail = [];
    computePredictedLanding();

    const speedMph = Math.round(
      clamp(speed * (isServe ? 5.65 : 5.05) + (isPower ? 14 : 0) + (Math.random() * 6 - 3), 68, 142)
    );
    lastSpeedMph = speedMph;
    if (speedMph > topSpeedMph) topSpeedMph = speedMph;

    if (!isServe) {
      fromEntity.swingType = (isPlayer ? ball.x >= fromEntity.x : ball.x <= fromEntity.x)
        ? 'forehand'
        : 'backhand';
      fromEntity.swingDuration = 0.32;
      fromEntity.swingTimer = 0.32;
    }
    fromEntity.hitCooldown = 0.3;

    soundEngine.playTennisHit(isPower);

    if (isPower) {
      shakeMag = isPlayer ? 5.5 : 3.2;
      spawnHitSparks(ball.x, ball.y, ball.z, '#fde047', 16);
    } else {
      spawnHitSparks(ball.x, ball.y, ball.z, '#d9f99d', 8);
    }

    if (online) {
      mpSession.send({
        type: 'evt',
        kind: 'hit',
        isPower,
        by: isPlayer ? 'host' : 'guest',
        x: round2(ball.x),
        y: round2(ball.y),
        z: round2(ball.z),
        mph: speedMph
      });
    }

    if (!isServe) {
      currentRally += 1;
      if (currentRally > bestRally) bestRally = currentRally;
      const rallyMult = Math.min(5, 1 + Math.floor(currentRally / 4));
      const hitPts = (isPower ? 20 : 10) * rallyMult;
      if (isPlayer) {
        arcadeScore += hitPts;
        if (isPower) {
          powerSmashes += 1;
          showCallout(`POWER SMASH · ${speedMph} MPH`, '#fde047');
        }
      } else if (online) {
        guestArcadeScore += hitPts;
        if (isPower) {
          mpSession.send({
            type: 'evt',
            kind: 'callout',
            text: `POWER SMASH · ${speedMph} MPH`,
            color: '#fde047'
          });
        }
      }
    } else if (isPlayer) {
      if (isPower) {
        powerSmashes += 1;
        arcadeScore += 15;
        showCallout(`ACE SERVE · ${speedMph} MPH`, '#fde047');
      } else {
        showCallout(`SERVE · ${speedMph} MPH`, '#6ee7b7');
      }
    } else if (online) {
      if (isPower) {
        guestArcadeScore += 15;
        mpSession.send({
          type: 'evt',
          kind: 'callout',
          text: `ACE SERVE · ${speedMph} MPH`,
          color: '#fde047'
        });
      }
    }

    syncScoreboard();
    if (online) broadcastStateSnapshot();
  }

  function finishMatch(playerWon, headline) {
    status = 'gameover';
    if (playerWon) {
      arcadeScore += mode === 'proset' ? 250 : 150;
    } else if (isOnlineHost()) {
      guestArcadeScore += mode === 'proset' ? 250 : 150;
    }

    soundEngine.playTennisMatchEnd(playerWon);

    const durationSec = Math.max(1, Math.round((performance.now() - matchStartMs - pausedTotalMs) / 1000));
    const res = recordGameResult({
      game: 'tennis',
      subMode: mode,
      score: arcadeScore,
      length: bestRally,
      foodEaten: powerSmashes,
      durationSec
    });

    if (isOnlineHost() && mpSession) {
      mpSession.send({
        type: 'evt',
        kind: 'matchEnd',
        winner: playerWon ? 'player' : 'bot',
        gScore: guestArcadeScore,
        bestR: bestRally,
        gTopSpd: topSpeedMph,
        durSec: durationSec
      });
    }

    renderModeList();
    syncScoreboard();
    if (onGlobalStatsChange) onGlobalStatsChange();

    ovBadgeEl.textContent =
      res.isNewBest && arcadeScore > 0 ? 'NEW HIGH SCORE!' : isOnlineMatch() ? 'ONLINE 1v1' : TENNIS_MODES[mode].badge;
    ovTitleEl.textContent = headline;
    ovSubEl.textContent = isOnlineMatch()
      ? playerWon
        ? `You defeated ${mpOpponentName}!`
        : `${mpOpponentName} won this match.`
      : `Best in ${TENNIS_MODES[mode].label}: ${getModeBest().toLocaleString()} PTS`;
    ovInviteEl.style.display = 'none';
    ovStatsEl.style.display = 'grid';
    statScoreEl.textContent = arcadeScore.toLocaleString();
    statRallyEl.textContent = String(bestRally);
    statSpeedEl.textContent = `${topSpeedMph || lastSpeedMph || 0} MPH`;
    ovActionsEl.style.display = 'flex';
    startTextEl.textContent = isOnlineMatch() ? 'Rematch' : 'Play Again';
    ovInviteTrigger.style.display = isOnlineMatch() ? 'none' : 'inline-flex';
    overlayEl.classList.remove('hidden');
  }

  function awardPoint(winner, reason) {
    if (status !== 'playing') return;

    const playerWonPoint = winner === 'player';
    soundEngine.playTennisPoint(playerWonPoint);
    ball.predictedLanding = null;

    if (mode === 'rally' && !isOnlineMatch()) {
      if (playerWonPoint) {
        arcadeScore += 45 + currentRally * 5;
        showCallout(currentRally === 0 ? 'ACE! +45' : 'CLEAN WINNER! +45', '#10b981');
      } else {
        rallyLives -= 1;
        showCallout(
          rallyLives > 0 ? `${rallyLives} ${rallyLives === 1 ? 'BALL' : 'BALLS'} LEFT` : 'FINAL BALL OUT',
          '#fb7185'
        );
        if (rallyLives <= 0) {
          finishMatch(false, 'RALLY COMPLETE');
          return;
        }
      }
      status = 'point_pause';
      pointPauseTimer = 0.95;
      syncScoreboard();
      return;
    }

    const oppUpper = isOnlineHost() ? mpOpponentName.toUpperCase() : 'CPU';

    if (playerWonPoint) {
      playerPts += 1;
      arcadeScore += 50 + currentRally * 8;
      showCallout(currentRally === 0 ? `ACE! ${lastSpeedMph} MPH` : reason || 'WINNER!', '#10b981');
    } else {
      botPts += 1;
      if (isOnlineHost()) guestArcadeScore += 50 + currentRally * 8;
      showCallout(reason || `POINT ${oppUpper}`, '#fb7185');
    }

    if (isOnlineHost() && mpSession) {
      mpSession.send({
        type: 'evt',
        kind: 'point',
        winner,
        winText: currentRally === 0 ? `ACE! ${lastSpeedMph} MPH` : 'WINNER!',
        loseText: reason || `POINT ${getLocalPlayerName().toUpperCase()}`
      });
    }

    if (mode === 'tiebreak') {
      const playerWins = (playerPts >= 5 && playerPts - botPts >= 2) || playerPts >= 7;
      const botWins = (botPts >= 5 && botPts - playerPts >= 2) || botPts >= 7;
      if (playerWins) {
        finishMatch(true, 'MATCH VICTORY!');
        return;
      }
      if (botWins) {
        finishMatch(false, 'MATCH OVER');
        return;
      }
    } else if (mode === 'proset') {
      if (playerPts >= 4 && playerPts - botPts >= 2) {
        playerGames += 1;
        playerPts = 0;
        botPts = 0;
        arcadeScore += 100;
        if (playerGames >= 2) {
          finishMatch(true, 'SET CHAMPION!');
          return;
        }
        showCallout(`GAME YOU (${playerGames} - ${botGames})`, '#fde047');
      } else if (botPts >= 4 && botPts - playerPts >= 2) {
        botGames += 1;
        playerPts = 0;
        botPts = 0;
        if (isOnlineHost()) guestArcadeScore += 100;
        if (botGames >= 2) {
          finishMatch(false, 'SET LOST');
          return;
        }
        showCallout(`GAME ${oppUpper} (${playerGames} - ${botGames})`, '#fb7185');
      }
    }

    status = 'point_pause';
    pointPauseTimer = 1.08;
    syncScoreboard();
    if (isOnlineHost()) broadcastStateSnapshot();
  }

  function resetMatch(targetStatus = 'ready') {
    playerPts = 0;
    botPts = 0;
    playerGames = 0;
    botGames = 0;
    rallyLives = 3;
    arcadeScore = 0;
    guestArcadeScore = 0;
    currentRally = 0;
    bestRally = 0;
    powerSmashes = 0;
    topSpeedMph = 0;
    lastSpeedMph = 0;
    shakeMag = 0;
    netRipple = 0;
    effects.length = 0;
    matchStartMs = performance.now();
    pausedTotalMs = 0;

    setupServe('player');

    if (targetStatus === 'ready') {
      status = 'ready';
      ovBadgeEl.textContent = TENNIS_MODES[mode].badge;
      ovTitleEl.textContent = TENNIS_MODES[mode].label.toUpperCase();
      ovSubEl.textContent = TENNIS_MODES[mode].shortDesc;
      ovInviteEl.style.display = 'none';
      ovStatsEl.style.display = 'none';
      ovActionsEl.style.display = 'flex';
      startTextEl.textContent = 'Start Match';
      ovInviteTrigger.style.display = 'inline-flex';
      overlayEl.classList.remove('hidden');
    } else {
      overlayEl.classList.add('hidden');
      showCallout('YOUR SERVE — SPACE OR CLICK', '#6ee7b7');
      if (isOnlineHost()) broadcastStateSnapshot();
    }
    syncScoreboard();
  }

  function triggerPlayerAction() {
    if (playType === 'online' && mpStatus !== 'connected') {
      if (mpStatus === 'idle' || mpStatus === 'error') {
        createOnlineRoom();
      }
      return;
    }

    if (isOnlineGuest()) {
      if (status === 'ready' || status === 'gameover') {
        mpSession.send({ type: 'cmd', cmd: 'start' });
        return;
      }
      if (status === 'paused') {
        mpSession.send({ type: 'cmd', cmd: 'pause' });
        return;
      }
      if (status === 'serving' && server === 'player') {
        const aimX =
          (keys.has('arrowright') || keys.has('d') ? 0.65 : 0) -
          (keys.has('arrowleft') || keys.has('a') ? 0.65 : 0);
        player.swingType = 'serve';
        player.swingDuration = 0.48;
        player.swingTimer = 0.48;
        mpSession.send({ type: 'action', action: 'serve', aimX });
        return;
      }
      if (status === 'serve_toss' && server === 'player') {
        mpSession.send({ type: 'action', action: 'serve_boost' });
        return;
      }
      if (status === 'playing') {
        player.powerWindow = 0.25;
        player.swingType = ball.x >= player.x ? 'forehand' : 'backhand';
        player.swingDuration = 0.3;
        player.swingTimer = 0.3;
        mpSession.send({ type: 'action', action: 'swing' });
      }
      return;
    }

    if (status === 'ready' || status === 'gameover') {
      resetMatch('playing');
      return;
    }
    if (status === 'paused') {
      togglePause();
      return;
    }
    if (status === 'serving' && server === 'player') {
      const aimX =
        (keys.has('arrowright') || keys.has('d') ? 0.65 : 0) -
        (keys.has('arrowleft') || keys.has('a') ? 0.65 : 0);
      startServeToss(true, true, aimX);
      return;
    }
    if (status === 'serve_toss' && server === 'player') {
      tossPendingPower = true;
      return;
    }
    if (status === 'playing') {
      player.powerWindow = 0.25;
      player.swingType = ball.x >= player.x ? 'forehand' : 'backhand';
      player.swingDuration = 0.3;
      player.swingTimer = 0.3;
    }
  }

  function togglePause() {
    if (isOnlineGuest()) {
      mpSession?.send({ type: 'cmd', cmd: 'pause' });
      return;
    }
    if (status === 'ready' || status === 'gameover') {
      resetMatch('playing');
      return;
    }
    if (status === 'paused') {
      status = statusBeforePause;
      pausedTotalMs += performance.now() - pauseStartMs;
      overlayEl.classList.add('hidden');
      soundEngine.playUiClick();
      syncScoreboard();
      if (isOnlineHost()) broadcastStateSnapshot();
    } else if (
      status === 'playing' ||
      status === 'serving' ||
      status === 'serve_toss' ||
      status === 'point_pause'
    ) {
      statusBeforePause = status;
      status = 'paused';
      pauseStartMs = performance.now();
      ovBadgeEl.textContent = 'PAUSED';
      ovTitleEl.textContent = 'MATCH PAUSED';
      ovSubEl.textContent = `Score: ${arcadeScore.toLocaleString()} · Best Rally: ${bestRally}`;
      ovInviteEl.style.display = 'none';
      ovStatsEl.style.display = 'none';
      ovActionsEl.style.display = 'flex';
      startTextEl.textContent = 'Resume Match';
      ovInviteTrigger.style.display = 'none';
      overlayEl.classList.remove('hidden');
      soundEngine.playUiClick();
      syncScoreboard();
      if (isOnlineHost()) broadcastStateSnapshot();
    }
  }

  // --- Update Loop ---
  function updateLocalPlayerMovement(dt) {
    const moveSpeed = 8.4;
    let mx = 0;
    let my = 0;
    if (keys.has('arrowleft') || keys.has('a')) mx -= 1;
    if (keys.has('arrowright') || keys.has('d')) mx += 1;
    if (keys.has('arrowup') || keys.has('w')) my -= 1;
    if (keys.has('arrowdown') || keys.has('s')) my += 1;

    if (mx !== 0 || my !== 0) {
      pointerTarget = null;
      const len = Math.hypot(mx, my);
      player.vx = (mx / len) * moveSpeed;
      player.vy = (my / len) * moveSpeed;
      player.x += player.vx * dt;
      player.y += player.vy * dt;
    } else if (pointerTarget) {
      const dx = pointerTarget.x - player.x;
      const dy = pointerTarget.y - player.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.08) {
        const step = Math.min(dist, moveSpeed * 1.18 * dt);
        player.vx = (dx / dist) * (step / dt);
        player.vy = (dy / dist) * (step / dt);
        player.x += (dx / dist) * step;
        player.y += (dy / dist) * step;
      } else {
        player.vx = 0;
        player.vy = 0;
      }
    } else {
      player.vx *= 0.8;
      player.vy *= 0.8;
    }

    const pSpeed = Math.hypot(player.vx, player.vy);
    if (pSpeed > 0.4) {
      player.stride += pSpeed * dt * 2.1;
      if (Math.abs(player.vx) > 0.6) player.facing = Math.sign(player.vx);
    }

    const servingLocked = (status === 'serving' || status === 'serve_toss') && server === 'player';
    player.x = clamp(player.x, -WORLD.halfW - 1.2, WORLD.halfW + 1.2);
    player.y = clamp(player.y, servingLocked ? WORLD.halfL - 0.1 : 1.7, WORLD.halfL + 2.5);

    if (player.swingTimer > 0) player.swingTimer = Math.max(0, player.swingTimer - dt);
    if (player.powerWindow > 0) player.powerWindow = Math.max(0, player.powerWindow - dt);
    if (player.hitCooldown > 0) player.hitCooldown = Math.max(0, player.hitCooldown - dt);
  }

  function update(dt) {
    if (shakeMag > 0.05) shakeMag = Math.max(0, shakeMag - dt * 20);
    if (netRipple > 0.01) netRipple = Math.max(0, netRipple - dt * 3.5);

    for (let i = effects.length - 1; i >= 0; i--) {
      const ef = effects[i];
      ef.life -= dt;
      if (ef.life <= 0) {
        effects.splice(i, 1);
        continue;
      }
      if (ef.type === 'ring') {
        const k = 1 - ef.life / ef.maxLife;
        ef.r = 0.14 + k * (ef.maxR - 0.14);
      } else {
        ef.x += ef.vx * dt;
        ef.y += ef.vy * dt;
        ef.vz -= 9.5 * dt;
        ef.z = Math.max(0.02, ef.z + ef.vz * dt);
      }
    }

    if (status === 'ready' || status === 'paused' || status === 'gameover') {
      return;
    }

    // --- GUEST CLIENT SIMULATION (Local zero-lag movement + smooth remote interpolation) ---
    if (isOnlineGuest()) {
      updateLocalPlayerMovement(dt);

      // Smoothly interpolate remote Host avatar (`bot`)
      if (remoteHostTarget.active) {
        const blend = 1 - Math.exp(-dt * 18);
        bot.x += (remoteHostTarget.x - bot.x) * blend;
        bot.y += (remoteHostTarget.y - bot.y) * blend;
        bot.vx = remoteHostTarget.vx;
        bot.vy = remoteHostTarget.vy;
        const bSpd = Math.hypot(bot.vx, bot.vy);
        if (bSpd > 0.4) bot.stride += bSpd * dt * 2.1;
      }
      if (bot.swingTimer > 0) bot.swingTimer = Math.max(0, bot.swingTimer - dt);

      // Smooth local ball extrapolation between Host state packets
      if (status === 'playing') {
        const effG = WORLD.gravity + ball.spin;
        ball.x += ball.vx * dt;
        ball.y += ball.vy * dt;
        ball.vz -= effG * dt;
        ball.z = Math.max(0.1, ball.z + ball.vz * dt);
        ball.trail.push({ x: ball.x, y: ball.y, z: ball.z, power: ball.isPower });
        if (ball.trail.length > 15) ball.trail.shift();
      } else if (status === 'serving' && server === 'player') {
        ball.x = player.x - 0.28;
        ball.y = player.y - 0.25;
        ball.z = Math.abs(Math.sin(performance.now() * 0.0055)) * 0.95 + 0.12;
      }

      // Send local position to Host at ~35Hz
      netSendAcc += dt;
      if (netSendAcc >= 0.028) {
        netSendAcc = 0;
        mpSession?.send({
          type: 'input',
          x: round2(player.x),
          y: round2(player.y),
          vx: round2(player.vx),
          vy: round2(player.vy)
        });
      }
      return;
    }

    // --- HOST OR SOLO SIMULATION ---
    updateLocalPlayerMovement(dt);
    if (bot.swingTimer > 0) bot.swingTimer = Math.max(0, bot.swingTimer - dt);
    if (bot.powerWindow > 0) bot.powerWindow = Math.max(0, bot.powerWindow - dt);
    if (bot.hitCooldown > 0) bot.hitCooldown = Math.max(0, bot.hitCooldown - dt);

    // Move remote guest on Host side during all active states
    if (isOnlineHost() && remoteGuestInput.active) {
      const blend = 1 - Math.exp(-dt * 20);
      bot.x += (remoteGuestInput.x - bot.x) * blend;
      bot.y += (remoteGuestInput.y - bot.y) * blend;
      bot.vx = remoteGuestInput.vx;
      bot.vy = remoteGuestInput.vy;
      const bSpd = Math.hypot(bot.vx, bot.vy);
      if (bSpd > 0.4) bot.stride += bSpd * dt * 2.1;
    }

    // Point Pause
    if (status === 'point_pause') {
      pointPauseTimer -= dt;
      if (pointPauseTimer <= 0) {
        const nextServer =
          mode === 'rally' && !isOnlineMatch()
            ? 'player'
            : (playerPts + botPts) % 2 === 0
            ? 'player'
            : 'bot';
        setupServe(nextServer);
        if (nextServer === 'player') {
          showCallout('YOUR SERVE', '#6ee7b7');
        }
      }
      if (isOnlineHost()) {
        netSendAcc += dt;
        if (netSendAcc >= 0.03) {
          netSendAcc = 0;
          broadcastStateSnapshot();
        }
      }
      return;
    }

    // Serve Waiting
    if (status === 'serving') {
      if (server === 'player') {
        ball.x = player.x - 0.28;
        ball.y = player.y - 0.25;
        ball.z = Math.abs(Math.sin(performance.now() * 0.0055)) * 0.95 + 0.12;
      } else {
        ball.x = bot.x + 0.25;
        ball.y = bot.y + 0.25;
        ball.z = Math.abs(Math.sin(performance.now() * 0.006)) * 0.9 + 0.12;
        if (!isOnlineHost()) {
          serveDelay -= dt;
          if (serveDelay <= 0) {
            startServeToss(false, false, 0);
          }
        }
      }
      if (isOnlineHost()) {
        netSendAcc += dt;
        if (netSendAcc >= 0.03) {
          netSendAcc = 0;
          broadcastStateSnapshot();
        }
      }
      return;
    }

    // Overhead Serve Toss
    if (status === 'serve_toss') {
      const actor = server === 'player' ? player : bot;
      ball.x = actor.x + (server === 'player' ? -0.18 : 0.18);
      ball.y = actor.y + (server === 'player' ? -0.22 : 0.22);
      ball.vz -= WORLD.gravity * dt;
      ball.z = Math.max(1.2, ball.z + ball.vz * dt);
      tossTimer -= dt;
      if (tossTimer <= 0) {
        status = 'playing';
        launchShot(actor, server === 'player', tossPendingPower, tossPendingAim, true);
      }
      if (isOnlineHost()) {
        netSendAcc += dt;
        if (netSendAcc >= 0.028) {
          netSendAcc = 0;
          broadcastStateSnapshot();
        }
      }
      return;
    }

    // Ball Flight Physics
    const prevY = ball.y;
    const effGravity = WORLD.gravity + ball.spin;
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
    ball.vz -= effGravity * dt;
    ball.z += ball.vz * dt;

    ball.trail.push({ x: ball.x, y: ball.y, z: ball.z, power: ball.isPower });
    if (ball.trail.length > 15) ball.trail.shift();

    // Crossing Net
    if ((prevY < 0 && ball.y >= 0) || (prevY > 0 && ball.y <= 0)) {
      ball.bouncesOnSide = 0;
      ball.side = ball.y >= 0 ? 'player' : 'bot';
      if (ball.z < WORLD.netH + 0.28) netRipple = 1.0;
      computePredictedLanding();
    }

    // Court Bounce
    if (ball.z <= 0.1) {
      ball.z = 0.1;
      const rest = SURFACES[surface].bounceRestitution;
      ball.vz = Math.max(3.1, Math.abs(ball.vz) * rest);
      ball.vy *= 0.96;
      ball.vx *= 0.96;
      ball.spin *= 0.45;
      ball.bouncesOnSide += 1;
      ball.predictedLanding = null;
      soundEngine.playTennisBounce();
      spawnBounceEffect(ball.x, ball.y);
      if (isOnlineHost()) {
        mpSession.send({ type: 'evt', kind: 'bounce', x: round2(ball.x), y: round2(ball.y) });
      }

      if (ball.bouncesOnSide >= 2) {
        const winner = ball.side === 'player' ? 'bot' : 'player';
        awardPoint(winner, winner === 'player' ? 'WINNER!' : 'DOUBLE BOUNCE');
        return;
      }
    }

    // CPU Bot AI Movement (solo mode only)
    if (!isOnlineHost()) {
      const diffCfg = DIFFICULTIES[difficulty];
      const botSpeed = mode === 'rally' ? 7.4 : diffCfg.botSpeed;
      let botTargetX = 0;
      let botTargetY = -WORLD.halfL + 0.6;

      if (ball.vy < 0) {
        if (ball.predictedLanding && ball.predictedLanding.y < 0) {
          botTargetX = clamp(ball.predictedLanding.x, -WORLD.halfW - 0.8, WORLD.halfW + 0.8);
          botTargetY = clamp(ball.predictedLanding.y - 1.15, -WORLD.halfL - 2.2, -2.0);
        } else {
          botTargetX = clamp(ball.x + ball.vx * 0.28, -WORLD.halfW - 0.8, WORLD.halfW + 0.8);
          botTargetY = clamp(ball.y - 1.0, -WORLD.halfL - 2.2, -2.0);
        }
      }

      const bdx = botTargetX - bot.x;
      const bdy = botTargetY - bot.y;
      const bdist = Math.hypot(bdx, bdy);
      if (bdist > 0.1) {
        const bStep = Math.min(bdist, botSpeed * dt);
        bot.vx = (bdx / bdist) * (bStep / dt);
        bot.vy = (bdy / bdist) * (bStep / dt);
        bot.x += (bdx / bdist) * bStep;
        bot.y += (bdy / bdist) * bStep;
        bot.stride += bStep * 2.2;
        if (Math.abs(bot.vx) > 0.5) bot.facing = Math.sign(bot.vx);
      } else {
        bot.vx *= 0.8;
        bot.vy *= 0.8;
      }
    }

    // Near Player Racket Strike
    if (ball.vy > 0 && ball.y > 0.8 && player.hitCooldown <= 0) {
      const dx = ball.x - player.x;
      const dy = ball.y - player.y;
      const dist = Math.hypot(dx, dy);
      const reach = player.powerWindow > 0 ? 1.88 : 1.48;
      if (dist <= reach && ball.z < 2.75) {
        const isPower = player.powerWindow > 0;
        const moveAim = clamp(player.vx / 8.4, -1, 1);
        const offsetAim = clamp(dx / 1.4, -1, 1);
        const aim = clamp(moveAim * 0.55 + offsetAim * 0.65, -1, 1);
        player.powerWindow = 0;
        launchShot(player, true, isPower, aim, false);
        return;
      }
    }

    // Far Player (Guest or CPU) Racket Strike
    if (ball.vy < 0 && ball.y < -0.8 && bot.hitCooldown <= 0) {
      const dx = ball.x - bot.x;
      const dy = ball.y - bot.y;
      const dist = Math.hypot(dx, dy);
      const reach = isOnlineHost() && bot.powerWindow > 0 ? 1.88 : 1.48;
      if (dist <= reach && ball.z < 2.75) {
        if (isOnlineHost()) {
          const isPower = bot.powerWindow > 0;
          const moveAim = clamp(bot.vx / 8.4, -1, 1);
          const offsetAim = clamp(dx / 1.4, -1, 1);
          const aim = clamp(moveAim * 0.55 + offsetAim * 0.65, -1, 1);
          bot.powerWindow = 0;
          launchShot(bot, false, isPower, aim, false);
        } else {
          const diffCfg = DIFFICULTIES[difficulty];
          const botPower = mode !== 'rally' && Math.random() < diffCfg.powerChance;
          launchShot(bot, false, botPower, 0, false);
        }
        return;
      }
    }

    // Out / Past Baseline Resolution
    if (ball.y > WORLD.apronNear) {
      awardPoint('bot', 'UNRETURNED');
    } else if (ball.y < WORLD.apronFar) {
      awardPoint('player', 'BASELINE WINNER!');
    } else if (Math.abs(ball.x) > WORLD.apronW) {
      const winner = ball.side === 'player' ? 'bot' : 'player';
      awardPoint(winner, winner === 'player' ? 'CROSS-COURT WINNER!' : 'PASSED WIDE');
    }

    // Broadcast authoritative snapshot to Guest (~35Hz)
    if (isOnlineHost()) {
      netSendAcc += dt;
      if (netSendAcc >= 0.028) {
        netSendAcc = 0;
        broadcastStateSnapshot();
      }
    }
  }

  // --- Rendering Helpers ---
  function fillCourtQuad(x1, y1, x2, y2, fillStyle) {
    const p1 = project(x1, y1, 0);
    const p2 = project(x2, y1, 0);
    const p3 = project(x2, y2, 0);
    const p4 = project(x1, y2, 0);
    ctx.fillStyle = fillStyle;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.lineTo(p4.x, p4.y);
    ctx.closePath();
    ctx.fill();
  }

  function strokeCourtLine(x1, y1, x2, y2, lineWidth = 2.6, color) {
    const p1 = project(x1, y1, 0);
    const p2 = project(x2, y2, 0);
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }

  function drawStadiumAndCourt(now) {
    const pal = SURFACES[surface];
    const t = now * 0.001;

    const skyGrad = ctx.createLinearGradient(0, 0, 0, 190);
    skyGrad.addColorStop(0, '#040812');
    skyGrad.addColorStop(0.55, pal.stadiumTop);
    skyGrad.addColorStop(1, pal.apronTop);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);

    for (let r = 0; r < 5; r++) {
      ctx.fillStyle = r % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, 4 + r * 15, W, 14);
    }

    for (const c of crowdDots) {
      const bob = Math.sin(t * 1.4 + c.phase) * 0.6;
      ctx.fillStyle = c.color;
      ctx.globalAlpha = 0.24;
      ctx.beginPath();
      ctx.arc(c.x, c.y + bob, c.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const leftLight = ctx.createRadialGradient(W * 0.16, 10, 8, W * 0.28, 180, 320);
    leftLight.addColorStop(0, 'rgba(224, 242, 254, 0.18)');
    leftLight.addColorStop(1, 'rgba(224, 242, 254, 0)');
    ctx.fillStyle = leftLight;
    ctx.fillRect(0, 0, W, 420);

    const rightLight = ctx.createRadialGradient(W * 0.84, 10, 8, W * 0.72, 180, 320);
    rightLight.addColorStop(0, 'rgba(224, 242, 254, 0.18)');
    rightLight.addColorStop(1, 'rgba(224, 242, 254, 0)');
    ctx.fillStyle = rightLight;
    ctx.fillRect(0, 0, W, 420);

    const apronGrad = ctx.createLinearGradient(0, project(0, WORLD.apronFar, 0).y, 0, H);
    apronGrad.addColorStop(0, pal.apronTop);
    apronGrad.addColorStop(1, pal.apronBottom);
    fillCourtQuad(-18, WORLD.apronFar, 18, WORLD.apronNear + 4, apronGrad);

    const wallLeftBot = project(-13.5, WORLD.apronFar + 0.4, 0);
    const wallRightBot = project(13.5, WORLD.apronFar + 0.4, 0);
    const wallLeftTop = project(-13.5, WORLD.apronFar + 0.4, 1.85);
    const wallRightTop = project(13.5, WORLD.apronFar + 0.4, 1.85);

    ctx.fillStyle = pal.wall;
    ctx.beginPath();
    ctx.moveTo(wallLeftTop.x, wallLeftTop.y);
    ctx.lineTo(wallRightTop.x, wallRightTop.y);
    ctx.lineTo(wallRightBot.x, wallRightBot.y);
    ctx.lineTo(wallLeftBot.x, wallLeftBot.y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = pal.wallAccent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wallLeftTop.x, wallLeftTop.y);
    ctx.lineTo(wallRightTop.x, wallRightTop.y);
    ctx.stroke();

    const wallMid = project(0, WORLD.apronFar + 0.4, 0.92);
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.font = '800 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      isOnlineMatch() ? `LIVE 1v1   •   ROOM ${mpRoomCode}   •   ACE OPEN` : 'ACE OPEN   •   GRAND ARENA   •   ACE OPEN',
      wallMid.x,
      wallMid.y
    );
    ctx.restore();

    const strips = 10;
    const stripLen = (WORLD.halfL * 2) / strips;
    for (let i = 0; i < strips; i++) {
      const y1 = -WORLD.halfL + i * stripLen;
      const y2 = y1 + stripLen;
      fillCourtQuad(-WORLD.halfW, y1, WORLD.halfW, y2, i % 2 === 0 ? pal.courtA : pal.courtB);
    }

    const sheen = ctx.createLinearGradient(0, project(0, -WORLD.halfL, 0).y, 0, project(0, WORLD.halfL, 0).y);
    sheen.addColorStop(0, 'rgba(0, 0, 0, 0.14)');
    sheen.addColorStop(0.45, 'rgba(255, 255, 255, 0.05)');
    sheen.addColorStop(1, 'rgba(0, 0, 0, 0.1)');
    fillCourtQuad(-WORLD.halfW, -WORLD.halfL, WORLD.halfW, WORLD.halfL, sheen);

    const L = pal.line;
    strokeCourtLine(-WORLD.halfW, -WORLD.halfL, WORLD.halfW, -WORLD.halfL, 2.2, L);
    strokeCourtLine(-WORLD.halfW, WORLD.halfL, WORLD.halfW, WORLD.halfL, 3.6, L);
    strokeCourtLine(-WORLD.halfW, -WORLD.halfL, -WORLD.halfW, WORLD.halfL, 2.8, L);
    strokeCourtLine(WORLD.halfW, -WORLD.halfL, WORLD.halfW, WORLD.halfL, 2.8, L);
    strokeCourtLine(-WORLD.singlesHalfW, -WORLD.halfL, -WORLD.singlesHalfW, WORLD.halfL, 2.5, L);
    strokeCourtLine(WORLD.singlesHalfW, -WORLD.halfL, WORLD.singlesHalfW, WORLD.halfL, 2.5, L);
    strokeCourtLine(-WORLD.singlesHalfW, -WORLD.serviceL, WORLD.singlesHalfW, -WORLD.serviceL, 2.3, L);
    strokeCourtLine(-WORLD.singlesHalfW, WORLD.serviceL, WORLD.singlesHalfW, WORLD.serviceL, 2.8, L);
    strokeCourtLine(0, -WORLD.serviceL, 0, WORLD.serviceL, 2.4, L);
    strokeCourtLine(0, -WORLD.halfL, 0, -WORLD.halfL + 0.5, 2.2, L);
    strokeCourtLine(0, WORLD.halfL, 0, WORLD.halfL - 0.55, 3.0, L);

    drawUmpireChair();
  }

  function drawUmpireChair() {
    const base = project(-WORLD.halfW - 1.55, 0, 0);
    const seat = project(-WORLD.halfW - 1.55, 0, 2.05);
    const s = base.scale;

    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.beginPath();
    ctx.ellipse(base.x + 8, base.y + 2, 0.55 * s, 0.22 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = Math.max(1.5, 0.07 * s);
    ctx.beginPath();
    ctx.moveTo(base.x - 0.34 * s, base.y);
    ctx.lineTo(seat.x - 0.24 * s, seat.y);
    ctx.moveTo(base.x + 0.34 * s, base.y);
    ctx.lineTo(seat.x + 0.24 * s, seat.y);
    for (let k = 0.25; k <= 0.75; k += 0.25) {
      const ly = base.y + (seat.y - base.y) * k;
      ctx.moveTo(base.x - 0.28 * s, ly);
      ctx.lineTo(base.x + 0.28 * s, ly);
    }
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(seat.x - 0.36 * s, seat.y - 0.14 * s, 0.72 * s, 0.16 * s);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(seat.x - 0.38 * s, seat.y - 0.68 * s, 0.14 * s, 0.56 * s);

    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(seat.x + 0.04 * s, seat.y - 0.52 * s, 0.2 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(seat.x - 0.15 * s, seat.y - 0.35 * s, 0.36 * s, 0.24 * s);
    ctx.restore();
  }

  function drawNet() {
    const postX = WORLD.halfW + 0.58;
    const leftBot = project(-postX, 0, 0);
    const rightBot = project(postX, 0, 0);
    const leftTop = project(-postX, 0, WORLD.netH);
    const rightTop = project(postX, 0, WORLD.netH);
    const midBot = project(0, 0, 0);
    const midTop = project(0, 0, WORLD.netH * 0.91);

    const rippleOffset = netRipple > 0 ? Math.sin(performance.now() * 0.04) * netRipple * 3 : 0;

    ctx.save();
    const shLeft = project(-postX, 0.65, 0);
    const shRight = project(postX, 0.65, 0);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.moveTo(leftBot.x, leftBot.y);
    ctx.lineTo(rightBot.x, rightBot.y);
    ctx.lineTo(shRight.x, shRight.y);
    ctx.lineTo(shLeft.x, shLeft.y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(10, 16, 28, 0.32)';
    ctx.beginPath();
    ctx.moveTo(leftTop.x, leftTop.y);
    ctx.quadraticCurveTo(midTop.x, midTop.y + rippleOffset, rightTop.x, rightTop.y);
    ctx.lineTo(rightBot.x, rightBot.y);
    ctx.lineTo(leftBot.x, leftBot.y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(226, 232, 240, 0.32)';
    ctx.lineWidth = 1;

    const vCount = 34;
    for (let i = 1; i < vCount; i++) {
      const f = i / vCount;
      const wx = -postX + f * (postX * 2);
      const topH = WORLD.netH * (1 - 0.09 * Math.sin(f * Math.PI));
      const pBot = project(wx, 0, 0);
      const pTop = project(wx, 0, topH);
      ctx.beginPath();
      ctx.moveTo(pBot.x, pBot.y);
      ctx.lineTo(pTop.x, pTop.y + rippleOffset * Math.sin(f * Math.PI));
      ctx.stroke();
    }

    for (let h = 0.22; h < WORLD.netH - 0.08; h += 0.24) {
      const pL = project(-postX, 0, h);
      const pM = project(0, 0, h * 0.92);
      const pR = project(postX, 0, h);
      ctx.beginPath();
      ctx.moveTo(pL.x, pL.y);
      ctx.quadraticCurveTo(pM.x, pM.y + rippleOffset * 0.6, pR.x, pR.y);
      ctx.stroke();
    }

    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(leftTop.x, leftTop.y);
    ctx.quadraticCurveTo(midTop.x, midTop.y + rippleOffset, rightTop.x, rightTop.y);
    ctx.stroke();

    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(midBot.x, midBot.y);
    ctx.lineTo(midTop.x, midTop.y + rippleOffset);
    ctx.stroke();

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(leftBot.x, leftBot.y);
    ctx.lineTo(leftTop.x, leftTop.y - 2);
    ctx.moveTo(rightBot.x, rightBot.y);
    ctx.lineTo(rightTop.x, rightTop.y - 2);
    ctx.stroke();

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(leftBot.x - 1, leftBot.y);
    ctx.lineTo(leftTop.x - 1, leftTop.y - 2);
    ctx.moveTo(rightBot.x - 1, rightBot.y);
    ctx.lineTo(rightTop.x - 1, rightTop.y - 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawHumanPlayer(entity, isPlayer, now) {
    const foot = project(entity.x, entity.y, 0);
    const s = foot.scale;
    const t = now * 0.001;
    const speed = Math.hypot(entity.vx, entity.vy);
    const running = speed > 0.45;
    const idleBounce = running
      ? Math.abs(Math.sin(entity.stride)) * 0.09
      : Math.sin(t * 4.5 + (isPlayer ? 0 : 1.5)) * 0.03;

    const swingActive = entity.swingTimer > 0;
    const swingP = swingActive ? 1 - entity.swingTimer / entity.swingDuration : 0;
    const isServeSwing = swingActive && entity.swingType === 'serve';
    const isBackhand = swingActive && entity.swingType === 'backhand';
    const isPowerReady = entity.powerWindow > 0;

    const kit = isPlayer
      ? {
          shirt: '#0284c7',
          shirtTrim: '#38bdf8',
          shorts: '#0f172a',
          skin: '#f1c29b',
          skinShade: '#d9a075',
          hair: '#1e1b2e',
          headband: '#38bdf8',
          shoe: '#f8fafc',
          shoeAccent: '#0ea5e9',
          racket: '#00f5ff'
        }
      : {
          shirt: '#e11d48',
          shirtTrim: '#fda4af',
          shorts: '#1e293b',
          skin: '#e8b691',
          skinShade: '#ce956d',
          hair: '#2d1c12',
          headband: '#fb7185',
          shoe: '#f8fafc',
          shoeAccent: '#f43f5e',
          racket: '#fb7185'
        };

    ctx.save();
    ctx.translate(foot.x, foot.y);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.beginPath();
    ctx.ellipse(0.08 * s, 0.04 * s, 0.52 * s, 0.22 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isPowerReady) {
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.9)';
      ctx.lineWidth = Math.max(2, 0.06 * s);
      ctx.beginPath();
      ctx.ellipse(0, 0, 0.85 * s, 0.36 * s, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    const jumpZ = isServeSwing ? Math.sin(swingP * Math.PI) * 0.34 : idleBounce;
    const bodyShiftX = clamp(entity.vx * 0.025, -0.18, 0.18) * s;

    const strideSin = running ? Math.sin(entity.stride) : 0;
    const leftFootX = -0.22 * s + strideSin * 0.16 * s;
    const rightFootX = 0.22 * s - strideSin * 0.16 * s;
    const leftFootY = -(running ? Math.max(0, strideSin) * 0.14 * s : 0);
    const rightFootY = -(running ? Math.max(0, -strideSin) * 0.14 * s : 0);

    const hipY = -(0.86 + jumpZ) * s;
    const hipX = bodyShiftX * 0.5;

    drawLeg(ctx, hipX - 0.15 * s, hipY, leftFootX, leftFootY, s, kit);
    drawLeg(ctx, hipX + 0.15 * s, hipY, rightFootX, rightFootY, s, kit);

    ctx.fillStyle = kit.shorts;
    ctx.beginPath();
    ctx.moveTo(hipX - 0.28 * s, hipY - 0.08 * s);
    ctx.lineTo(hipX + 0.28 * s, hipY - 0.08 * s);
    ctx.lineTo(hipX + 0.31 * s, hipY + 0.26 * s);
    ctx.lineTo(hipX + 0.05 * s, hipY + 0.26 * s);
    ctx.lineTo(hipX, hipY + 0.12 * s);
    ctx.lineTo(hipX - 0.05 * s, hipY + 0.26 * s);
    ctx.lineTo(hipX - 0.31 * s, hipY + 0.26 * s);
    ctx.closePath();
    ctx.fill();

    const torsoTopY = hipY - 0.62 * s;
    const torsoLeanX = bodyShiftX * 0.85;
    const shoulderW = 0.34 * s;

    ctx.fillStyle = kit.shirt;
    ctx.beginPath();
    ctx.moveTo(torsoLeanX - shoulderW, torsoTopY);
    ctx.quadraticCurveTo(torsoLeanX, torsoTopY - 0.07 * s, torsoLeanX + shoulderW, torsoTopY);
    ctx.lineTo(hipX + 0.25 * s, hipY - 0.04 * s);
    ctx.lineTo(hipX - 0.25 * s, hipY - 0.04 * s);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = kit.shirtTrim;
    ctx.lineWidth = Math.max(1.5, 0.065 * s);
    ctx.beginPath();
    ctx.moveTo(torsoLeanX - shoulderW * 0.88, torsoTopY + 0.06 * s);
    ctx.lineTo(hipX - 0.22 * s, hipY - 0.08 * s);
    ctx.moveTo(torsoLeanX + shoulderW * 0.88, torsoTopY + 0.06 * s);
    ctx.lineTo(hipX + 0.22 * s, hipY - 0.08 * s);
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(torsoLeanX, torsoTopY + 0.02 * s, 0.12 * s, 0.05 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    const offSide = isBackhand ? 1 : -1;
    const offShoulderX = torsoLeanX + offSide * shoulderW * 0.92;
    const offShoulderY = torsoTopY + 0.08 * s;
    const offHandX =
      isServeSwing && swingP < 0.55 ? offShoulderX - 0.1 * s : offShoulderX + offSide * 0.24 * s;
    const offHandY =
      isServeSwing && swingP < 0.55
        ? offShoulderY - 0.55 * s
        : offShoulderY + 0.26 * s + Math.sin(entity.stride) * 0.06 * s;

    ctx.strokeStyle = kit.skin;
    ctx.lineWidth = Math.max(2.5, 0.115 * s);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(offShoulderX, offShoulderY);
    ctx.lineTo(offHandX, offHandY);
    ctx.stroke();

    const headX = torsoLeanX;
    const headY = torsoTopY - 0.24 * s;
    const headR = 0.2 * s;

    ctx.fillStyle = kit.skinShade;
    ctx.fillRect(headX - 0.07 * s, torsoTopY - 0.08 * s, 0.14 * s, 0.11 * s);

    ctx.fillStyle = kit.skin;
    ctx.beginPath();
    ctx.arc(headX, headY, headR, 0, Math.PI * 2);
    ctx.fill();

    if (isPlayer) {
      ctx.fillStyle = kit.hair;
      ctx.beginPath();
      ctx.arc(headX, headY - 0.02 * s, headR * 1.02, Math.PI * 0.88, Math.PI * 2.12);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(headX, headY + 0.02 * s, headR * 0.92, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = kit.headband;
      ctx.lineWidth = Math.max(2, 0.075 * s);
      ctx.beginPath();
      ctx.moveTo(headX - headR * 0.96, headY - 0.03 * s);
      ctx.quadraticCurveTo(headX, headY + 0.03 * s, headX + headR * 0.96, headY - 0.03 * s);
      ctx.stroke();
    } else {
      ctx.fillStyle = kit.hair;
      ctx.beginPath();
      ctx.arc(headX, headY - 0.03 * s, headR * 1.03, Math.PI, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = kit.headband;
      ctx.lineWidth = Math.max(2, 0.07 * s);
      ctx.beginPath();
      ctx.moveTo(headX - headR * 0.95, headY - 0.05 * s);
      ctx.lineTo(headX + headR * 0.95, headY - 0.05 * s);
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(headX - 0.065 * s, headY + 0.02 * s, Math.max(1.2, 0.028 * s), 0, Math.PI * 2);
      ctx.arc(headX + 0.065 * s, headY + 0.02 * s, Math.max(1.2, 0.028 * s), 0, Math.PI * 2);
      ctx.fill();
    }

    const racketSide = isBackhand ? -1 : 1;
    const rShoulderX = torsoLeanX + racketSide * shoulderW * 0.92;
    const rShoulderY = torsoTopY + 0.08 * s;

    let armAngle;
    if (isServeSwing) {
      armAngle = -Math.PI * 0.85 + swingP * Math.PI * 1.35;
    } else if (swingActive) {
      const whip = Math.sin(swingP * Math.PI);
      armAngle = racketSide > 0 ? 0.55 - whip * 2.05 : Math.PI - 0.55 + whip * 2.05;
    } else {
      armAngle = racketSide > 0 ? 0.35 + Math.sin(t * 4) * 0.05 : Math.PI - 0.35;
    }

    const handX = rShoulderX + Math.cos(armAngle) * 0.42 * s;
    const handY = rShoulderY + Math.sin(armAngle) * 0.42 * s;

    ctx.strokeStyle = kit.skin;
    ctx.lineWidth = Math.max(2.6, 0.12 * s);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(rShoulderX, rShoulderY);
    ctx.lineTo(handX, handY);
    ctx.stroke();

    ctx.strokeStyle = kit.headband;
    ctx.lineWidth = Math.max(2.2, 0.11 * s);
    ctx.beginPath();
    ctx.moveTo(handX - Math.cos(armAngle) * 0.09 * s, handY - Math.sin(armAngle) * 0.09 * s);
    ctx.lineTo(handX, handY);
    ctx.stroke();

    ctx.save();
    ctx.translate(handX, handY);
    const racketAngle = armAngle + (swingActive ? (racketSide > 0 ? -0.35 : 0.35) : -0.45 * racketSide);
    ctx.rotate(racketAngle);

    if (swingActive && swingP > 0.15 && swingP < 0.72) {
      ctx.strokeStyle = isPowerReady || ball.isPower ? 'rgba(253, 224, 71, 0.5)' : 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = Math.max(3, 0.18 * s);
      ctx.beginPath();
      ctx.arc(0, 0, 0.58 * s, -0.75, 0.45);
      ctx.stroke();
    }

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = Math.max(2.4, 0.075 * s);
    ctx.beginPath();
    ctx.moveTo(-0.04 * s, 0);
    ctx.lineTo(0.24 * s, 0);
    ctx.stroke();

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = Math.max(1.5, 0.045 * s);
    ctx.beginPath();
    ctx.moveTo(0.22 * s, 0);
    ctx.lineTo(0.36 * s, -0.1 * s);
    ctx.moveTo(0.22 * s, 0);
    ctx.lineTo(0.36 * s, 0.1 * s);
    ctx.stroke();

    ctx.fillStyle = isPowerReady ? 'rgba(253, 224, 71, 0.34)' : 'rgba(248, 250, 252, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0.56 * s, 0, 0.25 * s, 0.17 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0.36 * s, 0);
    ctx.lineTo(0.76 * s, 0);
    ctx.moveTo(0.56 * s, -0.15 * s);
    ctx.lineTo(0.56 * s, 0.15 * s);
    ctx.stroke();

    ctx.strokeStyle = isPowerReady ? '#fde047' : kit.racket;
    ctx.lineWidth = Math.max(2, 0.06 * s);
    ctx.beginPath();
    ctx.ellipse(0.56 * s, 0, 0.25 * s, 0.17 * s, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
    ctx.restore();
  }

  function drawLeg(c, hipX, hipY, footX, footY, s, kit) {
    const kneeX = (hipX + footX) * 0.5;
    const kneeY = (hipY + footY) * 0.5;

    c.strokeStyle = kit.skinShade;
    c.lineWidth = Math.max(2.6, 0.13 * s);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(hipX, hipY + 0.12 * s);
    c.lineTo(kneeX, kneeY);
    c.lineTo(footX, footY - 0.06 * s);
    c.stroke();

    c.strokeStyle = '#f8fafc';
    c.lineWidth = Math.max(2.6, 0.135 * s);
    c.beginPath();
    c.moveTo(footX, footY - 0.2 * s);
    c.lineTo(footX, footY - 0.04 * s);
    c.stroke();

    c.fillStyle = kit.shoe;
    c.beginPath();
    c.ellipse(footX, footY, 0.14 * s, 0.075 * s, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = kit.shoeAccent;
    c.fillRect(footX - 0.11 * s, footY + 0.01 * s, 0.22 * s, 0.035 * s);
  }

  function drawLandingMarker(now) {
    if (!ball.predictedLanding || ball.vy <= 0) return;
    const { x, y } = ball.predictedLanding;
    if (Math.abs(x) > WORLD.apronW || y > WORLD.apronNear) return;
    const p = project(x, y, 0.02);
    const pulse = 0.85 + Math.sin(now * 0.012) * 0.18;
    const rx = 0.42 * p.scale * pulse;
    const ry = 0.18 * p.scale * pulse;

    ctx.save();
    ctx.strokeStyle = ball.isPower ? 'rgba(253, 224, 71, 0.85)' : 'rgba(110, 231, 183, 0.82)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = ball.isPower ? 'rgba(253, 224, 71, 0.22)' : 'rgba(110, 231, 183, 0.18)';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, rx * 0.48, ry * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawBall(now) {
    const sh = project(ball.x, ball.y, 0.02);
    const shScale = Math.max(0.38, 1 - ball.z / 5.5);
    ctx.fillStyle = `rgba(0, 0, 0, ${0.42 * shScale})`;
    ctx.beginPath();
    ctx.ellipse(sh.x, sh.y, 0.22 * sh.scale * shScale, 0.1 * sh.scale * shScale, 0, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < ball.trail.length; i++) {
      const tp = ball.trail[i];
      const frac = (i + 1) / ball.trail.length;
      const pp = project(tp.x, tp.y, tp.z);
      const r = Math.max(2, (0.09 + frac * 0.11) * pp.scale);
      ctx.fillStyle = tp.power
        ? `rgba(253, 224, 71, ${frac * 0.52})`
        : `rgba(217, 249, 157, ${frac * 0.34})`;
      ctx.beginPath();
      ctx.arc(pp.x, pp.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const bp = project(ball.x, ball.y, ball.z);
    if (status === 'serving' && server === 'player') {
      const pulse = 14 + Math.sin(now * 0.009) * 5;
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, pulse, 0, Math.PI * 2);
      ctx.stroke();
    }

    const radius = clamp(0.18 * bp.scale, 4.5, 13.5);
    ctx.save();
    ctx.shadowColor = ball.isPower ? '#fde047' : '#bef264';
    ctx.shadowBlur = ball.isPower ? 18 : 9;

    const grad = ctx.createRadialGradient(bp.x - radius * 0.3, bp.y - radius * 0.3, 1, bp.x, bp.y, radius);
    grad.addColorStop(0, '#fefce8');
    grad.addColorStop(0.55, ball.isPower ? '#facc15' : '#bef264');
    grad.addColorStop(1, ball.isPower ? '#ea580c' : '#65a30d');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(bp.x, bp.y, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.lineWidth = Math.max(1, radius * 0.16);
    const spinAng = (now * 0.012) % (Math.PI * 2);
    ctx.beginPath();
    ctx.arc(bp.x, bp.y, radius * 0.65, spinAng, spinAng + 2.0);
    ctx.stroke();
    ctx.restore();
  }

  function drawEffects() {
    for (const ef of effects) {
      const alpha = Math.max(0, ef.life / ef.maxLife);
      const p = project(ef.x, ef.y, ef.z || 0.02);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (ef.type === 'ring') {
        ctx.strokeStyle = ef.color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, ef.r * p.scale, ef.r * p.scale * 0.42, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = ef.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, ef.size * alpha, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function renderFrame(now) {
    ctx.save();
    if (shakeMag > 0.1) {
      ctx.translate((Math.random() - 0.5) * shakeMag, (Math.random() - 0.5) * shakeMag);
    }

    drawStadiumAndCourt(now);
    drawLandingMarker(now);
    drawEffects();

    drawHumanPlayer(bot, false, now);
    if (ball.y < 0) drawBall(now);

    drawNet();

    if (ball.y >= 0 && ball.y < player.y) {
      drawBall(now);
      drawHumanPlayer(player, true, now);
    } else {
      drawHumanPlayer(player, true, now);
      if (ball.y >= 0) drawBall(now);
    }

    ctx.restore();
  }

  // --- Side Panel Lists ---
  function renderModeList() {
    const tennisStats = getGameStats('tennis');
    const availableModes =
      playType === 'online'
        ? [TENNIS_MODES.tiebreak, TENNIS_MODES.proset]
        : Object.values(TENNIS_MODES);

    modeListEl.innerHTML = availableModes
      .map((m) => {
        const best = tennisStats.byMode?.[m.id]?.best || 0;
        const disabled = isOnlineGuest() ? 'disabled' : '';
        return `
          <button class="choice-card ${m.id === mode ? 'active-emerald' : ''}" data-tn-mode="${m.id}" type="button" ${disabled}>
            <div class="choice-main">
              <span class="choice-title">${m.label}</span>
              <span class="choice-sub">${m.badge}</span>
            </div>
            <div class="choice-meta">BEST ${best}</div>
          </button>
        `;
      })
      .join('');

    modeListEl.querySelectorAll('[data-tn-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isOnlineGuest()) return;
        const next = btn.dataset.tnMode;
        if (next === mode) return;
        soundEngine.playUiClick();
        mode = next;
        updateSettings({ tennisMode: next });
        if (isOnlineHost()) {
          mpSession.send({ type: 'config', mode, surface });
          resetMatch('playing');
        } else if (playType === 'cpu') {
          resetMatch('ready');
        }
        renderModeList();
      });
    });
  }

  tabCpuBtn.addEventListener('click', () => {
    soundEngine.playUiClick();
    setPlayType('cpu');
  });

  tabOnlineBtn.addEventListener('click', () => {
    soundEngine.playUiClick();
    setPlayType('online');
  });

  container.querySelectorAll('[data-tn-diff]').forEach((btn) => {
    btn.addEventListener('click', () => {
      difficulty = btn.dataset.tnDiff;
      updateSettings({ tennisDifficulty: difficulty });
      container.querySelectorAll('[data-tn-diff]').forEach((b) =>
        b.classList.toggle('active-emerald', b.dataset.tnDiff === difficulty)
      );
      soundEngine.playUiClick();
      syncScoreboard();
    });
  });

  container.querySelectorAll('[data-tn-surface]').forEach((btn) => {
    btn.addEventListener('click', () => {
      surface = btn.dataset.tnSurface;
      updateSettings({ tennisSurface: surface });
      container.querySelectorAll('[data-tn-surface]').forEach((b) =>
        b.classList.toggle('active-emerald', b.dataset.tnSurface === surface)
      );
      soundEngine.playUiClick();
      if (isOnlineHost()) {
        mpSession.send({ type: 'config', mode, surface });
      }
    });
  });

  ovCopyBtn.addEventListener('click', () => {
    soundEngine.playUiClick();
    if (mpRoomCode) copyToClipboard(buildInviteUrl(mpRoomCode), ovCopyBtn);
  });

  ovInviteTrigger.addEventListener('click', () => {
    soundEngine.playUiClick();
    createOnlineRoom();
  });

  // --- Pointer & Keyboard Events ---
  function pointerToWorld(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const sx = ((clientX - rect.left) / rect.width) * W;
    const sy = ((clientY - rect.top) / rect.height) * H;
    const pt = screenToCourt(sx, sy);
    return {
      x: clamp(pt.x, -WORLD.halfW - 1.1, WORLD.halfW + 1.1),
      y: clamp(pt.y, 1.8, WORLD.halfL + 2.4)
    };
  }

  function onPointerMove(e) {
    if (status !== 'playing' && status !== 'serving' && status !== 'point_pause') return;
    pointerTarget = pointerToWorld(e.clientX, e.clientY);
  }

  function onPointerDown(e) {
    if (e.target !== canvas) return;
    pointerTarget = pointerToWorld(e.clientX, e.clientY);
    triggerPlayerAction();
  }

  function onKeyDown(e) {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault();
    }
    const k = e.key.toLowerCase();
    keys.add(k);
    if (e.key === ' ') {
      triggerPlayerAction();
    } else if (k === 'p') {
      togglePause();
    } else if (k === 'r' && !isOnlineMatch()) {
      resetMatch('playing');
    }
  }

  function onKeyUp(e) {
    keys.delete(e.key.toLowerCase());
  }

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  startBtn.addEventListener('click', () => {
    soundEngine.playUiClick();
    if (playType === 'online' && mpStatus !== 'connected') {
      createOnlineRoom();
      return;
    }
    if (isOnlineGuest()) {
      mpSession?.send({ type: 'cmd', cmd: status === 'paused' ? 'pause' : 'start' });
      return;
    }
    if (status === 'paused') togglePause();
    else resetMatch('playing');
  });

  pauseBtn.addEventListener('click', () => {
    if (
      status === 'playing' ||
      status === 'paused' ||
      status === 'serving' ||
      status === 'serve_toss' ||
      status === 'point_pause'
    ) {
      togglePause();
    }
  });

  restartBtn.addEventListener('click', () => {
    soundEngine.playUiClick();
    if (isOnlineGuest()) {
      mpSession?.send({ type: 'cmd', cmd: 'start' });
    } else if (playType === 'cpu' || isOnlineHost()) {
      resetMatch('playing');
    }
  });

  // --- Main Loop ---
  let lastMs = performance.now();
  let rafId = 0;

  function loop(now) {
    const dt = Math.min(0.04, Math.max(0.001, (now - lastMs) / 1000));
    lastMs = now;
    update(dt);
    renderFrame(now);
    rafId = requestAnimationFrame(loop);
  }

  // Boot: auto-join room if user opened a shared invite URL!
  renderModeList();
  const incomingRoom = getRoomCodeFromLocation();
  if (incomingRoom) {
    joinOnlineRoom(incomingRoom);
  } else {
    resetMatch('ready');
  }
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    clearTimeout(calloutTimer);
    closeMultiplayerSession(false);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  };
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function round2(n) {
  return Math.round(n * 100) / 100;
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

function escapeAttr(str) {
  return String(str).replace(/"/g, '&quot;');
}
