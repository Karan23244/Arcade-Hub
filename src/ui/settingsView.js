import { getStore, updateSettings } from '../state/storage.js';
import { icons } from './icons.js';
import { soundEngine } from '../audio/soundEngine.js';

export function mountSettingsView(container, _navigate, onHeaderSync) {
  const { settings } = getStore();

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Settings</h1>
        <p class="page-subtitle">Customize audio, display, and control preferences across all games.</p>
      </div>
    </div>

    <div class="settings-grid">
      <section class="glass-card">
        <h2 class="section-heading">
          <span class="icon" style="color:var(--neon-cyan)">${icons.volumeOn}</span>
          Audio
        </h2>

        <div class="setting-row">
          <div class="setting-label">
            <strong>Master Volume</strong>
            <span>Overall volume across all games</span>
          </div>
          <div class="range-control">
            <input type="range" id="set-volume" min="0" max="100" value="${Math.round(settings.masterVolume * 100)}" />
            <span id="set-volume-val" style="font-family:var(--font-mono);font-size:13px;min-width:38px;text-align:right;font-variant-numeric:tabular-nums;">${Math.round(settings.masterVolume * 100)}%</span>
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>Sound Effects</strong>
            <span>Arcade tones, pickups, and game audio</span>
          </div>
          <label class="switch">
            <input type="checkbox" id="set-sfx" ${settings.sfxEnabled ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>3D Ambient Music</strong>
            <span>Background synth while playing 3D games</span>
          </div>
          <label class="switch">
            <input type="checkbox" id="set-ambient" ${settings.ambientEnabled ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>Haptic Feedback</strong>
            <span>Vibration feedback on mobile devices</span>
          </div>
          <label class="switch">
            <input type="checkbox" id="set-haptics" ${settings.haptics ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>

        <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-classic btn-sm" id="test-classic-sfx" type="button">Test Retro Tone</button>
          <button class="btn btn-neon btn-sm" id="test-3d-sfx" type="button">Test Synth Sound</button>
        </div>
      </section>

      <section class="glass-card">
        <h2 class="section-heading">
          <span class="icon" style="color:var(--neon-violet)">${icons.settings}</span>
          Game Preferences
        </h2>

        <div class="setting-row">
          <div class="setting-label">
            <strong>Player Name</strong>
            <span>Shown on your stats page</span>
          </div>
          <input
            type="text"
            class="text-input"
            id="set-callsign"
            maxlength="20"
            placeholder="Player"
            value="${escapeAttr(settings.callsign === 'Guest Pilot' ? '' : settings.callsign || '')}"
            style="width:165px;"
          />
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>3D Camera</strong>
            <span>Press C during a 3D match to cycle</span>
          </div>
          <select class="select-input" id="set-camera">
            <option value="tilt" ${settings.cameraMode === 'tilt' ? 'selected' : ''}>Cyber Tilt</option>
            <option value="chase" ${settings.cameraMode === 'chase' ? 'selected' : ''}>Dynamic Chase</option>
            <option value="high" ${settings.cameraMode === 'high' ? 'selected' : ''}>Tactical High</option>
          </select>
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>3D Graphics Quality</strong>
            <span>Adjust lighting and particle density</span>
          </div>
          <select class="select-input" id="set-quality">
            <option value="high" ${settings.graphicsQuality === 'high' ? 'selected' : ''}>High</option>
            <option value="balanced" ${settings.graphicsQuality === 'balanced' ? 'selected' : ''}>Balanced</option>
          </select>
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>On-Screen Touch D-Pad</strong>
            <span>Swipe gestures are always enabled</span>
          </div>
          <select class="select-input" id="set-touch">
            <option value="auto" ${settings.touchControls === 'auto' ? 'selected' : ''}>Auto (Touch)</option>
            <option value="on" ${settings.touchControls === 'on' ? 'selected' : ''}>Always On</option>
            <option value="off" ${settings.touchControls === 'off' ? 'selected' : ''}>Hidden</option>
          </select>
        </div>

        <div class="setting-row">
          <div class="setting-label">
            <strong>Classic Screen Theme</strong>
            <span>Monochrome backlight tint</span>
          </div>
          <select class="select-input" id="set-backlight">
            <option value="olive" ${settings.classicBacklight === 'olive' ? 'selected' : ''}>Olive Green</option>
            <option value="mint" ${settings.classicBacklight === 'mint' ? 'selected' : ''}>Backlit Mint</option>
            <option value="amber" ${settings.classicBacklight === 'amber' ? 'selected' : ''}>Retro Amber</option>
          </select>
        </div>
      </section>
    </div>
  `;

  const volSlider = container.querySelector('#set-volume');
  const volLabel = container.querySelector('#set-volume-val');
  volSlider.addEventListener('input', () => {
    const val = Number(volSlider.value) / 100;
    volLabel.textContent = `${volSlider.value}%`;
    updateSettings({ masterVolume: val });
    soundEngine.syncAmbientVolume();
    onHeaderSync();
  });

  container.querySelector('#set-sfx').addEventListener('change', (e) => {
    updateSettings({ sfxEnabled: e.target.checked });
    if (e.target.checked) soundEngine.playUiClick();
    onHeaderSync();
  });

  container.querySelector('#set-ambient').addEventListener('change', (e) => {
    updateSettings({ ambientEnabled: e.target.checked });
    soundEngine.syncAmbientVolume();
  });

  container.querySelector('#set-haptics').addEventListener('change', (e) => {
    updateSettings({ haptics: e.target.checked });
    if (e.target.checked) soundEngine.vibrate(20);
  });

  container.querySelector('#set-callsign').addEventListener('input', (e) => {
    const clean = e.target.value.trim() || 'Guest Pilot';
    updateSettings({ callsign: clean });
    onHeaderSync();
  });

  container.querySelector('#set-camera').addEventListener('change', (e) => {
    updateSettings({ cameraMode: e.target.value });
    soundEngine.playUiClick();
  });

  container.querySelector('#set-quality').addEventListener('change', (e) => {
    updateSettings({ graphicsQuality: e.target.value });
    soundEngine.playUiClick();
  });

  container.querySelector('#set-touch').addEventListener('change', (e) => {
    updateSettings({ touchControls: e.target.value });
    soundEngine.playUiClick();
  });

  container.querySelector('#set-backlight').addEventListener('change', (e) => {
    updateSettings({ classicBacklight: e.target.value });
    soundEngine.playUiClick();
  });

  container.querySelector('#test-classic-sfx').addEventListener('click', () => {
    soundEngine.playClassicBonus();
  });

  container.querySelector('#test-3d-sfx').addEventListener('click', () => {
    soundEngine.play3DPowerUp('overdrive');
  });

  return () => {};
}

function escapeAttr(str) {
  return String(str).replace(/"/g, '&quot;');
}
