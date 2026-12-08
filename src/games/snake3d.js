import * as THREE from 'three';
import {
  getStore,
  updateSettings,
  recordGameResult,
  SNAKE_3D_SKINS,
  SNAKE_3D_MODES
} from '../state/storage.js';
import { icons } from '../ui/icons.js';
import { soundEngine } from '../audio/soundEngine.js';

const GRID = 18;
const HALF = GRID / 2;
const CELL_OFFSET = HALF - 0.5;

const POWERUP_TYPES = {
  shield: {
    id: 'shield',
    label: 'Aegis Shield',
    color: '#00f5ff',
    hex: 0x00f5ff,
    durationMs: 10000,
    desc: 'Absorbs 1 fatal collision'
  },
  overdrive: {
    id: 'overdrive',
    label: 'Overdrive 2x',
    color: '#fbbf24',
    hex: 0xfbbf24,
    durationMs: 10000,
    desc: 'Doubles all orb points'
  },
  magnet: {
    id: 'magnet',
    label: 'Chrono Magnet',
    color: '#ec4899',
    hex: 0xec4899,
    durationMs: 8500,
    desc: 'Slows pace & pulls orbs closer'
  }
};

const CAMERA_LABELS = {
  tilt: 'Cyber Tilt',
  chase: 'Chase Cam',
  high: 'Tactical High'
};

function createGlowTexture(colorHex) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.28, colorHex);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export function mountSnake3D(container, navigate, onGlobalStatsChange) {
  const store = getStore();
  let mode = store.settings.snake3dMode || 'arcade';
  let skinId = store.settings.selectedSkin || 'cyber-cyan';
  let cameraMode = store.settings.cameraMode || 'tilt';
  const highQuality = store.settings.graphicsQuality !== 'balanced';

  const isCoarsePointer =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(pointer: coarse)').matches;
  const showTouchDpad =
    store.settings.touchControls === 'on' ||
    (store.settings.touchControls === 'auto' && isCoarsePointer);

  function getSkin() {
    return SNAKE_3D_SKINS.find((s) => s.id === skinId) || SNAKE_3D_SKINS[0];
  }

  function getModeBest(m = mode) {
    return getStore().stats.snake3d.byMode[m]?.best || 0;
  }

  container.innerHTML = `
    <div class="snake3d-workspace">
      <div class="arena3d-shell">
        <div class="arena3d-viewport" id="arena3d-viewport">
          <div class="hud3d-top">
            <div class="hud3d-cluster">
              <div class="hud-pill">
                <span class="hud-pill-label">Score</span>
                <span class="hud-pill-val cyan" id="hud3d-score">0</span>
              </div>
              <div class="hud-pill">
                <span class="hud-pill-label">Best</span>
                <span class="hud-pill-val" id="hud3d-best">${getModeBest()}</span>
              </div>
              <div class="hud-pill">
                <span class="hud-pill-label">Length</span>
                <span class="hud-pill-val" id="hud3d-len">4</span>
              </div>
              <div class="hud-pill" id="hud3d-mode-pill" style="display:none;">
                <span class="hud-pill-label" id="hud3d-mode-label">Time</span>
                <span class="hud-pill-val gold" id="hud3d-mode-val">90.0s</span>
              </div>
            </div>

            <div class="hud3d-cluster">
              <button class="hud-action-btn" id="btn3d-camera" type="button" title="Cycle Camera (C)">
                <span class="icon icon-sm">${icons.camera}</span>
                <span id="btn3d-camera-label">${CAMERA_LABELS[cameraMode]}</span>
              </button>
              <button class="hud-action-btn" id="btn3d-pause" type="button" title="Pause / Resume (Space)">
                <span class="icon icon-sm" id="btn3d-pause-icon">${icons.pause}</span>
              </button>
            </div>
          </div>

          <div class="hud3d-toast" id="hud3d-toast"></div>
          <div class="hud3d-powerups" id="hud3d-powerups"></div>

          <div class="arena3d-overlay" id="overlay3d">
            <div class="overlay3d-card">
              <div class="pill-tag pill-neon" style="margin-bottom:12px;" id="overlay3d-badge">${SNAKE_3D_MODES[mode].badge}</div>
              <h2 class="overlay3d-title" id="overlay3d-title">SNAKE 3D ARENA</h2>
              <p class="overlay3d-sub" id="overlay3d-sub">${SNAKE_3D_MODES[mode].shortDesc}</p>
              <div class="overlay3d-stats" id="overlay3d-stats" style="display:none;">
                <div class="overlay3d-stat"><span>Score</span><strong id="ov3d-score">0</strong></div>
                <div class="overlay3d-stat"><span>Length</span><strong id="ov3d-len">4</strong></div>
                <div class="overlay3d-stat"><span>Power-Ups</span><strong id="ov3d-pu">0</strong></div>
              </div>
              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                <button class="btn btn-neon" id="btn3d-start" type="button">
                  <span class="icon icon-sm">${icons.play}</span>
                  <span id="btn3d-start-text">Launch Arena</span>
                </button>
              </div>
              <p style="margin-top:14px;font-size:12px;color:var(--text-muted);">
                Arrows / WASD or Swipe &middot; C for Camera &middot; Space to Pause
              </p>
            </div>
          </div>
        </div>

        <div class="touch-dpad-3d ${showTouchDpad ? 'visible' : ''}" id="touch-dpad-3d">
          <div class="neon-dpad-grid">
            <span></span>
            <button class="neon-dpad-btn" data-dir3d="up" aria-label="Up" type="button"><span class="icon">${icons.arrowUp}</span></button>
            <span></span>
            <button class="neon-dpad-btn" data-dir3d="left" aria-label="Left" type="button"><span class="icon">${icons.arrowLeft}</span></button>
            <button class="neon-dpad-btn" data-dir3d="down" aria-label="Down" type="button"><span class="icon">${icons.arrowDown}</span></button>
            <button class="neon-dpad-btn" data-dir3d="right" aria-label="Right" type="button"><span class="icon">${icons.arrowRight}</span></button>
          </div>
        </div>
      </div>

      <aside class="side-panel">
        <div>
          <h1 class="panel-header-title">Snake 3D</h1>
          <p class="panel-header-sub">
            Collect glowing orbs, trigger power-ups, and beat your best score.
          </p>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Mode</span>
          </div>
          <div class="option-stack" id="mode3d-list"></div>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Skin</span>
            <span class="panel-section-value" id="skin3d-active-name">${getSkin().name}</span>
          </div>
          <div class="skin-swatch-grid" id="skin3d-list"></div>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Power-Ups</span>
          </div>
          <div class="powerup-legend">
            <div class="powerup-legend-item">
              <span class="powerup-badge-icon" style="background:rgba(0,245,255,0.14);color:#00f5ff;border:1px solid rgba(0,245,255,0.36);">
                <span class="icon icon-sm">${icons.shield}</span>
              </span>
              <div><strong style="color:#e2e8f0">Shield</strong> &mdash; Absorbs 1 crash</div>
            </div>
            <div class="powerup-legend-item">
              <span class="powerup-badge-icon" style="background:rgba(251,191,36,0.14);color:#fbbf24;border:1px solid rgba(251,191,36,0.36);">
                <span class="icon icon-sm">${icons.zap}</span>
              </span>
              <div><strong style="color:#e2e8f0">Overdrive 2x</strong> &mdash; Double points</div>
            </div>
            <div class="powerup-legend-item">
              <span class="powerup-badge-icon" style="background:rgba(236,72,153,0.14);color:#ec4899;border:1px solid rgba(236,72,153,0.36);">
                <span class="icon icon-sm">${icons.magnet}</span>
              </span>
              <div><strong style="color:#e2e8f0">Magnet</strong> &mdash; Slows &amp; pulls orbs</div>
            </div>
          </div>
        </div>

        <div>
          <div class="panel-section-head">
            <span class="panel-section-title">Controls</span>
          </div>
          <div class="key-hints">
            <span><span class="kbd">WASD</span> / <span class="kbd">Arrows</span></span>
            <span><span class="kbd">C</span> Camera</span>
            <span><span class="kbd">Space</span> Pause</span>
            <span><span class="kbd">R</span> Restart</span>
          </div>
        </div>
      </aside>
    </div>
  `;

  // DOM References
  const viewport = container.querySelector('#arena3d-viewport');
  const hudScore = container.querySelector('#hud3d-score');
  const hudBest = container.querySelector('#hud3d-best');
  const hudLen = container.querySelector('#hud3d-len');
  const hudModePill = container.querySelector('#hud3d-mode-pill');
  const hudModeLabel = container.querySelector('#hud3d-mode-label');
  const hudModeVal = container.querySelector('#hud3d-mode-val');
  const hudPowerups = container.querySelector('#hud3d-powerups');
  const hudToast = container.querySelector('#hud3d-toast');
  const overlay = container.querySelector('#overlay3d');
  const overlayBadge = container.querySelector('#overlay3d-badge');
  const overlayTitle = container.querySelector('#overlay3d-title');
  const overlaySub = container.querySelector('#overlay3d-sub');
  const overlayStats = container.querySelector('#overlay3d-stats');
  const ovScore = container.querySelector('#ov3d-score');
  const ovLen = container.querySelector('#ov3d-len');
  const ovPu = container.querySelector('#ov3d-pu');
  const startBtn = container.querySelector('#btn3d-start');
  const startBtnText = container.querySelector('#btn3d-start-text');
  const pauseBtn = container.querySelector('#btn3d-pause');
  const pauseIcon = container.querySelector('#btn3d-pause-icon');
  const cameraBtn = container.querySelector('#btn3d-camera');
  const cameraBtnLabel = container.querySelector('#btn3d-camera-label');
  const modeListEl = container.querySelector('#mode3d-list');
  const skinListEl = container.querySelector('#skin3d-list');
  const skinActiveNameEl = container.querySelector('#skin3d-active-name');

  // --- Three.js Scene Setup ---
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050814);
  scene.fog = new THREE.FogExp2(0x050814, 0.022);

  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 140);
  camera.position.set(0, 18, 15.5);
  camera.lookAt(0, 0, 0);

  let renderer = null;
  let webglFailed = false;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: highQuality, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, highQuality ? 2 : 1.25));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    viewport.insertBefore(renderer.domElement, viewport.firstChild);
  } catch {
    webglFailed = true;
    overlayTitle.textContent = 'WebGL Unavailable';
    overlaySub.textContent = 'Your browser does not have WebGL enabled. Try Classic Snake or enable hardware acceleration.';
    return () => {};
  }

  // Lighting
  const ambientLight = new THREE.AmbientLight(0x3b4d7a, 0.9);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x1e1b4b, 0.85);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xe0f2fe, 1.1);
  dirLight.position.set(10, 22, 12);
  scene.add(dirLight);

  // Dynamic lights attached to game entities
  const headLight = new THREE.PointLight(0x00f5ff, highQuality ? 5.2 : 3.2, 11, 1.5);
  headLight.position.set(0, 1.4, 0);
  scene.add(headLight);

  const orbLight = new THREE.PointLight(0xffaa00, highQuality ? 4.4 : 2.6, 9, 1.6);
  orbLight.position.set(0, 1.2, 0);
  scene.add(orbLight);

  const powerUpLight = new THREE.PointLight(0xec4899, 0, 9, 1.6);
  powerUpLight.position.set(0, 1.5, 0);
  scene.add(powerUpLight);

  // --- Futuristic Arena Geometry ---
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x090f20,
    metalness: 0.65,
    roughness: 0.28
  });
  const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(GRID + 0.6, 0.4, GRID + 0.6), floorMat);
  floorMesh.position.y = -0.22;
  scene.add(floorMesh);

  // Neon Grid Lines
  const gridHelper = new THREE.GridHelper(GRID, GRID, 0x00f5ff, 0x172542);
  gridHelper.position.y = 0.005;
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.55;
  scene.add(gridHelper);

  // Glowing Perimeter Energy Walls
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x00f5ff,
    emissive: 0x00c8ff,
    emissiveIntensity: 0.9,
    transparent: true,
    opacity: 0.35,
    roughness: 0.2
  });
  const wallGeoH = new THREE.BoxGeometry(GRID + 0.3, 0.55, 0.16);
  const wallGeoV = new THREE.BoxGeometry(0.16, 0.55, GRID + 0.3);

  const walls = [
    new THREE.Mesh(wallGeoH, wallMat),
    new THREE.Mesh(wallGeoH, wallMat),
    new THREE.Mesh(wallGeoV, wallMat),
    new THREE.Mesh(wallGeoV, wallMat)
  ];
  walls[0].position.set(0, 0.28, -HALF - 0.08);
  walls[1].position.set(0, 0.28, HALF + 0.08);
  walls[2].position.set(-HALF - 0.08, 0.28, 0);
  walls[3].position.set(HALF + 0.08, 0.28, 0);
  walls.forEach((w) => scene.add(w));

  // Four Corner Energy Pylons
  const pylonGeo = new THREE.CylinderGeometry(0.24, 0.32, 2.2, 6);
  const pylonMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    emissive: 0x00f5ff,
    emissiveIntensity: 0.45,
    metalness: 0.8,
    roughness: 0.2
  });
  const pylonRingGeo = new THREE.TorusGeometry(0.45, 0.05, 8, 20);
  const pylonRingMat = new THREE.MeshBasicMaterial({ color: 0x00f5ff });
  const pylonRings = [];
  const corners = [
    [-HALF - 0.2, -HALF - 0.2],
    [HALF + 0.2, -HALF - 0.2],
    [-HALF - 0.2, HALF + 0.2],
    [HALF + 0.2, HALF + 0.2]
  ];
  corners.forEach(([cx, cz]) => {
    const p = new THREE.Mesh(pylonGeo, pylonMat);
    p.position.set(cx, 1.0, cz);
    scene.add(p);
    const ring = new THREE.Mesh(pylonRingGeo, pylonRingMat);
    ring.position.set(cx, 1.9, cz);
    ring.rotation.x = Math.PI / 2;
    scene.add(ring);
    pylonRings.push(ring);
  });

  // Distant Floating Starfield / Cyber Dust
  const starCount = highQuality ? 260 : 110;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = 16 + Math.random() * 28;
    const ang = Math.random() * Math.PI * 2;
    starPos[i * 3] = Math.cos(ang) * r;
    starPos[i * 3 + 1] = -6 + Math.random() * 18;
    starPos[i * 3 + 2] = Math.sin(ang) * r;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0x67e8f9,
    size: 0.22,
    transparent: true,
    opacity: 0.55
  });
  const starField = new THREE.Points(starGeo, starMat);
  scene.add(starField);

  // Expanding Grid Pulse Ring (on eat / powerup)
  const pulseRings = [];
  const pulseRingGeo = new THREE.RingGeometry(0.3, 0.48, 32);

  function spawnPulseRing(wx, wz, hexColor) {
    const mat = new THREE.MeshBasicMaterial({
      color: hexColor,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(pulseRingGeo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(wx, 0.04, wz);
    scene.add(mesh);
    pulseRings.push({ mesh, age: 0, maxAge: 0.65 });
  }

  // --- Particle System (Bursts & Trail) ---
  const MAX_PARTICLES = highQuality ? 360 : 160;
  const pPositions = new Float32Array(MAX_PARTICLES * 3);
  const pColors = new Float32Array(MAX_PARTICLES * 3);
  const particlesData = Array.from({ length: MAX_PARTICLES }, () => ({
    alive: false,
    x: 0,
    y: -999,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    life: 0,
    maxLife: 1,
    r: 1,
    g: 1,
    b: 1
  }));
  let particleCursor = 0;

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
  const glowTex = createGlowTexture('rgba(255,255,255,0.9)');
  const particleMat = new THREE.PointsMaterial({
    size: 0.45,
    map: glowTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const particlePoints = new THREE.Points(particleGeo, particleMat);
  scene.add(particlePoints);

  function emitParticles(wx, wy, wz, hexColor, count = 24, speed = 4.5, life = 0.65) {
    const col = new THREE.Color(hexColor);
    const actualCount = highQuality ? count : Math.ceil(count * 0.5);
    for (let i = 0; i < actualCount; i++) {
      const p = particlesData[particleCursor];
      particleCursor = (particleCursor + 1) % MAX_PARTICLES;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.65;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      p.alive = true;
      p.x = wx + (Math.random() - 0.5) * 0.2;
      p.y = wy + (Math.random() - 0.5) * 0.2;
      p.z = wz + (Math.random() - 0.5) * 0.2;
      p.vx = Math.cos(theta) * Math.sin(phi) * spd;
      p.vy = Math.cos(phi) * spd * 0.85 + 1.0;
      p.vz = Math.sin(theta) * Math.sin(phi) * spd;
      p.life = life * (0.65 + Math.random() * 0.5);
      p.maxLife = p.life;
      p.r = col.r;
      p.g = col.g;
      p.b = col.b;
    }
  }

  // --- Snake Meshes & Materials ---
  const segGeo = new THREE.BoxGeometry(0.76, 0.56, 0.76);
  const headGeo = new THREE.BoxGeometry(0.86, 0.66, 0.86);
  const eyeGeo = new THREE.SphereGeometry(0.11, 10, 10);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

  const snakeHeadMat = new THREE.MeshStandardMaterial({
    color: 0xa5f3fc,
    emissive: 0x00f5ff,
    emissiveIntensity: 1.05,
    metalness: 0.35,
    roughness: 0.18
  });

  const snakeBodyMat = new THREE.MeshStandardMaterial({
    color: 0x0b4f6c,
    emissive: 0x00d9ff,
    emissiveIntensity: 0.78,
    metalness: 0.5,
    roughness: 0.22
  });

  const snakeGroup = new THREE.Group();
  scene.add(snakeGroup);

  // Head assembly with twin visor eyes + glow sprite + shield bubble
  const headGroup = new THREE.Group();
  const headBox = new THREE.Mesh(headGeo, snakeHeadMat);
  headGroup.add(headBox);

  const eyeLeft = new THREE.Mesh(eyeGeo, eyeMat);
  const eyeRight = new THREE.Mesh(eyeGeo, eyeMat);
  eyeLeft.position.set(-0.22, 0.14, 0.38);
  eyeRight.position.set(0.22, 0.14, 0.38);
  headGroup.add(eyeLeft, eyeRight);

  const headHaloMat = new THREE.SpriteMaterial({
    map: createGlowTexture('rgba(255,255,255,0.75)'),
    color: 0x00f5ff,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const headHalo = new THREE.Sprite(headHaloMat);
  headHalo.scale.set(2.3, 2.3, 1);
  headGroup.add(headHalo);

  const shieldBubble = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.88, 1),
    new THREE.MeshBasicMaterial({
      color: 0x00f5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.75
    })
  );
  shieldBubble.visible = false;
  headGroup.add(shieldBubble);

  const magnetHalo = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.04, 8, 28),
    new THREE.MeshBasicMaterial({
      color: 0xec4899,
      transparent: true,
      opacity: 0.75
    })
  );
  magnetHalo.rotation.x = Math.PI / 2;
  magnetHalo.visible = false;
  headGroup.add(magnetHalo);

  snakeGroup.add(headGroup);

  const bodyMeshes = [];
  function ensureBodyMeshCount(count) {
    while (bodyMeshes.length < count) {
      const m = new THREE.Mesh(segGeo, snakeBodyMat);
      snakeGroup.add(m);
      bodyMeshes.push(m);
    }
    for (let i = 0; i < bodyMeshes.length; i++) {
      bodyMeshes[i].visible = i < count;
    }
  }

  // --- Energy Orb (Food) ---
  const orbGroup = new THREE.Group();
  const orbCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.38, 1),
    new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xff8c00,
      emissiveIntensity: 1.4,
      metalness: 0.2,
      roughness: 0.1
    })
  );
  const orbRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.55, 0.04, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.8 })
  );
  orbRing.rotation.x = Math.PI / 2;
  orbGroup.add(orbCore, orbRing);
  scene.add(orbGroup);

  // --- Power-Up Pickup Mesh ---
  const puGroup = new THREE.Group();
  const puMeshShield = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.45, 0),
    new THREE.MeshStandardMaterial({
      color: 0xa5f3fc,
      emissive: 0x00f5ff,
      emissiveIntensity: 1.4,
      roughness: 0.15
    })
  );
  const puMeshOverdrive = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.44, 0),
    new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfbbf24,
      emissiveIntensity: 1.4,
      roughness: 0.15
    })
  );
  const puMeshMagnet = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.13, 12, 24),
    new THREE.MeshStandardMaterial({
      color: 0xf9a8d4,
      emissive: 0xec4899,
      emissiveIntensity: 1.4,
      roughness: 0.15
    })
  );
  const puBeaconRing = new THREE.Mesh(
    new THREE.RingGeometry(0.46, 0.62, 24),
    new THREE.MeshBasicMaterial({
      color: 0x00f5ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.75
    })
  );
  puBeaconRing.rotation.x = -Math.PI / 2;
  puBeaconRing.position.y = -0.45;
  puGroup.add(puMeshShield, puMeshOverdrive, puMeshMagnet, puBeaconRing);
  puGroup.visible = false;
  scene.add(puGroup);

  // --- Obstacles Group (Cyber Maze Mode) ---
  const obstacleGroup = new THREE.Group();
  scene.add(obstacleGroup);
  const obsGeo = new THREE.BoxGeometry(0.86, 1.35, 0.86);
  const obsMat = new THREE.MeshStandardMaterial({
    color: 0x2a1026,
    emissive: 0xf43f5e,
    emissiveIntensity: 0.85,
    metalness: 0.7,
    roughness: 0.2
  });
  let obstacles = [];

  function rebuildObstacleMeshes() {
    while (obstacleGroup.children.length > 0) {
      obstacleGroup.remove(obstacleGroup.children[0]);
    }
    obstacles.forEach((o) => {
      const m = new THREE.Mesh(obsGeo, obsMat);
      m.position.set(gridToWorld(o.x), 0.68, gridToWorld(o.y));
      obstacleGroup.add(m);
    });
  }

  function applySkin(id) {
    skinId = id;
    const sk = getSkin();
    snakeHeadMat.color.set(sk.head);
    snakeHeadMat.emissive.set(sk.emissive);
    snakeBodyMat.color.set(sk.secondary);
    snakeBodyMat.emissive.set(sk.primary);
    headLight.color.set(sk.primary);
    wallMat.color.set(sk.primary);
    wallMat.emissive.set(sk.emissive);
    pylonMat.emissive.set(sk.primary);
    pylonRingMat.color.set(sk.primary);
    headHaloMat.color.set(sk.primary);
  }

  function gridToWorld(coord) {
    return coord - CELL_OFFSET;
  }

  // --- Game Logic State ---
  let snake = [];
  let prevSnake = [];
  let dir = { x: 1, y: 0 };
  let dirQueue = [];
  let food = { x: 13, y: 9 };
  let activePickup = null; // { type, x, y, expiresAt }
  let activeEffects = {}; // { shield: expiresAt, overdrive: expiresAt, magnet: expiresAt }
  let collectedPuCounts = { shield: 0, overdrive: 0, magnet: 0 };
  let score = 0;
  let foodEaten = 0;
  let status = 'ready'; // ready | playing | paused | gameover
  let startTimeMs = 0;
  let pausedTotalMs = 0;
  let pauseStartMs = 0;
  let tickAccumulator = 0;
  let nextPowerUpAt = 0;
  let invulnUntilMs = 0;
  let blitzTimeLeft = 90.0;
  let comboCount = 1;
  let lastEatMs = 0;
  let shakeIntensity = 0;
  let toastTimeout = null;
  let rafId = 0;
  let lastFrameMs = performance.now();

  function showToast(msg, borderColor = '#00f5ff') {
    hudToast.textContent = msg;
    hudToast.style.borderColor = borderColor;
    hudToast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => hudToast.classList.remove('show'), 1700);
  }

  function getCurrentTickDuration() {
    let base = mode === 'blitz' ? 0.118 : 0.138;
    const speedup = Math.min(0.055, foodEaten * 0.0022);
    let tick = Math.max(0.072, base - speedup);
    if (activeEffects.magnet && performance.now() < activeEffects.magnet) {
      tick *= 1.24; // Chrono precision slow-mo!
    }
    return tick;
  }

  function findFreeCell(minDistFromHead = 0) {
    const occ = new Set(snake.map((s) => `${s.x},${s.y}`));
    obstacles.forEach((o) => occ.add(`${o.x},${o.y}`));
    if (food) occ.add(`${food.x},${food.y}`);
    if (activePickup) occ.add(`${activePickup.x},${activePickup.y}`);
    const head = snake[0] || { x: 9, y: 9 };
    const free = [];
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        if (occ.has(`${x},${y}`)) continue;
        if (minDistFromHead > 0) {
          const dist = Math.abs(x - head.x) + Math.abs(y - head.y);
          if (dist < minDistFromHead) continue;
        }
        free.push({ x, y });
      }
    }
    if (!free.length) return null;
    return free[Math.floor(Math.random() * free.length)];
  }

  function spawnObstacle() {
    if (obstacles.length >= 14) return;
    const cell = findFreeCell(4);
    if (!cell) return;
    obstacles.push(cell);
    rebuildObstacleMeshes();
    emitParticles(gridToWorld(cell.x), 0.7, gridToWorld(cell.y), 0xf43f5e, 18, 3.5, 0.55);
  }

  function spawnPowerUp(now) {
    const cell = findFreeCell(3);
    if (!cell) return;
    const keys = Object.keys(POWERUP_TYPES);
    const type = keys[Math.floor(Math.random() * keys.length)];
    activePickup = { type, x: cell.x, y: cell.y, expiresAt: now + 13000 };
    const cfg = POWERUP_TYPES[type];
    puGroup.visible = true;
    puGroup.position.set(gridToWorld(cell.x), 0.6, gridToWorld(cell.y));
    puMeshShield.visible = type === 'shield';
    puMeshOverdrive.visible = type === 'overdrive';
    puMeshMagnet.visible = type === 'magnet';
    puBeaconRing.material.color.setHex(cfg.hex);
    powerUpLight.color.setHex(cfg.hex);
    powerUpLight.position.set(gridToWorld(cell.x), 1.3, gridToWorld(cell.y));
    powerUpLight.intensity = highQuality ? 4.2 : 2.6;
    spawnPulseRing(gridToWorld(cell.x), gridToWorld(cell.y), cfg.hex);
  }

  function clearPowerUpPickup() {
    activePickup = null;
    puGroup.visible = false;
    powerUpLight.intensity = 0;
  }

  function syncHud() {
    const best = Math.max(getModeBest(), score);
    hudScore.textContent = score.toLocaleString();
    hudBest.textContent = best.toLocaleString();
    hudLen.textContent = String(snake.length);

    if (mode === 'blitz') {
      hudModePill.style.display = 'flex';
      hudModeLabel.textContent = comboCount > 1 ? `Time · x${comboCount}` : 'Time';
      hudModeVal.textContent = `${Math.max(0, blitzTimeLeft).toFixed(1)}s`;
      hudModeVal.className = `hud-pill-val ${blitzTimeLeft <= 12 ? 'danger' : 'gold'}`;
    } else if (mode === 'maze') {
      hudModePill.style.display = 'flex';
      hudModeLabel.textContent = 'Monoliths';
      hudModeVal.textContent = String(obstacles.length);
      hudModeVal.className = 'hud-pill-val gold';
    } else {
      hudModePill.style.display = 'none';
    }

    pauseIcon.innerHTML = status === 'paused' ? icons.play : icons.pause;
  }

  function updatePowerUpHud(now) {
    let html = '';
    for (const [key, expiresAt] of Object.entries(activeEffects)) {
      const rem = expiresAt - now;
      if (rem <= 0) {
        delete activeEffects[key];
        continue;
      }
      const cfg = POWERUP_TYPES[key];
      const pct = Math.max(0, Math.min(100, (rem / cfg.durationMs) * 100));
      html += `
        <div class="powerup-active-chip" style="--pu-color:${cfg.color}">
          <div class="powerup-active-row">
            <span style="color:${cfg.color}">${cfg.label}</span>
            <span style="font-family:var(--font-mono)">${(rem / 1000).toFixed(1)}s</span>
          </div>
          <div class="powerup-bar-track">
            <div class="powerup-bar-fill" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    }
    hudPowerups.innerHTML = html;

    shieldBubble.visible = Boolean(activeEffects.shield);
    magnetHalo.visible = Boolean(activeEffects.magnet);
  }

  function resetArena(targetStatus = 'ready') {
    snake = [
      { x: 7, y: 9 },
      { x: 6, y: 9 },
      { x: 5, y: 9 },
      { x: 4, y: 9 }
    ];
    prevSnake = snake.map((s) => ({ ...s }));
    dir = { x: 1, y: 0 };
    dirQueue = [];
    score = 0;
    foodEaten = 0;
    comboCount = 1;
    blitzTimeLeft = 90.0;
    activeEffects = {};
    collectedPuCounts = { shield: 0, overdrive: 0, magnet: 0 };
    clearPowerUpPickup();
    obstacles = [];
    if (mode === 'maze') {
      for (let i = 0; i < 4; i++) spawnObstacle();
    } else {
      rebuildObstacleMeshes();
    }

    food = findFreeCell(2) || { x: 13, y: 9 };
    orbGroup.position.set(gridToWorld(food.x), 0.55, gridToWorld(food.y));
    orbLight.position.set(gridToWorld(food.x), 1.25, gridToWorld(food.y));

    tickAccumulator = 0;
    invulnUntilMs = 0;
    status = targetStatus;
    pausedTotalMs = 0;
    startTimeMs = performance.now();
    nextPowerUpAt = startTimeMs + 7500;
    syncHud();
    updatePowerUpHud(performance.now());
    ensureBodyMeshCount(snake.length - 1);

    if (targetStatus === 'ready') {
      overlayBadge.textContent = SNAKE_3D_MODES[mode].badge;
      overlayTitle.textContent = SNAKE_3D_MODES[mode].label.toUpperCase();
      overlaySub.textContent = SNAKE_3D_MODES[mode].shortDesc;
      overlayStats.style.display = 'none';
      startBtnText.textContent = 'Launch Arena';
      overlay.classList.remove('hidden');
      soundEngine.stopAmbient3D();
    } else if (targetStatus === 'playing') {
      overlay.classList.add('hidden');
      soundEngine.play3DStart();
      soundEngine.startAmbient3D();
    }
  }

  function togglePause() {
    if (status === 'ready' || status === 'gameover') {
      resetArena('playing');
      return;
    }
    if (status === 'playing') {
      status = 'paused';
      pauseStartMs = performance.now();
      overlayBadge.textContent = 'PAUSED';
      overlayTitle.textContent = 'ARENA PAUSED';
      overlaySub.textContent = 'Take a breather — your glow stays warm.';
      overlayStats.style.display = 'grid';
      ovScore.textContent = score.toLocaleString();
      ovLen.textContent = String(snake.length);
      ovPu.textContent = String(
        collectedPuCounts.shield + collectedPuCounts.overdrive + collectedPuCounts.magnet
      );
      startBtnText.textContent = 'Resume Arena';
      overlay.classList.remove('hidden');
      syncHud();
      soundEngine.playUiClick();
    } else if (status === 'paused') {
      status = 'playing';
      const pausedFor = performance.now() - pauseStartMs;
      pausedTotalMs += pausedFor;
      // Shift active effect timers forward by pause duration
      for (const k of Object.keys(activeEffects)) {
        activeEffects[k] += pausedFor;
      }
      if (activePickup) activePickup.expiresAt += pausedFor;
      nextPowerUpAt += pausedFor;
      overlay.classList.add('hidden');
      syncHud();
      soundEngine.playUiClick();
    }
  }

  function queueDir(dx, dy) {
    if (status === 'ready') {
      resetArena('playing');
    }
    if (status !== 'playing') return;
    const last = dirQueue.length ? dirQueue[dirQueue.length - 1] : dir;
    if ((dx === -last.x && dy === -last.y) || (dx === last.x && dy === last.y)) return;
    if (dirQueue.length < 2) {
      dirQueue.push({ x: dx, y: dy });
      soundEngine.play3DTurn();
    }
  }

  function triggerGameOver(reasonTitle = 'SYSTEM CRASH') {
    status = 'gameover';
    shakeIntensity = 0.65;
    soundEngine.play3DGameOver();
    soundEngine.stopAmbient3D();

    const head = snake[0];
    if (head) {
      emitParticles(gridToWorld(head.x), 0.6, gridToWorld(head.y), getSkin().primary, 75, 7.2, 0.95);
      spawnPulseRing(gridToWorld(head.x), gridToWorld(head.y), 0xf43f5e);
    }

    const durationSec = Math.max(1, (performance.now() - startTimeMs - pausedTotalMs) / 1000);
    const res = recordGameResult({
      game: 'snake3d',
      subMode: mode,
      score,
      length: snake.length,
      foodEaten,
      durationSec,
      skin: skinId,
      powerUps: collectedPuCounts
    });
    renderModeList();
    syncHud();
    if (onGlobalStatsChange) onGlobalStatsChange();

    const totalPu = collectedPuCounts.shield + collectedPuCounts.overdrive + collectedPuCounts.magnet;
    overlayBadge.textContent = res.isNewBest && score > 0 ? 'NEW RECORD!' : SNAKE_3D_MODES[mode].badge;
    overlayTitle.textContent = res.isNewBest && score > 0 ? 'NEW 3D HIGH SCORE!' : reasonTitle;
    overlaySub.textContent = `Best in ${SNAKE_3D_MODES[mode].label}: ${getModeBest().toLocaleString()} PTS`;
    overlayStats.style.display = 'grid';
    ovScore.textContent = score.toLocaleString();
    ovLen.textContent = String(snake.length);
    ovPu.textContent = String(totalPu);
    startBtnText.textContent = 'Play Again';
    overlay.classList.remove('hidden');
  }

  function handleCollision(now, hitWall) {
    // Shield absorbs 1 fatal impact!
    if (activeEffects.shield && now < activeEffects.shield) {
      delete activeEffects.shield;
      invulnUntilMs = now + 1300;
      shakeIntensity = 0.38;
      soundEngine.play3DShieldBreak();
      const head = snake[0];
      emitParticles(gridToWorld(head.x), 0.6, gridToWorld(head.y), 0x00f5ff, 60, 6.5, 0.85);
      spawnPulseRing(gridToWorld(head.x), gridToWorld(head.y), 0x00f5ff);
      showToast('AEGIS SHIELD ABSORBED IMPACT!', '#00f5ff');

      if (hitWall) {
        // Safely turn away from wall
        const turns = [
          { x: -dir.y, y: dir.x },
          { x: dir.y, y: -dir.x }
        ];
        const safe = turns.find((t) => {
          const nx = head.x + t.x;
          const ny = head.y + t.y;
          return nx >= 0 && nx < GRID && ny >= 0 && ny < GRID;
        });
        if (safe) {
          dir = safe;
          dirQueue = [];
        }
      }
      return false; // Survived!
    }

    // Blitz 90s time penalty recovery instead of instant end
    if (mode === 'blitz' && blitzTimeLeft > 6) {
      blitzTimeLeft = Math.max(0, blitzTimeLeft - 5);
      comboCount = 1;
      invulnUntilMs = now + 1400;
      shakeIntensity = 0.4;
      soundEngine.play3DShieldBreak();
      showToast('BLITZ GLITCH: -5.0s PENALTY', '#fb7185');
      // Trim 2 tail segments if long enough and re-center safely if wall hit
      if (snake.length > 4) snake.splice(-2);
      if (hitWall) {
        const cx = Math.floor(GRID / 2);
        const cy = Math.floor(GRID / 2);
        snake = snake.map((_, idx) => ({ x: cx - idx, y: cy }));
        prevSnake = snake.map((s) => ({ ...s }));
        dir = { x: 1, y: 0 };
        dirQueue = [];
      }
      syncHud();
      return false;
    }

    triggerGameOver('ARENA CRASH');
    return true;
  }

  function stepLogic(now) {
    prevSnake = snake.map((s) => ({ ...s }));
    if (dirQueue.length) dir = dirQueue.shift();

    const head = snake[0];
    let nx = head.x + dir.x;
    let ny = head.y + dir.y;

    // Wall check
    if (nx < 0 || nx >= GRID || ny < 0 || ny >= GRID) {
      handleCollision(now, true);
      return;
    }

    const invuln = now < invulnUntilMs;

    // Obstacle check (Cyber Maze)
    if (!invuln && obstacles.some((o) => o.x === nx && o.y === ny)) {
      if (handleCollision(now, false)) return;
    }

    // Magnet pulls food 1 step closer if within Manhattan distance <= 5
    if (activeEffects.magnet && now < activeEffects.magnet) {
      const dist = Math.abs(food.x - nx) + Math.abs(food.y - ny);
      if (dist > 0 && dist <= 5) {
        const stepX = food.x === nx ? 0 : food.x > nx ? -1 : 1;
        const stepY = food.y === ny ? 0 : food.y > ny ? -1 : 1;
        const candX = food.x + stepX;
        const candY = food.y + stepY;
        const blocked = obstacles.some((o) => o.x === candX && o.y === candY);
        if (!blocked) {
          food.x = candX;
          food.y = candY;
        }
      }
    }

    const ateFood = nx === food.x && ny === food.y;

    // Self collision check
    if (!invuln) {
      const checkLen = ateFood ? snake.length : snake.length - 1;
      for (let i = 0; i < checkLen; i++) {
        if (snake[i].x === nx && snake[i].y === ny) {
          if (handleCollision(now, false)) return;
          break;
        }
      }
    }

    snake.unshift({ x: nx, y: ny });

    if (ateFood) {
      foodEaten += 1;
      if (now - lastEatMs < 4000) {
        comboCount = Math.min(5, comboCount + 1);
      } else {
        comboCount = 1;
      }
      lastEatMs = now;

      const mult = activeEffects.overdrive && now < activeEffects.overdrive ? 2 : 1;
      const modeBonus = mode === 'blitz' ? comboCount : 1;
      const gained = 20 * mult * modeBonus;
      score += gained;

      if (mode === 'blitz') {
        blitzTimeLeft = Math.min(99, blitzTimeLeft + 2.0);
      }

      const wx = gridToWorld(nx);
      const wz = gridToWorld(ny);
      emitParticles(wx, 0.55, wz, mult > 1 ? 0xfbbf24 : getSkin().primary, 36, 5.2, 0.72);
      spawnPulseRing(wx, wz, mult > 1 ? 0xfbbf24 : 0xffb703);
      soundEngine.play3DEat(comboCount);

      if (mult > 1) {
        showToast(`+${gained} OVERDRIVE 2X!`, '#fbbf24');
      } else if (comboCount >= 3) {
        showToast(`COMBO x${comboCount} (+${gained})`, '#00f5ff');
      }

      if (mode === 'maze' && foodEaten % 3 === 0) {
        spawnObstacle();
      }

      const nextFood = findFreeCell(1);
      if (!nextFood) {
        score += 1000;
        triggerGameOver('ARENA CONQUERED!');
        return;
      }
      food = nextFood;
      ensureBodyMeshCount(snake.length - 1);
    } else {
      snake.pop();
    }

    // Check Power-Up pickup
    if (activePickup && nx === activePickup.x && ny === activePickup.y) {
      const cfg = POWERUP_TYPES[activePickup.type];
      activeEffects[cfg.id] = now + cfg.durationMs;
      collectedPuCounts[cfg.id] = (collectedPuCounts[cfg.id] || 0) + 1;
      score += 35;
      const wx = gridToWorld(nx);
      const wz = gridToWorld(ny);
      emitParticles(wx, 0.6, wz, cfg.hex, 52, 6.0, 0.85);
      spawnPulseRing(wx, wz, cfg.hex);
      soundEngine.play3DPowerUp(cfg.id);
      showToast(`${cfg.label.toUpperCase()} ACTIVATED!`, cfg.color);
      clearPowerUpPickup();
      nextPowerUpAt = now + 11000 + Math.random() * 4000;
    }

    // Power-up spawn / expire
    if (activePickup && now >= activePickup.expiresAt) {
      clearPowerUpPickup();
      nextPowerUpAt = now + 8000;
    } else if (!activePickup && now >= nextPowerUpAt) {
      spawnPowerUp(now);
    }

    // Tail trail spark
    const tail = snake[snake.length - 1];
    if (tail) {
      emitParticles(
        gridToWorld(tail.x),
        0.3,
        gridToWorld(tail.y),
        activeEffects.overdrive ? 0xfbbf24 : getSkin().primary,
        highQuality ? 4 : 2,
        1.4,
        0.35
      );
    }

    syncHud();
  }

  function resizeRenderer() {
    const w = Math.max(1, viewport.clientWidth);
    const h = Math.max(1, viewport.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  const resizeObserver = new ResizeObserver(resizeRenderer);
  resizeObserver.observe(viewport);
  resizeRenderer();

  // --- Main 60fps Render Loop ---
  function animate(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameMs) / 1000));
    lastFrameMs = now;
    const t = now * 0.001;

    if (status === 'playing') {
      if (mode === 'blitz') {
        blitzTimeLeft -= dt;
        if (blitzTimeLeft <= 0) {
          blitzTimeLeft = 0;
          syncHud();
          triggerGameOver('BLITZ TIME UP!');
        }
      }

      const tickDur = getCurrentTickDuration();
      tickAccumulator += dt;
      while (tickAccumulator >= tickDur && status === 'playing') {
        tickAccumulator -= tickDur;
        stepLogic(now);
      }
      updatePowerUpHud(now);
      if (mode === 'blitz') syncHud();
    }

    const alpha = status === 'playing' ? Math.min(1, tickAccumulator / getCurrentTickDuration()) : 1;

    // Smoothly position Snake Head & Body segments
    if (snake.length > 0) {
      const headNow = snake[0];
      const headPrev = prevSnake[0] || headNow;
      const hx = THREE.MathUtils.lerp(gridToWorld(headPrev.x), gridToWorld(headNow.x), alpha);
      const hz = THREE.MathUtils.lerp(gridToWorld(headPrev.y), gridToWorld(headNow.y), alpha);
      headGroup.position.set(hx, 0.36 + Math.sin(t * 6) * 0.03, hz);
      const targetAngle = Math.atan2(dir.x, dir.y);
      headGroup.rotation.y = targetAngle;

      // Dynamic head PointLight
      headLight.position.set(hx, 1.45, hz);
      headLight.intensity =
        (activeEffects.overdrive ? 7.2 : highQuality ? 5.2 : 3.2) + Math.sin(t * 7) * 0.5;

      // Shield & magnet animations
      if (shieldBubble.visible) {
        shieldBubble.rotation.y = t * 2.2;
        shieldBubble.rotation.x = t * 1.4;
      }
      if (magnetHalo.visible) {
        const s = 0.85 + 0.35 * Math.sin(t * 6);
        magnetHalo.scale.set(s, s, 1);
      }

      // Overdrive emissive surge
      snakeHeadMat.emissiveIntensity = activeEffects.overdrive ? 1.85 : 1.05;
      snakeBodyMat.emissiveIntensity = activeEffects.overdrive ? 1.25 : 0.78;

      // Position articulated body segments with gentle taper
      for (let i = 1; i < snake.length; i++) {
        const mesh = bodyMeshes[i - 1];
        if (!mesh) continue;
        const curr = snake[i];
        const prev = prevSnake[i] || curr;
        const sx = THREE.MathUtils.lerp(gridToWorld(prev.x), gridToWorld(curr.x), alpha);
        const sz = THREE.MathUtils.lerp(gridToWorld(prev.y), gridToWorld(curr.y), alpha);
        const progress = i / Math.max(2, snake.length);
        const taper = 1 - progress * 0.34;
        mesh.position.set(sx, 0.31 + Math.sin(t * 5 - i * 0.45) * 0.025, sz);
        mesh.scale.set(taper, taper, taper);
      }

      // Camera modes + subtle shake
      const shakeX = shakeIntensity > 0.01 ? (Math.random() - 0.5) * shakeIntensity : 0;
      const shakeY = shakeIntensity > 0.01 ? (Math.random() - 0.5) * shakeIntensity : 0;
      shakeIntensity = Math.max(0, shakeIntensity - dt * 1.8);

      const desiredPos = new THREE.Vector3();
      const desiredLook = new THREE.Vector3();

      if (cameraMode === 'chase') {
        desiredPos.set(hx * 0.55 + shakeX, 11.2 + shakeY, hz * 0.55 + 11.5);
        desiredLook.set(hx * 0.45, 0, hz * 0.45);
      } else if (cameraMode === 'high') {
        desiredPos.set(shakeX, 23.5 + shakeY, 4.8);
        desiredLook.set(0, 0, 0.4);
      } else {
        // Cyber Tilt (Default)
        desiredPos.set(hx * 0.22 + shakeX, 16.5 + shakeY, 14.8 + hz * 0.14);
        desiredLook.set(hx * 0.14, 0, hz * 0.14);
      }

      camera.position.lerp(desiredPos, 1 - Math.exp(-dt * 4.5));
      camera.lookAt(desiredLook);
    }

    // Energy Orb floating animation
    const ox = gridToWorld(food.x);
    const oz = gridToWorld(food.y);
    orbGroup.position.lerp(new THREE.Vector3(ox, 0.58 + Math.sin(t * 4) * 0.14, oz), 0.28);
    orbCore.rotation.y = t * 2.1;
    orbCore.rotation.x = t * 1.3;
    orbRing.rotation.z = -t * 1.8;
    orbLight.position.set(orbGroup.position.x, 1.3, orbGroup.position.z);
    orbLight.intensity = (highQuality ? 4.4 : 2.6) + Math.sin(t * 6) * 0.7;

    // Power-up pickup animation
    if (puGroup.visible) {
      puGroup.position.y = 0.65 + Math.sin(t * 4.5) * 0.16;
      puMeshShield.rotation.y = t * 2.4;
      puMeshOverdrive.rotation.y = t * 2.4;
      puMeshOverdrive.rotation.x = t * 1.6;
      puMeshMagnet.rotation.y = t * 2.8;
      puMeshMagnet.rotation.x = Math.sin(t * 2) * 0.4;
      const rs = 0.9 + Math.sin(t * 5) * 0.15;
      puBeaconRing.scale.set(rs, rs, 1);
    }

    // Corner pylon rings & subtle star rotation
    pylonRings.forEach((r, idx) => {
      r.position.y = 1.75 + Math.sin(t * 2.5 + idx) * 0.16;
    });
    starField.rotation.y = t * 0.025;

    // Update pulse rings
    for (let i = pulseRings.length - 1; i >= 0; i--) {
      const pr = pulseRings[i];
      pr.age += dt;
      const k = pr.age / pr.maxAge;
      if (k >= 1) {
        scene.remove(pr.mesh);
        pr.mesh.material.dispose();
        pulseRings.splice(i, 1);
      } else {
        const scale = 1 + k * 9.5;
        pr.mesh.scale.set(scale, scale, 1);
        pr.mesh.material.opacity = (1 - k) * 0.85;
      }
    }

    // Update 3D particles
    let anyDirty = false;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = particlesData[i];
      if (!p.alive) {
        if (pPositions[i * 3 + 1] > -900) {
          pPositions[i * 3 + 1] = -999;
          anyDirty = true;
        }
        continue;
      }
      p.life -= dt;
      if (p.life <= 0) {
        p.alive = false;
        pPositions[i * 3 + 1] = -999;
        anyDirty = true;
        continue;
      }
      p.vy -= 5.8 * dt;
      p.x += p.vx * dt;
      p.y = Math.max(0.05, p.y + p.vy * dt);
      p.z += p.vz * dt;
      const fade = p.life / p.maxLife;
      pPositions[i * 3] = p.x;
      pPositions[i * 3 + 1] = p.y;
      pPositions[i * 3 + 2] = p.z;
      pColors[i * 3] = p.r * fade;
      pColors[i * 3 + 1] = p.g * fade;
      pColors[i * 3 + 2] = p.b * fade;
      anyDirty = true;
    }
    if (anyDirty) {
      particleGeo.attributes.position.needsUpdate = true;
      particleGeo.attributes.color.needsUpdate = true;
    }

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  }

  // --- Side Panel Renderers ---
  function renderModeList() {
    const modeStats = getStore().stats.snake3d.byMode;
    modeListEl.innerHTML = Object.values(SNAKE_3D_MODES)
      .map((m) => {
        const best = modeStats[m.id]?.best || 0;
        return `
          <button class="choice-card ${m.id === mode ? 'active-neon' : ''}" data-mode3d="${m.id}" type="button">
            <div class="choice-main">
              <span class="choice-title">${m.label}</span>
              <span class="choice-sub">${m.badge}</span>
            </div>
            <div class="choice-meta">BEST ${best}</div>
          </button>
        `;
      })
      .join('');

    modeListEl.querySelectorAll('[data-mode3d]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.mode3d;
        if (next === mode) return;
        soundEngine.playUiClick();
        mode = next;
        updateSettings({ snake3dMode: next });
        resetArena('ready');
        renderModeList();
      });
    });
  }

  function renderSkinList() {
    const activeSkin = getSkin();
    if (skinActiveNameEl) skinActiveNameEl.textContent = activeSkin.name;

    skinListEl.innerHTML = SNAKE_3D_SKINS.map((sk) => {
      const grad = `linear-gradient(135deg, ${sk.swatch[0]}, ${sk.swatch[1]} 58%, ${sk.swatch[2]})`;
      return `
        <button
          class="skin-swatch-btn ${sk.id === skinId ? 'active' : ''}"
          style="--skin-color:${sk.primary}"
          data-skin="${sk.id}"
          type="button"
          title="${sk.name} — ${sk.tagline}"
          aria-label="${sk.name} skin"
        >
          <span class="skin-swatch-core" style="background:${grad};box-shadow:0 0 12px ${sk.primary}66;"></span>
        </button>
      `;
    }).join('');

    skinListEl.querySelectorAll('[data-skin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.skin;
        soundEngine.playUiClick();
        applySkin(next);
        updateSettings({ selectedSkin: next });
        renderSkinList();
        showToast(`SKIN: ${getSkin().name.toUpperCase()}`, getSkin().primary);
      });
    });
  }

  // --- Controls ---
  function cycleCamera() {
    const order = ['tilt', 'chase', 'high'];
    cameraMode = order[(order.indexOf(cameraMode) + 1) % order.length];
    updateSettings({ cameraMode });
    cameraBtnLabel.textContent = CAMERA_LABELS[cameraMode];
    soundEngine.playUiClick();
    showToast(`CAMERA: ${CAMERA_LABELS[cameraMode].toUpperCase()}`, '#00f5ff');
  }

  function onKeyDown(e) {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault();
    }
    const k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w') queueDir(0, -1);
    else if (k === 'arrowdown' || k === 's') queueDir(0, 1);
    else if (k === 'arrowleft' || k === 'a') queueDir(-1, 0);
    else if (k === 'arrowright' || k === 'd') queueDir(1, 0);
    else if (e.key === ' ') togglePause();
    else if (k === 'r') resetArena('playing');
    else if (k === 'c') cycleCamera();
  }

  let touchX = 0;
  let touchY = 0;
  function onTouchStart(e) {
    if (!e.touches.length) return;
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }
  function onTouchEnd(e) {
    if (!e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    if (Math.hypot(dx, dy) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      queueDir(dx > 0 ? 1 : -1, 0);
    } else {
      queueDir(0, dy > 0 ? 1 : -1);
    }
  }

  viewport.addEventListener('touchstart', onTouchStart, { passive: true });
  viewport.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('keydown', onKeyDown);

  startBtn.addEventListener('click', togglePause);
  pauseBtn.addEventListener('click', () => {
    if (status === 'playing' || status === 'paused') togglePause();
  });
  cameraBtn.addEventListener('click', cycleCamera);

  container.querySelectorAll('[data-dir3d]').forEach((btn) => {
    btn.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      const d = btn.dataset.dir3d;
      if (d === 'up') queueDir(0, -1);
      else if (d === 'down') queueDir(0, 1);
      else if (d === 'left') queueDir(-1, 0);
      else if (d === 'right') queueDir(1, 0);
    });
  });

  // Init
  applySkin(skinId);
  renderModeList();
  renderSkinList();
  resetArena('ready');
  rafId = requestAnimationFrame(animate);

  return () => {
    cancelAnimationFrame(rafId);
    clearTimeout(toastTimeout);
    soundEngine.stopAmbient3D();
    window.removeEventListener('keydown', onKeyDown);
    viewport.removeEventListener('touchstart', onTouchStart);
    viewport.removeEventListener('touchend', onTouchEnd);
    resizeObserver.disconnect();

    if (renderer && !webglFailed) {
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
    }
  };
}

