import Cellogen from './Cellogen';
import Utko from './Utko';
import { lazy, Suspense, useEffect, useState } from 'react';
import { useMotionValueEvent, MotionConfig, useReducedMotion } from 'framer-motion';
import { PiArrowRight, PiArrowsLeftRight } from 'react-icons/pi';
import { FiVolume2, FiVolumeX } from 'react-icons/fi';
import { isMuted, toggleMute } from './keySound';
import PortfolioHero from './PortfolioHero';
import Craft from './Craft';
import { Work, Path } from './Work';
import { Menu, ProjectDetails, ContactForm } from './Panels';
import Timeline from './Timeline';
import useStoryboard from './useStoryboard';
import { firstStop, stops } from '../data/timeline';

const ChatPanel = lazy(() => import('./ChatPanel'));

function About() {
  const [angle, setAngle] = useState(0);
  return (
    <div className="about-scene">
      <div className="desk" style={{ '--yaw': angle + 'deg' }}>
        <img src="/desk.webp" alt="Utkarsh at his workstation" draggable="false" />
        <input type="range" min="-35" max="35" aria-label="Rotate workstation"
          value={angle} onChange={e => setAngle(Number(e.target.value))} />
        <p className="eyebrow"><PiArrowsLeftRight /> Drag to rotate</p>
      </div>
      <article>
        <p className="eyebrow">( About )</p>
        <h2>From the database schema to the model’s last layer.</h2>
        <p>I’m Utkarsh, an AI engineer in Noida. I started out building backends for event discovery and food delivery. Today, at Cellogen Therapeutics, I build tools that help patients, clinicians and researchers explore the evidence behind CAR-T cell therapy.</p>
        <dl>
          <div><dt>Active platform users</dt><dd>100+</dd></div>
          <div><dt>Training examples</dt><dd>2,000</dd></div>
          <div><dt>Role-specific portals</dt><dd>3</dd></div>
          <div><dt>Information technology</dt><dd>B.Tech</dd></div>
        </dl>
      </article>
    </div>
  );
}

function Contact({ open }) {
  return (
    <div className="last-scene">
      <article>
        <p className="eyebrow">( Let’s build something )</p>
        <h2>Have a <br />project<br />in mind?</h2>
        <p>Whether it’s an AI tool, a search engine or a backend for your product, I’d love to hear about it.</p>
        <button className="pill lime" onClick={open}>Let’s talk <PiArrowRight /></button>
      </article>
      <div className="farewell">
        <strong>Say hi.</strong>
        <img src="/waving.webp" alt="Utkarsh waving from a green keycap" />
      </div>
      <small className="eyebrow">© {new Date().getFullYear()} Utkarsh Singh. All rights reserved.</small>
    </div>
  );
}

function Scenes({ camera, index, reduced, seek, go, pause, setDialog }) {
  const [frame, setFrame] = useState(camera.get());
  useMotionValueEvent(camera, 'change', setFrame);
  const position = reduced ? index : Math.max(0, Math.min(stops.length - 1, frame));
  const active = Math.round(position);
  // Keep both chapters mounted only during their shared transition.
  const visible = new Set([stops[Math.floor(position)].id, stops[Math.ceil(position)].id]);
  return (
    <main>
      {[...visible].map(id => {
        const start = firstStop(id);
        const { name, durations } = stops[start];
        const local = Math.max(0, Math.min(durations.length - 1, position - start));
        const step = Math.round(local);
        const jump = n => seek(start + n);
        const distance = position - start - local;
        const fade = Math.abs(distance);
        const drift = local - step;
        const style = {
          opacity: 1 - fade * fade * (3 - 2 * fade),
          transform: distance ? `translate3d(0,${-distance * 24}vh,0) scale(${1 - distance * .14})` : undefined,
          '--drift': drift * (1 - 2 * Math.abs(drift)),
        };
        return (
          <section key={id} className={'scene scene-' + id} aria-label={name}
            inert={stops[active].id !== id} style={style}>
          {id === 'home' && <PortfolioHero {...{step, jump, go, reduced, position}} />}
          {id === 'about' && <About />}
          {(id === 'craft' || id === 'ai') && <Craft ai={id === 'ai'} {...{step, jump}} />}
          {id === 'projects' && <Work {...{step, position: local, jump}} onDetails={item => { pause(); setDialog(item); }} />}
          {id === 'cellogen' && <Cellogen />}
          {id === 'experience' && <Path {...{step, position: local, jump}} />}
          {id === 'contact' && <Contact open={() => { pause(); setDialog('contact'); }} />}
          </section>
        );
      })}
    </main>
  );
}

export default function Portfolio() {
  const reduced = useReducedMotion();
  const { index, camera, seek, playing, pause, play } = useStoryboard(reduced);
  const [dialog, setDialog] = useState(null);
  const [chat, setChat] = useState(null);
  const [muted, setMuted] = useState(isMuted);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'day');
  const chapter = stops[index].index;
  const go = destination => seek(firstStop(destination));
  const close = () => setDialog(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('lighting', theme); } catch { /* storage unavailable */ }
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden="true" className="scroll-rail">
        {stops.map(stop => <div key={stop.hash} className="scroll-stop" />)}
      </div>
      <div className="portfolio">
        <header className="site-header">
          <button className="us-key" aria-label="Go home" onClick={() => go('home')}>US</button>
          <button className="sound-toggle" aria-label="Keyboard sound" aria-pressed={!muted}
            title={muted ? 'Unmute keyboard' : 'Mute keyboard'} onClick={() => setMuted(toggleMute())}>
            {muted ? <FiVolumeX /> : <FiVolume2 />}
          </button>
          <button className="site-name" onClick={() => go('home')}>Utkarsh Singh</button>
          <button className="menu-toggle" onClick={() => { pause(); setDialog('menu'); }} aria-haspopup="dialog">
            Menu <span aria-hidden="true" />
          </button>
        </header>
        <Scenes {...{camera, index, reduced, seek, go, pause, setDialog}} />
        <Timeline {...{camera, index, playing, pause, seek, theme, reduced}} changeTheme={setTheme} />
        {dialog === 'menu' && <Menu go={go} close={close} current={chapter}
          play={() => { close(); play(); }} chat={() => { close(); setChat(true); }} />}
        {dialog === 'contact' && <ContactForm onClose={close} />}
        {dialog && typeof dialog === 'object' && <ProjectDetails project={dialog} onClose={close} />}
        <button className="utko-launch" aria-label="Ask UTKO, Utkarsh’s AI assistant" aria-haspopup="dialog"
          title="Ask UTKO" onClick={() => { pause(); setChat(true); }}>
          <Utko />
          <span aria-hidden="true">{[8, 16, 11, 6].map(h => <i key={h} style={{ height: h }} />)}</span>
        </button>
        {chat !== null && <Suspense fallback={null}><ChatPanel open={chat} onClose={() => setChat(false)} /></Suspense>}
      </div>
    </MotionConfig>
  );
}
