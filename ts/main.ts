// =====================================================
// main.ts – Portfolio Desvanto
// =====================================================

// -----------------------------------------------------
// 1. PENGATURAN
// -----------------------------------------------------
const NOMOR_WHATSAPP: string = "6281234567890";

// Teks Peran Hero
const DAFTAR_PERAN: string[] = ["Web Developer", "Frontend Developer", "TypeScript Enthusiast"];

// -----------------------------------------------------
// 2. TIPE DATA (interface)
// -----------------------------------------------------
interface Project {
  title: string;
  description: string;
  category: string;
  color?: string;
  icon?: string;  
  image?: string;  
  preview?: string;
  tags: string[];
  link: string;
}

interface Skill {
  name: string;
  icon: string;
}

interface SkillGroup {
  title: string;
  emoji: string;
  skills: Skill[];
}

interface DataPesan {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// -----------------------------------------------------
// 3. DATA PROYEK
// -----------------------------------------------------
const projects: Project[] = [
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
const devicon: string = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";

const skillGroups: SkillGroup[] = [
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
function tampilkanProyek(kategori: string): void {
  const wadah = document.getElementById("project-list") as HTMLDivElement;

  // Kalau kategori "Semua", tampilkan semua. Kalau tidak, saring.
  let daftar: Project[] = projects;
  if (kategori !== "Semua") {
    daftar = projects.filter((p: Project) => p.category === kategori);
  }

  let html: string = "";

  daftar.forEach((project: Project, index: number) => {
    // 01, 02, 03
    const nomor: string = String(index + 1).padStart(2, "0");

    // Baris genap: gambar di kanan (order-lg-2)
    const posisiGambar: string = index % 2 === 1 ? "order-lg-2" : "";

    let tagHtml: string = "";
    project.tags.forEach((tag: string) => {
      tagHtml += `<span class="tag mono">${tag}</span>`;
    });

    let gambar: string;
    if (project.image) {
      gambar = `<img src="${project.image}" alt="${project.title}" class="w-100 h-100 object-fit-cover">`;
    } else {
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
function tampilkanFilter(): void {
  const wadah = document.getElementById("filter-list") as HTMLDivElement;

  // Ambil kategori unik dari data proyek
  const kategoriList: string[] = ["Semua"];
  projects.forEach((p: Project) => {
    if (!kategoriList.includes(p.category)) {
      kategoriList.push(p.category);
    }
  });

  // Tombol untuk setiap kategori
  kategoriList.forEach((kategori: string, index: number) => {
    const tombol = document.createElement("button");
    tombol.className = "filter-btn mono";
    tombol.textContent = kategori;
    if (index === 0) tombol.classList.add("active");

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
function tampilkanSkill(): void {
  const wadah = document.getElementById("skill-list") as HTMLDivElement;
  let html: string = "";

  for (const group of skillGroups) {
    let pillHtml: string = "";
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
function tampilkanStatistik(): void {
  // Total skill dari semua kelompok
  let totalSkill: number = 0;
  skillGroups.forEach((g: SkillGroup) => {
    totalSkill += g.skills.length;
  });

  (document.getElementById("stat-projects") as HTMLElement).textContent = projects.length + "+";
  (document.getElementById("stat-skills") as HTMLElement).textContent = totalSkill + "+";
}

// -----------------------------------------------------
// 9. TEKS PERAN BERGANTI-GANTI
// -----------------------------------------------------
let indexPeran: number = 0;

function gantiPeran(): void {
  indexPeran = indexPeran + 1;
  if (indexPeran >= DAFTAR_PERAN.length) {
    indexPeran = 0; // kembali ke awal
  }
  (document.getElementById("role-text") as HTMLSpanElement).textContent = DAFTAR_PERAN[indexPeran];
}

// -----------------------------------------------------
// 10. TEMA GELAP / TERANG (Local Storage)
// -----------------------------------------------------
const KUNCI_TEMA: string = "desvanto-theme";

function pakaiTema(tema: string): void {
  document.documentElement.setAttribute("data-theme", tema);

  // Ganti ikon tema
  const ikon: string = tema === "dark" ? "bi-sun" : "bi-moon";
  document.querySelectorAll("#theme-toggle i, #theme-toggle-desktop i").forEach((i) => {
    i.className = "bi " + ikon;
  });
}

function gantiTema(): void {
  const temaSekarang = document.documentElement.getAttribute("data-theme");
  const temaBaru: string = temaSekarang === "dark" ? "light" : "dark";

  pakaiTema(temaBaru);
  localStorage.setItem(KUNCI_TEMA, temaBaru); // simpan pilihan
}

function muatTema(): void {
  const temaTersimpan: string | null = localStorage.getItem(KUNCI_TEMA);
  pakaiTema(temaTersimpan ?? "dark"); // kalau belum ada, pakai "dark"
}

document.getElementById("theme-toggle")?.addEventListener("click", gantiTema);
document.getElementById("theme-toggle-desktop")?.addEventListener("click", gantiTema);

// -----------------------------------------------------
// 11. DRAFT FORM (Local Storage)
// -----------------------------------------------------
const KUNCI_DRAFT: string = "desvanto-draft";

const inputNama = document.getElementById("name") as HTMLInputElement;
const inputEmail = document.getElementById("email") as HTMLInputElement;
const inputSubjek = document.getElementById("subject") as HTMLInputElement;
const inputPesan = document.getElementById("message") as HTMLTextAreaElement;
const infoDraft = document.getElementById("draft-info") as HTMLParagraphElement;

function ambilIsiForm(): DataPesan {
  return {
    name: inputNama.value.trim(),
    email: inputEmail.value.trim(),
    subject: inputSubjek.value.trim(),
    message: inputPesan.value.trim(),
  };
}

function simpanDraft(): void {
  localStorage.setItem(KUNCI_DRAFT, JSON.stringify(ambilIsiForm()));
  infoDraft.textContent = "✓ draft tersimpan otomatis";
}

function muatDraft(): void {
  const teks: string | null = localStorage.getItem(KUNCI_DRAFT);
  if (teks === null) return;

  const data: DataPesan = JSON.parse(teks);
  inputNama.value = data.name;
  inputEmail.value = data.email;
  inputSubjek.value = data.subject;
  inputPesan.value = data.message;
  infoDraft.textContent = "✓ draft sebelumnya dimuat";
}

function hapusDraft(): void {
  localStorage.removeItem(KUNCI_DRAFT);
  infoDraft.textContent = "";
}

// -----------------------------------------------------
// 12. VALIDASI & KIRIM KE WHATSAPP
// -----------------------------------------------------
function validasi(data: DataPesan): string {
  if (data.name === "") return "Nama wajib diisi.";
  if (data.email === "") return "Email wajib diisi.";
  if (!data.email.includes("@") || !data.email.includes(".")) return "Format email tidak valid.";
  if (data.subject === "") return "Subjek wajib diisi.";
  if (data.message.length < 10) return "Pesan minimal 10 karakter.";
  return "";
}

function tampilkanAlert(pesan: string, jenis: "success" | "danger"): void {
  const alertBox = document.getElementById("form-alert") as HTMLDivElement;
  alertBox.innerHTML = `<div class="alert alert-${jenis} mb-0">${pesan}</div>`;
}

function kirimKeWhatsApp(data: DataPesan): void {
  const teks: string =
    `Halo Desvanto, saya *${data.name}*\n` +
    `Email: ${data.email}\n` +
    `Subjek: ${data.subject}\n\n` +
    `${data.message}`;

  const url: string = `https://wa.me/${NOMOR_WHATSAPP}?text=${encodeURIComponent(teks)}`;
  window.open(url, "_blank");
}

const form = document.getElementById("contact-form") as HTMLFormElement;

form.addEventListener("input", simpanDraft);

form.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();

  const data: DataPesan = ambilIsiForm();
  const error: string = validasi(data);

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
function saatScroll(): void {
  // a) Menu aktif
  let sectionSekarang: string = "home";
  document.querySelectorAll<HTMLElement>("section").forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) {
      sectionSekarang = section.id;
    }
  });

  document.querySelectorAll<HTMLAnchorElement>(".navbar .nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + sectionSekarang);
  });

  // b) Tombol ke atas muncul pas scroll 400px
  const tombolAtas = document.getElementById("back-to-top") as HTMLAnchorElement;
  tombolAtas.classList.toggle("show", window.scrollY > 400);
}

window.addEventListener("scroll", saatScroll);

// Tutup menu hamburger pas link diklik (HP)
document.querySelectorAll(".navbar .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    (document.getElementById("menu") as HTMLDivElement).classList.remove("show");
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

(document.getElementById("year") as HTMLSpanElement).textContent = new Date().getFullYear().toString();
