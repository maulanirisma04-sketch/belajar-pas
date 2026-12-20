import { STYLES, BALANCED_INFO } from '../data/styles.js';

// Menghasilkan judul, ringkasan, dan daftar tips dari hasil kalkulasi (tanpa React).
export function describeResult(result) {
  const { type, dominant } = result;
  const styles = dominant.map((k) => STYLES[k]);

  if (type === 'balanced') {
    return {
      title: BALANCED_INFO.name,
      subtitle: BALANCED_INFO.tagline,
      summary: BALANCED_INFO.description,
      styles: Object.values(STYLES),
      tips: BALANCED_INFO.tips,
    };
  }

  if (type === 'combined') {
    const [a, b] = styles;
    return {
      title: `${a.name} + ${b.name}`,
      subtitle: 'Kombinasi Dua Gaya',
      summary: `Skormu seimbang antara ${a.name.toLowerCase()} dan ${b.name.toLowerCase()}. ${a.description} Di sisi lain, ${b.description.charAt(0).toLowerCase()}${b.description.slice(1)}`,
      styles,
      tips: [...a.tips.slice(0, 2), ...b.tips.slice(0, 2)],
    };
  }

  const s = styles[0];
  return {
    title: s.name,
    subtitle: s.tagline,
    summary: s.description,
    styles,
    tips: s.tips,
  };
}

export function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
    });
  } catch {
    return iso;
  }
}
