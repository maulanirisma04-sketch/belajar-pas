import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="relative mt-0 overflow-hidden bg-charcoal text-cream">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 font-display text-lg font-semibold text-butter">
            Kenali Cara Belajarmu, Temukan Potensimu.
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/70">
            BelajarPas membantu siswa dan mahasiswa mengenali kecenderungan gaya belajar Visual, Auditori, atau
            Kinestetik melalui tes singkat, lengkap dengan strategi belajar yang bisa dicoba.
          </p>
        </div>
        <nav aria-label="Navigasi footer">
          <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-cream/50">Jelajahi</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-butter" to="/">Beranda</Link></li>
            <li><Link className="hover:text-butter" to="/tentang">Tentang</Link></li>
            <li><Link className="hover:text-butter" to="/identitas">Mulai Tes</Link></li>
            <li><Link className="hover:text-butter" to="/riwayat">Riwayat Tes</Link></li>
          </ul>
        </nav>
        <div>
          <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-cream/50">Privasi</h3>
          <p className="mt-4 text-sm leading-relaxed text-cream/70">
            Data dan hasil tesmu hanya disimpan di perangkat ini dan tidak dikirim ke server mana pun.
          </p>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <p className="container-x py-5 text-center text-xs text-cream/50">
          &copy; {new Date().getFullYear()} BelajarPas. Semua hak dilindungi.
        </p>
      </div>
    </footer>
  );
}
