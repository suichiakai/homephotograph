/* ============================================================
   MESIN WEBSITE — GALIH. Portfolio
   ============================================================ */

/* ---------- 1. TEMA TERANG / GELAP ---------- */
const themeToggle = document.getElementById("themeToggle");

function setTheme(theme) {
  document.body.dataset.theme = theme;
  themeToggle.textContent = theme === "light" ? "🌙 Tema" : "☀️ Tema";
  try { localStorage.setItem("galih-theme", theme); } catch (e) {}
}

// Muat tema tersimpan saat halaman dibuka
let savedTheme = "light";
try { savedTheme = localStorage.getItem("galih-theme") || "light"; } catch (e) {}
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const baru = document.body.dataset.theme === "light" ? "dark" : "light";
  setTheme(baru);
});

/* ---------- 2. SEMBUNYIKAN / TAMPILKAN SIDEBAR ---------- */
document.getElementById("sidebarTab").addEventListener("click", () => {
  document.body.classList.remove("sidebar-hidden");
});

// Klik dua kali pada logo juga menyembunyikan sidebar
const logo = document.querySelector(".logo");
logo.addEventListener("dblclick", () => {
  document.body.classList.add("sidebar-hidden");
});
logo.addEventListener("click", (e) => {
  if (document.body.classList.contains("sidebar-hidden")) {
    e.preventDefault();
    document.body.classList.remove("sidebar-hidden");
  }
});

/* ---------- 3. SISTEM PINDAH HALAMAN ---------- */
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = link.dataset.page;

    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById("page-" + target).classList.add("active");

    document.querySelectorAll(".sidebar .nav-link").forEach(l => l.classList.remove("active"));
    const menuLink = document.querySelector('.sidebar .nav-link[data-page="' + target + '"]');
    if (menuLink) menuLink.classList.add("active");

    const inner = document.querySelector("#page-" + target + " .page-inner");
    if (inner) inner.scrollTop = 0;

    document.getElementById("sidebar").classList.remove("open");
  });
});

/* ---------- 4. MENU HAMBURGER (HP) ---------- */
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

/* ---------- 5. KARTU KARYA (Works) ---------- */
function buatKartuKarya(p, index) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.style.animationDelay = (index * 0.06) + "s";
  card.innerHTML = `
    <div class="project-thumb">
      <img src="${p.gambar}" alt="${p.judul}" loading="lazy"
           onerror="this.style.display='none'">
      <div class="thumb-label">${p.kategori}</div>
    </div>
    <div class="project-info">
      <div class="project-meta"><span>${p.kategori}</span><span>${p.tahun}</span></div>
      <h3 class="project-title">${p.judul}</h3>
      <p class="project-desc">${p.deskripsi}</p>
      <span class="view-project">View Project →</span>
    </div>`;
  card.addEventListener("click", () => bukaModal(p));
  return card;
}

function renderProjects(list) {
  const grid = document.getElementById("worksGrid");
  grid.innerHTML = "";
  list.forEach((p, i) => grid.appendChild(buatKartuKarya(p, i)));
}

/* ---------- 6. FILTER WORKS ---------- */
document.getElementById("filterBar").addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll("#filterBar .filter-btn").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  const f = e.target.dataset.filter;
  renderProjects(f === "All" ? projects : projects.filter(p => p.kategori === f));
});

/* ---------- 7. MODAL DETAIL PROYEK ---------- */
const modal = document.createElement("div");
modal.className = "modal";
modal.innerHTML = `
  <div class="modal-box">
    <button class="modal-close" aria-label="Tutup">×</button>
    <div class="modal-body"></div>
  </div>`;
document.body.appendChild(modal);

function bukaModal(p) {
  modal.querySelector(".modal-body").innerHTML = `
    <p class="section-label">${p.kategori} · ${p.tahun}</p>
    <h2 class="section-title" style="font-size:34px">${p.judul}</h2>
    <p>${p.deskripsi}</p>
    ${p.link ? `<a class="btn btn-dark" href="${p.link}" target="_blank" style="margin-top:20px">Buka Proyek →</a>` : ""}
  `;
  modal.classList.add("open");
}

function tutupModal() { modal.classList.remove("open"); }

modal.addEventListener("click", (e) => {
  if (e.target === modal || e.target.classList.contains("modal-close")) tutupModal();
});

/* ---------- 8. LIGHTBOX FOTO ---------- */
const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML = `
  <button class="lightbox-close" aria-label="Tutup">×</button>
  <div class="lightbox-content">
    <img class="lightbox-img" src="" alt="">
    <div class="lightbox-info"></div>
  </div>`;
document.body.appendChild(lightbox);

function bukaLightbox(f) {
  const img = lightbox.querySelector(".lightbox-img");
  img.src = f.gambar;
  img.alt = f.judul;
  img.style.display = "block";
  lightbox.querySelector(".lightbox-info").innerHTML = `
    <h3>${f.judul}</h3>
    <p class="lightbox-story">${f.cerita}</p>
    <div class="lightbox-meta">
      <span><strong>Lokasi</strong>${f.lokasi}</span>
      <span><strong>Kamera</strong>${f.kamera}</span>
      <span><strong>Lensa</strong>${f.lensa}</span>
      <span><strong>Setting</strong>${f.iso} · ${f.aperture} · ${f.shutter}</span>
      <span><strong>Kategori</strong>${f.kategori} · ${f.tahun}</span>
    </div>`;
  lightbox.classList.add("open");
}

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox || e.target.classList.contains("lightbox-close")) {
    lightbox.classList.remove("open");
  }
});

/* ---------- 9. GALERI FOTO ---------- */
function renderPhotos(list) {
  const grid = document.getElementById("photoGrid");
  grid.innerHTML = "";
  list.forEach((f) => {
    const item = document.createElement("figure");
    item.className = "photo-item";
    item.innerHTML = `
      <div class="photo-frame">
        <img src="${f.gambar}" alt="${f.judul}" loading="lazy"
             onerror="this.style.display='none'">
        <span class="photo-expand">⤢</span>
      </div>
      <figcaption>
        <span class="photo-title">${f.judul}</span>
        <span class="photo-cat">${f.kategori} · ${f.tahun}</span>
      </figcaption>`;
    item.querySelector(".photo-frame").addEventListener("click", () => bukaLightbox(f));
    grid.appendChild(item);
  });
}

document.getElementById("photoFilterBar").addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll("#photoFilterBar .filter-btn").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  const f = e.target.dataset.photoFilter;
  renderPhotos(f === "All" ? photos : photos.filter(p => p.kategori === f));
});

/* ---------- 10. KARTU VIDEO ---------- */
function renderVideos() {
  const grid = document.getElementById("videoGrid");
  videos.forEach((v) => {
    const card = document.createElement("article");
    card.className = "video-card";
    const tombol = v.link
      ? `<a class="btn btn-dark" href="${v.link}" target="_blank">Watch on YouTube →</a>`
      : `<span class="video-soon">Coming soon</span>`;
    card.innerHTML = `
      <a class="video-thumb" href="${v.link || "#"}" target="_blank" aria-label="Tonton ${v.judul}">
        <img src="${v.thumbnail}" alt="Thumbnail ${v.judul}" loading="lazy"
             onerror="this.style.display='none'">
        <span class="play-badge">▶</span>
      </a>
      <div class="video-info">
        <div class="project-meta"><span>Video Editing</span><span>${v.tahun}</span></div>
        <h3 class="project-title">${v.judul}</h3>
        <p class="project-desc">${v.deskripsi}</p>
        ${tombol}
      </div>`;
    grid.appendChild(card);
  });
}

/* ---------- 11. KARTU AKADEMIK ---------- */
function renderAcademic() {
  const list = document.getElementById("academicList");
  academic.forEach((a) => {
    const card = document.createElement("article");
    card.className = "academic-card";
    const dokumen = a.dokumen
      ? `<a class="btn btn-dark" href="${a.dokumen}" target="_blank">Lihat Dokumen (PDF) →</a>`
      : "";
    card.innerHTML = `
      <div class="academic-thumb">
        <img src="${a.gambar}" alt="${a.judul}" loading="lazy"
             onerror="this.style.display='none'">
      </div>
      <div class="academic-body">
        <div class="project-meta"><span>${a.mataKuliah}</span><span>${a.tahun}</span></div>
        <h3 class="project-title">${a.judul}</h3>
        <p class="project-desc">${a.deskripsi}</p>
        ${dokumen}
      </div>`;
    list.appendChild(card);
  });
}

/* Tutup modal/lightbox dengan Esc */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { tutupModal(); lightbox.classList.remove("open"); }
});

/* ---------- JALANKAN SEMUA ---------- */
renderProjects(projects);
renderPhotos(photos);
renderVideos();
renderAcademic();