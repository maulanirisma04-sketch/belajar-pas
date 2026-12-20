// Logika skor murni (tanpa React / DOM) agar mudah diuji.
// A = Visual, B = Auditori, C = Kinestetik. Tiap jawaban = 1 poin.

export const KEY_TO_STYLE = { A: 'visual', B: 'auditori', C: 'kinestetik' };
export const STYLE_KEYS = ['visual', 'auditori', 'kinestetik'];
export const TOTAL_QUESTIONS = 10;

/**
 * @param {Record<number|string, 'A'|'B'|'C'>} answers  peta id pertanyaan -> pilihan
 * @param {number} total jumlah pertanyaan yang wajib terjawab
 * @returns {{scores, percentages, total, type, dominant}}
 *   type: 'dominant' | 'combined' | 'balanced'
 *   dominant: array key gaya dominan (1, 2, atau 3 item)
 */
export function calculateResult(answers, total = TOTAL_QUESTIONS) {
  const values = Object.values(answers || {});

  if (values.length !== total) {
    throw new Error(`Jawaban harus lengkap: diharapkan ${total}, diterima ${values.length}.`);
  }

  const scores = { visual: 0, auditori: 0, kinestetik: 0 };
  for (const v of values) {
    const style = KEY_TO_STYLE[v];
    if (!style) throw new Error(`Pilihan jawaban tidak valid: ${v}`);
    scores[style] += 1;
  }

  const percentages = {};
  for (const k of STYLE_KEYS) {
    percentages[k] = (scores[k] / total) * 100;
  }

  const max = Math.max(...STYLE_KEYS.map((k) => scores[k]));
  const dominant = STYLE_KEYS.filter((k) => scores[k] === max);

  let type = 'dominant';
  if (dominant.length === 3) type = 'balanced';
  else if (dominant.length === 2) type = 'combined';

  return { scores, percentages, total, type, dominant };
}

export function isComplete(answers, total = TOTAL_QUESTIONS) {
  return Object.keys(answers || {}).length === total;
}
