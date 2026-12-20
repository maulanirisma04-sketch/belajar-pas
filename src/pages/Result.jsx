import React, { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Download, History as HistoryIcon, RotateCcw, Lightbulb, Sparkles, Info } from 'lucide-react';
import { Blob, STYLE_ILLUSTRATION } from '../components/Illustrations.jsx';
import { STYLE_LIST, DISCLAIMER } from '../data/styles.js';
import { describeResult, formatDate } from '../logic/resultText.js';
import { downloadResultPdf } from '../logic/pdf.js';
import { getCurrentResult, getHistory } from '../logic/storage.js';

const heroBg = {
  visual: 'from-lavender to-lavender-deep',
  auditori: 'from-sky to-sky-deep',
  kinestetik: 'from-coral to-coral-orange',
  mixed: 'from-lavender via-sky to-coral',
};

export default function Result() {
  const { id } = useParams();

  const entry = useMemo(() => {
    if (id) return getHistory().find((h) => h.id === id) || null;
    return getCurrentResult();
  }, [id]);

  if (!entry) return <Navigate to="/riwayat" replace />;

  const { identity, result, date } = entry;
  const info = describeResult(result);
  const single = result.type === 'dominant';
  const bg = single ? heroBg[result.dominant[0]] : heroBg.mixed;

  return (
    <main className="relative overflow-hidden bg-cream pb-16">
      <section className={`relative overflow-hidden bg-gradient-to-br ${bg} py-12 text-white md:py-16`}>
        <Blob className="absolute -right-16 -top-16 h-72 w-72 opacity-25" color="#fff" />
        <Blob className="absolute -bottom-20 -left-10 h-64 w-64 opacity-20" color="#fff" variant={1} />
        <div className="container-x relative grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
          <div className="animate-fadeUp">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/25 px-4 py-1.5 text-sm font-bold">
              <Sparkles size={16} /> Hasil untuk {identity.nama}
            </span>
            <p className="mt-5 text-sm font-bold uppercase tracking-widest text-white/80">Kecenderungan gaya belajarmu</p>
            <h1 className="mt-1 text-5xl font-extrabold sm:text-6xl">{info.title}</h1>
            <p className="mt-2 font-display text-xl font-semibold">{info.subtitle}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-white/95">{info.summary}</p>
            <p className="mt-4 text-sm text-white/80">{formatDate(date)}</p>
          </div>
          <div className="flex justify-center gap-2">
            {info.styles.slice(0, 3).map((s) => {
              const Ill = STYLE_ILLUSTRATION[s.key];
              return (
                <div key={s.key} className="animate-float rounded-3xl bg-white/90 p-3 shadow-soft">
                  <Ill className={info.styles.length === 1 ? 'h-44 w-44' : info.styles.length === 2 ? 'h-32 w-32' : 'h-24 w-24'} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="container-x relative -mt-8 space-y-8">
        {/* Skor */}
        <section className="card p-6 sm:p-8">
          <h2 className="font-sans text-2xl font-extrabold">Rincian Skor</h2>
          <div className="mt-5 space-y-5">
            {STYLE_LIST.map((s) => {
              const pct = result.percentages[s.key];
              const isTop = result.dominant.includes(s.key);
              return (
                <div key={s.key}>
                  <div className="mb-1.5 flex items-center justify-between text-sm font-bold">
                    <span className="flex items-center gap-2">
                      <span className={`h-3 w-3 rounded-full ${s.badge}`} /> {s.name}
                      {isTop && <span className="rounded-full bg-butter px-2 py-0.5 text-[11px]">Tertinggi</span>}
                    </span>
                    <span>{result.scores[s.key]}/{result.total} &middot; {Math.round(pct)}%</span>
                  </div>
                  <div className="h-4 overflow-hidden rounded-full bg-cream">
                    <div className={`h-full rounded-full ${s.bar} transition-all duration-700`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Karakteristik & strategi */}
        {result.type !== 'balanced' &&
          info.styles.map((s) => (
            <section key={s.key} className="grid gap-6 md:grid-cols-2">
              <div className={`${s.soft} rounded-[2rem] p-6 sm:p-8`}>
                <h2 className={`font-sans text-xl font-extrabold ${s.text}`}>Karakteristik {s.name}</h2>
                <ul className="mt-4 space-y-3">
                  {s.characteristics.map((c) => (
                    <li key={c} className="flex gap-3 leading-relaxed"><span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${s.bar}`} />{c}</li>
                  ))}
                </ul>
              </div>
              <div className="card p-6 sm:p-8">
                <h2 className={`font-sans text-xl font-extrabold ${s.text}`}>Strategi Belajar {s.name}</h2>
                <ol className="mt-4 space-y-3">
                  {s.strategies.map((c, i) => (
                    <li key={c} className="flex gap-3 leading-relaxed">
                      <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-extrabold text-white ${s.bar}`}>{i + 1}</span>
                      {c}
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          ))}

        {/* Tips */}
        <section className="rounded-[2rem] bg-butter/50 p-6 sm:p-8">
          <h2 className="flex items-center gap-2 font-sans text-2xl font-extrabold">
            <Lightbulb size={24} /> Tips Praktis untuk Dicoba
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {info.tips.map((t) => (
              <p key={t} className="rounded-2xl bg-white/80 p-4 leading-relaxed">{t}</p>
            ))}
          </div>
        </section>

        <p className="flex gap-3 rounded-2xl bg-white p-4 text-sm leading-relaxed text-charcoal/70 shadow-soft">
          <Info size={18} className="mt-0.5 shrink-0" /> {DISCLAIMER}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button type="button" className="btn-primary" onClick={() => downloadResultPdf(entry)}>
            <Download size={18} /> Unduh Hasil (PDF)
          </button>
          <Link to="/riwayat" className="btn-ghost"><HistoryIcon size={18} /> Lihat Riwayat</Link>
          <Link to="/identitas" className="btn-ghost"><RotateCcw size={18} /> Ulangi Tes</Link>
        </div>
      </div>
    </main>
  );
}
