import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';
import { stops } from '../data/timeline';

const clamp = n => Math.max(0, Math.min(n, stops.length - 1));
const currentRoute = () => {
  const route = location.hash.slice(1);
  return clamp(stops.findIndex(s => s.hash === (route === 'skills' ? 'craft' : route)));
};

export default function useStoryboard(reduced) {
  const [index, setIndex] = useState(currentRoute);
  const [playing, setPlaying] = useState(false);
  const targetPosition = useMotionValue(index);
  const camera = useSpring(targetPosition, { stiffness: 132, damping: 23, restDelta: .0005, restSpeed: .005 });
  const seek = useCallback((value, autoplay = false) => {
    const next = clamp(value);
    setPlaying(autoplay);
    setIndex(next);
    // Direct chapter links should skip the intervening scenes.
    const from = targetPosition.get();
    const withinProjects = stops[next].id === 'projects' && stops[Math.round(from)].id === 'projects';
    if (reduced || (!withinProjects && Math.abs(next - from) > 1.1)) camera.jump(next);
    targetPosition.set(next);
    window.scrollTo({ top: document.querySelectorAll('.scroll-stop')[next].offsetTop, behavior: 'instant' });
  }, [camera, targetPosition, reduced]);

  useLayoutEffect(() => {
    const rail = document.querySelector('.scroll-rail');
    const stride = () => rail.firstElementChild.getBoundingClientRect().height;
    let timer;
    let touching = false;
    let anchor = currentRoute();
    const restore = () => {
      anchor = currentRoute();
      seek(anchor);
    };
    const settle = () => {
      if (touching) return;
      const value = targetPosition.get();
      if (Number.isInteger(value)) return;
      const delta = value - anchor;
      // A single mouse notch should still advance on tall displays.
      const next = Math.abs(delta) > .1 && Math.abs(delta) < 1
        ? anchor + Math.sign(delta) : Math.round(value);
      seek(next);
      anchor = next;
    };
    const onScroll = () => {
      clearTimeout(timer);
      const value = clamp(window.scrollY / height);
      const nearest = Math.round(value);
      if (Math.abs(value - nearest) * height < 1) {
        anchor = nearest;
        targetPosition.set(nearest);
      } else {
        targetPosition.set(value);
        timer = setTimeout(settle, 95);
      }
      setIndex(nearest);
    };
    const start = () => { touching = true; };
    const end = () => {
      touching = false;
      clearTimeout(timer);
      timer = setTimeout(settle, 95);
    };
    const pause = () => setPlaying(false);
    let height = stride();
    const resize = () => {
      if (height === stride()) return;
      height = stride();
      seek(Math.round(targetPosition.get()));
    };
    restore();
    const events = { scroll: onScroll, hashchange: restore, resize, wheel: pause,
      touchstart: start, touchmove: pause, touchend: end, touchcancel: end };
    for (const [name, handler] of Object.entries(events)) window.addEventListener(name, handler, { passive: true });
    return () => {
      clearTimeout(timer);
      for (const [name, handler] of Object.entries(events)) window.removeEventListener(name, handler);
    };
  }, [seek, targetPosition]);

  useEffect(() => {
    const hash = index ? '#' + stops[index].hash : '';
    if (location.hash !== hash) history.replaceState(null, '', location.pathname + location.search + hash);
    function keydown(e) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return;
      if (e.target.matches('input, textarea, select, [contenteditable]')) return;
      if (e.key === ' ' && e.target.closest('button, a')) return;
      const keys = {
        ArrowDown: index + 1, ArrowRight: index + 1, PageDown: index + 1,
        ArrowUp: index - 1, ArrowLeft: index - 1, PageUp: index - 1,
        ' ': index + (e.shiftKey ? -1 : 1), Home: 0, End: stops.length - 1,
      };
      if (Object.hasOwn(keys, e.key)) {
        e.preventDefault();
        seek(keys[e.key]);
      }
      if (e.key === 'Escape') setPlaying(false);
    }
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  }, [index, seek]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (index === stops.length - 1) setPlaying(false);
      else seek(index + 1, true);
    }, stops[index].duration * 1000);
    return () => window.clearTimeout(timer);
  }, [index, playing, seek]);

  return { index, camera, seek, playing, pause: () => setPlaying(false), play: () => seek(0, true) };
}
