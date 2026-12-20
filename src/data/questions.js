// A = Visual, B = Auditori, C = Kinestetik
export const questions = [
  {
    id: 1,
    text: 'Ketika mempelajari sesuatu yang benar-benar baru, kamu lebih suka:',
    options: [
      { key: 'A', text: 'Melihat gambar, diagram, atau video penjelasan.' },
      { key: 'B', text: 'Mendengarkan seseorang menjelaskannya.' },
      { key: 'C', text: 'Langsung mencoba atau mempraktikkannya.' },
    ],
  },
  {
    id: 2,
    text: 'Ketika mengingat informasi yang pernah dipelajari, kamu biasanya teringat:',
    options: [
      { key: 'A', text: 'Bentuk tulisan, warna, atau gambar.' },
      { key: 'B', text: 'Suara, penjelasan, atau percakapan.' },
      { key: 'C', text: 'Pengalaman saat melakukan sesuatu.' },
    ],
  },
  {
    id: 3,
    text: 'Jika kamu harus memahami petunjuk penggunaan suatu alat, kamu memilih:',
    options: [
      { key: 'A', text: 'Membaca panduan bergambar.' },
      { key: 'B', text: 'Mendengarkan orang menjelaskan langkah-langkahnya.' },
      { key: 'C', text: 'Langsung mencoba menggunakan alat tersebut.' },
    ],
  },
  {
    id: 4,
    text: 'Saat mengikuti pembelajaran, hal yang paling membuatmu mudah memahami materi adalah:',
    options: [
      { key: 'A', text: 'Slide presentasi, ilustrasi, dan catatan.' },
      { key: 'B', text: 'Penjelasan guru atau diskusi.' },
      { key: 'C', text: 'Praktik langsung dan simulasi.' },
    ],
  },
  {
    id: 5,
    text: 'Ketika menghafal materi atau informasi penting, kamu cenderung:',
    options: [
      { key: 'A', text: 'Menulis ulang, memberi warna, atau membuat peta konsep.' },
      { key: 'B', text: 'Mengulanginya dengan suara keras.' },
      { key: 'C', text: 'Menggunakan gerakan atau aktivitas sambil menghafal.' },
    ],
  },
  {
    id: 6,
    text: 'Jika kamu tidak memahami suatu materi, apa yang biasanya kamu lakukan?',
    options: [
      { key: 'A', text: 'Mencari gambar, infografis, atau video tutorial.' },
      { key: 'B', text: 'Bertanya kepada orang lain dan meminta penjelasan.' },
      { key: 'C', text: 'Mencoba sendiri sampai menemukan cara memahaminya.' },
    ],
  },
  {
    id: 7,
    text: 'Ketika mengingat arah menuju suatu tempat, kamu lebih mudah mengingat:',
    options: [
      { key: 'A', text: 'Peta, bentuk jalan, atau tanda visual.' },
      { key: 'B', text: 'Petunjuk arah yang pernah dijelaskan seseorang.' },
      { key: 'C', text: 'Rute yang pernah kamu lewati secara langsung.' },
    ],
  },
  {
    id: 8,
    text: 'Metode belajar seperti apa yang paling membuatmu betah?',
    options: [
      { key: 'A', text: 'Membaca materi dengan tampilan menarik dan melihat video.' },
      { key: 'B', text: 'Belajar melalui diskusi, penjelasan, atau audio.' },
      { key: 'C', text: 'Belajar sambil mengerjakan proyek atau aktivitas langsung.' },
    ],
  },
  {
    id: 9,
    text: 'Ketika belajar menggunakan aplikasi atau software baru, kamu lebih memilih:',
    options: [
      { key: 'A', text: 'Melihat tutorial berupa screenshot atau video.' },
      { key: 'B', text: 'Mendengarkan penjelasan langkah demi langkah.' },
      { key: 'C', text: 'Membuka aplikasinya dan mencoba semua fiturnya.' },
    ],
  },
  {
    id: 10,
    text: 'Jika kamu diminta menjelaskan sesuatu yang sudah kamu pahami kepada orang lain, kamu lebih nyaman:',
    options: [
      { key: 'A', text: 'Menggunakan gambar, tulisan, atau presentasi.' },
      { key: 'B', text: 'Menjelaskannya secara lisan atau bercerita.' },
      { key: 'C', text: 'Memperagakan atau menunjukkan cara melakukannya.' },
    ],
  },
];

export const OPTION_COLORS = {
  A: { bg: 'bg-lavender/25', border: 'border-lavender-deep', badge: 'bg-lavender', ring: 'ring-lavender-deep/30' },
  B: { bg: 'bg-sky/25', border: 'border-sky-deep', badge: 'bg-sky', ring: 'ring-sky-deep/30' },
  C: { bg: 'bg-coral/25', border: 'border-coral-deep', badge: 'bg-coral', ring: 'ring-coral-deep/30' },
};
