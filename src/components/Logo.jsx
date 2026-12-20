import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="BelajarPas - Beranda">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-lavender shadow-soft transition-transform group-hover:-rotate-6">
        <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
          <circle cx="44" cy="20" r="9" fill="#F6CD72" />
          <path d="M14 44c0-10 8-18 18-18s18 8 18 18" fill="none" stroke="#30352F" strokeWidth="6" strokeLinecap="round" />
          <circle cx="24" cy="46" r="5" fill="#F6A6A1" />
        </svg>
      </span>
      <span className={`font-display text-2xl font-extrabold tracking-tight ${light ? 'text-cream' : 'text-charcoal'}`}>
        Belajar<span className="text-lavender-deep">Pas</span>
      </span>
    </Link>
  );
}
