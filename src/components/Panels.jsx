import { useEffect, useRef, useState } from 'react';
import { PiArrowUpRight, PiArrowRight, PiX, PiPlayFill, PiDownloadSimple } from 'react-icons/pi';
import { email, github, linkedin, resume } from '../data/portfolio';
import { chapters, twoDigits } from '../data/timeline';

function Panel({ title, onClose, children, className }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog className={'panel ' + className} ref={ref} aria-label={title} onCancel={onClose}
      onClick={e => { if (e.target === ref.current) onClose(); }}>
      <div>
        <button className="panel-close" onClick={onClose} aria-label="Close"><PiX /></button>
        {children}
      </div>
    </dialog>
  );
}

export function Links() {
  return (
    <div className="external-links">
      <a href={github} target="_blank" rel="noreferrer">GitHub <PiArrowUpRight /></a>
      <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <PiArrowUpRight /></a>
      <a href={resume} target="_blank" rel="noreferrer">Resume <PiDownloadSimple /></a>
    </div>
  );
}

export function Menu({ go, close, current, play, chat }) {
  return (
    <Panel title="Menu" className="menu-panel" onClose={close}>
      <p className="eyebrow">( Menu )</p>
      <nav>
        {chapters.map(({ name, id }, i) => (
          <button aria-current={current === i ? 'page' : undefined} key={id} onClick={() => { close(); go(id); }}>
            <small>{twoDigits(i+1)}</small>{name}<PiArrowUpRight />
          </button>
        ))}
      </nav>
      <div className="actions">
        <button className="pill" onClick={play}><PiPlayFill /> Play tour</button>
        <button className="pill hollow" onClick={chat}>Ask UTKO · AI</button>
      </div>
      <Links />
    </Panel>
  );
}

export function ProjectDetails({ project, onClose }) {
  return (
    <Panel title={project.title} className="details-panel" onClose={onClose}>
      <img src={project.cover} alt="" />
      <article>
        <p className="eyebrow">( {project.category} )</p>
        <h2>{project.title}</h2>
        <p className="lead">{project.summary}</p>
        {project.details.map(text => <p key={text}>{text}</p>)}
        <ul>{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
        <a className="pill" href={project.link} target="_blank" rel="noreferrer">{project.action} <PiArrowUpRight /></a>
      </article>
    </Panel>
  );
}

export function ContactForm({ onClose }) {
  const [status, setStatus] = useState('');
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error();
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('failed');
    }
  }
  return (
    <Panel title="Contact Utkarsh" onClose={onClose} className="contact-panel">
      <h2>Let’s talk.</h2>
      <a href={'mailto:' + email}>{email} <PiArrowUpRight /></a>
      <form action="https://formspree.io/f/xvgvgjyd" method="POST" onSubmit={submit}>
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Message<textarea name="message" rows="3" required /></label>
        <button className="pill" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'} <PiArrowRight />
        </button>
        <p role="status">
          {status === 'sent' && 'Thanks for reaching out. Your message was sent.'}
          {status === 'failed' && <>Your message couldn’t be sent. Try again or <a href={'mailto:' + email}>email me directly</a>.</>}
        </p>
      </form>
      <Links />
    </Panel>
  );
}
