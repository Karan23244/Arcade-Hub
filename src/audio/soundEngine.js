import { getStore } from '../state/storage.js';

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.ambientNodes = null;
    this.ambientInterval = null;
    this.ambientRunning = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  getVolume() {
    const { settings } = getStore();
    return settings.sfxEnabled ? settings.masterVolume : 0;
  }

  playTone({
    freq = 440,
    endFreq = null,
    duration = 0.1,
    type = 'square',
    gain = 0.14,
    delay = 0,
    filterFreq = null
  }) {
    const vol = this.getVolume();
    if (vol <= 0.001) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + duration);
    }

    const peak = Math.max(0.0001, gain * vol);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(peak, start + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    if (filterFreq) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterFreq, start);
      osc.connect(filter);
      filter.connect(g);
    } else {
      osc.connect(g);
    }

    g.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  // --- UI ---
  playUiClick() {
    this.playTone({ freq: 580, endFreq: 760, duration: 0.045, type: 'triangle', gain: 0.08 });
  }

  // --- Classic Nokia 3310 Piezo Sounds ---
  playClassicStart() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this.playTone({ freq: f, duration: 0.075, type: 'square', gain: 0.09, delay: i * 0.065 });
    });
  }

  playClassicTurn() {
    this.playTone({ freq: 240, duration: 0.022, type: 'square', gain: 0.03 });
  }

  playClassicEat() {
    this.playTone({ freq: 880, duration: 0.055, type: 'square', gain: 0.1 });
    this.playTone({ freq: 1320, duration: 0.075, type: 'square', gain: 0.1, delay: 0.05 });
    this.vibrate(14);
  }

  playClassicBonus() {
    [784, 987.77, 1174.66, 1567.98].forEach((f, i) => {
      this.playTone({ freq: f, duration: 0.065, type: 'square', gain: 0.1, delay: i * 0.055 });
    });
    this.vibrate([20, 25, 25]);
  }

  playClassicGameOver() {
    [440, 392, 349.23, 261.63].forEach((f, i) => {
      this.playTone({ freq: f, duration: 0.13, type: 'square', gain: 0.11, delay: i * 0.115 });
    });
    this.vibrate([50, 40, 80]);
  }

  // --- Puzzle games (Arrow Escape, Queens, Tango, Zip) ---
  playPuzzle(name) {
    const t = (o) => this.playTone(o);
    switch (name) {
      case 'escape':
        t({ freq: 380, endFreq: 900, duration: 0.2, type: 'sine', gain: 0.16 });
        break;
      case 'blocked':
        t({ freq: 170, endFreq: 100, duration: 0.2, type: 'triangle', gain: 0.2 });
        this.vibrate(40);
        break;
      case 'place':
        t({ freq: 587.33, endFreq: 784, duration: 0.13, type: 'triangle', gain: 0.14 });
        break;
      case 'step':
        t({ freq: 520, endFreq: 620, duration: 0.07, type: 'sine', gain: 0.1 });
        break;
      case 'undo':
        t({ freq: 620, endFreq: 380, duration: 0.15, type: 'sine', gain: 0.14 });
        break;
      case 'hint':
        t({ freq: 784, duration: 0.22, type: 'sine', gain: 0.13 });
        t({ freq: 1175, duration: 0.26, type: 'sine', gain: 0.1, delay: 0.12 });
        break;
      case 'win':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
          t({ freq: f, duration: 0.3, type: 'triangle', gain: 0.15, delay: 0.15 + i * 0.11 })
        );
        this.vibrate([30, 30, 60]);
        break;
      case 'lose':
        [392, 329.63, 261.63].forEach((f, i) =>
          t({ freq: f, duration: 0.34, type: 'triangle', gain: 0.15, delay: 0.1 + i * 0.16 })
        );
        break;
      default:
        break;
    }
  }

  // --- Snake 3D Futuristic Synth Sounds ---
  play3DStart() {
    const chord = [261.63, 329.63, 392.0, 523.25, 659.25];
    chord.forEach((f, i) => {
      this.playTone({
        freq: f,
        endFreq: f * 1.01,
        duration: 0.24,
        type: 'sawtooth',
        gain: 0.065,
        delay: i * 0.055,
        filterFreq: 2200
      });
    });
  }

  play3DTurn() {
    this.playTone({ freq: 310, endFreq: 390, duration: 0.03, type: 'sine', gain: 0.04 });
  }

  play3DEat(combo = 1) {
    const pitchBoost = Math.min(1.8, 1 + (combo - 1) * 0.08);
    this.playTone({
      freq: 520 * pitchBoost,
      endFreq: 780 * pitchBoost,
      duration: 0.12,
      type: 'triangle',
      gain: 0.13
    });
    this.playTone({
      freq: 1040 * pitchBoost,
      endFreq: 1320 * pitchBoost,
      duration: 0.14,
      type: 'sine',
      gain: 0.08,
      delay: 0.04
    });
    this.vibrate(18);
  }

  play3DPowerUp(type) {
    if (type === 'shield') {
      [392, 523.25, 783.99, 1046.5].forEach((f, i) => {
        this.playTone({ freq: f, duration: 0.16, type: 'sine', gain: 0.11, delay: i * 0.045 });
      });
    } else if (type === 'overdrive') {
      [440, 554.37, 659.25, 880].forEach((f, i) => {
        this.playTone({
          freq: f,
          endFreq: f * 1.15,
          duration: 0.15,
          type: 'sawtooth',
          gain: 0.08,
          delay: i * 0.04,
          filterFreq: 2600
        });
      });
    } else {
      // magnet
      this.playTone({ freq: 280, endFreq: 960, duration: 0.26, type: 'triangle', gain: 0.12 });
      this.playTone({ freq: 560, endFreq: 1120, duration: 0.22, type: 'sine', gain: 0.09, delay: 0.06 });
    }
    this.vibrate([25, 20, 35]);
  }

  play3DShieldBreak() {
    this.playTone({ freq: 880, endFreq: 160, duration: 0.28, type: 'sawtooth', gain: 0.14, filterFreq: 1800 });
    this.playTone({ freq: 1400, endFreq: 320, duration: 0.18, type: 'triangle', gain: 0.1 });
    this.vibrate([40, 30, 40]);
  }

  play3DGameOver() {
    this.playTone({ freq: 240, endFreq: 55, duration: 0.55, type: 'sawtooth', gain: 0.16, filterFreq: 900 });
    this.playTone({ freq: 160, endFreq: 42, duration: 0.6, type: 'triangle', gain: 0.14, delay: 0.08 });
    this.vibrate([70, 40, 110]);
  }

  // --- Ace Tennis Court Audio ---
  playTennisHit(isPower = false) {
    if (isPower) {
      this.playTone({ freq: 290, endFreq: 110, duration: 0.11, type: 'triangle', gain: 0.2 });
      this.playTone({ freq: 620, endFreq: 240, duration: 0.075, type: 'sawtooth', gain: 0.09, filterFreq: 1600 });
      this.vibrate(24);
    } else {
      this.playTone({ freq: 340, endFreq: 150, duration: 0.075, type: 'triangle', gain: 0.14 });
      this.playTone({ freq: 720, endFreq: 380, duration: 0.04, type: 'sine', gain: 0.06 });
      this.vibrate(10);
    }
  }

  playTennisBounce() {
    this.playTone({ freq: 175, endFreq: 95, duration: 0.05, type: 'sine', gain: 0.09 });
  }

  playTennisPoint(playerWon = true) {
    if (playerWon) {
      [523.25, 659.25, 783.99].forEach((f, i) => {
        this.playTone({ freq: f, duration: 0.11, type: 'triangle', gain: 0.11, delay: i * 0.055 });
      });
      this.vibrate([16, 20, 22]);
    } else {
      this.playTone({ freq: 330, endFreq: 220, duration: 0.16, type: 'triangle', gain: 0.11 });
      this.playTone({ freq: 220, endFreq: 150, duration: 0.18, type: 'sine', gain: 0.1, delay: 0.09 });
      this.vibrate(30);
    }
  }

  playTennisMatchEnd(playerWon = true) {
    if (playerWon) {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this.playTone({ freq: f, duration: 0.18, type: 'triangle', gain: 0.12, delay: i * 0.08 });
      });
      this.vibrate([25, 30, 35, 30, 50]);
    } else {
      [392, 349.23, 311.13, 246.94].forEach((f, i) => {
        this.playTone({ freq: f, duration: 0.18, type: 'triangle', gain: 0.11, delay: i * 0.1 });
      });
      this.vibrate([50, 40, 70]);
    }
  }

  // --- Subtle Generative 3D Ambient Synth ---
  startAmbient3D() {
    const { settings } = getStore();
    if (!settings.ambientEnabled || settings.masterVolume <= 0.01) {
      this.stopAmbient3D();
      return;
    }
    if (this.ambientRunning) {
      this.syncAmbientVolume();
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;

    const masterGain = ctx.createGain();
    const targetGain = settings.masterVolume * 0.045;
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(targetGain, ctx.currentTime + 1.2);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, ctx.currentTime);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(65.41, ctx.currentTime); // C2

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(98.0, ctx.currentTime); // G2

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc1.start();
    osc2.start();

    this.ambientNodes = { osc1, osc2, filter, masterGain };
    this.ambientRunning = true;

    const arpNotes = [261.63, 311.13, 392.0, 466.16, 523.25, 392.0, 311.13, 349.23];
    let step = 0;
    this.ambientInterval = window.setInterval(() => {
      const st = getStore().settings;
      if (!st.ambientEnabled || st.masterVolume <= 0.01 || !this.ambientRunning) return;
      const note = arpNotes[step % arpNotes.length];
      step += 1;
      const vol = st.masterVolume * 0.025;
      if (!this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(note, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      o.connect(g);
      g.connect(this.ctx.destination);
      o.start(now);
      o.stop(now + 0.6);
    }, 640);
  }

  syncAmbientVolume() {
    const { settings } = getStore();
    if (!settings.ambientEnabled || settings.masterVolume <= 0.01) {
      this.stopAmbient3D();
      return;
    }
    if (this.ambientNodes && this.ctx) {
      this.ambientNodes.masterGain.gain.setTargetAtTime(
        settings.masterVolume * 0.045,
        this.ctx.currentTime,
        0.15
      );
    }
  }

  stopAmbient3D() {
    this.ambientRunning = false;
    if (this.ambientInterval) {
      clearInterval(this.ambientInterval);
      this.ambientInterval = null;
    }
    if (this.ambientNodes) {
      try {
        this.ambientNodes.osc1.stop();
        this.ambientNodes.osc2.stop();
        this.ambientNodes.masterGain.disconnect();
      } catch {
        // already stopped
      }
      this.ambientNodes = null;
    }
  }

  vibrate(pattern) {
    const { settings } = getStore();
    if (!settings.haptics) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // unsupported
      }
    }
  }
}

export const soundEngine = new SoundEngine();

