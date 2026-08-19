import React from 'react';

export default function Avatar({ className = '', title = 'Utkarsh Singh' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <defs>
        <radialGradient id="av-bg" cx="50%" cy="35%">
          <stop offset="0%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#0a0820" />
        </radialGradient>
        <linearGradient id="av-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
        <linearGradient id="av-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      <circle cx="60" cy="60" r="58" fill="url(#av-bg)" />

      <g stroke="#a78bfa" strokeWidth="0.3" opacity="0.18">
        <line x1="0" y1="20" x2="120" y2="20" />
        <line x1="0" y1="40" x2="120" y2="40" />
        <line x1="0" y1="60" x2="120" y2="60" />
        <line x1="0" y1="80" x2="120" y2="80" />
        <line x1="0" y1="100" x2="120" y2="100" />
        <line x1="20" y1="0" x2="20" y2="120" />
        <line x1="40" y1="0" x2="40" y2="120" />
        <line x1="60" y1="0" x2="60" y2="120" />
        <line x1="80" y1="0" x2="80" y2="120" />
        <line x1="100" y1="0" x2="100" y2="120" />
      </g>

      <g stroke="#a78bfa" strokeWidth="0.6" fill="none" opacity="0.5">
        <circle cx="60" cy="60" r="40" />
        <circle cx="60" cy="60" r="48" />
      </g>

      <ellipse cx="60" cy="68" rx="22" ry="26" fill="url(#av-face)" />

      <path
        d="M 38 58 Q 38 38 60 38 Q 82 38 82 58 L 82 50 Q 70 46 60 46 Q 50 46 38 50 Z"
        fill="#1f2937"
      />

      <circle cx="52" cy="65" r="1.8" fill="#0a0820" />
      <circle cx="68" cy="65" r="1.8" fill="#0a0820" />

      <path
        d="M 52 78 Q 60 81 68 78"
        stroke="#0a0820"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
      />

      <circle cx="60" cy="60" r="56" fill="none" stroke="url(#av-ring)" strokeWidth="2" />
      <circle cx="60" cy="60" r="59" fill="none" stroke="#8b5cf6" strokeWidth="0.5" opacity="0.4" />
    </svg>
  );
}
