import { STYLE_LIST, DISCLAIMER } from '../data/styles.js';
import { describeResult, formatDate } from './resultText.js';

const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export async function downloadResultPdf(entry) {
  // jsPDF dimuat saat dibutuhkan agar bundel awal tetap ringan.
  const { jsPDF } = await import('jspdf');
  const { identity, result, date } = entry;
  const info = describeResult(result);
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 18;
  let y = 0;

  const ensure = (need) => {
    if (y + need > H - 20) {
      doc.addPage();
      y = 20;
    }
  };

  const wrap = (text, x, width, size = 11, lh = 5.6) => {
    doc.setFontSize(size);
    const lines = doc.splitTextToSize(text, width);
    for (const line of lines) {
      ensure(lh);
      doc.text(line, x, y);
      y += lh;
    }
  };

  // Header
  doc.setFillColor(...hexToRgb('#B9A8E8'));
  doc.rect(0, 0, W, 38, 'F');
  doc.setFillColor(...hexToRgb('#F6CD72'));
  doc.circle(W - 22, 14, 10, 'F');
  doc.setFillColor(...hexToRgb('#F6A6A1'));
  doc.circle(W - 40, 28, 5, 'F');
  doc.setTextColor(48, 53, 47);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.text('BelajarPas', M, 20);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('Kenali Cara Belajarmu, Temukan Potensimu.', M, 28);
  y = 52;

  // Identitas
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('Laporan Hasil Tes Gaya Belajar', M, y);
  y += 8;
  doc.setFont('helvetica', 'normal');
  const rows = [
    ['Nama', identity.nama],
    ['Email', identity.email],
    ['Jenjang', identity.jenjang],
    ['Institusi', identity.institusi],
    [identity.jenjang === 'Mahasiswa' ? 'Semester' : 'Kelas', identity.kelas],
  ];
  if (identity.jurusan) rows.push(['Jurusan', identity.jurusan]);
  rows.push(['Tanggal tes', formatDate(date)]);
  for (const [k, v] of rows) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text(k, M, y);
    doc.setFont('helvetica', 'normal');
    doc.text(`: ${v}`, M + 32, y);
    y += 6;
  }
  y += 4;

  // Hasil utama
  const accent = result.type === 'dominant' ? info.styles[0].hex : '#91C9D5';
  doc.setFillColor(...hexToRgb(accent));
  doc.roundedRect(M, y, W - 2 * M, 28, 5, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('KECENDERUNGAN GAYA BELAJAR', M + 6, y + 9);
  doc.setFontSize(20);
  doc.text(info.title, M + 6, y + 19);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(info.subtitle, M + 6, y + 25);
  y += 38;

  // Skor
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('Skor', M, y);
  y += 7;
  const barW = W - 2 * M - 62;
  for (const s of STYLE_LIST) {
    const score = result.scores[s.key];
    const pct = result.percentages[s.key];
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(48, 53, 47);
    doc.text(s.name, M, y + 4);
    doc.setFillColor(235, 235, 232);
    doc.roundedRect(M + 28, y, barW, 5, 2.5, 2.5, 'F');
    if (pct > 0) {
      doc.setFillColor(...hexToRgb(s.deepHex));
      doc.roundedRect(M + 28, y, Math.max(3, (barW * pct) / 100), 5, 2.5, 2.5, 'F');
    }
    doc.text(`${score}/${result.total} (${Math.round(pct)}%)`, M + 28 + barW + 4, y + 4);
    y += 9;
  }
  y += 4;

  // Ringkasan
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  ensure(10);
  doc.text('Ringkasan', M, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  wrap(info.summary, M, W - 2 * M);
  y += 4;

  const section = (title, items) => {
    ensure(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text(title, M, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    for (const it of items) {
      ensure(6);
      doc.text('-', M, y);
      wrap(it, M + 5, W - 2 * M - 5);
      y += 1;
    }
    y += 3;
  };

  if (result.type !== 'balanced') {
    for (const s of info.styles) {
      section(`Karakteristik ${s.name}`, s.characteristics);
      section(`Strategi Belajar ${s.name}`, s.strategies);
    }
  }
  section('Tips Praktis', info.tips);

  // Disclaimer
  ensure(24);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(100, 100, 100);
  wrap(DISCLAIMER, M, W - 2 * M, 9, 4.6);

  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(130, 130, 130);
    doc.text(`BelajarPas - Halaman ${i}/${pages}`, W / 2, H - 10, { align: 'center' });
  }

  const safeName = identity.nama.replace(/[^\p{L}\p{N}]+/gu, '_').slice(0, 30) || 'hasil';
  doc.save(`BelajarPas_${safeName}.pdf`);
}
