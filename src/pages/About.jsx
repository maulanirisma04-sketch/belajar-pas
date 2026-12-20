import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, ShieldCheck, Users } from 'lucide-react';
import { Blob, STYLE_ILLUSTRATION } from '../components/Illustrations.jsx';
import { STYLE_LIST } from '../data/styles.js';

const goals = [
  'Membantu pengguna mengenali preferensi gaya belajarnya.',
  'Memberikan informasi mengenai karakteristik setiap gaya belajar.',
  'Memberikan rekomendasi strategi belajar yang dapat dicoba.',
  'Membantu pengguna mengeksplorasi metode belajar yang lebih nyaman.',
  'Menyediakan hasil tes yang dapat disimpan dan diunduh.',
];

export default function About() {
  return (
    <main>
      <section className="relative overflow-hidden bg-cream py-14 md:py-20">
        <Blob className="absolute -right-24 -top-24 h-80 w-80 opacity-60" color="#91C9D5" />
        <Blob className="absolute -left-20 bottom-0 h-64 w-64 opacity-60" color="#F6CD72" variant={1} />
        <div className="container-x relative max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl">Tentang BelajarPas</h1>
          <p className="mt-3 font-display text-xl font-semibold text-lavender-deep">
            Kenali Cara Belajarmu, Temukan Potensimu.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-charcoal/80">
            BelajarPas adalah aplikasi edukasi yang membantu siswa dan mahasiswa mengenali kecenderungan gaya
            belajar mereka melalui tes interaktif berisi 10 pertanyaan.
          </p>
        </div>
      </section>

      <section className="bg-sage/40 py-14 md:py-20">
        <div className="container-x grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold">Latar Belakang</h2>
            <p className="mt-4 leading-relaxed text-charcoal/80">
              Setiap orang memiliki preferensi dan kebiasaan yang berbeda dalam memahami informasi. Ada yang lebih
              nyaman melihat gambar, ada yang lebih mudah memahami penjelasan melalui suara, dan ada pula yang
              lebih suka belajar melalui praktik langsung.
            </p>
            <p className="mt-4 leading-relaxed text-charcoal/80">
              Ketika seseorang mengenali preferensi belajarnya, ia dapat mencoba berbagai strategi belajar yang
              lebih sesuai dan mengevaluasi metode mana yang paling membantu dirinya memahami materi.
            </p>
          </div>
          <div className="card p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-butter"><Target size={22} /></span>
              <h3 className="text-xl font-extrabold">Tujuan Aplikasi</h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {goals.map((g) => (
                <li key={g} className="flex gap-3 text-charcoal/80">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-lavender-deep" /> {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-cream py-14 md:py-20">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card flex gap-4 p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sky"><Users size={22} /></span>
              <div>
                <h3 className="text-lg font-extrabold">Untuk siapa?</h3>
                <p className="mt-1 text-charcoal/75">Siswa SMP, siswa SMA/SMK, dan mahasiswa perguruan tinggi.</p>
              </div>
            </div>
            <div className="card flex gap-4 p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-coral"><ShieldCheck size={22} /></span>
              <div>
                <h3 className="text-lg font-extrabold">Privasi</h3>
                <p className="mt-1 text-charcoal/75">
                  Tanpa login. Data hanya disimpan di perangkatmu dan tidak dikirim ke server.
                </p>
              </div>
            </div>
          </div>

          <h2 className="mt-14 text-center text-3xl font-extrabold">Tiga Kecenderungan yang Dikenali</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {STYLE_LIST.map((s) => {
              const Ill = STYLE_ILLUSTRATION[s.key];
              return (
                <div key={s.key} className={`${s.soft} rounded-[2rem] p-6`}>
                  <Ill className="mx-auto h-28 w-full" />
                  <h3 className={`mt-3 text-xl font-extrabold ${s.text}`}>{s.name}</h3>
                  <p className="mt-1 text-charcoal/75">{s.description}</p>
                </div>
              );
            })}
          </div>

          <p className="mx-auto mt-10 max-w-2xl rounded-2xl bg-white p-5 text-center text-sm leading-relaxed text-charcoal/70 shadow-soft">
            Hasil BelajarPas menunjukkan kecenderungan preferensi, bukan penilaian kemampuan. Gunakan sebagai
            titik awal untuk mencoba strategi belajar dan lihat mana yang paling cocok denganmu.
          </p>

          <div className="mt-10 text-center">
            <Link to="/identitas" className="btn-primary text-base">
              Mulai Tes <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
