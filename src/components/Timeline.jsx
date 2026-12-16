import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';
import { PiPauseFill } from 'react-icons/pi';
import { chapters, firstStop, stops, twoDigits } from '../data/timeline';

function timecode(time) {
  const frames = Math.round(time * 30);
  return [Math.floor(frames / 1800), Math.floor(frames / 30) % 60, frames % 30].map(twoDigits).join(':');
}

export default function Timeline({ camera, index, playing, pause, seek, theme, changeTheme, reduced }) {
  const stop = stops[index];
  const [time, setTime] = useState(stop.time);
  const track = useRef(null);

  useEffect(() => {
    if (!playing && !reduced) {
      const sync = position => {
        const frame = Math.max(0, Math.min(stops.length - 1, position));
        const i = Math.floor(frame);
        const start = stops[i].time;
        const end = i >= stops.length - 2 ? 60 : stops[i + 1].time;
        setTime(i === stops.length - 1 ? 60 : start + (end - start) * (frame - i));
      };
      sync(camera.get());
      return camera.on('change', sync);
    }
    const end = playing ? stops[index + 1]?.time ?? 60 : index === stops.length - 1 ? 60 : stop.time;
    const tween = animate(stop.time, end, {
      duration: playing ? stop.duration : 0, ease: 'linear', onUpdate: setTime,
    });
    return () => tween.stop();
  }, [camera, index, stop, playing, reduced]);

  const scrub = e => {
    const box = track.current.getBoundingClientRect();
    const time = (e.clientX - box.left) * 60 / box.width;
    const closest = stops.reduce((best, stop, i) =>
      Math.abs(stop.time - time) < Math.abs(stops[best].time - time) ? i : best, 0);
    seek(closest);
  };
  return (
    <footer className="timeline">
      <div className="timecode">
        {playing && <button aria-label="Pause tour" onClick={pause}><PiPauseFill /></button>}
        <span>{timecode(time)}</span>
        <small>{twoDigits(stop.index + 1)} {stop.name}</small>
      </div>
      <nav aria-label="Chapter timeline" className="ruler" ref={track}
        style={{ '--time': time / 60 * 100 + '%' }}
        onPointerDown={e => {
          if (e.target.closest('button')) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          scrub(e);
        }}
        onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) scrub(e); }}>
        <div className="played" />
        {chapters.map((item, i) => (
          <button key={item.id} aria-current={i === stop.index ? 'step' : undefined}
            className={i < stop.index ? 'past' : ''}
            style={{ '--pos': item.start / 60 * 100 + '%' }}
            onClick={() => seek(firstStop(item.id))}>
            {item.name}<span />
          </button>
        ))}
        <div className="playhead" />
      </nav>
      <div className="themes" role="group" aria-label="Lighting">
        {['day', 'dusk', 'night'].map(t => (
          <button key={t} aria-pressed={theme === t} onClick={() => changeTheme(t)}>{t}</button>
        ))}
      </div>
    </footer>
  );
}
