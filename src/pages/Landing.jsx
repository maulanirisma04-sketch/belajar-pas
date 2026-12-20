import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ListChecks, Sparkles as SparkIcon, UserRound, PenLine, Lightbulb } from 'lucide-react';
import { Blob, Sparkle, Squiggle, StudentHero, STYLE_ILLUSTRATION } from '../components/Illustrations.jsx';
import { STYLE_LIST } from '../data/styles.js';

function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-cream">
      <Blob className="absolute -left-24 top-10 h-72 w-72 animate-floatSlow opacity-70" color="#A8C9A5" />
      <Blob className="absolute -right-20 -top-10 h-96 w-96 animate-floatSlow opacity-60" color="#B9A8E8" variant={1} />
      <Blob className="absolute bottom-0 left-1/3 h-56 w-56 opacity-50" color="#F6CD72" variant={1} />
      <Sparkle className="absolute left-[8%] top-[55%] h-8 w-8 animate-float" color="#F6A6A1" />
      <Sparkle className="absolute right-[12%] top-[18%] h-6 w-6 animate-float" color="#91C9D5" />

      <div className="container-x relative grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[1.15fr_1fr]">
        <div className="animate-fadeUp">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold shadow-soft">
            <SparkIcon size={16} className="text-lavender-deep" /> Tes gaya belajar gratis
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
            Setiap Orang Punya{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-lavender-deep">Cara Belajar</span>
              <Squiggle className="absolute -bottom-3 left-0 h-4 w-full" color="#F6CD72" />
            </span>{' '}
            yang Berbeda.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal/75">
            Yuk, kenali cara belajar yang paling cocok dengan dirimu dan temukan strategi belajar yang membuat
            proses memahami materi terasa lebih nyaman!
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/identitas" className="btn-primary text-base">
              Kenali Gaya Belajarmu <ArrowRight size={18} />
            </Link>
            <Link to="/tentang" className="btn-ghost text-base">
              Pelajari Lebih Lanjut
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
            <span className="inline-flex items-center gap-2 rounded-full bg-sage/50 px-4 py-2">
              <ListChecks size={16} /> 10 pertanyaan
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-butter/60 px-4 py-2">
              <Clock size={16} /> Sekitar 3-5 menit
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute inset-6 rounded-[3rem] bg-white/60 rotate-3" />
          <div className="relative rounded-[3rem] bg-gradient-to-br from-lavender/50 via-sky/40 to-coral/40 p-6 shadow-soft">
            <StudentHero className="mx-auto w-full" />
          </div>
          <div className="absolute -left-3 top-8 animate-float rounded-2xl bg-white px-4 py-3 text-sm font-bold shadow-soft">
            <span className="text-lavender-deep">Visual</span>
          </div>
          <div className="absolute -right-2 top-1/2 animate-floatSlow rounded-2xl bg-white px-4 py-3 text-sm font-bold shadow-soft">
            <span className="text-sky-deep">Auditori</span>
          </div>
          <div className="absolute -bottom-3 left-10 animate-float rounded-2xl bg-white px-4 py-3 text-sm font-bold shadow-soft">
            <span className="text-coral-deep">Kinestetik</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="apa-itu" className="bg-sage/40 py-16 md:py-24">
      <div className="container-x grid items-center gap-10 md:grid-cols-2">
        <div className="relative order-2 md:order-1">
          <Blob className="mx-auto h-80 w-80" color="#fff" />
          <div className="absolute inset-0 grid place-items-center">
            <div className="grid grid-cols-3 gap-3">
              {STYLE_LIST.map((s, i) => {
                const Ill = STYLE_ILLUSTRATION[s.key];
                return (
                  <div
                    key={s.key}
                    className={`${s.soft} animate-float rounded-3xl p-2 shadow-soft`}
                    style={{ animationDelay: `${i * 0.6}s` }}
                  >
                    <Ill className="h-20 w-20 sm:h-24 sm:w-24" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Apa Itu BelajarPas?</h2>
          <p className="mt-4 text-lg leading-relaxed text-charcoal/80">
            BelajarPas membantu kamu mengenali preferensi belajar melalui tes sederhana. Dengan mengetahui cara
            belajar yang cenderung kamu sukai, kamu bisa mencoba strategi belajar yang lebih sesuai dengan
            kebutuhanmu.
          </p>
          <Link to="/tentang" className="btn-primary mt-6">
            Baca selengkapnya <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

const cardTheme = {
  visual: 'bg-gradient-to-br from-lavender to-lavender-deep text-white',
  auditori: 'bg-gradient-to-br from-sky to-sky-deep text-white',
  kinestetik: 'bg-gradient-to-br from-coral to-coral-orange text-white',
};

function StylesSection() {
  return (
    <section id="gaya-belajar" className="bg-cream py-16 md:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Kenali 3 Kecenderungan Gaya Belajar</h2>
          <p className="mt-3 text-charcoal/70">
            Tiga cara umum seseorang menyerap informasi. Kamu bisa punya satu yang menonjol, atau campuran.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STYLE_LIST.map((s, i) => {
            const Ill = STYLE_ILLUSTRATION[s.key];
            return (
              <article
                key={s.key}
                className={`group relative overflow-hidden rounded-[2rem] p-7 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-pop ${cardTheme[s.key]} ${
                  i === 1 ? 'md:mt-8' : ''
                }`}
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20 transition-transform duration-500 group-hover:scale-125" />
                <div className="relative">
                  <span className="rounded-full bg-white/25 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                    {s.name}
                  </span>
                  <div className="mt-4 rounded-3xl bg-white/90 p-3">
                    <Ill className="mx-auto h-36 w-full transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <h3 className="mt-5 text-2xl font-extrabold">{s.tagline}</h3>
                  <p className="mt-2 leading-relaxed text-white/90">{s.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { n: 1, title: 'Isi Identitas', text: 'Perkenalkan dirimu secara singkat.', icon: UserRound, bg: 'bg-butter', num: 'text-butter' },
  { n: 2, title: 'Jawab 10 Pertanyaan', text: 'Pilih jawaban yang paling menggambarkan kebiasaanmu.', icon: PenLine, bg: 'bg-sky', num: 'text-sky' },
  { n: 3, title: 'Dapatkan Hasil dan Tips Belajar', text: 'Lihat kecenderunganmu dan strategi yang bisa dicoba.', icon: Lightbulb, bg: 'bg-coral', num: 'text-coral' },
];

function HowItWorks() {
  return (
    <section id="cara-kerja" className="bg-lavender/30 py-16 md:py-24">
      <div className="container-x">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Cara Kerjanya Gampang Banget!</h2>
        <div className="relative mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.n} className="card relative overflow-hidden p-7 transition-transform hover:-translate-y-1.5">
                <span className={`absolute -right-2 -top-6 font-display text-[9rem] font-extrabold leading-none opacity-40 ${s.num}`}>
                  {s.n}
                </span>
                <div className={`relative grid h-14 w-14 place-items-center rounded-2xl ${s.bg}`}>
                  <Icon size={26} />
                </div>
                <h3 className="relative mt-5 text-xl font-extrabold">{s.title}</h3>
                <p className="relative mt-2 text-charcoal/70">{s.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-charcoal px-6 py-14 text-center text-cream sm:px-12">
          <Blob className="absolute -left-16 -top-16 h-56 w-56 opacity-80" color="#B9A8E8" />
          <Blob className="absolute -bottom-20 -right-10 h-64 w-64 opacity-80" color="#F6A6A1" variant={1} />
          <Sparkle className="absolute right-[20%] top-8 h-8 w-8 animate-float" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold sm:text-4xl">Sudah Siap Menemukan Cara Belajarmu?</h2>
            <p className="mx-auto mt-4 max-w-xl text-cream/80">
              Mulai kenali preferensi belajarmu dan temukan strategi yang bisa kamu coba.
            </p>
            <Link to="/identitas" className="btn mt-8 bg-butter text-charcoal shadow-soft hover:-translate-y-0.5 hover:shadow-pop">
              Mulai Tes Sekarang <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Landing() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <StylesSection />
      <HowItWorks />
      <CtaSection />
    </main>
  );
}
