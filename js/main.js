/* =========================================================
   PORTOFOLIO — Script utama
   Berisi: konfigurasi profil, data CV, navigasi,
   dan generator PDF ATS-friendly (jsPDF + fallback cetak)
========================================================= */

/* =========================================================
   1. KONFIGURASI PROFIL
   → Ganti nilai di bawah ini dengan data Anda.
   Nilai di sini otomatis dipakai di website DAN di PDF CV.
========================================================= */
const PROFILE = {
  name: "Muhammad Iqbal",
  title: "Programmer & IT Professional",
  email: "muhammad.iqbal998363@gmail.com",
  phone: "+62 831-2885-1226",
  location: "Kudus, Jawa Tengah, Indonesia",
  linkedin: "https://www.linkedin.com/in/mrcahjos/",
  github: "https://github.com/MRcahjos",
};

/* =========================================================
   2. DATA CV (dipakai untuk PDF download & versi cetak)
   Format ringkas satu kolom — ATS-friendly.
========================================================= */
const RESUME = {
  summary:
    "Programmer PHP dan Laravel dengan pengalaman mengembangkan Sistem Informasi Manajemen Rumah Sakit " +
    "(SIMRS) serta mengintegrasikannya dengan Satu Sehat dan E-Klaim. Aplikasi bridging E-Klaim yang " +
    "dikembangkan berhasil lolos Onboarding E-Klaim Kementerian Kesehatan RI. Terbiasa menangani analisis " +
    "kebutuhan, pengembangan fitur, pengujian, dokumentasi, dan troubleshooting, dengan latar belakang IT Support.",

  experience: [
    {
      role: "Programmer",
      company: "Rumah Sakit 'Aisyiyah Kudus",
      period: "Mei 2025 - Sekarang",
      bullets: [
        "Mengembangkan dan memelihara 7+ modul SIMRS: Laboratorium, Radiologi, Fisioterapi, Hemodialisis, " +
          "Instalasi Bedah Sentral (IBS), Instalasi Gawat Darurat (IGD), Kasir, dan modul penunjang lainnya.",
        "Terlibat mulai dari analisis kebutuhan pengguna, perancangan alur sistem, pengembangan fitur, " +
          "integrasi database, pengujian, troubleshooting, hingga implementasi sistem.",
        "Membangun bridging SIMRS dengan platform eksternal: Satu Sehat (Kementerian Kesehatan RI) dan E-Klaim BPJS.",
      ],
    },
    {
      role: "IT Support",
      company: "PT Sembilan Matahari Sakti",
      period: "Juli 2024 - Oktober 2024 (kontrak 4 bulan)",
      bullets: [
        "Melakukan pengecekan dan monitoring jaringan secara rutin serta menangani permasalahan teknis pengguna.",
        "Troubleshooting dan perbaikan perangkat komputer/laptop, printer, dan pengecekan perangkat keras.",
        "Instalasi, konfigurasi, dan troubleshooting software.",
        "Inventarisasi dan dokumentasi seluruh aset IT serta pembuatan log harian aktivitas IT Support.",
      ],
    },
  ],

  education: [
    {
      degree: "S1 Teknik Informatika",
      school: "Universitas Muria Kudus",
      detail: "Lulus 2023 | IPK 3,78",
    },
  ],

  projects: [
    {
      name: "Integrasi Satu Sehat - Kementerian Kesehatan RI",
      meta: "Bridging SIMRS dengan platform Satu Sehat (modul Laboratorium dan Radiologi)",
      bullets: [
        "Implementasi komunikasi API dan mapping data internal SIMRS ke format yang dibutuhkan Satu Sehat.",
        "Implementasi resource berbasis FHIR serta pengelolaan identifier dan referensi antar-resource.",
        "Pengiriman data pasien, encounter, order pemeriksaan, dan hasil pemeriksaan pelayanan.",
        "Handling response dan error API, logging proses integrasi, serta troubleshooting error validasi server Satu Sehat.",
        "Penyesuaian implementasi dengan ketentuan dan spesifikasi integrasi yang berlaku.",
      ],
    },
    {
      name: "Smart Claim - Bridging E-Klaim BPJS",
      meta: "Aplikasi bridging SIMRS dengan sistem E-Klaim untuk klaim pasien BPJS",
      bullets: [
        "Pengembangan aplikasi bridging SIMRS dengan E-Klaim, termasuk pengolahan dan transformasi data pasien serta pelayanan.",
        "Integrasi dan pengiriman data klaim ke sistem E-Klaim beserta pengolahan response.",
        "Implementasi validasi data sebelum proses klaim, dokumentasi, dan logging proses integrasi.",
        "Berhasil lolos satu kali proses Onboarding E-Klaim dari Kementerian Kesehatan Republik Indonesia.",
      ],
    },
    {
      name: "Konsultan Teknis Bridging E-Klaim - Software House SIMRS",
      meta: "Konsultan bridging E-Klaim untuk SIMRS software house dan rumah sakit mitra",
      bullets: [
        "Analisis kebutuhan integrasi SIMRS dengan E-Klaim serta pemberian arahan teknis implementasi.",
        "Pengembangan dan troubleshooting proses bridging serta analisis error yang muncul.",
        "Memastikan format dan data yang dikirim sesuai ketentuan E-Klaim dan memenuhi persyaratan teknis.",
        "Membantu proses persiapan sistem untuk mengikuti proses Onboarding E-Klaim.",
      ],
    },
    {
      name: "MyKasir - Aplikasi Kasir Toko (Proyek Pribadi)",
      meta: "Laravel, PostgreSQL | https://github.com/MRcahjos/MyKasir",
      bullets: [
        "Aplikasi kasir dengan modul pembelian, stok, piutang, pengeluaran, dan laporan laba.",
        "REST API dengan autentikasi token Laravel Sanctum, dokumentasi endpoint, dan pengujian otomatis.",
      ],
    },
  ],

  skills: {
    Teknologi: [
      "PHP",
      "Laravel",
      "SQL Server",
      "PostgreSQL",
      "REST API",
      "FHIR",
    ],
    "Software Development": [
      "Web Application Development",
      "Backend Development",
      "Database Management",
      "System Analysis",
      "System Integration",
      "System Testing",
      "Technical Documentation",
    ],
    "Healthcare IT": [
      "SIMRS Development",
      "Satu Sehat Integration",
      "E-Klaim Integration",
      "BPJS Claim System",
      "Laboratory Information System",
      "Radiology Information System",
    ],
    "IT Support": [
      "Hardware Troubleshooting",
      "Software Troubleshooting",
      "Network Troubleshooting",
      "Printer Troubleshooting",
      "IT Asset Management",
      "User Technical Support",
    ],
  },
};

/* =========================================================
   3. ISI DATA PROFIL KE HALAMAN
========================================================= */
function fillProfile() {
  document.querySelectorAll("[data-profile]").forEach((el) => {
    const key = el.getAttribute("data-profile");
    // tautan ditampilkan ringkas, tanpa https://www. dan garis miring akhir
    if (PROFILE[key])
      el.textContent = PROFILE[key]
        .replace(/^https?:\/\/(www\.)?/, "")
        .replace(/\/$/, "");
  });

  document.querySelectorAll("[data-profile-href]").forEach((el) => {
    const key = el.getAttribute("data-profile-href");
    const clean = (v) => String(v).replace(/^https?:\/\//, "");
    const map = {
      email: `mailto:${PROFILE.email}`,
      phone: `tel:${PROFILE.phone.replace(/[^+\d]/g, "")}`,
      linkedin: `https://${clean(PROFILE.linkedin)}`,
      github: `https://${clean(PROFILE.github)}`,
    };
    if (map[key]) el.href = map[key];
  });

  document.title = `${PROFILE.name} — ${PROFILE.title}`;
}

/* =========================================================
   4. NAVBAR: menu mobile, link aktif
========================================================= */
function initNavbar() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  const setMenu = (open) => {
    navLinks.classList.toggle("open", open);
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute(
      "aria-label",
      open ? "Tutup menu navigasi" : "Buka menu navigasi",
    );
  };

  hamburger.addEventListener("click", () =>
    setMenu(!navLinks.classList.contains("open")),
  );
  navLinks
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      setMenu(false);
      hamburger.focus();
    }
  });

  // sorot link nav sesuai section yang terlihat
  const sections = document.querySelectorAll(
    "section[id], header[id], footer[id]",
  );
  const navObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        document
          .querySelectorAll(".nav-links a")
          .forEach((a) =>
            a.classList.toggle(
              "active",
              a.getAttribute("href") === `#${entry.target.id}`,
            ),
          );
      });
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  sections.forEach((s) => navObs.observe(s));
}

/* =========================================================
   5. GENERATOR PDF ATS-FRIENDLY (jsPDF)
   - Teks asli (bukan gambar) → bisa dibaca ATS
   - Satu kolom, font standar Helvetica, tanpa tabel/gambar
   - Heading section standar: Ringkasan, Pengalaman, Keahlian, dll.
========================================================= */
function buildPdfDoc() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

  const PAGE_W = 210,
    PAGE_H = 297;
  const M = 16; // margin (mm)
  const MAX_W = PAGE_W - M * 2; // lebar konten
  let y = M;

  const FONT = "helvetica";
  const COLOR_TEXT = [35, 40, 48];
  const COLOR_MUTED = [95, 103, 116];

  // tinggi baris (ukuran font pt → mm, dikali faktor leading)
  const lineH = (size) => size * 0.352778 * 1.32;

  function ensureSpace(needed) {
    if (y + needed > PAGE_H - M) {
      doc.addPage();
      y = M;
    }
  }

  function writeText(str, opts = {}) {
    const {
      size = 10,
      style = "normal",
      color = COLOR_TEXT,
      x = M,
      width = MAX_W,
      gapAfter = 0,
    } = opts;
    doc.setFont(FONT, style);
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
    const h = lineH(size);
    const lines = doc.splitTextToSize(str, width);
    lines.forEach((line) => {
      ensureSpace(h);
      doc.text(line, x, y);
      y += h;
    });
    y += gapAfter;
  }

  function sectionHeading(title) {
    ensureSpace(32); // judul selalu sehalaman dengan isi pertamanya
    y += 4.5;
    doc.setFont(FONT, "bold");
    doc.setFontSize(11);
    doc.setTextColor(...COLOR_TEXT);
    doc.text(title.toUpperCase(), M, y);
    y += 2.2;
    doc.setDrawColor(175, 185, 200);
    doc.setLineWidth(0.4);
    doc.line(M, y, PAGE_W - M, y);
    y += 5.2;
  }

  function entryHeading(title, subtitle) {
    ensureSpace(14);
    writeText(title, { size: 10.5, style: "bold", gapAfter: 0.3 });
    if (subtitle) {
      writeText(subtitle, {
        size: 9.5,
        style: "italic",
        color: COLOR_MUTED,
        gapAfter: 1.4,
      });
    } else {
      y += 1.2;
    }
  }

  function bullet(str) {
    const size = 10;
    doc.setFont(FONT, "normal");
    doc.setFontSize(size);
    doc.setTextColor(...COLOR_TEXT);
    const h = lineH(size);
    const BX = M + 3; // posisi bullet
    const TX = M + 7.5; // posisi teks (hanging indent)
    const lines = doc.splitTextToSize(str, MAX_W - (TX - M));
    ensureSpace(h * lines.length); // satu poin tidak terpotong antar halaman
    lines.forEach((line, i) => {
      ensureSpace(h);
      if (i === 0) doc.text("\u2022", BX, y);
      doc.text(line, TX, y);
      y += h;
    });
    y += 0.7;
  }

  /* ----- Header CV ----- */
  writeText(PROFILE.name.toUpperCase(), { size: 17, style: "bold", gapAfter: 0.6 });
  writeText(PROFILE.title.toUpperCase(), {
    size: 10.5,
    style: "bold",
    color: [25, 70, 125],
    gapAfter: 1.4,
  });

  const contactLine = [PROFILE.email, PROFILE.phone, PROFILE.location]
    .filter(Boolean)
    .join("  |  ");
  writeText(contactLine, { size: 9.5, color: COLOR_MUTED, gapAfter: 0.3 });

  const linkLine = [PROFILE.linkedin, PROFILE.github]
    .filter(Boolean)
    .join("  |  ");
  if (linkLine)
    writeText(linkLine, { size: 9.5, color: COLOR_MUTED, gapAfter: 1 });

  /* ----- Ringkasan Profesional ----- */
  sectionHeading("Ringkasan Profesional");
  writeText(RESUME.summary, { gapAfter: 1 });

  /* ----- Keahlian ----- */
  sectionHeading("Keahlian");
  Object.entries(RESUME.skills).forEach(([category, items]) => {
    writeText(`${category}:`, { size: 10, style: "bold", gapAfter: 0.2 });
    writeText(`${items.join(", ")}.`, { gapAfter: 1.4 });
  });

  /* ----- Pengalaman Profesional ----- */
  sectionHeading("Pengalaman Profesional");
  RESUME.experience.forEach((e) => {
    entryHeading(`${e.role} — ${e.company}`, e.period);
    e.bullets.forEach(bullet);
    y += 1.5;
  });

  /* ----- Pendidikan ----- */
  sectionHeading("Pendidikan");
  RESUME.education.forEach((e) =>
    entryHeading(`${e.degree} — ${e.school}`, e.detail),
  );

  /* ----- Proyek & Integrasi Utama ----- */
  sectionHeading("Proyek & Integrasi Utama");
  RESUME.projects.forEach((p) => {
    entryHeading(p.name, p.meta);
    p.bullets.forEach(bullet);
    y += 1.5;
  });

  return doc;
}

/* =========================================================
   6. VERSI CETAK (fallback offline: Ctrl+P → Save as PDF)
========================================================= */
function buildPrintResume() {
  const host = document.getElementById("print-resume");
  if (!host || host.dataset.built === "1") return;

  const contact = [PROFILE.email, PROFILE.phone, PROFILE.location]
    .filter(Boolean)
    .join(" | ");
  const links = [PROFILE.linkedin, PROFILE.github].filter(Boolean).join(" | ");

  const expHtml = RESUME.experience
    .map(
      (e) => `
    <h3>${e.role} — ${e.company}</h3>
    <p class="pr-sub">${e.period}</p>
    <ul>${e.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
  `,
    )
    .join("");

  const eduHtml = RESUME.education
    .map(
      (e) => `
    <h3>${e.degree} — ${e.school}</h3>
    <p class="pr-sub">${e.detail}</p>
  `,
    )
    .join("");

  const projHtml = RESUME.projects
    .map(
      (p) => `
    <h3>${p.name}</h3>
    <p class="pr-sub">${p.meta}</p>
    <ul>${p.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
  `,
    )
    .join("");

  const skillsHtml = Object.entries(RESUME.skills)
    .map(
      ([cat, items]) => `<p><strong>${cat}:</strong> ${items.join(", ")}.</p>`,
    )
    .join("");

  host.innerHTML = `
    <h1>${PROFILE.name.toUpperCase()}</h1>
    <p class="pr-role">${PROFILE.title}</p>
    <p class="pr-contact">${contact}</p>
    ${links ? `<p class="pr-contact">${links}</p>` : ""}
    <h2>Ringkasan Profesional</h2>
    <p>${RESUME.summary}</p>
    <h2>Keahlian</h2>
    ${skillsHtml}
    <h2>Pengalaman Profesional</h2>
    ${expHtml}
    <h2>Pendidikan</h2>
    ${eduHtml}
    <h2>Proyek &amp; Integrasi Utama</h2>
    ${projHtml}
  `;
  host.dataset.built = "1";
}

function printCV() {
  buildPrintResume();
  window.print();
}

/* =========================================================
   7. DOWNLOAD CV — jsPDF jika tersedia, fallback cetak
========================================================= */
function downloadCV() {
  if (window.jspdf && window.jspdf.jsPDF) {
    try {
      const doc = buildPdfDoc();
      const safeName =
        PROFILE.name.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "") ||
        "Portofolio";
      doc.save(`CV-${safeName}.pdf`);
      return;
    } catch (err) {
      console.error("Gagal membuat PDF, beralih ke mode cetak:", err);
    }
  }
  // Fallback offline: dialog cetak → tujuan "Save as PDF"
  printCV();
}

/* =========================================================
   8. INISIALISASI
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  fillProfile();
  initNavbar();

  // Ctrl+P langsung mencetak versi CV, bukan halaman kosong
  window.addEventListener("beforeprint", buildPrintResume);

  document
    .querySelectorAll("[data-cv-download]")
    .forEach((btn) => btn.addEventListener("click", downloadCV));
  document
    .querySelectorAll("[data-cv-print]")
    .forEach((btn) => btn.addEventListener("click", printCV));

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
