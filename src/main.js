import './styles/main.css';
import './styles/puzzles.css';
import { getStore, updateSettings } from './state/storage.js';
import { soundEngine } from './audio/soundEngine.js';
import { icons } from './ui/icons.js';
import { GAMES, getGameById } from './games/registry.js';
import { mountHomeView } from './ui/homeView.js';
import { mountStatsView } from './ui/statsView.js';
import { mountSettingsView } from './ui/settingsView.js';

const NAV_TABS = [
  { id: 'home', label: 'Games', icon: icons.gamepad },
  { id: 'stats', label: 'Stats', icon: icons.stats },
  { id: 'settings', label: 'Settings', icon: icons.settings }
];

const STATIC_VIEWS = {
  home: mountHomeView,
  stats: mountStatsView,
  settings: mountSettingsView
};

const app = document.getElementById('app');

app.innerHTML = `
  <div class="app-shell" id="app-shell" data-route-view="home" data-game-accent="">
    <header class="top-nav">
      <button class="brand-btn" id="brand-home" type="button" aria-label="Arcade Hub Home">
        <span class="brand-mark"><span class="brand-mark-inner">${icons.brandLogo}</span></span>
        <span class="brand-title">ARCADE HUB</span>
      </button>

      <nav class="nav-links" aria-label="Primary Navigation">
        ${NAV_TABS.map(
          (tab) => `
          <button class="nav-link" data-nav-tab="${tab.id}" type="button">
            <span class="icon icon-sm">${tab.icon}</span>
            <span>${tab.label}</span>
          </button>
        `
        ).join('')}
      </nav>

      <div class="nav-actions">
        <button class="icon-btn" id="header-audio-btn" type="button" title="Toggle Sound (M)" aria-label="Toggle Sound">
          <span class="icon" id="header-audio-icon">${icons.volumeOn}</span>
        </button>
      </div>
    </header>

    <main class="main-content" id="view-root"></main>

    <nav class="mobile-tab-bar" aria-label="Mobile Navigation">
      ${NAV_TABS.map(
        (tab) => `
        <button class="mobile-tab" data-nav-tab="${tab.id}" type="button">
          <span class="icon">${tab.icon}</span>
          <span>${tab.label}</span>
        </button>
      `
      ).join('')}
    </nav>
  </div>
`;

const appShell = document.getElementById('app-shell');
const topNav = appShell.querySelector('.top-nav');
const viewRoot = document.getElementById('view-root');
const audioBtn = document.getElementById('header-audio-btn');
const audioIcon = document.getElementById('header-audio-icon');

let currentRouteKey = 'home';
let cleanupView = null;

function syncNavScroll() {
  topNav.classList.toggle('is-scrolled', window.scrollY > 16);
}

function syncHeader() {
  const { settings } = getStore();
  const audible = settings.sfxEnabled && settings.masterVolume > 0.01;
  audioIcon.innerHTML = audible ? icons.volumeOn : icons.volumeOff;
  audioBtn.classList.toggle('muted', !audible);
  audioBtn.title = audible ? 'Mute Sound (M)' : 'Unmute Sound (M)';
}

function resolveRoute(raw) {
  const cleaned = String(raw || '').replace(/^#\/?/, '').trim();
  const qIndex = cleaned.indexOf('?');
  const pathPart = qIndex >= 0 ? cleaned.slice(0, qIndex) : cleaned;
  const queryPart = qIndex >= 0 ? cleaned.slice(qIndex) : '';

  // Support direct invite URL like `/?room=ACE-7492` even without a hash
  if (!pathPart && window.location.search && /[?&]room=/i.test(window.location.search)) {
    const tennis = getGameById('tennis');
    if (tennis) {
      return {
        type: 'game',
        id: tennis.id,
        game: tennis,
        hash: `game/tennis${window.location.search}`
      };
    }
  }

  if (!pathPart || pathPart === 'home' || pathPart === 'games') {
    return { type: 'page', id: 'home', hash: 'home' };
  }
  if (STATIC_VIEWS[pathPart]) {
    return { type: 'page', id: pathPart, hash: pathPart };
  }
  // Support both `#game/<id>?...` and shorthand `#<id>?...`
  const gameId = pathPart.startsWith('game/') ? pathPart.slice(5) : pathPart;
  const game = getGameById(gameId);
  if (game) {
    return { type: 'game', id: game.id, game, hash: `game/${game.id}${queryPart}` };
  }
  return { type: 'page', id: 'home', hash: 'home' };
}

function mountGameWithBar(game, navigateFn) {
  const otherGames = GAMES.filter((g) => g.id !== game.id);
  const useDropdown = GAMES.length > 4;

  const switcherHtml = useDropdown
    ? `
      <select class="select-input game-switcher-select" id="hub-game-switcher" aria-label="Switch game">
        ${GAMES.map((g) => `<option value="${g.id}" ${g.id === game.id ? 'selected' : ''}>${g.title}</option>`).join('')}
      </select>
    `
    : otherGames
        .map(
          (g) => `
          <button class="game-switch-pill" data-switch-game="${g.id}" type="button">
            <span class="icon icon-sm">${icons[g.icon] || icons.gamepad}</span>
            <span>${g.title}</span>
          </button>
        `
        )
        .join('');

  viewRoot.innerHTML = `
    <div class="game-topbar">
      <div class="game-topbar-left">
        <button class="game-back-btn" id="hub-back-games" type="button">
          <span class="icon icon-sm">${icons.back}</span>
          <span>All Games</span>
        </button>
        <span class="game-topbar-sep" aria-hidden="true"></span>
        <div class="game-topbar-meta">
          <span class="game-topbar-name">${game.title}</span>
          <span class="pill-tag pill-${game.accent}">${game.category}</span>
        </div>
      </div>

      ${otherGames.length > 0 ? `<div class="game-topbar-right">${switcherHtml}</div>` : ''}
    </div>

    <div class="game-stage-host" id="game-stage-host"></div>
  `;

  viewRoot.querySelector('#hub-back-games').addEventListener('click', () => {
    soundEngine.playUiClick();
    navigateFn('home');
  });

  if (useDropdown) {
    const sel = viewRoot.querySelector('#hub-game-switcher');
    if (sel) {
      sel.addEventListener('change', (e) => {
        soundEngine.playUiClick();
        navigateFn(`game/${e.target.value}`);
      });
    }
  } else {
    viewRoot.querySelectorAll('[data-switch-game]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.playUiClick();
        navigateFn(`game/${btn.dataset.switchGame}`);
      });
    });
  }

  const host = viewRoot.querySelector('#game-stage-host');
  return game.mount(host, navigateFn, syncHeader);
}

function navigate(routeInput, pushHash = true) {
  const resolved = resolveRoute(routeInput);
  if (cleanupView) {
    cleanupView();
    cleanupView = null;
  }

  currentRouteKey = resolved.hash;
  appShell.dataset.routeView = resolved.type === 'game' ? 'game' : resolved.id;
  appShell.dataset.gameAccent = resolved.type === 'game' ? resolved.game.accent : '';

  if (pushHash && window.location.hash !== `#${resolved.hash}`) {
    window.history.replaceState(null, '', `#${resolved.hash}`);
  }

  const activeTab = resolved.type === 'game' ? 'home' : resolved.id;
  document.querySelectorAll('[data-nav-tab]').forEach((el) => {
    el.classList.toggle('active', el.dataset.navTab === activeTab);
  });

  document.title = resolved.type === 'game' ? `${resolved.game.title} — Arcade Hub` : 'Arcade Hub';

  window.scrollTo({ top: 0, behavior: 'instant' });
  syncNavScroll();

  if (resolved.type === 'game') {
    cleanupView = mountGameWithBar(resolved.game, navigate);
  } else {
    cleanupView = STATIC_VIEWS[resolved.id](viewRoot, navigate, syncHeader);
  }
  syncHeader();
}

window.addEventListener('scroll', syncNavScroll, { passive: true });

// Wire navigation
document.getElementById('brand-home').addEventListener('click', () => {
  soundEngine.playUiClick();
  navigate('home');
});

document.querySelectorAll('[data-nav-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    soundEngine.playUiClick();
    navigate(btn.dataset.navTab);
  });
});

// Quick mute toggle
audioBtn.addEventListener('click', () => {
  const { settings } = getStore();
  const next = !(settings.sfxEnabled && settings.masterVolume > 0.01);
  updateSettings({
    sfxEnabled: next,
    masterVolume: next && settings.masterVolume <= 0.01 ? 0.75 : settings.masterVolume
  });
  if (next) {
    soundEngine.playUiClick();
  } else {
    soundEngine.stopAmbient3D();
  }
  syncHeader();
});

// Global 'M' shortcut for mute (when not typing in an input)
window.addEventListener('keydown', (e) => {
  if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
  if (e.key.toLowerCase() === 'm') {
    audioBtn.click();
  }
});

window.addEventListener('hashchange', () => {
  const next = resolveRoute(window.location.hash);
  if (next.hash !== currentRouteKey) {
    navigate(next.hash, false);
  }
});

// Boot
navigate(window.location.hash || 'home', false);
