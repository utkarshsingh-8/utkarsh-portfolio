import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { PiArrowRight, PiArrowsLeftRight } from 'react-icons/pi';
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

export default function Portfolio() {
  const { index, seek, playing, pause, play } = useStoryboard();
  const [dialog, setDialog] = useState(null);
  const [chat, setChat] = useState(null);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'day');
  const reduced = useReducedMotion();
  const { id, step, index: chapter, name } = stops[index];
  const go = destination => seek(firstStop(destination));
  const jump = n => seek(index - step + n);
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
          <button className="site-name" onClick={() => go('home')}>Utkarsh Singh</button>
          <button className="menu-toggle" onClick={() => { pause(); setDialog('menu'); }} aria-haspopup="dialog">
            Menu <span aria-hidden="true" />
          </button>
        </header>
        <main>
          <AnimatePresence initial={false}>
            <motion.section key={id} className={'scene scene-' + id} aria-label={name}
              initial={{ opacity: 0, y: reduced ? 0 : 20 }}
              animate={{ opacity: 1, y: 0, transition: { duration: reduced ? 0 : .52, delay: reduced ? 0 : id === 'about' ? .46 : .2 } }}
              exit={{ opacity: 0, y: reduced ? 0 : -12, pointerEvents: 'none',
                transition: { delay: !reduced && id === 'home' ? .36 : 0, duration: reduced ? 0 : .28 } }}>
              {id === 'home' && <PortfolioHero {...{step, jump, go, reduced}} />}
              {id === 'about' && <About />}
              {(id === 'craft' || id === 'ai') && <Craft ai={id === 'ai'} {...{step, jump}} />}
              {id === 'projects' && <Work {...{step, jump}} onDetails={item => { pause(); setDialog(item); }} />}
              {id === 'experience' && <Path {...{step, jump}} />}
              {id === 'contact' && <Contact open={() => { pause(); setDialog('contact'); }} />}
            </motion.section>
          </AnimatePresence>
        </main>
        <Timeline {...{index, playing, pause, seek, theme, reduced}} changeTheme={setTheme} />
        {dialog === 'menu' && <Menu go={go} close={close} current={chapter}
          play={() => { close(); play(); }} chat={() => { close(); setChat(true); }} />}
        {dialog === 'contact' && <ContactForm onClose={close} />}
        {dialog && typeof dialog === 'object' && <ProjectDetails project={dialog} onClose={close} />}
        {chat !== null && <Suspense fallback={null}><ChatPanel open={chat} onClose={() => setChat(false)} /></Suspense>}
      </div>
    </MotionConfig>
  );
}
