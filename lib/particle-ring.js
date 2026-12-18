import { createListeners } from './listeners';
import { noise, scatter } from './ring-field';

function smooth(t) {
  t = Math.max(0, Math.min(t, 1));
  return t * t * (3 - 2 * t);
}

export function mountParticleRing(canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;
  const { on, dispose } = createListeners();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let width, height, scale, strokeScale, points;
  let time = 0, last = 0, frame = null;
  let centerX = 0.04, centerY = 0;
  let pointer = null;

  function draw(dt) {
    // Keep drifting while tracking the cursor. Exponential easing is refresh-rate independent.
    const driftX = noise(7.4, 14, time * 0.42);
    const driftY = noise(18, 0.3, time * 0.46);
    const targetX = pointer ? (pointer.x - width / 2) / scale * 1.09 + driftX * 0.065 : driftX * 0.15;
    const targetY = pointer ? (pointer.y - height / 2) / scale * 1.09 + driftY * 0.06 : driftY * 0.082;
    const follow = 1 - Math.exp(-dt * (pointer ? 2.65 : 1.35));
    centerX += (targetX - centerX) * follow;
    centerY += (targetY - centerY) * follow;

    const radius = 0.175 + 0.03 * Math.sin(time) + 0.02 * Math.cos(3 * time);
    const response = dt ? 1 - Math.exp(-26 * dt) : 1;
    const phase = time * 0.25;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, width, height);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#fff';

    for (const point of points) {
      const { x, y } = point;
      const distance = Math.hypot(x - centerX, y - centerY);
      const offset = distance - radius;
      // A narrow crest pushes outward over a wider, faint interior.
      const band = smooth(1 - Math.abs(offset) / (offset < 0 ? 0.3 : 0.15));
      const crest = smooth(1 - Math.abs(offset) / (offset < 0 ? 0.1 : 0.05));
      const inside = smooth(1 - offset / 0.05);
      const grain = noise(30 * x, 30 * y, phase);
      const haze = noise(2 * x + 17, 2 * y, phase);
      const size = band ** 2 + 3 * crest ** 3 + inside * (0.4 + grain * 0.5)
        + 0.15 * (haze + 1.5) ** 2;
      point.size += (size - point.size) * response;
      if (point.size < 0.18) continue;

      // Move the field itself in two layers so the ring folds and flexes as it travels.
      const dx = x - centerX + 0.03 * noise(4 * x, 4 * y + 8, phase * 0.7)
        + 0.005 * noise(20 * x, 20 * y, phase) + 0.02 * distance * Math.sin(20 * x + 2 * time);
      const dy = y - centerY + 0.03 * noise(4 * x + 41, 4 * y, phase * 0.7)
        + 0.005 * noise(20 * x + 6, 20 * y, phase) + 0.02 * distance * Math.cos(20 * y + 1.5 * time);
      const push = 1 + 0.0575 * crest ** 2.25;
      const px = width / 2 + scale * (centerX + dx * push);
      const py = height / 2 + scale * (centerY + dy * push);
      if (px < -8 || px > width + 8 || py < -8 || py > height + 8) continue;

      const angle = Math.atan2(dy, dx) + 0.5 * noise(x * 10, y * 10, time * 0.85);
      const length = point.size * strokeScale;
      const ax = Math.cos(angle) * length * 0.27;
      const ay = Math.sin(angle) * length * 0.27;
      const light = noise(2 * x, 2 * y + 23, time * 0.5);
      ctx.globalAlpha = smooth(point.size / 0.95) * (1 - smooth((light - 0.28) / 0.53));
      ctx.lineWidth = length * 0.46;
      ctx.beginPath();
      ctx.moveTo(px - ax, py - ay);
      ctx.lineTo(px + ax, py + ay);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    // The outer diameter is roughly one viewport high, capped on portrait screens.
    const span = Math.max(1, Math.min(height, width * 0.83));
    scale = span * 2.77;
    strokeScale = Math.min(2.275, Math.max(1.18, span / 350));
    points = scatter(width / scale + 0.12, height / scale + 0.12);
    draw(0);
  }

  function tick(now) {
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
    last = now;
    // Slow the ambient motion independently of cursor tracking.
    time += dt * 0.55;
    draw(dt);
    frame = requestAnimationFrame(tick);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    pointer = null;
    if (document.hidden || reduced.matches) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function track(event) {
    if (!reduced.matches && event.isPrimary) pointer = { x: event.clientX, y: event.clientY };
  }

  const release = () => { pointer = null; };
  on(window, 'pointermove', track, { passive: true });
  on(window, 'pointerdown', track, { passive: true });
  on(window, 'pointerup', event => { if (event.pointerType === 'touch') release(); });
  on(window, 'pointercancel', release);
  on(document.documentElement, 'pointerleave', release);
  on(window, 'blur', release);
  on(window, 'resize', resize);
  on(document, 'visibilitychange', syncMotion);
  on(reduced, 'change', syncMotion);
  resize();
  syncMotion();
  return () => {
    dispose();
    cancelAnimationFrame(frame);
  };
}
