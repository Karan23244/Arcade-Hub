import {
  getStore,
  getBadges,
  getGameStats,
  getHighestScoreAcrossGames,
  getGamesPlayedCount,
  formatDuration,
  resetStats
} from '../state/storage.js';
import { GAMES, getGameById, getSubModeLabel } from '../games/registry.js';
import { icons } from './icons.js';
import { soundEngine } from '../audio/soundEngine.js';

export function mountStatsView(container, navigate) {
  let confirmReset = false;

  function render() {
    const { stats, settings } = getStore();
    const gameIds = GAMES.map((g) => g.id);
    const badges = getBadges(stats, gameIds);
    const unlockedCount = badges.filter((b) => b.unlocked).length;
    const highestScore = getHighestScoreAcrossGames(gameIds);
    const gamesExplored = getGamesPlayedCount(gameIds);
    const playerName = (settings.callsign || '').trim();
    const subtitle =
      playerName && playerName !== 'Guest Pilot'
        ? `Personal bests, achievements, and match history for ${escapeHtml(playerName)}.`
        : 'Personal bests, achievements, and match history across all games.';

    const gameCardsHtml = GAMES.map((game) => {
      const gStats = getGameStats(game.id);
      const subModes = game.subModes || [];
      const extraStats = typeof game.getExtraStats === 'function' ? game.getExtraStats(stats) : [];

      const rowsHtml =
        subModes.length > 0
          ? subModes
              .map((m) => {
                const rec = gStats.byMode?.[m.id] || { best: 0, games: 0 };
                return `
                  <div class="breakdown-row">
                    <div>
                      <strong>${escapeHtml(m.label)}</strong>
                      <div><span>${rec.games} ${rec.games === 1 ? 'game' : 'games'}</span></div>
                    </div>
                    <div class="breakdown-score" style="color:${game.accentColor};">${rec.best.toLocaleString()}</div>
                  </div>
                `;
              })
              .join('')
          : `
            <div class="breakdown-row">
              <div>
                <strong>Best Score</strong>
                <div><span>${gStats.gamesPlayed} ${gStats.gamesPlayed === 1 ? 'game' : 'games'}</span></div>
              </div>
              <div class="breakdown-score" style="color:${game.accentColor};">${gStats.bestScore.toLocaleString()}</div>
            </div>
          `;

      const extrasHtml =
        extraStats.length > 0
          ? `
            <div style="display:grid;grid-template-columns:repeat(${Math.min(2, extraStats.length)},1fr);gap:10px;margin-top:12px;">
              ${extraStats
                .map(
                  (item) => `
                  <div class="breakdown-row" style="padding:10px 12px;">
                    <span>${escapeHtml(item.label)}</span>
                    <strong style="font-family:var(--font-mono);color:${item.tone === 'violet' ? '#d8b4fe' : game.accentColor};">${escapeHtml(item.value)}</strong>
                  </div>
                `
                )
                .join('')}
            </div>
          `
          : '';

      return `
        <div class="glass-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <h2 class="section-heading" style="margin:0;">
              <span class="icon" style="color:${game.accentColor}">${icons[game.icon] || icons.gamepad}</span>
              ${escapeHtml(game.title)}
            </h2>
            <span class="pill-tag pill-${game.accent}">${gStats.gamesPlayed} Runs</span>
          </div>
          <div class="breakdown-list">${rowsHtml}</div>
          ${extrasHtml}
        </div>
      `;
    }).join('');

    const historyContent =
      stats.history.length === 0
        ? `
          <div class="empty-history">
            <p style="margin-bottom:14px;">No games played yet. Jump into a game to start tracking your records.</p>
            <button class="btn btn-neon btn-sm" id="empty-browse-games" type="button">Browse Games</button>
          </div>
        `
        : `
          <div class="history-table-wrap">
            <table class="history-table">
              <thead>
                <tr>
                  <th>Game</th>
                  <th>Mode</th>
                  <th>Score</th>
                  <th>Duration</th>
                </tr>
              </thead>
              <tbody>
                ${stats.history
                  .map((run) => {
                    const game = getGameById(run.game);
                    const accent = game?.accent || 'neon';
                    const accentColor = game?.accentColor || 'var(--neon-cyan)';
                    const gameLabel = game?.title || run.game;
                    const subLabel = getSubModeLabel(run.game, run.subMode);
                    const dateStr = new Date(run.dateIso).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    });
                    return `
                      <tr>
                        <td><span class="pill-tag pill-${accent}">${escapeHtml(gameLabel)}</span></td>
                        <td>${escapeHtml(subLabel)}</td>
                        <td style="font-family:var(--font-display);font-weight:800;font-variant-numeric:tabular-nums;color:${accentColor}">${run.score.toLocaleString()}</td>
                        <td style="color:var(--text-secondary);font-size:12.5px;">${formatDuration(run.durationSec)} &middot; ${dateStr}</td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        `;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Your Stats</h1>
          <p class="page-subtitle">${subtitle}</p>
        </div>
        ${
          stats.totalGames > 0
            ? `<button class="btn btn-danger btn-sm" id="btn-reset-stats" type="button">
                ${confirmReset ? 'Click Again to Confirm' : 'Reset Progress'}
              </button>`
            : ''
        }
      </div>

      <section class="quick-stats-strip">
        <div class="quick-stat-card">
          <div class="quick-stat-head">
            <span class="quick-stat-label">Games Played</span>
            <span class="icon icon-sm">${icons.flame}</span>
          </div>
          <span class="quick-stat-val">${stats.totalGames}</span>
        </div>
        <div class="quick-stat-card">
          <div class="quick-stat-head">
            <span class="quick-stat-label">Highest Score</span>
            <span class="icon icon-sm">${icons.trophy}</span>
          </div>
          <span class="quick-stat-val tone-classic">${highestScore.toLocaleString()}</span>
        </div>
        <div class="quick-stat-card">
          <div class="quick-stat-head">
            <span class="quick-stat-label">Games Explored</span>
            <span class="icon icon-sm">${icons.gamepad}</span>
          </div>
          <span class="quick-stat-val tone-neon">${gamesExplored} / ${GAMES.length}</span>
        </div>
        <div class="quick-stat-card">
          <div class="quick-stat-head">
            <span class="quick-stat-label">Playtime</span>
            <span class="icon icon-sm">${icons.clock}</span>
          </div>
          <span class="quick-stat-val tone-violet">${formatDuration(stats.totalPlaySeconds)}</span>
        </div>
      </section>

      <section class="stats-grid-2">${gameCardsHtml}</section>

      <section class="glass-card" style="margin-bottom:20px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
          <h2 class="section-heading" style="margin:0;">
            <span class="icon" style="color:var(--neon-gold)">${icons.trophy}</span>
            Achievements
          </h2>
          <span class="pill-tag pill-violet">${unlockedCount} / ${badges.length}</span>
        </div>
        <div class="badge-grid">
          ${badges
            .map(
              (b) => `
              <div class="badge-card ${b.unlocked ? `unlocked tone-${b.tone}` : ''}">
                <div class="badge-status">
                  ${b.unlocked ? `<span class="icon" style="width:13px;height:13px;">${icons.check}</span> Unlocked` : 'Locked'}
                </div>
                <strong style="display:block;margin-bottom:3px;font-size:14px;">${b.title}</strong>
                <p style="font-size:12.5px;color:var(--text-secondary);">${b.desc}</p>
              </div>
            `
            )
            .join('')}
        </div>
      </section>

      <section class="glass-card">
        <h2 class="section-heading" style="margin-bottom:4px;">Recent Runs</h2>
        ${historyContent}
      </section>
    `;

    const browseBtn = container.querySelector('#empty-browse-games');
    if (browseBtn) {
      browseBtn.addEventListener('click', () => {
        soundEngine.playUiClick();
        navigate('home');
      });
    }

    const resetBtn = container.querySelector('#btn-reset-stats');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        soundEngine.playUiClick();
        if (!confirmReset) {
          confirmReset = true;
          render();
          return;
        }
        confirmReset = false;
        resetStats();
        render();
      });
    }
  }

  render();
  return () => {};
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
