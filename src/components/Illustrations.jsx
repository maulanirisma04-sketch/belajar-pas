import React from 'react';

export function Blob({ className = '', color = '#B9A8E8', variant = 0 }) {
  const paths = [
    'M44.7,-61.4C57.6,-52.7,67.5,-39.1,72.3,-23.6C77.1,-8.1,76.8,9.3,70.3,23.7C63.8,38.1,51.1,49.5,36.9,58.4C22.7,67.3,7,73.7,-9.5,74.2C-26,74.7,-43.3,69.3,-55.4,58C-67.5,46.7,-74.4,29.5,-75.6,12.3C-76.8,-4.9,-72.3,-22.1,-62.5,-35.3C-52.7,-48.5,-37.6,-57.7,-22.5,-65.6C-7.4,-73.5,7.7,-80.1,22.6,-77.5C37.5,-74.9,31.8,-70.1,44.7,-61.4Z',
    'M39.9,-52.8C51.7,-45.3,61.2,-33.6,66.4,-19.9C71.6,-6.2,72.5,9.5,66.7,22.4C60.9,35.3,48.4,45.4,35,53.1C21.6,60.8,7.3,66.1,-8.1,66.9C-23.5,67.7,-40,64,-51.1,53.9C-62.2,43.8,-67.9,27.3,-69.1,11.1C-70.3,-5.1,-67,-21,-58.1,-32.9C-49.2,-44.8,-34.7,-52.7,-20.5,-58.9C-6.3,-65.1,7.6,-69.6,20.6,-67.5C33.6,-65.4,28.1,-60.3,39.9,-52.8Z',
  ];
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true">
      <path d={paths[variant % paths.length]} fill={color} />
    </svg>
  );
}

export function Sparkle({ className = '', color = '#F6CD72' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 2c1.5 10 8 16.5 18 18-10 1.5-16.5 8-18 18-1.5-10-8-16.5-18-18C12 18.5 18.5 12 20 2z" fill={color} />
    </svg>
  );
}

export function Squiggle({ className = '', color = '#F6A6A1' }) {
  return (
    <svg viewBox="0 0 120 30" className={className} aria-hidden="true" fill="none">
      <path d="M4 18c10-14 18 14 28 0s18 14 28 0 18 14 28 0 18 14 28 0" stroke={color} strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Ilustrasi gaya belajar ---------- */

export function VisualIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 200 160" className={className} role="img" aria-label="Ilustrasi buku, mata, dan catatan">
      <rect x="22" y="96" width="110" height="46" rx="8" fill="#7B62C9" />
      <rect x="22" y="84" width="110" height="46" rx="8" fill="#B9A8E8" />
      <rect x="22" y="72" width="110" height="46" rx="8" fill="#fff" stroke="#30352F" strokeWidth="3" />
      <path d="M40 88h72M40 100h52" stroke="#B9A8E8" strokeWidth="5" strokeLinecap="round" />
      <rect x="112" y="18" width="70" height="52" rx="12" fill="#F6CD72" transform="rotate(8 147 44)" />
      <path d="M124 34h40M124 46h28M124 58h34" stroke="#30352F" strokeWidth="4" strokeLinecap="round" transform="rotate(8 147 44)" />
      <circle cx="62" cy="44" r="30" fill="#fff" stroke="#30352F" strokeWidth="3" />
      <path d="M32 44c10-14 20-20 30-20s20 6 30 20c-10 14-20 20-30 20s-20-6-30-20z" fill="#EDE8FB" stroke="#30352F" strokeWidth="3" />
      <circle cx="62" cy="44" r="11" fill="#7B62C9" />
      <circle cx="66" cy="40" r="4" fill="#fff" />
    </svg>
  );
}

export function AuditoriIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 200 160" className={className} role="img" aria-label="Ilustrasi headphone, nada, dan percakapan">
      <path d="M44 96V84a56 56 0 0 1 112 0v12" fill="none" stroke="#30352F" strokeWidth="9" strokeLinecap="round" />
      <rect x="28" y="92" width="32" height="50" rx="14" fill="#3F8FB5" stroke="#30352F" strokeWidth="3" />
      <rect x="140" y="92" width="32" height="50" rx="14" fill="#3F8FB5" stroke="#30352F" strokeWidth="3" />
      <circle cx="44" cy="117" r="6" fill="#91C9D5" />
      <circle cx="156" cy="117" r="6" fill="#91C9D5" />
      <path d="M92 104a22 22 0 0 1 16 0M84 94a34 34 0 0 1 32 0" fill="none" stroke="#91C9D5" strokeWidth="5" strokeLinecap="round" />
      <path d="M100 118v-20" stroke="#30352F" strokeWidth="5" strokeLinecap="round" />
      <path d="M100 98l22-6v22" fill="none" stroke="#30352F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="96" cy="120" r="7" fill="#F6CD72" stroke="#30352F" strokeWidth="3" />
      <circle cx="118" cy="116" r="7" fill="#F6CD72" stroke="#30352F" strokeWidth="3" />
      <path d="M150 30h34a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8h-18l-10 10V62h-6a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8z" fill="#fff" stroke="#30352F" strokeWidth="3" />
      <circle cx="156" cy="46" r="3" fill="#3F8FB5" /><circle cx="168" cy="46" r="3" fill="#3F8FB5" /><circle cx="180" cy="46" r="3" fill="#3F8FB5" />
    </svg>
  );
}

export function KinestetikIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 200 160" className={className} role="img" aria-label="Ilustrasi eksperimen dan praktik langsung">
      <path d="M78 22h24M84 22v34L52 112a14 14 0 0 0 12 22h72a14 14 0 0 0 12-22l-32-56V22" fill="#fff" stroke="#30352F" strokeWidth="3" strokeLinejoin="round" />
      <path d="M62 100h80l10 12a14 14 0 0 1-12 22H64a14 14 0 0 1-12-22z" fill="#F08A4B" />
      <circle cx="92" cy="112" r="6" fill="#fff" opacity=".8" />
      <circle cx="114" cy="120" r="4" fill="#fff" opacity=".8" />
      <circle cx="96" cy="42" r="6" fill="#F6A6A1" stroke="#30352F" strokeWidth="2" />
      <circle cx="106" cy="28" r="4" fill="#F6CD72" stroke="#30352F" strokeWidth="2" />
      <g transform="translate(142 26)">
        <circle cx="22" cy="22" r="20" fill="#F6CD72" stroke="#30352F" strokeWidth="3" />
        <path d="M22 4v8M22 32v8M4 22h8M32 22h8M9 9l6 6M29 29l6 6M35 9l-6 6M15 29l-6 6" stroke="#30352F" strokeWidth="3" strokeLinecap="round" />
        <circle cx="22" cy="22" r="6" fill="#fff" stroke="#30352F" strokeWidth="3" />
      </g>
      <path d="M20 46l14 10-14 10" fill="none" stroke="#F08A4B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const STYLE_ILLUSTRATION = {
  visual: VisualIllustration,
  auditori: AuditoriIllustration,
  kinestetik: KinestetikIllustration,
};

/* ---------- Ilustrasi pelajar untuk hero ---------- */
export function StudentHero({ className = '' }) {
  return (
    <svg viewBox="0 0 420 380" className={className} role="img" aria-label="Ilustrasi pelajar yang sedang belajar dengan buku dan laptop">
      <ellipse cx="210" cy="340" rx="170" ry="22" fill="#30352F" opacity=".08" />
      {/* meja */}
      <rect x="40" y="262" width="340" height="18" rx="9" fill="#30352F" />
      <rect x="70" y="278" width="14" height="62" rx="6" fill="#30352F" />
      <rect x="336" y="278" width="14" height="62" rx="6" fill="#30352F" />
      {/* laptop */}
      <rect x="236" y="176" width="124" height="82" rx="10" fill="#fff" stroke="#30352F" strokeWidth="4" />
      <rect x="246" y="186" width="104" height="62" rx="6" fill="#91C9D5" />
      <path d="M256 204h50M256 218h36M256 232h44" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <circle cx="330" cy="212" r="12" fill="#F6CD72" />
      <rect x="224" y="256" width="148" height="8" rx="4" fill="#30352F" />
      {/* buku */}
      <rect x="64" y="236" width="104" height="26" rx="6" fill="#F6A6A1" stroke="#30352F" strokeWidth="3" />
      <rect x="72" y="214" width="96" height="24" rx="6" fill="#A8C9A5" stroke="#30352F" strokeWidth="3" />
      <rect x="80" y="192" width="88" height="24" rx="6" fill="#B9A8E8" stroke="#30352F" strokeWidth="3" />
      {/* badan */}
      <path d="M150 262c0-44 20-74 60-74s60 30 60 74z" fill="#F6CD72" stroke="#30352F" strokeWidth="4" />
      <path d="M196 190c4 14 24 14 28 0" fill="#fff" stroke="#30352F" strokeWidth="4" />
      {/* kepala */}
      <circle cx="210" cy="132" r="42" fill="#F2C9A5" stroke="#30352F" strokeWidth="4" />
      <path d="M168 128c0-34 20-52 44-52s42 16 42 44c-14-6-30-16-38-30-10 20-28 32-48 38z" fill="#30352F" />
      <circle cx="196" cy="138" r="4" fill="#30352F" />
      <circle cx="224" cy="138" r="4" fill="#30352F" />
      <path d="M200 154c6 6 14 6 20 0" fill="none" stroke="#30352F" strokeWidth="4" strokeLinecap="round" />
      <circle cx="186" cy="150" r="6" fill="#F6A6A1" opacity=".8" />
      <circle cx="234" cy="150" r="6" fill="#F6A6A1" opacity=".8" />
      {/* headphone */}
      <path d="M170 126a40 40 0 0 1 80 0" fill="none" stroke="#7B62C9" strokeWidth="7" strokeLinecap="round" />
      <rect x="160" y="122" width="14" height="28" rx="7" fill="#B9A8E8" stroke="#30352F" strokeWidth="3" />
      <rect x="246" y="122" width="14" height="28" rx="7" fill="#B9A8E8" stroke="#30352F" strokeWidth="3" />
      {/* lampu & bintang */}
      <path d="M96 150l12-30 12 30z" fill="#F6CD72" stroke="#30352F" strokeWidth="3" strokeLinejoin="round" />
      <path d="M108 150v40" stroke="#30352F" strokeWidth="4" />
    </svg>
  );
}
