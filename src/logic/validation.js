const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LEVELS = ['SMP', 'SMA/SMK', 'Mahasiswa'];

export function validateIdentity(v) {
  const errors = {};
  if (!v.nama?.trim()) errors.nama = 'Nama lengkap wajib diisi.';
  if (!v.email?.trim()) errors.email = 'Email wajib diisi.';
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = 'Format email belum valid.';
  if (!v.jenjang) errors.jenjang = 'Pilih jenjang pendidikanmu.';
  if (!v.institusi?.trim()) errors.institusi = 'Nama sekolah/perguruan tinggi wajib diisi.';
  if (!v.kelas?.trim()) errors.kelas = 'Kelas atau semester wajib diisi.';
  return errors;
}
