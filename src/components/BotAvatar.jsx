import React from 'react';

export default function BotAvatar({ className = '', title = 'AI Bot' }) {
  return (
    <svg
      viewBox="0 0 220 220"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <defs>
        <radialGradient id="bot-bg" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#312e81" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#0a0820" />
        </radialGradient>

        <linearGradient id="bot-head" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#374151" />
          <stop offset="35%" stopColor="#1f2937" />
          <stop offset="100%" stopColor="#030712" />
        </linearGradient>

        <linearGradient id="bot-head-highlight" x1="0%" y1="0%" x2="0%" y2="50%">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="bot-eye" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#ddd6fe" />
          <stop offset="40%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#6366f1" />
        </radialGradient>

        <radialGradient id="bot-eye-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="bot-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.4" />
        </linearGradient>

        <filter id="bot-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <pattern id="bot-grid" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M 22 0 L 0 0 0 22" fill="none" stroke="#6366f1" strokeWidth="0.3" opacity="0.18" />
        </pattern>
      </defs>

      <circle cx="110" cy="110" r="108" fill="url(#bot-bg)" />
      <circle cx="110" cy="110" r="108" fill="url(#bot-grid)" />

      <g stroke="#6366f1" strokeWidth="0.5" fill="none" opacity="0.35">
        <circle cx="110" cy="110" r="55" />
        <circle cx="110" cy="110" r="80" />
        <circle cx="110" cy="110" r="95" />
      </g>

      <ellipse cx="110" cy="195" rx="50" ry="6" fill="url(#bot-shadow)" />

      <line x1="110" y1="60" x2="110" y2="45" stroke="#6366f1" strokeWidth="2.2" />
      <circle cx="110" cy="42" r="4" fill="#a78bfa" filter="url(#bot-glow)">
        <animate attributeName="opacity" values="1;0.5;1" dur="1.8s" repeatCount="indefinite" />
      </circle>

      <rect
        x="55" y="62" width="110" height="115" rx="26"
        fill="url(#bot-head)"
        stroke="#4338ca"
        strokeWidth="1.5"
      />

      <rect
        x="55" y="62" width="110" height="55" rx="26"
        fill="url(#bot-head-highlight)"
      />

      <rect x="46" y="98" width="9" height="28" rx="3" fill="#1f2937" stroke="#4338ca" strokeWidth="0.8" />
      <circle cx="50.5" cy="106" r="1.2" fill="#a78bfa" />
      <circle cx="50.5" cy="112" r="1.2" fill="#a78bfa" opacity="0.6" />
      <circle cx="50.5" cy="118" r="1.2" fill="#a78bfa" opacity="0.4" />

      <rect x="165" y="98" width="9" height="28" rx="3" fill="#1f2937" stroke="#4338ca" strokeWidth="0.8" />
      <circle cx="169.5" cy="106" r="1.2" fill="#a78bfa" />
      <circle cx="169.5" cy="112" r="1.2" fill="#a78bfa" opacity="0.6" />
      <circle cx="169.5" cy="118" r="1.2" fill="#a78bfa" opacity="0.4" />

      <circle cx="85" cy="105" r="18" fill="url(#bot-eye-glow)" />
      <circle cx="135" cy="105" r="18" fill="url(#bot-eye-glow)" />

      <ellipse cx="85" cy="105" rx="9" ry="11" fill="url(#bot-eye)" filter="url(#bot-glow)" />
      <ellipse cx="135" cy="105" rx="9" ry="11" fill="url(#bot-eye)" filter="url(#bot-glow)" />

      <ellipse cx="82" cy="100" rx="2.5" ry="3.5" fill="white" opacity="0.85" />
      <ellipse cx="132" cy="100" rx="2.5" ry="3.5" fill="white" opacity="0.85" />

      <circle cx="85" cy="105" r="2" fill="#1e1b4b" opacity="0.5" />
      <circle cx="135" cy="105" r="2" fill="#1e1b4b" opacity="0.5" />

      <rect x="80" y="138" width="60" height="14" rx="6" fill="#0f0a2a" stroke="#4338ca" strokeWidth="0.8" />
      <line x1="86" y1="142" x2="86" y2="148" stroke="#a78bfa" strokeWidth="1.2" />
      <line x1="94" y1="142" x2="94" y2="148" stroke="#a78bfa" strokeWidth="1.2" opacity="0.7" />
      <line x1="102" y1="142" x2="102" y2="148" stroke="#a78bfa" strokeWidth="1.2" />
      <line x1="110" y1="141" x2="110" y2="149" stroke="#c4b5fd" strokeWidth="1.4" />
      <line x1="118" y1="142" x2="118" y2="148" stroke="#a78bfa" strokeWidth="1.2" />
      <line x1="126" y1="142" x2="126" y2="148" stroke="#a78bfa" strokeWidth="1.2" opacity="0.7" />
      <line x1="134" y1="142" x2="134" y2="148" stroke="#a78bfa" strokeWidth="1.2" />

      <rect x="73" y="158" width="3" height="3" rx="0.5" fill="#a78bfa" />
      <rect x="80" y="158" width="6" height="3" rx="0.5" fill="#6366f1" opacity="0.6" />
      <rect x="135" y="158" width="6" height="3" rx="0.5" fill="#6366f1" opacity="0.6" />
      <rect x="143" y="158" width="3" height="3" rx="0.5" fill="#a78bfa" />

      <circle cx="68" cy="78" r="1.2" fill="#a78bfa" opacity="0.7" />
      <circle cx="152" cy="78" r="1.2" fill="#a78bfa" opacity="0.7" />
    </svg>
  );
}
