/* ============================================================
   MESIN WEBSITE — GALIH. Portfolio
   ============================================================ */

/* ---------- 1. TEMA ---------- */
const themeToggle = document.getElementById("themeToggle");
function setTheme(t) {
  document.body.dataset.theme = t;
  themeToggle.textContent = t === "dark" ? "🌙" : "☀️";
  try { localStorage.setItem("galih-theme", t); } catch (e) {}
}
let saved = "dark";
try { saved = localStorage.getItem("galih-theme") || "dark"; } catch (e) {}
setTheme(saved);
themeToggle.addEventListener("click", () =>
  setTheme(document.body.dataset.theme === "dark" ? "light" : "dark"));

/* ---------- 2. PINDAH HALAMAN ---------- */
function gantiHalaman(target) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page-" + target).classList.add("active");
  document.querySelectorAll(".topnav .nav-link").forEach(l =>
    l.classList.toggle("active", l.dataset.page === target));
  const inner = document.querySelector("#page-" + target + " .page-inner");
  if (inner) inner.scrollTop = 0;
  document.getElementById("topnav").classList.remove("open");
}
document.querySelectorAll(".nav-link").forEach(l =>
  l.addEventListener("click", (e) => { e.preventDefault(); bukaHalaman(l.dataset.page); }));

/* Menu HP */
document.getElementById("menuToggle").addEventListener("click", () =>
  document.getElementById("topnav").classList.toggle("open"));

/* ---------- 3. LIGHTBOX ---------- */
const lightbox = document.getElementById("lightbox");
function bukaLightbox(f) {
  document.getElementById("lightboxImg").src = f.gambar;
  document.getElementById("lightboxImg").alt = f.judul;
  document.getElementById("lightboxInfo").innerHTML = `
    <h3>${f.judul}</h3>
    <p class="lightbox-story">${f.cerita}</p>
    <div class="lightbox-meta">
      <span><strong>Taken</strong>${f.tanggal || f.tahun}</span>
      <span><strong>Lokasi</strong>${f.lokasi}</span>
      <span><strong>Kamera</strong>${f.kamera || "—"}</span>
      <span><strong>Lensa</strong>${f.lensa || "—"}</span>
      <span><strong>Dimensi</strong>${f.ukuran || "—"}</span>
      <span><strong>Setting</strong>${f.iso} · ${f.aperture} · ${f.shutter}</span>
    </div>`;
  lightbox.classList.add("open");
}
document.getElementById("lightboxClose").addEventListener("click", () =>
  lightbox.classList.remove("open"));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.classList.remove("open");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lightbox.classList.remove("open");
});

/* ---------- 4. GALLERY ---------- */
const FOTO_PER_HALAMAN = 9;
let daftarFoto = [], halamanFoto = 0;
const pager = document.createElement("div");
pager.className = "pager";
document.getElementById("photoGrid").after(pager);

function renderPhotos(list) {
  daftarFoto = list;
  tampilkanHalaman(0, "");
}

function tampilkanHalaman(nomor, arah) {
  halamanFoto = nomor;
  const grid = document.getElementById("photoGrid");
  grid.innerHTML = "";
  const isi = daftarFoto.slice(nomor * FOTO_PER_HALAMAN, (nomor + 1) * FOTO_PER_HALAMAN);
  isi.forEach((f) => {
    const item = document.createElement("figure");
    item.className = "gallery-item";
    item.innerHTML = `
      <img src="${f.gambar}" alt="${f.judul}" loading="lazy"
           onerror="this.style.display='none'">
      <figcaption><span>${f.judul}</span><span class="photo-cat">${f.kategori}</span></figcaption>`;
    item.addEventListener("click", () => bukaLightbox(f));
    grid.appendChild(item);
  });

  // Kotak kosong agar tab "All" selalu berisi 9 tempat
  if (daftarFoto.length === photos.length) {
    for (let i = isi.length; i < FOTO_PER_HALAMAN; i++) {
      grid.insertAdjacentHTML("beforeend", '<div class="gallery-kosong">Segera hadir</div>');
    }
  }

  // Animasi geser
  grid.classList.remove("geser-kiri", "geser-kanan");
  void grid.offsetWidth; // memulai ulang animasi
  if (arah) grid.classList.add(arah);

  // Tombol halaman (muncul jika foto lebih dari 10)
  const total = Math.ceil(daftarFoto.length / FOTO_PER_HALAMAN);
  pager.innerHTML = "";
  if (total < 2) return;
  const tombol = (teks, tujuan) => {
    const b = document.createElement("button");
    b.className = "filter-btn";
    b.textContent = teks;
    b.disabled = tujuan < 0 || tujuan >= total;
    b.onclick = () => tampilkanHalaman(tujuan, tujuan > nomor ? "geser-kiri" : "geser-kanan");
    pager.appendChild(b);
  };
  tombol("←", nomor - 1);
  pager.append(`${nomor + 1} / ${total}`);
  tombol("→", nomor + 1);
}
document.getElementById("photoFilterBar").addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll("#photoFilterBar .filter-btn").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  const f = e.target.dataset.photoFilter;
  renderPhotos(f === "All" ? photos : photos.filter(p => p.kategori === f));
});

/* ---------- 5. PROJECTS ---------- */
function renderProjects(list) {
  const grid = document.getElementById("worksGrid");
  grid.innerHTML = "";
  list.forEach((p) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML = `
      <div class="project-thumb">
        <img src="${p.gambar}" alt="${p.judul}" loading="lazy"
             onerror="this.style.display='none'">
      </div>
      <div class="project-info">
        <h3>${p.judul}</h3>
        <p class="project-desc">${p.deskripsi}</p>
        <span class="view-project">View Project →</span>
      </div>`;
    card.addEventListener("click", () => {
      if (p.link) window.open(p.link, "_blank");
    });
    grid.appendChild(card);
  });
}
document.getElementById("filterBar").addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll("#filterBar .filter-btn").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  const f = e.target.dataset.filter;
  renderProjects(f === "All" ? projects : projects.filter(p => p.kategori === f));
});

/* ---------- 6. ACADEMIC ---------- */
function renderAcademic() {
  const list = document.getElementById("academicList");
  academic.forEach((a) => {
    const card = document.createElement("article");
    card.className = "academic-card";
    const dok = a.dokumen
      ? `<a class="btn btn-grad" href="${a.dokumen}" target="_blank">Dokumen →</a>` : "";
    card.innerHTML = `
      <div class="academic-thumb">
        <img src="${a.gambar}" alt="${a.judul}" loading="lazy"
             onerror="this.style.display='none'">
      </div>
      <div class="academic-body">
        <p class="project-meta"><span>${a.mataKuliah}</span><span>${a.tahun}</span></p>
        <h3>${a.judul}</h3>
        <p class="project-desc">${a.deskripsi}</p>
        ${dok}
      </div>`;
    list.appendChild(card);
  });
}

/* ---------- 7. VIDEOS ---------- */
function renderVideos() {
  const grid = document.getElementById("videoGrid");
  const player = document.getElementById("videoPlayer");
  videos.forEach((v, i) => {
    const item = document.createElement("button");
    item.className = "video-item" + (i === 0 ? " active" : "");
    item.innerHTML = `
      <img src="${v.thumbnail}" alt="" loading="lazy" onerror="this.style.display='none'">
      <div>
        <h4>${v.judul}</h4>
        <p>${v.deskripsi}</p>
        <span class="video-dur">${v.durasi}</span>
      </div>`;
    item.addEventListener("click", () => {
      document.querySelectorAll(".video-item").forEach(x => x.classList.remove("active"));
      item.classList.add("active");
      player.innerHTML = v.link
        ? `<iframe src="${v.link.replace("youtu.be/", "youtube.com/embed/")}"
             title="${v.judul}" allowfullscreen loading="lazy"></iframe>
           <div class="video-caption"><h4>${v.judul}</h4><p>${v.deskripsi}</p></div>`
        : `<p class="video-hint">Video "${v.judul}" belum punya link. Tambahkan di projects.js!</p>`;
    });
    grid.appendChild(item);
    if (i === 0 && v.link) {
      player.innerHTML = `<iframe src="${v.link.replace("youtu.be/", "youtube.com/embed/")}"
        title="${v.judul}" allowfullscreen loading="lazy"></iframe>
        <div class="video-caption"><h4>${v.judul}</h4><p>${v.deskripsi}</p></div>`;
    }
  });
}

/* ---------- 8. JOURNAL ---------- */
function renderJournal() {
  const grid = document.getElementById("journalGrid");
  posts.forEach((b) => {
    const card = document.createElement("article");
    card.className = "journal-card";
    card.innerHTML = `
      <img src="${b.gambar}" alt="" loading="lazy" onerror="this.style.display='none'">
      <div class="journal-body">
        <h3>${b.judul}</h3>
        <p class="journal-dates">${b.tanggal} · ${b.baca}</p>
        <p class="project-desc">${b.kutipan}</p>
        <span class="view-project">Read More →</span>
      </div>`;
    grid.appendChild(card);
  });
}

/* ---------- 9. BADGE HOME (foto unggulan) ---------- */
function renderBadge() {
  const unggulan = photos.find(p => p.unggulan) || photos[0];
  if (!unggulan) return;
  document.getElementById("heroBadgeName").textContent =
    unggulan.judul + " · " + unggulan.kategori;
  const badge = document.getElementById("heroBadge");
  badge.style.cursor = "pointer";
  badge.addEventListener("click", () => { bukaHalaman("gallery"); });
}

/* ---------- 10. FORM KONTAK (tampilan dulu, tanpa server) ---------- */
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("formNote").textContent =
    "✓ Pesan tersimpan secara lokal (demo). Nanti kita sambungkan ke Formspree/email.";
  e.target.reset();
});

/* ---------- JALANKAN SEMUA ---------- */
renderPhotos(photos);
renderProjects(projects);
renderAcademic();
renderVideos();
renderJournal();
renderBadge();
/* ---------- Tirai layar penuh ---------- */
let jedaTirai;
function bukaHalaman(target) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return gantiHalaman(target);
  let tirai = document.querySelector(".tirai");
  if (!tirai) {
    tirai = document.createElement("div");
    tirai.className = "tirai";
    document.body.appendChild(tirai);
  }
  clearTimeout(jedaTirai);
  tirai.classList.remove("jalan");
  void tirai.offsetWidth; // memulai ulang animasi
  tirai.classList.add("jalan");
  jedaTirai = setTimeout(() => gantiHalaman(target), 600); // ganti saat layar tertutup
}

/* ---------- Bulan yang sudah ada berputar menjadi matahari ---------- */
let jedaLangit;
document.addEventListener("click", (e) => {
  const tombol = e.target.closest("#themeToggle");
  if (!tombol || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const langit = document.querySelector(".hero-visual");
  const lama = getComputedStyle(langit);
  const orb = lama.getPropertyValue("--orb");
  const cahaya = lama.getPropertyValue("--orb-glow");

  // Tahan wujud lama sampai benda langit berada di bawah layar
  clearTimeout(jedaLangit);
  langit.style.setProperty("--orb", orb);
  langit.style.setProperty("--orb-glow", cahaya);
  jedaLangit = setTimeout(() => {
    langit.style.removeProperty("--orb");
    langit.style.removeProperty("--orb-glow");
  }, 800);

  const opsi = { duration: 1600, easing: "cubic-bezier(.45,0,.55,1)" };
  const putaran = [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }];
  langit.animate(putaran, { ...opsi, pseudoElement: "::before" });
  tombol.animate(putaran, opsi);
}, true); // true: berjalan sebelum tema diganti
