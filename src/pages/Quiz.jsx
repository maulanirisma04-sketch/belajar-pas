import React, { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { Blob } from '../components/Illustrations.jsx';
import { questions, OPTION_COLORS } from '../data/questions.js';
import { calculateResult, isComplete } from '../logic/scoring.js';
import { getIdentity, getAnswers, saveAnswers, saveCurrentResult, addHistory, clearAnswers, makeId } from '../logic/storage.js';

export default function Quiz() {
  const navigate = useNavigate();
  const identity = getIdentity();

  const [answers, setAnswers] = useState(() => getAnswers());
  const [index, setIndex] = useState(() => {
    const saved = getAnswers();
    const firstOpen = questions.findIndex((q) => !saved[q.id]);
    return firstOpen === -1 ? questions.length - 1 : firstOpen;
  });
  const [dir, setDir] = useState('next');
  const [confirming, setConfirming] = useState(false);
  const [nudge, setNudge] = useState(false);

  useEffect(() => {
    saveAnswers(answers);
  }, [answers]);

  if (!identity) return <Navigate to="/identitas" replace />;

  const q = questions[index];
  const total = questions.length;
  const answeredCount = Object.keys(answers).length;
  const isLast = index === total - 1;
  const selected = answers[q.id];

  const choose = (key) => {
    setAnswers((p) => ({ ...p, [q.id]: key }));
    setNudge(false);
  };

  const go = (d) => {
    setDir(d > 0 ? 'next' : 'prev');
    setIndex((i) => Math.min(total - 1, Math.max(0, i + d)));
    setNudge(false);
  };

  const next = () => {
    if (!selected) return setNudge(true);
    if (isLast) {
      if (!isComplete(answers, total)) {
        const firstOpen = questions.findIndex((x) => !answers[x.id]);
        setDir('prev');
        setIndex(firstOpen);
        return setNudge(true);
      }
      return setConfirming(true);
    }
    go(1);
  };

  const submit = () => {
    const result = calculateResult(answers, total);
    const entry = {
      id: makeId(),
      date: new Date().toISOString(),
      identity,
      answers,
      result,
    };
    addHistory(entry);
    saveCurrentResult(entry);
    clearAnswers();
    navigate(`/hasil/${entry.id}`, { replace: true });
  };

  const pct = (answeredCount / total) * 100;

  return (
    <main className="relative overflow-hidden bg-cream py-8 md:py-14">
      <Blob className="absolute -right-24 -top-10 h-72 w-72 opacity-50" color="#91C9D5" />
      <Blob className="absolute -left-24 bottom-0 h-72 w-72 opacity-50" color="#B9A8E8" variant={1} />

      <div className="container-x relative max-w-2xl">
        <div className="mb-5 flex items-center justify-between">
          <Link to="/identitas" className="inline-flex items-center gap-2 text-sm font-bold text-charcoal/70 hover:text-charcoal">
            <ArrowLeft size={16} /> Ubah identitas
          </Link>
          <span className="rounded-full bg-white px-4 py-1.5 text-sm font-bold shadow-soft">
            Halo, {identity.nama.split(' ')[0]}
          </span>
        </div>

        <h1 className="text-3xl font-extrabold sm:text-4xl">Yuk, Kenali Cara Belajarmu!</h1>
        <p className="mt-2 text-charcoal/70">
          Pilih satu jawaban yang paling menggambarkan kebiasaanmu. Tidak ada jawaban benar atau salah. Jawablah
          sesuai kebiasaanmu sehari-hari.
        </p>

        {/* progress */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-sm font-bold">
            <span>Pertanyaan {index + 1}/{total}</span>
            <span className="text-charcoal/60">{answeredCount} terjawab</span>
          </div>
          <div
            className="h-3 overflow-hidden rounded-full bg-white shadow-inner"
            role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={answeredCount}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-lavender-deep via-sky-deep to-coral-orange transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Navigasi nomor pertanyaan">
            {questions.map((x, i) => (
              <button
                key={x.id} type="button"
                onClick={() => { setDir(i > index ? 'next' : 'prev'); setIndex(i); setNudge(false); }}
                aria-label={`Pertanyaan ${i + 1}${answers[x.id] ? ', sudah dijawab' : ''}`}
                aria-current={i === index ? 'step' : undefined}
                className={`h-8 w-8 rounded-full text-xs font-extrabold transition-all ${
                  i === index
                    ? 'scale-110 bg-charcoal text-cream'
                    : answers[x.id]
                    ? 'bg-sage text-charcoal'
                    : 'bg-white text-charcoal/60 hover:bg-white/70'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* kartu pertanyaan */}
        <div key={q.id} className={`card mt-6 p-6 sm:p-8 ${dir === 'next' ? 'animate-slideIn' : 'animate-slideInBack'}`}>
          <span className="inline-block rounded-full bg-butter px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
            Pertanyaan {index + 1}
          </span>
          <h2 className="mt-3 font-sans text-xl font-extrabold leading-snug sm:text-2xl">{q.text}</h2>

          <div role="radiogroup" aria-label={q.text} className="mt-6 space-y-3">
            {q.options.map((o) => {
              const c = OPTION_COLORS[o.key];
              const active = selected === o.key;
              return (
                <button
                  key={o.key} type="button" role="radio" aria-checked={active}
                  onClick={() => choose(o.key)}
                  className={`group flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${c.bg} ${
                    active ? `${c.border} ring-4 ${c.ring} shadow-soft scale-[1.01]` : 'border-transparent hover:shadow-soft'
                  }`}
                >
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl font-extrabold ${c.badge} ${active ? 'text-white' : ''}`}>
                    {active ? <Check size={20} strokeWidth={3} /> : o.key}
                  </span>
                  <span className="font-semibold leading-snug">{o.text}</span>
                </button>
              );
            })}
          </div>

          {nudge && (
            <p role="alert" className="mt-4 text-sm font-bold text-coral-deep">
              {selected
                ? 'Masih ada pertanyaan yang belum dijawab. Kami pindahkan ke pertanyaan tersebut.'
                : 'Pilih salah satu jawaban dulu ya.'}
            </p>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button type="button" onClick={() => go(-1)} disabled={index === 0} className="btn-ghost">
            <ArrowLeft size={18} /> Sebelumnya
          </button>
          <button type="button" onClick={next} className="btn-primary">
            {isLast ? 'Lihat Hasil Tes' : 'Selanjutnya'} {!isLast && <ArrowRight size={18} />}
          </button>
        </div>
      </div>

      {confirming && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-charcoal/50 p-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <div className="card animate-pop w-full max-w-md p-7">
            <div className="flex items-start justify-between gap-3">
              <h2 id="confirm-title" className="font-sans text-2xl font-extrabold">Kirim jawabanmu?</h2>
              <button type="button" onClick={() => setConfirming(false)} aria-label="Tutup" className="grid h-9 w-9 place-items-center rounded-full hover:bg-cream">
                <X size={18} />
              </button>
            </div>
            <p className="mt-2 text-charcoal/70">
              Semua {total} pertanyaan sudah terjawab. Kamu masih bisa kembali untuk mengubah jawaban sebelum melihat hasil.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setConfirming(false)} className="btn-ghost">Periksa lagi</button>
              <button type="button" onClick={submit} className="btn-primary">Ya, lihat hasil</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
