import { useRef } from 'react';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiX } from 'react-icons/fi';
import { projects, experience } from '../data/portfolio';
import { twoDigits } from '../data/timeline';
import '../work.css';

const milestones = [...experience].reverse();

function SceneHeading({ label, children }) {
  return (
    <header className="wp-heading">
      <p className="wp-label">( {label} )</p>
      <h2>{children}</h2>
    </header>
  );
}

function ProjectIndex({ step, jump }) {
  const panel = useRef(null);

  return (
    <>
      <button className="wp-link" onClick={() => { jump(step); panel.current.showModal(); }} aria-haspopup="dialog">
        All projects <FiArrowRight />
      </button>
      <dialog
        ref={panel}
        className="wp-index"
        aria-labelledby="wp-index-title"
        onClick={(event) => {
          if (event.target === panel.current) panel.current.close();
        }}
      >
        <div>
          <header>
            <h3 id="wp-index-title">All projects</h3>
            <button aria-label="Close project index" onClick={() => panel.current.close()}><FiX /></button>
          </header>
          {projects.map((item, index) => (
            <button
              key={item.title}
              aria-current={step === index ? 'true' : undefined}
              className="wp-row"
              onClick={() => {
                panel.current.close();
                jump(index);
              }}
            >
              <img src={item.cover} alt="" />
              <span><small className="wp-label">{twoDigits(index + 1)} / {item.category}</small>{item.title}</span>
              <FiArrowUpRight />
            </button>
          ))}
        </div>
      </dialog>
    </>
  );
}

export function Work({ step, position, jump, onDetails }) {
  // One camera move per gap, with zero velocity at either resting pose.
  const turn = Math.sin(Math.PI * position) ** 2;
  const project = projects[step];
  const privateProject = project.link.startsWith('mailto:');
  return (
    <div className="wp-scene wp-work" style={{ '--turn': turn }}>
      <SceneHeading label="Selected work">Things I’ve shipped.</SceneHeading>
      <div className="wp-art">
        {projects.map((item, i) => (
          <span key={item.cover} aria-hidden="true" className="wp-light"
            style={{ '--glow': item.glow, opacity: Math.max(0, 1 - Math.abs(i - position)) * .48 }} />
        ))}
        <span className="wp-outline" aria-hidden="true">{twoDigits(step + 1)}</span>
        <div className="wp-presenter">
          <img src="/presenting.webp" alt="" draggable="false" />
        </div>
        <div className="wp-reel">
          {projects.map((item, index) => (
            <button
              key={item.title}
              className="wp-display"
              style={{ '--offset': index - position, '--depth': Math.abs(index - position), '--glow': item.glow }}
              tabIndex={index === step ? 0 : -1}
              aria-hidden={index !== step}
              aria-label={'View case study for ' + item.title}
              onClick={() => onDetails(item)}
            >
              <img src={item.cover} draggable="false" alt="" />
            </button>
          ))}
        </div>
      </div>
      <div className="wp-copy">
        <div className="wp-counter">
          <strong>{twoDigits(step + 1)}</strong><span className="wp-label">/ {twoDigits(projects.length)}</span>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div key={step} className="wp-caption">
            <span className="wp-tag wp-label">{project.tools.slice(0, 2).join(' · ')}</span>
            <h3>{project.title}</h3>
            <p className="wp-subtitle">— {project.category}</p>
            <p className="wp-description">{project.summary}</p>
            <div className="wp-actions">
              <button className="wp-label" onClick={() => onDetails(project)}>Case study <FiArrowRight /></button>
              <a className="wp-label" href={project.link} target={privateProject ? undefined : '_blank'} rel="noreferrer">
                {privateProject ? 'Ask me' : 'GitHub'} <FiArrowUpRight />
              </a>
            </div>
          </div>
        </div>
        <nav className="wp-controls" aria-label="Select project">
          <div className="wp-dots">
            {projects.map((item, index) => (
              <button
                key={item.title}
                aria-label={item.title}
                aria-current={index === step ? 'true' : undefined}
                onClick={() => jump(index)}
              />
            ))}
          </div>
          <ProjectIndex step={step} jump={jump} />
        </nav>
      </div>
    </div>
  );
}

export function Path({ step, position, jump }) {
  const current = milestones[step];
  return (
    <div className="wp-scene wp-path" style={{ '--step': position }}>
      <SceneHeading label="The path">Where I’ve been.</SceneHeading>
      <div className="wp-art">
        <div className="wp-landmarks">
          {milestones.map((item, index) => (
            <button
              key={item.company}
              className="wp-marker"
              aria-label={item.company}
              aria-current={index === step ? 'step' : undefined}
              disabled={index === step}
              tabIndex={-1}
              onClick={() => jump(index)}
            >
              <img src="/marker.webp" alt="" draggable="false" />
            </button>
          ))}
        </div>
        <div className="wp-track" aria-hidden="true">
          <div>
            {milestones.map((item) => (
              <div key={item.company}><img src="/track.webp" alt="" draggable="false" /></div>
            ))}
          </div>
        </div>
        <div className="wp-walker" key={step} aria-hidden="true" />
      </div>
      <article className="wp-milestone">
        <header>
          <span className="wp-label">{twoDigits(step + 1)} / {twoDigits(milestones.length)}</span>
          <nav aria-label="Explore experience">
            <button disabled={step === 0} onClick={() => jump(step - 1)} aria-label="Previous role"><FiArrowLeft /></button>
            <button disabled={step === milestones.length - 1} onClick={() => jump(step + 1)} aria-label="Next role"><FiArrowRight /></button>
          </nav>
        </header>
        <div aria-live="polite" aria-atomic="true">
          <div key={step} className="wp-caption">
            <h3>{current.role}</h3>
            <p className="wp-label">{current.company} · {current.location}</p>
            <p className="wp-description">{current.description}</p>
            <p className="wp-period wp-label">{current.period}</p>
          </div>
        </div>
      </article>
    </div>
  );
}
