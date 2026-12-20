import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, History } from 'lucide-react';
import Logo from './Logo.jsx';

const links = [
  { label: 'Beranda', to: '/', hash: '' },
  { label: 'Tentang', to: '/tentang', hash: '' },
  { label: 'Cara Kerja', to: '/', hash: 'cara-kerja' },
  { label: 'Gaya Belajar', to: '/', hash: 'gaya-belajar' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (e, l) => {
    if (!l.hash) return;
    e.preventDefault();
    setOpen(false);
    const scroll = () => document.getElementById(l.hash)?.scrollIntoView({ behavior: 'smooth' });
    if (pathname !== '/') {
      navigate('/');
      setTimeout(scroll, 120);
    } else scroll();
  };

  const cls = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
      isActive ? 'bg-charcoal text-cream' : 'text-charcoal/75 hover:bg-white/70'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 transition-all ${
        scrolled ? 'bg-cream/90 shadow-soft backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {links.map((l) =>
            l.hash ? (
              <a
                key={l.label}
                href={`/#${l.hash}`}
                onClick={(e) => go(e, l)}
                className="rounded-full px-4 py-2 text-sm font-semibold text-charcoal/75 transition-colors hover:bg-white/70"
              >
                {l.label}
              </a>
            ) : (
              <NavLink key={l.label} to={l.to} end className={cls}>
                {l.label}
              </NavLink>
            )
          )}
          <NavLink to="/riwayat" className={cls}>
            Riwayat
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/identitas" className="btn-primary hidden !py-2.5 text-sm md:inline-flex">
            Mulai Tes
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-soft md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="container-x pb-4 md:hidden">
          <div className="card animate-pop space-y-1 p-3">
            {links.map((l) =>
              l.hash ? (
                <a
                  key={l.label}
                  href={`/#${l.hash}`}
                  onClick={(e) => go(e, l)}
                  className="block rounded-2xl px-4 py-3 font-semibold hover:bg-cream"
                >
                  {l.label}
                </a>
              ) : (
                <NavLink
                  key={l.label}
                  to={l.to}
                  end
                  className="block rounded-2xl px-4 py-3 font-semibold hover:bg-cream"
                >
                  {l.label}
                </NavLink>
              )
            )}
            <NavLink to="/riwayat" className="flex items-center gap-2 rounded-2xl px-4 py-3 font-semibold hover:bg-cream">
              <History size={18} /> Riwayat Tes
            </NavLink>
            <Link to="/identitas" className="btn-primary w-full">
              Mulai Tes
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
