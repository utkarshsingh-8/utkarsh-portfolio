import { memo, useEffect, useId, useRef } from 'react';

// Each eye pair is drawn in a 150 × 70 crop of the original portrait.
const poses = {
  typing: {
    frame: [1030, 1310, 360, 150], range: 13,
    eyes: [[192, 145, 17, -9, 22], [397, 126, 20, -8, 28]],
  },
  headphones: {
    frame: [820, 1059, 310, 135], range: 8,
    eyes: [[136, 131, 14, -3, 18], [317, 130, 17, -8, 24]],
  },
  seated: {
    frame: [620, 897, 220, 65], range: 19,
    eyes: [[225, 144, 16, -5, 33], [390, 132, 16, -4, 33]],
  },
};

function Eye({ eye, range }) {
  const id = useId();
  const [x, y, radius, angle, width] = eye;
  const front = range === 19;
  const height = front ? 25 : 16;
  const opening = 'M-1 0 Q0 -1 1 0 Q0 .82 -1 0Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <clipPath id={id}><path d={opening} transform={`scale(${width} ${height})`} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x="-40" y="-20" width="80" height="40" fill={front ? '#ad8b7d' : '#714232'} />
        <g className="avatar-iris">
          <circle r={radius} fill="#291411" />
          <circle r={radius * .62} fill="#110d10" />
          <circle cx="3" cy="-4" r={front ? 3 : 1.4} fill="#ffebdc" />
        </g>
        <g className="avatar-lid">
          <rect x="-40" y="-40" width="80" height="60" fill="#bd7955" />
          <path d={`M${-width} 0 Q0 ${height * .7} ${width} 0`} fill="none" stroke="#452319" strokeWidth="7" />
        </g>
      </g>
    </g>
  );
}

function Portrait({ name, active, reduced }) {
  const face = useRef(null);
  const { frame: [w, h, x, y], eyes, range } = poses[name];
  useEffect(() => {
    if (!active || reduced) return;
    const node = face.current;
    let frame;
    function follow(event) {
      if (event.pointerType === 'touch') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        const dx = event.clientX - rect.left - rect.width / 2;
        const dy = event.clientY - rect.top - rect.height / 2;
        const distance = Math.hypot(dx, dy, 120);
        node.style.setProperty('--look-x', dx / distance * range + 'px');
        node.style.setProperty('--look-y', dy / distance * range * .38 + 'px');
      });
    }
    function reset() {
      cancelAnimationFrame(frame);
      node.style.removeProperty('--look-x');
      node.style.removeProperty('--look-y');
    }
    window.addEventListener('pointermove', follow);
    document.documentElement.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    return () => {
      reset();
      window.removeEventListener('pointermove', follow);
      document.documentElement.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
    };
  }, [active, reduced, range]);

  const portrait = <img alt="" src={'/' + name + '.webp'} draggable="false"
    fetchPriority={name === 'typing' ? 'high' : 'low'} />;
  return (
    <span className={active ? 'pose active' : 'pose'} aria-hidden="true">
      <span className="avatar-base">{portrait}</span>
      <span className="avatar-upper">
        {portrait}
        <svg ref={face} viewBox="0 0 600 280" preserveAspectRatio="none"
          style={{ left: x / w * 100 + '%', top: y / h * 100 + '%',
            width: 150 / w * 100 + '%', height: 70 / h * 100 + '%' }}>
          {eyes.map(eye => <Eye key={eye[0]} eye={eye} range={range} />)}
        </svg>
      </span>
    </span>
  );
}

export default memo(function Avatar({ pose, reduced }) {
  return Object.keys(poses).map(name =>
    <Portrait key={name} name={name} active={pose === name} reduced={reduced} />);
});
