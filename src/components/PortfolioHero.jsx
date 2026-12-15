import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { animate, useIsPresent } from 'framer-motion';
import { PiArrowDown } from 'react-icons/pi';

const Keycaps = lazy(() => import('./Keycaps'));
const clamp = n => Math.max(0, Math.min(1, n));

export default function PortfolioHero({ step, reduced, jump, go }) {
  const present = useIsPresent();
  const [progress, setProgress] = useState(step);
  const [departure, setDeparture] = useState(0);
  const seat = useRef(null);

  useEffect(() => {
    if (reduced) return;
    const press = event => {
      if (event.key.toLowerCase() !== 'u' || event.repeat || event.ctrlKey || event.metaKey ||
          event.altKey || document.querySelector('dialog[open]')) return;
      seat.current.animate({ translate: ['0 0', '0 5%', '0 0'] }, { duration: 280, easing: 'ease-in-out' });
    };
    window.addEventListener('keydown', press);
    return () => window.removeEventListener('keydown', press);
  }, [reduced]);

  useEffect(() => {
    const slide = animate(progress, step, {
      duration: reduced ? 0 : 1.25, ease: [.45, .04, .25, 1], onUpdate: setProgress,
    });
    return () => slide.stop();
    // Only a change of destination starts a new animation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, reduced]);

  useEffect(() => {
    if (present) { setDeparture(0); return; }
    const exit = animate(0, 1, {duration: reduced ? 0 : .62, ease: 'linear', onUpdate: setDeparture});
    return () => exit.stop();
  }, [present, reduced]);

  const pose = progress < .23 ? 'typing' : progress < .75 ? 'headphones' : 'seated';
  const labels = clamp((.68 - progress) * 3);
  return (
    <div className="intro-scene" style={{ '--assembly': progress, '--departure': departure }}>
      <div className="keyboard-stage">
        <Suspense fallback={null}>
          <Keycaps progress={progress} departure={departure} reduced={reduced} />
        </Suspense>
        <button ref={seat} className="hero-seat" onClick={() => jump(1 - step)}
          aria-label={step ? 'Return to floating keys' : 'Assemble the keyboard'}>
          {['typing','headphones','seated'].map(name =>
            <img key={name} alt="" src={'/' + name + '.webp'} draggable="false"
              className={pose === name ? 'pose active' : 'pose'} fetchPriority={name === 'typing' ? 'high' : 'auto'} />
          )}
          {pose === 'seated' && <span className="seat-legend" aria-hidden="true">U</span>}
        </button>
      </div>
      <div style={{ opacity: labels }} inert={!!step}>
        <div className="annotation">
          <span>That’s me.</span><br />Headphones on, mid‑build.
        </div>
      </div>
      <div className="intro-caption" style={{ opacity: labels }} inert={!!step}>
        <h1>I build the<br />whole <br />thing.</h1>
        <div className="intro-text">
          <p>I’m an AI engineer. I build medical AI tools, from the search engine to the model that answers your questions.</p>
          <div className="actions">
            <button className="pill" onClick={() => go('projects')}>See selected work <PiArrowDown /></button>
            <button className="pill hollow" onClick={() => go('contact')}>Get in touch</button>
          </div>
        </div>
      </div>
      <div className="assembly-caption" style={{ opacity: clamp((progress - .55) * 3) }}>
        <div className="eyebrow">Utkarsh Singh</div>
        <p>AI engineer · Machine learning · Backend development</p>
      </div>
    </div>
  );
}
