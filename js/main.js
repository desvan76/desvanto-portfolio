"use strict";
// =====================================================
// main.ts – Portfolio Desvanto
// =====================================================
var _a, _b;
// -----------------------------------------------------
// 1. PENGATURAN
// -----------------------------------------------------
const NOMOR_WHATSAPP = "6285179987967";
// Teks Peran Hero
const DAFTAR_PERAN = ["Web Developer", "Frontend Developer", "TypeScript Enthusiast"];
// -----------------------------------------------------
// 3. DATA PROYEK
// -----------------------------------------------------
const projects = [
    {
        title: "Artist Music Explorer",
        description: "A music discovery website to explore artists, browse discographies, discover trending.",
        category: "Fullstack",
        image: "/assets/music.png",
        preview: "https://artist-music-explorer.vercel.app",
        tags: ["React", "Tailwind CSS", "API"],
        link: "https://github.com/desvan76/artist-music-explorer",
    },
    {
        title: "Valorant Introduction",
        description: "A website introducing Valorant, featuring game information, agents, weapons, maps, and mores.",
        category: "Fullstack",
        image: "/assets/valorant.png",
        preview: "https://valorant-introduction.vercel.app/",
        tags: ["HTML5", "CSS3", "JavaScript", "TypeScript"],
        link: "https://github.com/desvan76/valorant-introduction.git",
    },
    {
        title: "Expense & Budget Visualizer",
        description: "An expense and budget tracking app to record transactions, manage budgets, and visualize spending habits.",
        category: "Fullstack",
        image: "/assets/expense.png",
        preview: "https://expense-budget-visualizer.vercel.app/",
        tags: ["HTML5", "CSS3", "JavaScript"],
        link: "https://github.com/desvan76/CodingCamp-6July26-Desvanto.git",
    },
];
// -----------------------------------------------------
// 4. DATA SKILL
// -----------------------------------------------------
const devicon = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
const skillGroups = [
    {
        title: "Frontend",
        emoji: "🎨",
        skills: [
            { name: "HTML5", icon: devicon + "html5/html5-original.svg" },
            { name: "CSS3", icon: devicon + "css3/css3-original.svg" },
            { name: "JavaScript", icon: devicon + "javascript/javascript-original.svg" },
            { name: "TypeScript", icon: devicon + "typescript/typescript-original.svg" },
            { name: "React", icon: devicon + "react/react-original.svg" },
            { name: "Bootstrap", icon: devicon + "bootstrap/bootstrap-original.svg" },
            { name: "Tailwind CSS", icon: devicon + "tailwindcss/tailwindcss-original.svg" },
            { name: "Dart", icon: devicon + "dart/dart-original.svg" },
            { name: "Flutter", icon: devicon + "flutter/flutter-original.svg" },
        ],
    },
    {
        title: "Backend",
        emoji: "⚙️",
        skills: [
            { name: "Node.js", icon: devicon + "nodejs/nodejs-original.svg" },
            { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql" },
            { name: "PostgreSQL", icon: devicon + "postgresql/postgresql-original.svg" },
            { name: "PHP", icon: devicon + "php/php-original.svg" },
            { name: "Laravel", icon: devicon + "laravel/laravel-original.svg" },
        ],
    },
    {
        title: "Tools",
        emoji: "🧰",
        skills: [
            { name: "Git", icon: devicon + "git/git-original.svg" },
            { name: "GitHub", icon: devicon + "github/github-original.svg" },
            { name: "XAMPP", icon: "https://cdn.simpleicons.org/xampp" },
            { name: "VS Code", icon: devicon + "vscode/vscode-original.svg" },
        ],
    },
];
// -----------------------------------------------------
// 5. TAMPILKAN PROYEK (zig-zag)
// -----------------------------------------------------
function tampilkanProyek(kategori) {
    const wadah = document.getElementById("project-list");
    // Kalau kategori "Semua", tampilkan semua. Kalau tidak, saring.
    let daftar = projects;
    if (kategori !== "Semua") {
        daftar = projects.filter((p) => p.category === kategori);
    }
    let html = "";
    daftar.forEach((project, index) => {
        // 01, 02, 03
        const nomor = String(index + 1).padStart(2, "0");
        // Baris genap: gambar di kanan (order-lg-2)
        const posisiGambar = index % 2 === 1 ? "order-lg-2" : "";
        let tagHtml = "";
        project.tags.forEach((tag) => {
            tagHtml += `<span class="tag mono">${tag}</span>`;
        });
        let gambar;
        if (project.image) {
            gambar = `<img src="${project.image}" alt="${project.title}" class="w-100 h-100 object-fit-cover">`;
        }
        else {
            gambar = `<i class="bi ${project.icon}"></i>`;
        }
        html += `
      <div class="row align-items-center g-4 project-row">
        <div class="col-lg-6 ${posisiGambar}">
          <a href="${project.preview || project.link}" target="_blank" rel="noopener noreferrer">
            <div class="project-thumb" style="background: linear-gradient(135deg, ${project.color}, #0b1120);">
              ${gambar}
            </div>
          </a>
        </div>
        <div class="col-lg-6">
          <div class="project-number mono">${nomor}</div>
          <span class="project-category mono">${project.category}</span>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
          <div class="mb-3">${tagHtml}</div>
          <a href="${project.link}" target="_blank" class="btn btn-ghost btn-sm">
            View Code <i class="bi bi-arrow-up-right ms-1"></i>
          </a>
        </div>
      </div>
    `;
    });
    wadah.innerHTML = html;
}
// -----------------------------------------------------
// 6. TOMBOL FILTER
// -----------------------------------------------------
function tampilkanFilter() {
    const wadah = document.getElementById("filter-list");
    // Ambil kategori unik dari data proyek
    const kategoriList = ["Semua"];
    projects.forEach((p) => {
        if (!kategoriList.includes(p.category)) {
            kategoriList.push(p.category);
        }
    });
    // Tombol untuk setiap kategori
    kategoriList.forEach((kategori, index) => {
        const tombol = document.createElement("button");
        tombol.className = "filter-btn mono";
        tombol.textContent = kategori;
        if (index === 0)
            tombol.classList.add("active");
        tombol.addEventListener("click", () => {
            // Pindahkan class "active" ke tombol yang diklik
            document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
            tombol.classList.add("active");
            tampilkanProyek(kategori);
        });
        wadah.appendChild(tombol);
    });
}
// -----------------------------------------------------
// 7. TAMPILKAN SKILL
// -----------------------------------------------------
function tampilkanSkill() {
    const wadah = document.getElementById("skill-list");
    let html = "";
    for (const group of skillGroups) {
        let pillHtml = "";
        for (const skill of group.skills) {
            pillHtml += `
        <span class="skill-pill">
          <img src="${skill.icon}" alt="${skill.name}">
          ${skill.name}
        </span>
      `;
        }
        html += `
      <div class="col-lg-4">
        <div class="skill-group">
          <h3>${group.emoji} ${group.title}</h3>
          ${pillHtml}
        </div>
      </div>
    `;
    }
    wadah.innerHTML = html;
}
// -----------------------------------------------------
// 8. ANGKA STATISTIK
// -----------------------------------------------------
function tampilkanStatistik() {
    // Total skill dari semua kelompok
    let totalSkill = 0;
    skillGroups.forEach((g) => {
        totalSkill += g.skills.length;
    });
    document.getElementById("stat-projects").textContent = projects.length + "+";
    document.getElementById("stat-skills").textContent = totalSkill + "+";
}
// -----------------------------------------------------
// 9. TEKS PERAN BERGANTI-GANTI
// -----------------------------------------------------
let indexPeran = 0;
function gantiPeran() {
    indexPeran = indexPeran + 1;
    if (indexPeran >= DAFTAR_PERAN.length) {
        indexPeran = 0; // kembali ke awal
    }
    document.getElementById("role-text").textContent = DAFTAR_PERAN[indexPeran];
}
// -----------------------------------------------------
// 10. TEMA GELAP / TERANG (Local Storage)
// -----------------------------------------------------
const KUNCI_TEMA = "desvanto-theme";
function pakaiTema(tema) {
    document.documentElement.setAttribute("data-theme", tema);
    // Ganti ikon tema
    const ikon = tema === "dark" ? "bi-sun" : "bi-moon";
    document.querySelectorAll("#theme-toggle i, #theme-toggle-desktop i").forEach((i) => {
        i.className = "bi " + ikon;
    });
}
function gantiTema() {
    const temaSekarang = document.documentElement.getAttribute("data-theme");
    const temaBaru = temaSekarang === "dark" ? "light" : "dark";
    pakaiTema(temaBaru);
    localStorage.setItem(KUNCI_TEMA, temaBaru); // simpan pilihan
}
function muatTema() {
    const temaTersimpan = localStorage.getItem(KUNCI_TEMA);
    pakaiTema(temaTersimpan !== null && temaTersimpan !== void 0 ? temaTersimpan : "dark"); // kalau belum ada, pakai "dark"
}
(_a = document.getElementById("theme-toggle")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", gantiTema);
(_b = document.getElementById("theme-toggle-desktop")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", gantiTema);
// -----------------------------------------------------
// 11. DRAFT FORM (Local Storage)
// -----------------------------------------------------
const KUNCI_DRAFT = "desvanto-draft";
const inputNama = document.getElementById("name");
const inputEmail = document.getElementById("email");
const inputSubjek = document.getElementById("subject");
const inputPesan = document.getElementById("message");
const infoDraft = document.getElementById("draft-info");
function ambilIsiForm() {
    return {
        name: inputNama.value.trim(),
        email: inputEmail.value.trim(),
        subject: inputSubjek.value.trim(),
        message: inputPesan.value.trim(),
    };
}
function simpanDraft() {
    localStorage.setItem(KUNCI_DRAFT, JSON.stringify(ambilIsiForm()));
    infoDraft.textContent = "✓ draft tersimpan otomatis";
}
function muatDraft() {
    const teks = localStorage.getItem(KUNCI_DRAFT);
    if (teks === null)
        return;
    const data = JSON.parse(teks);
    inputNama.value = data.name;
    inputEmail.value = data.email;
    inputSubjek.value = data.subject;
    inputPesan.value = data.message;
    infoDraft.textContent = "✓ draft sebelumnya dimuat";
}
function hapusDraft() {
    localStorage.removeItem(KUNCI_DRAFT);
    infoDraft.textContent = "";
}
// -----------------------------------------------------
// 12. VALIDASI & KIRIM KE WHATSAPP
// -----------------------------------------------------
function validasi(data) {
    if (data.name === "")
        return "Nama wajib diisi.";
    if (data.email === "")
        return "Email wajib diisi.";
    if (!data.email.includes("@") || !data.email.includes("."))
        return "Format email tidak valid.";
    if (data.subject === "")
        return "Subjek wajib diisi.";
    if (data.message.length < 10)
        return "Pesan minimal 10 karakter.";
    return "";
}
function tampilkanAlert(pesan, jenis) {
    const alertBox = document.getElementById("form-alert");
    alertBox.innerHTML = `<div class="alert alert-${jenis} mb-0">${pesan}</div>`;
}
function kirimKeWhatsApp(data) {
    const teks = `Halo Desvanto, saya *${data.name}*\n` +
        `Email: ${data.email}\n` +
        `Subjek: ${data.subject}\n\n` +
        `${data.message}`;
    const url = `https://wa.me/${NOMOR_WHATSAPP}?text=${encodeURIComponent(teks)}`;
    window.open(url, "_blank");
}
const form = document.getElementById("contact-form");
form.addEventListener("input", simpanDraft);
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = ambilIsiForm();
    const error = validasi(data);
    if (error !== "") {
        tampilkanAlert(error, "danger");
        return;
    }
    kirimKeWhatsApp(data);
    tampilkanAlert("Pesanmu sudah dibuka di WhatsApp 🚀", "success");
    form.reset();
    hapusDraft();
});
// -----------------------------------------------------
// 13. SAAT SCROLL: menu aktif + tombol ke atas
// -----------------------------------------------------
function saatScroll() {
    // a) Menu aktif
    let sectionSekarang = "home";
    document.querySelectorAll("section").forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
            sectionSekarang = section.id;
        }
    });
    document.querySelectorAll(".navbar .nav-link").forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + sectionSekarang);
    });
    // b) Tombol ke atas muncul pas scroll 400px
    const tombolAtas = document.getElementById("back-to-top");
    tombolAtas.classList.toggle("show", window.scrollY > 400);
}
window.addEventListener("scroll", saatScroll);
// Tutup menu hamburger pas link diklik (HP)
document.querySelectorAll(".navbar .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
        document.getElementById("menu").classList.remove("show");
    });
});
// -----------------------------------------------------
// 14. JALANKAN SAAT HALAMAN DIBUKA
// -----------------------------------------------------
muatTema();
tampilkanFilter();
tampilkanProyek("Semua");
tampilkanSkill();
tampilkanStatistik();
muatDraft();
setInterval(gantiPeran, 2500); // ganti teks peran tiap 2,5 detik
document.getElementById("year").textContent = new Date().getFullYear().toString();
