// Animated canvas previews for the puzzle games on the home catalog.
// Each factory returns draw(ctx, w, h, nowMs) like the other hub previews.

const BG = '#080d1c';

function backdrop(ctx, w, h, glowColor) {
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, w, h);
  const g = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, Math.max(w, h) * 0.6);
  g.addColorStop(0, `${glowColor}30`);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function boardRect(w, h, fraction = 0.8) {
  const s = Math.min(w, h) * fraction;
  return { s, x: (w - s) / 2, y: (h - s) / 2 };
}

function drawCrown(ctx, cx, cy, size, color) {
  const s = size / 2;
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx - s, cy + s * 0.6);
  ctx.lineTo(cx - s, cy - s * 0.4);
  ctx.lineTo(cx - s * 0.45, cy + s * 0.05);
  ctx.lineTo(cx, cy - s * 0.7);
  ctx.lineTo(cx + s * 0.45, cy + s * 0.05);
  ctx.lineTo(cx + s, cy - s * 0.4);
  ctx.lineTo(cx + s, cy + s * 0.6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function createQueensPreview() {
  const N = 5;
  const regions = [
    [0, 0, 1, 1, 1],
    [0, 0, 1, 2, 2],
    [3, 0, 2, 2, 2],
    [3, 3, 3, 4, 2],
    [3, 4, 4, 4, 4]
  ];
  const colors = ['#6d4cd1', '#c2691f', '#1f9d78', '#2b78c9', '#c23a72'];
  const queens = [
    [0, 1],
    [1, 3],
    [2, 0],
    [3, 2],
    [4, 4]
  ];
  return (ctx, w, h, now) => {
    backdrop(ctx, w, h, '#a855f7');
    const { s, x, y } = boardRect(w, h);
    const cell = s / N;
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        ctx.fillStyle = colors[regions[r][c]];
        ctx.fillRect(x + c * cell, y + r * cell, cell, cell);
        ctx.strokeStyle = 'rgba(5,7,14,0.8)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + c * cell, y + r * cell, cell, cell);
      }
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, s, s);
    const cycle = (now * 0.001) % 8;
    queens.forEach(([r, c], i) => {
      const k = Math.min(1, Math.max(0, cycle - i * 0.9 - 0.4) * 2.5);
      const fade = cycle > 7 ? 8 - cycle : 1;
      if (k <= 0) return;
      ctx.globalAlpha = Math.min(1, k) * Math.max(0, fade);
      drawCrown(ctx, x + (c + 0.5) * cell, y + (r + 0.5) * cell, cell * 0.55 * (0.6 + 0.4 * k), '#ffffff');
    });
    ctx.globalAlpha = 1;
  };
}

export function createTangoPreview() {
  const N = 4;
  const grid = [
    ['sun', 'moon', 'moon', 'sun'],
    ['moon', 'sun', 'sun', 'moon'],
    ['sun', 'sun', 'moon', 'moon'],
    ['moon', 'moon', 'sun', 'sun']
  ];
  return (ctx, w, h, now) => {
    backdrop(ctx, w, h, '#fbbf24');
    const { s, x, y } = boardRect(w, h);
    const cell = s / N;
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fillRect(x, y, s, s);
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= N; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * cell, y);
      ctx.lineTo(x + i * cell, y + s);
      ctx.moveTo(x, y + i * cell);
      ctx.lineTo(x + s, y + i * cell);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(251,191,36,0.5)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, s, s);
    const cycle = (now * 0.001) % 9;
    const fade = cycle > 8 ? 9 - cycle : 1;
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const k = Math.min(1, Math.max(0, cycle - (r * N + c) * 0.45) * 3);
        if (k <= 0) continue;
        const cx = x + (c + 0.5) * cell;
        const cy = y + (r + 0.5) * cell;
        const rad = cell * 0.27 * (0.5 + 0.5 * k);
        ctx.globalAlpha = k * Math.max(0, fade);
        if (grid[r][c] === 'sun') {
          ctx.fillStyle = '#fbbf24';
          ctx.shadowColor = '#fbbf24';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#818cf8';
          ctx.shadowColor = '#818cf8';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.fillStyle = '#0d1424';
          ctx.beginPath();
          ctx.arc(cx + rad * 0.45, cy - rad * 0.3, rad * 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.shadowBlur = 0;
      }
    }
    ctx.globalAlpha = 1;
  };
}

export function createZipPreview() {
  const N = 5;
  // serpentine route that covers every cell
  const route = [];
  for (let r = 0; r < N; r++) {
    for (let i = 0; i < N; i++) route.push([r, r % 2 === 0 ? i : N - 1 - i]);
  }
  const checkpoints = new Map([
    [0, 1],
    [9, 2],
    [14, 3],
    [24, 4]
  ]);
  return (ctx, w, h, now) => {
    backdrop(ctx, w, h, '#f43f5e');
    const { s, x, y } = boardRect(w, h);
    const cell = s / N;
    ctx.fillStyle = 'rgba(255,255,255,0.045)';
    ctx.fillRect(x, y, s, s);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= N; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * cell, y);
      ctx.lineTo(x + i * cell, y + s);
      ctx.moveTo(x, y + i * cell);
      ctx.lineTo(x + s, y + i * cell);
      ctx.stroke();
    }
    const cycle = (now * 0.001) % 7;
    const progress = Math.min(route.length - 1, cycle * 5);
    const whole = Math.floor(progress);
    const frac = progress - whole;
    const pt = ([r, c]) => [x + (c + 0.5) * cell, y + (r + 0.5) * cell];
    const grad = ctx.createLinearGradient(x, y, x + s, y + s);
    grad.addColorStop(0, '#f43f5e');
    grad.addColorStop(0.55, '#a855f7');
    grad.addColorStop(1, '#00f5ff');
    ctx.globalAlpha = cycle > 6.2 ? Math.max(0, (7 - cycle) / 0.8) : 1;
    ctx.strokeStyle = grad;
    ctx.lineWidth = cell * 0.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i <= whole; i++) {
      const [px, py] = pt(route[i]);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    if (whole < route.length - 1) {
      const [ax, ay] = pt(route[whole]);
      const [bx, by] = pt(route[whole + 1]);
      ctx.lineTo(ax + (bx - ax) * frac, ay + (by - ay) * frac);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
    checkpoints.forEach((num, idx) => {
      const [px, py] = pt(route[idx]);
      ctx.fillStyle = idx <= whole ? '#ffffff' : '#0d1424';
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, cell * 0.26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = idx <= whole ? '#0d1424' : '#ffffff';
      ctx.font = `800 ${Math.round(cell * 0.3)}px Orbitron, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(num), px, py + 1);
    });
  };
}

export function createArrowPreview() {
  const N = 5;
  // [x, y, dx, dy, length]: tail at (x,y) pointing (dx,dy)
  const arrows = [
    { x: 0, y: 1, dx: 1, dy: 0, len: 3, delay: 0 },
    { x: 4, y: 3, dx: -1, dy: 0, len: 3, delay: 1.1 },
    { x: 1, y: 4, dx: 0, dy: -1, len: 3, delay: 2.2 },
    { x: 3, y: 0, dx: 0, dy: 1, len: 2, delay: 3.3 }
  ];
  return (ctx, w, h, now) => {
    backdrop(ctx, w, h, '#10b981');
    const { s, x, y } = boardRect(w, h);
    const cell = s / N;
    ctx.fillStyle = 'rgba(148,163,184,0.4)';
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        ctx.beginPath();
        ctx.arc(x + (c + 0.5) * cell, y + (r + 0.5) * cell, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const cycle = (now * 0.001) % 6.6;
    arrows.forEach((a) => {
      const t = Math.max(0, cycle - a.delay - 1);
      const slide = Math.min(1, t / 1.2);
      const eased = slide * slide * (N + a.len);
      const hx = x + (a.x + a.dx * (a.len - 1) + 0.5 + a.dx * eased) * cell;
      const hy = y + (a.y + a.dy * (a.len - 1) + 0.5 + a.dy * eased) * cell;
      const tx = hx - a.dx * (a.len - 1) * cell;
      const ty = hy - a.dy * (a.len - 1) * cell;
      const alpha = cycle > 6 ? Math.max(0, (6.6 - cycle) / 0.6) : slide >= 1 ? 0 : 1;
      if (alpha <= 0 && slide >= 1) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x - 2, y - 2, s + 4, s + 4);
      ctx.clip();
      ctx.globalAlpha = cycle > 6 ? alpha : 1;
      ctx.strokeStyle = '#dbe4f0';
      ctx.fillStyle = '#dbe4f0';
      ctx.lineWidth = cell * 0.26;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(hx, hy);
      ctx.stroke();
      const px = -a.dy;
      const py = a.dx;
      ctx.beginPath();
      ctx.moveTo(hx + a.dx * cell * 0.46, hy + a.dy * cell * 0.46);
      ctx.lineTo(hx - a.dx * cell * 0.08 + px * cell * 0.3, hy - a.dy * cell * 0.08 + py * cell * 0.3);
      ctx.lineTo(hx - a.dx * cell * 0.08 - px * cell * 0.3, hy - a.dy * cell * 0.08 - py * cell * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  };
}
