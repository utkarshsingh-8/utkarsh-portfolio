import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { stops } from '../data/timeline';

const clamp = n => Math.max(0, Math.min(n, stops.length - 1));
const currentRoute = () => {
  const route = location.hash.slice(1);
  return clamp(stops.findIndex(s => s.hash === (route === 'skills' ? 'craft' : route)));
};

export default function useStoryboard() {
  const [index, setIndex] = useState(currentRoute);
  const [playing, setPlaying] = useState(false);
  const seek = useCallback((value, autoplay = false) => {
    const next = clamp(value);
    setPlaying(autoplay);
    setIndex(next);
    const target = document.querySelectorAll('.scroll-stop')[next];
    window.scrollTo({ top: target.offsetTop, behavior: 'instant' });
  }, []);

  useLayoutEffect(() => {
    const restore = () => seek(currentRoute());
    const onScroll = () => {
      const height = document.querySelector('.scroll-stop').clientHeight;
      setIndex(clamp(Math.round(window.scrollY / height)));
    };
    restore();
    window.addEventListener('scroll', onScroll);
    window.addEventListener('hashchange', restore);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', restore);
    };
  }, [seek]);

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
    // Native scroll snapping can swallow a mouse-wheel notch on tall displays.
    // Group a trackpad gesture and its inertial tail into a single step.
    let last = 0;
    let distance = 0;
    let advanced = false;
    function wheel(event) {
      if (event.ctrlKey || event.defaultPrevented || !event.deltaY || document.querySelector('dialog[open]')) return;
      for (let el = event.target; el && el !== document.body; el = el.parentElement) {
        if (el.scrollHeight > el.clientHeight && getComputedStyle(el).overflowY === 'auto') {
          const atEnd = event.deltaY > 0 ? el.scrollHeight - el.clientHeight - el.scrollTop < 1 : el.scrollTop <= 0;
          if (!atEnd) return;
        }
      }
      event.preventDefault();
      if (event.timeStamp - last > 160 || event.deltaY * distance < 0) {
        distance = 0;
        advanced = false;
      }
      last = event.timeStamp;
      distance += event.deltaY * (event.deltaMode ? 40 : 1);
      if (!advanced && Math.abs(distance) >= 30) {
        seek(currentRoute() + Math.sign(distance));
        advanced = true;
      }
    }
    const pause = () => setPlaying(false);
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('touchmove', pause, { passive: true });
    return () => {
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('touchmove', pause);
    };
  }, [seek]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (index === stops.length - 1) setPlaying(false);
      else seek(index + 1, true);
    }, stops[index].duration * 1000);
    return () => window.clearTimeout(timer);
  }, [index, playing, seek]);

  return { index, seek, playing, pause: () => setPlaying(false), play: () => seek(0, true) };
}
