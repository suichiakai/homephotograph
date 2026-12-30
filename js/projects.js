/* ============================================================
   PUSAT KONTEN — GALIH. Portfolio
   SEMUA karya kamu kelola dari file ini saja.
   Cara pakai: copy satu blok { ... }, ubah teksnya, simpan.
   ============================================================ */

/* ---------- 1. PROYEK (muncul di halaman WORKS) ----------
   judul      : nama proyek
   kategori   : Photography | Video Editing | Creative Design | Academic Projects
   tahun      : tahun dibuat
   deskripsi  : 1-2 kalimat penjelasan
   gambar     : lokasi file gambar di folder assets/images/
   link       : link proyek (YouTube, Behance, dll). Kosongkan jika tidak ada.
---------------------------------------------------------------- */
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

/* ---------- 2. FOTO (muncul di halaman GALLERY) ----------
   judul     : judul foto
   kategori  : Macro | Nature | Landscape | Street | Experimental
   tahun     : tahun foto diambil
   lokasi    : tempat foto diambil (kota/objek)
   kamera    : merek & tipe kamera (atau "Smartphone")
   lensa     : panjang fokus, contoh "50mm f/1.8" atau "-"" jika tanpa lensa
   iso       : nilai ISO, contoh "ISO 200"
   aperture  : bukaan diafragma, contoh "f/2.8" (isi "-" jika tak tahu)
   shutter   : kecepatan shutter, contoh "1/250s"
   cerita    : cerita singkat di balik foto (tampil di lightbox)
   gambar    : lokasi file foto di assets/images/
------------------------------------------------------------ */
const photos = [
  {
    judul: "Morning Dew",
    kategori: "Macro",
    tahun: "2026",
    lokasi: "Sawah Belakang Rumah",
    kamera: "Samsung A16",
    lensa: "Makro 50mm",
    iso: "ISO 20",
    aperture: "f/1.8",
    shutter: "1/333s",
    cerita: "Tetesan embun pagi di atas daun, difoto sebelum matahari terlalu tinggi.",
    gambar: "assets/images/photo-morning-dew.jpg"
  },
  {
    judul: "Green Silence",
    kategori: "Nature",
    tahun: "2025",
    lokasi: "Hutan pinus, Jawa Barat",
    kamera: "Canon EOS 750D",
    lensa: "18-55mm",
    iso: "ISO 100",
    aperture: "f/8",
    shutter: "1/125s",
    cerita: "Keheningan hutan pinus di pagi berkabut.",
    gambar: "assets/images/photo-green-silence.jpg"
  },
  {
    judul: "Highland Fog",
    kategori: "Landscape",
    tahun: "2025",
    lokasi: "Dataran tinggi Dieng",
    kamera: "Canon EOS 750D",
    lensa: "18-55mm",
    iso: "ISO 100",
    aperture: "f/11",
    shutter: "1/60s",
    cerita: "Kabut menyapu lembah saat matahari mulai terbit.",
    gambar: "assets/images/photo-highland-fog.jpg"
  },
  {
    judul: "City Rhythm",
    kategori: "Street",
    tahun: "2024",
    lokasi: "Pasarkode, Jakarta",
    kamera: "Smartphone",
    lensa: "-",
    iso: "ISO 400",
    aperture: "f/1.8",
    shutter: "1/500s",
    cerita: "Ritme kehidupan jalanan yang tidak pernah berhenti bergerak.",
    gambar: "assets/images/photo-city-rhythm.jpg"
  },
  {
    judul: "Light Leaks",
    kategori: "Experimental",
    tahun: "2024",
    lokasi: "Studio kecil, kamar",
    kamera: "Canon EOS 750D",
    lensa: "50mm f/1.8",
    iso: "ISO 800",
    aperture: "f/1.8",
    shutter: "1/40s",
    cerita: "Eksperimen cahaya bocor melalui celah karton.",
    gambar: "assets/images/photo-light-leaks.jpg"
  },
  {
    judul: "Petal Study",
    kategori: "Macro",
    tahun: "2024",
    lokasi: "Taman kota",
    kamera: "Canon EOS 750D",
    lensa: "100mm f/2.8 Macro",
    iso: "ISO 200",
    aperture: "f/3.5",
    shutter: "1/250s",
    cerita: "Studi tekstur kelopak bunga dari jarak sangat dekat.",
    gambar: "assets/images/photo-petal-study.jpg"
  }
];

/* ---------- 3. VIDEO (muncul di halaman WORKS, bagian bawah) ----------
   judul     : judul video
   tahun     : tahun dibuat
   deskripsi : 1-2 kalimat tentang video
   thumbnail : gambar cover video di assets/images/ (WAJIB ada, jangan autoplay!)
   link      : link YouTube video (contoh: https://youtu.be/xxxxx)
------------------------------------------------------------------ */
const videos = [
  {
    judul: "Campus Motion Reel",
    tahun: "2025",
    deskripsi: "Highlight video acara kampus dengan ritme dinamis dan color grading sinematik.",
    thumbnail: "assets/images/motion-reel.jpg",
    link: "https://youtu.be/contoh-link"
  },
  {
    judul: "Behind The Lens",
    tahun: "2025",
    deskripsi: "Dokumentasi singkat proses di balik pemotretan: dari persiapan hingga hasil akhir.",
    thumbnail: "assets/images/behind-lens.jpg",
    link: ""
  }
];

/* ---------- 4. TUGAS KULIAH (muncul di halaman WORKS, bagian bawah) ----------
   judul      : nama tugas / proyek
   mataKuliah : nama mata kuliah
   tahun      : tahun pengerjaan
   deskripsi  : penjelasan singkat tugas
   gambar     : cover image di assets/images/
   dokumen    : link file PDF di assets/documents/ (contoh: "assets/documents/laporan.pdf")
                Kosongkan jika tidak ada.
------------------------------------------------------------------- */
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