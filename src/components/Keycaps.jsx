import { keyClick } from './keySound';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { spriteRenderer } from './keycapSprites';

// Poses are authored on the reference's 1600 × 1200 stage. The avatar already
// includes the purple U, so the top row starts on its second key.
const caps = [
  // letter, floating center/size, pitch/yaw/roll, intermediate position, arrival
  { letter: 'T', start: [310, 176, 137, .81, -.44, .68], arc: [472, 211], delay: .06 },
  { letter: 'K', start: [603, -20, 103, .16, .12, .26], arc: [517, 58], delay: .04 },
  { letter: 'AR', start: [1581, 133, 103, .64, .29, .03], arc: [845, 80], delay: .16 },
  { letter: 'SH', start: [1433, 433, 136, .98, .26, .056], arc: [1042, 286], delay: .22 },
  { letter: 'S', start: [352, 395, 264, .415, -.095, .068], arc: [-155, 287], delay: 0, finish: 'black' },
  { letter: 'I', start: [134, 384, 108, .94, -.16, -.12], arc: [-120, 518], delay: .09 },
  { letter: 'N', start: [843, 845, 173, .64, -.12, .47], arc: [495, 736], delay: .18 },
  { letter: 'G', start: [1072, -241, 131, .12, .5, .17], arc: [776, 34], delay: .29 },
  { letter: 'H', start: [1432, -148, 150, .15, -.22, .2], arc: [1315, -286], delay: .37, finish: 'lime' },
];

const mix = (from, to, t) => from + (to - from) * t;
function smooth(value) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export default function Keycaps({ createKeycaps = spriteRenderer, progress = 0, departure = 0, reduced = false }) {
  const canvas = useRef(null);
  const state = useRef({ progress, departure, reduced });
  const redraw = useRef(null);

  useLayoutEffect(() => {
    state.current = { progress, departure, reduced };
    redraw.current?.();
  }, [progress, departure, reduced]);

  useEffect(() => {
    const element = canvas.current;
    const view = createKeycaps(element, caps, schedule);
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const keys = caps.map(() => ({ x: 0, y: 0, size: 0, press: -Infinity }));
    const start = performance.now();
    const lightweight = createKeycaps === spriteRenderer;
    let lastPaint = 0;
    let frame = 0;
    let visible = true;
    let inset = false;

    function paint(now) {
      frame = 0;
      const { progress, reduced, departure } = state.current;
      // Keep pointer easing consistent across refresh rates.
      const follow = 1 - Math.exp(-Math.max(0, now - lastPaint) / 145);
      lastPaint = now;
      const time = reduced ? 0 : (now - start) / 1000;
      let moving = !reduced && progress === 0;
      const out = smooth(departure);
      pointer.x = mix(pointer.x, target.x, follow);
      pointer.y = mix(pointer.y, target.y, follow);
      keys.forEach((key, index) => {
        const { start, arc, delay } = caps[index];
        const [fx, fy, fs, pitch, yaw, roll] = start;
        const t = smooth((progress - delay) / (1 - delay));
        const drift = (1 - t) * (reduced ? 0 : 1);
        const wave = Math.sin(time * .67 + index);
        const top = index < 4;
        const endX = top ? 524 + index * 240 : 306 + (index - 4) * 265;
        const endY = top ? 515 : 701;
        const size = mix(fs, top ? 227 : 249, t);
        const phase = (now - key.press) / 280;
        const press = phase < 1 ? Math.sin(phase * Math.PI) : 0;
        if (press) moving = true;
        const fly = smooth((departure - (top ? .06 : .12) - index % 4 * .026) / .66);
        const x = mix(fx, endX, t) + 4 * t * (1 - t) * (arc[0] - (endX + fx) * .5)
          + drift * (18 * wave + pointer.x * fs * .18)
          + out * (endX - 870) * .36;
        const y = mix(inset && fy < 0 ? fy - 100 : fy, endY, t) + 4 * t * (1 - t) * (arc[1] - (endY + fy) * .5)
          + drift * (14 * Math.sin(time * .79 + 2 * index) + pointer.y * fs * .1)
          + press * size * .12 - out * (180 + .22 * (endX - 800)) - fly * (top ? 900 : 1080);
        key.x = x;
        key.y = y;
        key.size = size * (1 + out * .22);
        view.update(index, x, y, key.size,
          mix(pitch, .47, t) + drift * wave * .03 + out * .37,
          mix(yaw, 0, t) + drift * Math.cos(time * .54 + index) * .045 - out * .4,
          mix(roll, 0, t) + out * .17,
          mix(index === 4 ? 480 : 0, top ? 0 : 210, t), t);
      });
      view.render();
      if (moving) schedule();
    }

    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(paint);
    }

    function point(e) {
      if (!visible || element.closest('[inert]') || document.querySelector('dialog[open], [aria-modal="true"]')) return;
      if (e.target.closest?.('button, a, input, textarea, select, [contenteditable]')) return;
      const rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      target.x = Math.max(-1, Math.min(1, x * 2 - 1));
      target.y = Math.max(-1, Math.min(1, y * 2 - 1));
      if (e.type === 'pointerdown') {
        const hit = keys.findLast(k => Math.abs(1600 * x - k.x) < k.size * .55 && Math.abs(1200 * y - k.y) < k.size * .44);
        if (hit) {
          keyClick();
          if (state.current.reduced) return;
          hit.press = performance.now();
          schedule();
        }
      }
    }

    function pressLetter(e) {
      if (!visible || element.closest('[inert]') || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.target.closest?.('input, textarea, select, [contenteditable]') ||
          document.querySelector('dialog[open], [aria-modal="true"]')) return;
      let matched = false;
      caps.forEach(({ letter }, i) => {
        if (e.key.length === 1 && letter.includes(e.key.toUpperCase())) {
          matched = true;
          if (state.current.reduced) return;
          keys[i].press = performance.now();
          schedule();
        }
      });
      if (matched) keyClick();
    }

    const sizeObserver = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      inset = height < window.innerHeight - 1;
      const scale = Math.min(window.devicePixelRatio, lightweight ? 1.5 : 2, 2200 / Math.max(width, height));
      if (width && height) view.resize(Math.round(width * scale), Math.round(height * scale));
      schedule();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    sizeObserver.observe(element);
    visibility.observe(element);
    window.addEventListener('pointermove', point);
    window.addEventListener('pointerdown', point);
    window.addEventListener('keydown', pressLetter);
    // Commit the key positions alongside the avatar, without waiting another frame.
    redraw.current = () => {
      if (!visible) return;
      cancelAnimationFrame(frame);
      paint(performance.now());
    };
    schedule();
    return () => {
      redraw.current = null;
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener('pointermove', point);
      window.removeEventListener('pointerdown', point);
      window.removeEventListener('keydown', pressLetter);
      view.dispose();
    };
  }, [createKeycaps]);
  return <canvas ref={canvas} aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />;
}
