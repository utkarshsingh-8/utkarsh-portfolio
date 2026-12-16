import { keyClick } from './keySound';
import { lazy, Suspense, useEffect, useRef } from 'react';
import { PiArrowDown } from 'react-icons/pi';

// Use the pre-rendered keycaps on phones without downloading Three.js.
const Keycaps = lazy(async () => {
  const compact = matchMedia('(max-width: 740px), (pointer: coarse)').matches || navigator.connection?.saveData;
  const [{ default: Keys }, model] = await Promise.all([
    import('./Keycaps'), compact ? null : import('./keycapModel'),
  ]);
  return { default: props => <Keys {...props} createKeycaps={model?.createKeycaps} /> };
});
const clamp = n => Math.max(0, Math.min(1, n));

export default function PortfolioHero({ step, reduced, jump, go, position }) {
  const progress = clamp(position);
  const departure = clamp(position - 1);
  const seat = useRef(null);

  useEffect(() => {
    const press = event => {
      if (event.key.toLowerCase() !== 'u' || event.repeat || event.ctrlKey || event.metaKey ||
          event.altKey || event.target.closest?.('input, textarea, select, [contenteditable]') ||
          document.querySelector('dialog[open], [aria-modal="true"]') || seat.current.closest('[inert]')) return;
      keyClick();
      if (!reduced) seat.current.animate({ translate: ['0 0', '0 5%', '0 0'] }, { duration: 280, easing: 'ease-in-out' });
    };
    window.addEventListener('keydown', press);
    return () => window.removeEventListener('keydown', press);
  }, [reduced]);

  const previous = useRef(progress);
  useEffect(() => {
    const before = previous.current;
    previous.current = progress;
    if (!reduced && [.55, .83, .98].some(mark => before < mark && progress >= mark)) keyClick(true);
  }, [progress, reduced]);

  const pose = progress < .23 ? 'typing' : progress < .75 ? 'headphones' : 'seated';
  const labels = clamp((.68 - progress) * 3);
  return (
    <div className="intro-scene" style={{ '--assembly': progress, '--departure': departure }}>
      <div className="keyboard-stage">
        <Suspense fallback={null}>
          <Keycaps progress={progress} departure={departure} reduced={reduced} />
        </Suspense>
        <button ref={seat} className="hero-seat" onClick={() => { keyClick(); jump(1 - step); }}
          aria-label={step ? 'Return to floating keys' : 'Assemble the keyboard'}>
          {['typing','headphones','seated'].map(name =>
            <img key={name} alt="" src={'/' + name + '.webp'} draggable="false"
              className={pose === name ? 'pose active' : 'pose'} fetchPriority={name === 'typing' ? 'high' : 'low'} />
          )}
          {pose === 'seated' && <span className="seat-legend" aria-hidden="true">U</span>}
        </button>
      </div>
      <div style={{ opacity: labels }} inert={!!step}>
        <div className="annotation">
          <span>That’s me.</span><br />Headphones on, mid‑build.
        </div>
      </div>
      <div className="intro-caption" style={{ opacity: labels, translate: '0 ' + (-progress * 9) + 'vh' }} inert={!!step}>
        <h1>I build AI <br /><span>that ships.</span></h1>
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
