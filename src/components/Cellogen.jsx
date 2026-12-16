import { FiArrowUpRight } from 'react-icons/fi';
import { cellogen } from '../data/cellogen';
import { twoDigits } from '../data/timeline';
import './cellogen.css';

export default function Cellogen() {
  return (
    <div className="cellogen">
      <header>
        <p className="eyebrow">( Product design )</p>
        <h2>My work at Cellogen<span>.</span></h2>
      </header>
      <ul>
        {cellogen.map(({ name, url, tint }, i) => {
          const content = <>
            <span className="eyebrow">{twoDigits(i + 1)}</span>
            {url ? <FiArrowUpRight aria-hidden="true" /> : <small>Coming Soon</small>}
            <div className="cellogen-art" aria-hidden="true" style={{
              backgroundPosition: (i % 3) * 50 + '% ' + Math.floor(i / 3) * 100 + '%',
            }} />
            <h3>{name}</h3>
          </>;
          return (
            <li key={name} style={{ '--tint': tint }}>
              {url ? <a href={url} target="_blank" rel="noopener noreferrer" aria-label={'Visit ' + name}>
                {content}
              </a> : <article>{content}</article>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
