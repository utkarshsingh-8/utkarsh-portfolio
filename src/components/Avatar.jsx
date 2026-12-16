import { memo } from 'react';

const poses = ['hero', 'typing', 'seated'];

export default memo(function Avatar({ pose }) {
  return poses.map(name => {
    const portrait = <img alt="" src={'/' + name + '.webp'} draggable="false"
      fetchPriority={name === 'hero' ? 'high' : 'low'} />;
    return (
      <span key={name} className={pose === name ? 'pose active' : 'pose'} aria-hidden="true">
        <span className="avatar-base">{portrait}</span>
        <span className="avatar-upper">{portrait}</span>
      </span>
    );
  });
});
