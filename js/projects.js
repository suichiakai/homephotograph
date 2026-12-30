/* ============================================================
   PUSAT KONTEN — GALIH. Portfolio
   Semua karya dikelola dari file ini. Copy blok { ... },
   ubah teksnya, simpan. Selesai!
   ============================================================ */

/* Statistik About (angka bebas kamu ubah) */
const stats = [
  { angka: "2+", label: "Years Experience" },
  { angka: "50+", label: "Projects" },
  { angka: "10K+", label: "Total Views" }
];

/* ---------- PROYEK (halaman PROJECTS) ----------
   kategori: Photography | Video Editing | Creative Design | Academic Projects */
const projects = [
  {
    judul: "Tiny Details, Big Wonders",
    kategori: "Photography",
    tahun: "2026",
    deskripsi: "A macro photography collection revealing the hidden world of small creatures.",
    gambar: "assets/images/tiny-details.jpg",
    link: ""
  },
  {
    judul: "Campus Motion Reel",
    kategori: "Video Editing",
    tahun: "2025",
    deskripsi: "A fast-paced highlight video for a campus event, edited with dynamic pacing.",
    gambar: "assets/images/motion-reel.jpg",
    link: ""
  },
  {
    judul: "Poster Series: Urban Poetry",
    kategori: "Creative Design",
    tahun: "2025",
    deskripsi: "Experimental typographic posters mixing photography and bold layouts.",
    gambar: "assets/images/urban-poetry.jpg",
    link: ""
  },
  {
    judul: "Data Visualization Study",
    kategori: "Academic Projects",
    tahun: "2024",
    deskripsi: "University assignment: turning survey data into clear visual stories.",
    gambar: "assets/images/data-viz.jpg",
    link: ""
  }
];

/* ---------- FOTO (halaman GALLERY) ----------
   kategori: Nature | Macro | Landscape | Street | Experimental
   foto dengan "unggulan: true" muncul di badge Home */
const photos = [
  {
    judul: "Morning Dew",
    kategori: "Macro",
    tahun: "2026",
    lokasi: "Kebun belakang rumah",
    kamera: "Canon EOS 750D",
    lensa: "100mm f/2.8 Macro",
    iso: "ISO 200", aperture: "f/2.8", shutter: "1/320s",
    cerita: "Tetesan embun pagi di atas daun, difoto sebelum matahari terlalu tinggi.",
    gambar: "assets/images/photo-morning-dew.jpg",
    unggulan: true
  },
  {
    judul: "Green Silence",
    kategori: "Nature", tahun: "2025",
    lokasi: "Hutan pinus, Jawa Barat", kamera: "Canon EOS 750D",
    lensa: "18-55mm", iso: "ISO 100", aperture: "f/8", shutter: "1/125s",
    cerita: "Keheningan hutan pinus di pagi berkabut.",
    gambar: "assets/images/photo-green-silence.jpg"
  },
  {
    judul: "Highland Fog",
    kategori: "Landscape", tahun: "2025",
    lokasi: "Dataran tinggi Dieng", kamera: "Canon EOS 750D",
    lensa: "18-55mm", iso: "ISO 100", aperture: "f/11", shutter: "1/60s",
    cerita: "Kabut menyapu lembah saat matahari mulai terbit.",
    gambar: "assets/images/photo-highland-fog.jpg"
  },
  {
    judul: "City Rhythm",
    kategori: "Street", tahun: "2024",
    lokasi: "Pasarkode, Jakarta", kamera: "Smartphone",
    lensa: "-", iso: "ISO 400", aperture: "f/1.8", shutter: "1/500s",
    cerita: "Ritme kehidupan jalanan yang tidak pernah berhenti bergerak.",
    gambar: "assets/images/photo-city-rhythm.jpg"
  },
  {
    judul: "Light Leaks",
    kategori: "Experimental", tahun: "2024",
    lokasi: "Studio kecil, kamar", kamera: "Canon EOS 750D",
    lensa: "50mm f/1.8", iso: "ISO 800", aperture: "f/1.8", shutter: "1/40s",
    cerita: "Eksperimen cahaya bocor melalui celah karton.",
    gambar: "assets/images/photo-light-leaks.jpg"
  },
  {
    judul: "Petal Study",
    kategori: "Macro", tahun: "2024",
    lokasi: "Taman kota", kamera: "Canon EOS 750D",
    lensa: "100mm f/2.8 Macro", iso: "ISO 200", aperture: "f/3.5", shutter: "1/250s",
    cerita: "Studi tekstur kelopak bunga dari jarak sangat dekat.",
    gambar: "assets/images/photo-petal-study.jpg"
  }
];

/* ---------- VIDEO (halaman VIDEOS) ---------- */
const videos = [
  {
    judul: "Timelapse: The Night Sky",
    durasi: "00:30",
    deskripsi: "Rotasi bintang di atas gunung, diambil dengan interval timer.",
    thumbnail: "assets/images/motion-reel.jpg",
    link: "https://youtu.be/contoh-link"
  },
  {
    judul: "Macro World",
    durasi: "00:45",
    deskripsi: "Detail makro dunia serangga, bibir kecil yang megah.",
    thumbnail: "assets/images/behind-lens.jpg",
    link: ""
  },
  {
    judul: "Cinematic Vibes",
    durasi: "00:20",
    deskripsi: "Kompilasi mood sinematik dengan color grading khusus.",
    thumbnail: "assets/images/urban-poetry.jpg",
    link: ""
  }
];

/* ---------- TUGAS KULIAH (bagian bawah PROJECTS) ---------- */
const academic = [
  {
    judul: "Data Visualization Study",
    mataKuliah: "Statistika Terapan",
    tahun: "2024",
    deskripsi: "Mengubah data survei menjadi visualisasi yang mudah dipahami.",
    gambar: "assets/images/data-viz.jpg",
    dokumen: ""
  },
  {
    judul: "Photography Research Paper",
    mataKuliah: "Metodologi Riset",
    tahun: "2024",
    deskripsi: "Kajian tentang pengaruh komposisi terhadap persepsi estetik foto.",
    gambar: "assets/images/research-paper.jpg",
    dokumen: ""
  }
];

/* ---------- BLOG / JOURNAL (halaman BLOG) ----------
   tanggal: ditampilkan apa adanya, contoh "Dec 29, 2025" */
const posts = [
  {
    judul: "Tips for Capturing the Milky Way with Smartphones",
    tanggal: "Dec 29, 2025",
    baca: "Dec 23, 2025",
    gambar: "assets/images/photo-highland-fog.jpg",
    kutipan: "Panduan singkat memotret bima sakti hanya dengan kamera ponsel."
  },
  {
    judul: "Beginner's Guide to Blender 4.1",
    tanggal: "Dec 12, 2025",
    baca: "Dec 12, 2025",
    gambar: "assets/images/urban-poetry.jpg",
    kutipan: "Catatan awal belajar 3D: antarmuka, objek dasar, dan render pertama."
  },
  {
    judul: "Macro Photography: Getting Closer to the Little Things",
    tanggal: "Dec 16, 2025",
    baca: "Dec 16, 2025",
    gambar: "assets/images/photo-morning-dew.jpg",
    kutipan: "Cara melihat dunia dari jarak 10 cm dan membuatnya terasa besar."
  }
];