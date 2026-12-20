import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Lock, School, GraduationCap, BookOpen } from 'lucide-react';
import { Blob } from '../components/Illustrations.jsx';
import { getIdentity, saveIdentity, clearAnswers } from '../logic/storage.js';
import { LEVELS, validateIdentity } from '../logic/validation.js';

const levelMeta = {
  SMP: { icon: BookOpen, color: 'bg-butter', desc: 'Sekolah Menengah Pertama' },
  'SMA/SMK': { icon: School, color: 'bg-sky', desc: 'Sekolah Menengah Atas/Kejuruan' },
  Mahasiswa: { icon: GraduationCap, color: 'bg-lavender', desc: 'Perguruan tinggi' },
};

function Field({ label, required, error, children, id }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold">
        {label} {required ? <span className="text-coral-deep">*</span> : <span className="font-medium text-charcoal/50">(opsional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-semibold text-coral-deep">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (err) =>
  `w-full rounded-2xl border-2 bg-white px-4 py-3 font-medium outline-none transition-colors placeholder:text-charcoal/35 focus:border-lavender-deep ${
    err ? 'border-coral-deep' : 'border-charcoal/10'
  }`;

export default function Identity() {
  const navigate = useNavigate();
  const [values, setValues] = useState(
    () => getIdentity() || { nama: '', email: '', jenjang: '', institusi: '', kelas: '', jurusan: '' }
  );
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => {
    const v = e.target.value;
    setValues((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const isMahasiswa = values.jenjang === 'Mahasiswa';

  const submit = (e) => {
    e.preventDefault();
    const errs = validateIdentity(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const clean = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]));
    saveIdentity(clean);
    clearAnswers(); // tes baru selalu mulai dari awal
    navigate('/tes');
  };

  return (
    <main className="relative overflow-hidden bg-cream py-10 md:py-16">
      <Blob className="absolute -left-24 top-20 h-72 w-72 opacity-50" color="#B9A8E8" />
      <Blob className="absolute -right-20 bottom-10 h-72 w-72 opacity-50" color="#F6A6A1" variant={1} />

      <div className="container-x relative max-w-2xl">
        <Link to="/" className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-charcoal/70 hover:text-charcoal">
          <ArrowLeft size={16} /> Kembali ke beranda
        </Link>

        <form onSubmit={submit} noValidate className="card animate-pop p-6 sm:p-9">
          <h1 className="text-3xl font-extrabold sm:text-4xl">Kenalan Dulu, Yuk!</h1>
          <p className="mt-2 text-charcoal/70">
            Isi beberapa informasi singkat sebelum kita mulai mengenali cara belajarmu.
          </p>

          <div className="mt-7 space-y-5">
            <Field label="Nama lengkap" required error={errors.nama} id="f-nama">
              <input
                id="f-nama" className={inputCls(errors.nama)} value={values.nama} onChange={set('nama')}
                placeholder="Contoh: Aulia Rahma" autoComplete="name"
                aria-invalid={!!errors.nama} aria-describedby={errors.nama ? 'f-nama-error' : undefined}
              />
            </Field>

            <Field label="Email aktif" required error={errors.email} id="f-email">
              <input
                id="f-email" type="email" className={inputCls(errors.email)} value={values.email} onChange={set('email')}
                placeholder="nama@email.com" autoComplete="email"
                aria-invalid={!!errors.email} aria-describedby={errors.email ? 'f-email-error' : undefined}
              />
            </Field>

            <fieldset>
              <legend className="mb-1.5 text-sm font-bold">
                Jenjang pendidikan <span className="text-coral-deep">*</span>
              </legend>
              <div id="f-jenjang" tabIndex={-1} className="grid gap-3 sm:grid-cols-3">
                {LEVELS.map((lv) => {
                  const { icon: Icon, color, desc } = levelMeta[lv];
                  const active = values.jenjang === lv;
                  return (
                    <label
                      key={lv}
                      className={`relative cursor-pointer rounded-2xl border-2 p-4 transition-all hover:-translate-y-0.5 ${
                        active ? 'border-charcoal bg-cream shadow-soft' : 'border-charcoal/10 bg-white'
                      }`}
                    >
                      <input
                        type="radio" name="jenjang" value={lv} checked={active}
                        onChange={set('jenjang')} className="sr-only"
                      />
                      <span className={`grid h-10 w-10 place-items-center rounded-xl ${color}`}><Icon size={20} /></span>
                      <span className="mt-2 block font-extrabold">{lv}</span>
                      <span className="block text-xs text-charcoal/60">{desc}</span>
                    </label>
                  );
                })}
              </div>
              {errors.jenjang && (
                <p role="alert" className="mt-1.5 text-sm font-semibold text-coral-deep">{errors.jenjang}</p>
              )}
            </fieldset>

            <Field label={isMahasiswa ? 'Nama perguruan tinggi' : 'Nama sekolah/perguruan tinggi'} required error={errors.institusi} id="f-institusi">
              <input
                id="f-institusi" className={inputCls(errors.institusi)} value={values.institusi} onChange={set('institusi')}
                placeholder={isMahasiswa ? 'Contoh: Universitas Indonesia' : 'Contoh: SMAN 1 Jakarta'}
                aria-invalid={!!errors.institusi}
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={isMahasiswa ? 'Semester' : 'Kelas'} required error={errors.kelas} id="f-kelas">
                <input
                  id="f-kelas" className={inputCls(errors.kelas)} value={values.kelas} onChange={set('kelas')}
                  placeholder={isMahasiswa ? 'Contoh: 3' : 'Contoh: 10 atau XI IPA 2'}
                  aria-invalid={!!errors.kelas}
                />
              </Field>
              <Field label="Jurusan/program studi" id="f-jurusan">
                <input
                  id="f-jurusan" className={inputCls()} value={values.jurusan} onChange={set('jurusan')}
                  placeholder="Contoh: Informatika"
                />
              </Field>
            </div>
          </div>

          <p className="mt-6 flex gap-2 rounded-2xl bg-sage/40 p-4 text-sm leading-relaxed text-charcoal/80">
            <Lock size={18} className="mt-0.5 shrink-0" />
            Datamu hanya digunakan untuk menampilkan hasil tes dan menyimpan riwayat secara lokal di perangkat ini.
            Tidak ada data yang dikirim ke server.
          </p>

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            <Link to="/" className="btn-ghost"><ArrowLeft size={18} /> Kembali</Link>
            <button type="submit" className="btn-primary">
              Lanjutkan ke Tes <ArrowRight size={18} />
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
