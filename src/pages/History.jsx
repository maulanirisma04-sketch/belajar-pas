import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Eye, Trash2, ArrowRight, ClipboardList } from 'lucide-react';
import { Blob } from '../components/Illustrations.jsx';
import { getHistory, removeHistory, clearHistory } from '../logic/storage.js';
import { describeResult, formatDate } from '../logic/resultText.js';
import { downloadResultPdf } from '../logic/pdf.js';

const dotColor = { visual: 'bg-lavender', auditori: 'bg-sky', kinestetik: 'bg-coral' };

export default function History() {
  const [list, setList] = useState(() => getHistory());

  const del = (id) => {
    if (window.confirm('Hapus hasil tes ini dari riwayat?')) setList(removeHistory(id));
  };
  const delAll = () => {
    if (window.confirm('Hapus semua riwayat tes di perangkat ini?')) {
      clearHistory();
      setList([]);
    }
  };

  return (
    <main className="relative overflow-hidden bg-cream py-10 md:py-16">
      <Blob className="absolute -right-24 top-10 h-72 w-72 opacity-40" color="#A8C9A5" />
      <div className="container-x relative max-w-3xl">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-extrabold sm:text-4xl">Riwayat Tes</h1>
            <p className="mt-2 text-charcoal/70">Hasil tesmu tersimpan hanya di perangkat ini.</p>
          </div>
          {list.length > 0 && (
            <button type="button" onClick={delAll} className="text-sm font-bold text-coral-deep hover:underline">
              Hapus semua
            </button>
          )}
        </div>

        {list.length === 0 ? (
          <div className="card mt-8 p-10 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-butter"><ClipboardList size={30} /></span>
            <h2 className="mt-4 font-sans text-xl font-extrabold">Belum ada riwayat</h2>
            <p className="mt-1 text-charcoal/70">Selesaikan tes pertamamu untuk melihat hasilnya di sini.</p>
            <Link to="/identitas" className="btn-primary mt-6">Mulai Tes <ArrowRight size={18} /></Link>
          </div>
        ) : (
          <ul className="mt-8 space-y-4">
            {list.map((e) => {
              const info = describeResult(e.result);
              return (
                <li key={e.id} className="card p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm text-charcoal/60">{formatDate(e.date)}</p>
                      <h2 className="mt-0.5 font-sans text-xl font-extrabold">{info.title}</h2>
                      <p className="text-sm text-charcoal/70">{e.identity.nama} &middot; {e.identity.jenjang} &middot; {e.identity.institusi}</p>
                    </div>
                    <div className="flex gap-1.5" aria-hidden="true">
                      {['visual', 'auditori', 'kinestetik'].map((k) => (
                        <span key={k} className={`h-3 rounded-full ${dotColor[k]}`} style={{ width: `${Math.max(10, e.result.percentages[k] * 0.6)}px` }} />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-charcoal/70">
                    Visual {e.result.scores.visual} &middot; Auditori {e.result.scores.auditori} &middot; Kinestetik {e.result.scores.kinestetik}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link to={`/hasil/${e.id}`} className="btn-primary !px-4 !py-2 text-sm"><Eye size={16} /> Lihat</Link>
                    <button type="button" onClick={() => downloadResultPdf(e)} className="btn-ghost !px-4 !py-2 text-sm"><Download size={16} /> PDF</button>
                    <button type="button" onClick={() => del(e.id)} className="btn-ghost !px-4 !py-2 text-sm text-coral-deep" aria-label="Hapus hasil ini"><Trash2 size={16} /> Hapus</button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
