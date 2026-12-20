import assert from 'node:assert/strict';
import { calculateResult } from './scoring.js';

const make = (letters) =>
  Object.fromEntries(letters.split('').map((l, i) => [i + 1, l]));

// Dominan: Visual 6, Auditori 3, Kinestetik 1
let r = calculateResult(make('AAAAAABBBC'));
assert.deepEqual(r.scores, { visual: 6, auditori: 3, kinestetik: 1 });
assert.equal(r.type, 'dominant');
assert.deepEqual(r.dominant, ['visual']);
assert.equal(r.percentages.visual, 60);
assert.equal(r.percentages.auditori, 30);
assert.equal(r.percentages.kinestetik, 10);

// Kombinasi: Auditori 4, Kinestetik 4, Visual 2
r = calculateResult(make('AABBBBCCCC'));
assert.equal(r.type, 'combined');
assert.deepEqual(r.dominant, ['auditori', 'kinestetik']);

// Seimbang tiga sama tidak mungkin dengan 10 soal (10 tidak habis dibagi 3),
// jadi uji dengan total 9 agar cabang 'balanced' tetap terverifikasi.
r = calculateResult(make('AAABBBCCC'), 9);
assert.equal(r.type, 'balanced');
assert.equal(r.dominant.length, 3);

// Semua satu gaya
r = calculateResult(make('CCCCCCCCCC'));
assert.equal(r.type, 'dominant');
assert.deepEqual(r.dominant, ['kinestetik']);
assert.equal(r.percentages.kinestetik, 100);

// Jawaban tidak lengkap harus ditolak
assert.throws(() => calculateResult(make('AAAAA')));

// Pilihan tidak valid harus ditolak
assert.throws(() => calculateResult(make('AAAAAAAAAX')));

console.log('Semua tes skor lulus.');
