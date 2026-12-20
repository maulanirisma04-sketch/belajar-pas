// Konten tiap gaya belajar. key: visual | auditori | kinestetik
export const STYLES = {
  visual: {
    key: 'visual',
    name: 'Visual',
    tagline: 'Belajar dengan Melihat',
    description:
      'Cenderung memahami informasi melalui gambar, warna, diagram, tulisan, dan video.',
    characteristics: [
      'Lebih mudah mengingat apa yang pernah dilihat, seperti warna, bentuk, dan tata letak.',
      'Nyaman dengan catatan rapi, diagram, grafik, dan peta konsep.',
      'Sering membayangkan materi sebagai gambar di kepala.',
      'Penjelasan panjang tanpa visual terasa lebih cepat membosankan.',
    ],
    strategies: [
      'Ubah materi menjadi peta konsep atau mind map berwarna.',
      'Gunakan highlighter dengan kode warna: definisi, contoh, dan rumus.',
      'Tonton video penjelasan atau cari infografis tentang topik yang sedang dipelajari.',
      'Buat flashcard bergambar untuk istilah penting.',
    ],
    tips: [
      'Tempel poster ringkasan atau sticky note di meja belajar.',
      'Gambar alur proses sebagai diagram sebelum menghafalnya.',
      'Rapikan catatan dengan judul, garis bawah, dan ikon kecil agar mudah dipindai.',
      'Saat ujian, coba bayangkan halaman catatanmu untuk membantu mengingat.',
    ],
    hex: '#B9A8E8',
    deepHex: '#7B62C9',
    gradient: 'from-lavender to-lavender-deep',
    soft: 'bg-lavender/25',
    text: 'text-lavender-deep',
    bar: 'bg-lavender-deep',
    badge: 'bg-lavender',
  },
  auditori: {
    key: 'auditori',
    name: 'Auditori',
    tagline: 'Belajar dengan Mendengar',
    description:
      'Cenderung memahami informasi melalui suara, penjelasan, percakapan, dan diskusi.',
    characteristics: [
      'Lebih mudah memahami materi saat mendengar penjelasan.',
      'Senang berdiskusi, bertanya, dan bertukar pendapat.',
      'Sering mengingat nada bicara atau cerita di balik sebuah informasi.',
      'Membaca dalam hati terkadang terasa kurang efektif dibanding membaca bersuara.',
    ],
    strategies: [
      'Diskusikan materi bersama teman atau kelompok belajar.',
      'Jelaskan ulang materi dengan suara keras seolah sedang mengajar.',
      'Dengarkan podcast, rekaman kelas, atau materi audio.',
      'Buat singkatan, rima, atau lagu pendek untuk membantu mengingat.',
    ],
    tips: [
      'Rekam ringkasan materi dengan suaramu sendiri lalu dengarkan ulang.',
      'Ajak teman bergantian menjelaskan satu topik.',
      'Bacakan soal dan jawaban dengan suara pelan saat latihan.',
      'Pilih musik instrumental yang tidak mengganggu saat belajar.',
    ],
    hex: '#91C9D5',
    deepHex: '#3F8FB5',
    gradient: 'from-sky to-sky-deep',
    soft: 'bg-sky/25',
    text: 'text-sky-deep',
    bar: 'bg-sky-deep',
    badge: 'bg-sky',
  },
  kinestetik: {
    key: 'kinestetik',
    name: 'Kinestetik',
    tagline: 'Belajar dengan Melakukan',
    description:
      'Cenderung memahami informasi melalui praktik, pengalaman, dan aktivitas langsung.',
    characteristics: [
      'Lebih mudah memahami materi setelah mencobanya sendiri.',
      'Nyaman belajar lewat praktik, eksperimen, dan proyek.',
      'Sering merasa gelisah jika harus duduk diam terlalu lama.',
      'Mengingat pengalaman langsung lebih kuat daripada teori semata.',
    ],
    strategies: [
      'Pilih proyek atau eksperimen kecil untuk menerapkan materi.',
      'Gunakan benda nyata, model, atau simulasi saat mempelajari konsep.',
      'Belajar sambil bergerak, misalnya berjalan pelan saat menghafal.',
      'Belajar dengan sesi pendek dan jeda aktif agar tubuh tidak kaku.',
    ],
    tips: [
      'Terapkan rumus atau konsep pada contoh kasus nyata di sekitarmu.',
      'Tulis materi di papan tulis kecil sambil berdiri.',
      'Buat model sederhana dari kertas atau barang bekas.',
      'Ajarkan teman dengan memperagakan langkah-langkahnya.',
    ],
    hex: '#F6A6A1',
    deepHex: '#F08A4B',
    gradient: 'from-coral to-coral-orange',
    soft: 'bg-coral/25',
    text: 'text-coral-deep',
    bar: 'bg-coral-orange',
    badge: 'bg-coral',
  },
};

export const STYLE_LIST = [STYLES.visual, STYLES.auditori, STYLES.kinestetik];

export const BALANCED_INFO = {
  name: 'Seimbang',
  tagline: 'Fleksibel di Semua Gaya',
  description:
    'Skormu tersebar merata di ketiga gaya. Artinya kamu cukup fleksibel dan bisa memadukan melihat, mendengar, dan melakukan sesuai situasi.',
  tips: [
    'Coba kombinasikan: catat dengan diagram, jelaskan dengan suara, lalu praktikkan.',
    'Variasikan metode belajar dan perhatikan mana yang paling membantumu pada tiap topik.',
    'Gunakan hasil ini sebagai titik awal eksplorasi, bukan label tetap.',
  ],
};

export const DISCLAIMER =
  'Hasil ini menunjukkan kecenderungan preferensi belajar berdasarkan jawabanmu, bukan diagnosis atau penilaian kemampuan. Gunakan sebagai bahan eksplorasi dan coba berbagai strategi untuk melihat mana yang paling membantumu.';
