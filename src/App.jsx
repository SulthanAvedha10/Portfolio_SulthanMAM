import React, { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Database,
  BarChart3,
  Users,
  Globe,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Layers,
  ShieldCheck,
  Calendar,
<<<<<<< HEAD
  Github,
=======
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
} from 'lucide-react';

const PROFILE = {
  name: 'Sulthan Muhammad Avedha Maheswara',
  shortName: 'Sulthan Avedha',
<<<<<<< HEAD
  role: 'Information Systems Student | IT Business, Data Management & Full-Stack Dev',
=======
  role: 'Information Systems Student | IT Business & Data Management',
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
  university: 'Telkom University Jakarta',
  major: 'S1 Sistem Informasi — Fakultas Teknik Industri',
  gpa: '3.71',
  period: 'September 2024 - Sekarang',
  location: 'Jakarta Pusat, Indonesia',
  email: 'sulthan.avedha@gmail.com',
  phone: '+62 822 4651 7711',
<<<<<<< HEAD
  github: 'https://github.com/SulthanAvedha10',
  summary:
    'Mahasiswa Telkom University Jakarta jurusan Sistem Informasi dengan IPK 3.71 yang memiliki ketertarikan tinggi pada bidang IT Business, Data Management, dan Full-Stack Web Development. Saat ini menjalani Virtual Internship di Telkomsel dan berpengalaman sebagai Laboratory Assistant serta Freelance Full-Stack Developer. Mampu menjembatani kebutuhan teknis operasional dengan strategi bisnis untuk menciptakan solusi digital yang efisien, skalabel, dan bernilai tambah.',
=======
  summary:
    'Mahasiswa Telkom University Jakarta jurusan Sistem Informasi dengan IPK 3.71 yang memiliki ketertarikan tinggi pada bidang IT Business dan Data Management. Saat ini menjalani Virtual Internship di Telkomsel dan berpengalaman sebagai Laboratory Assistant. Mampu menjembatani kebutuhan teknis operasional dengan strategi bisnis untuk menciptakan solusi digital yang efisien, skalabel, dan bernilai tambah.',
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
};

const EXPERIENCES = [
  {
<<<<<<< HEAD
    id: 'freelance-rentsaja',
    title: 'Freelance Full-Stack Developer — RentSaja Marketplace',
    organization: 'RentSaja (Peer-to-Peer Rental Marketplace)',
    period: 'Desember 2026 - Sekarang',
    category: 'Web & Tech',
    badge: 'Featured Project',
    repoUrl: 'https://github.com/SulthanAvedha10/RentSaja-Website-test',
    summary:
      'Merancang dan membangun aplikasi web Peer-to-Peer Rental Marketplace end-to-end lengkap dengan sistem dual-role, Real-Time Chat, Pengaturan Akun 7 kategori, dan Admin Panel RBAC.',
    highlights: [
      'Membangun antarmuka marketplace modern menggunakan React, Vite, dan Tailwind CSS dengan identitas visual kustom serta fitur pencarian, filter lokasi, 9 kategori, kalkulator sewa, perbandingan barang, dan unggah foto via File Explorer.',
      'Mengembangkan sistem komunikasi Real-Time Chat dua kolom (lampiran gambar, emoji, blokir pengguna) serta halaman Profil & Pengaturan Akun 7 kategori dengan dukungan i18n (Bahasa Indonesia/English) dan tema Light/Dark/System.',
      'Merancang Admin Panel terpisah dengan Role-Based Access Control (SUPER_ADMIN & ADMIN) yang mencakup 12 menu manajemen, moderasi listing, Customer Support, dan Audit Log.',
      'Menyusun skema database MySQL terpadu (users, items, transactions, conversations, messages, support_tickets, audit_logs) serta melakukan deployment ke Vercel melalui GitHub.',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'MySQL', 'RBAC', 'Vercel'],
  },
  {
=======
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
    id: 'telkomsel-intern',
    title: 'Virtual Internship - Data Management',
    organization: 'Telkomsel',
    period: 'Oktober 2026 - Sekarang',
    category: 'Data & Bisnis',
    badge: 'Internship',
    summary:
      'Menjalani rotasi tiga peran utama di bidang data serta merumuskan solusi perbaikan tata kelola data menggunakan kerangka kerja DAMA-DMBOK.',
    highlights: [
      'Mengikuti Program Virtual Internship yang diselenggarakan oleh Telkomsel.',
      'Memegang peran sebagai Data Engineering pada bulan pertama, Data Governance pada bulan kedua, dan Data Analyst pada bulan ketiga.',
      'Menganalisis kondisi Digitel dan memberikan solusi perbaikan menggunakan Domain DAMA-DMBOK.',
    ],
    tags: ['Data Engineering', 'Data Governance', 'Data Analyst', 'DAMA-DMBOK'],
  },
  {
    id: 'lab-web',
    title: 'Laboratory Assistant - Pengembangan Aplikasi Website',
    organization: 'Telkom University Jakarta',
    period: 'September 2026 - Sekarang',
    category: 'Asisten Lab',
    badge: 'Asisten Lab',
    summary:
      'Mengajar pemrograman web menggunakan Laravel dan Node.js serta mendampingi pengembangan dan pengujian website UMKM.',
    highlights: [
      'Mengajarkan materi mata kuliah terkait tata cara membuat website melalui pemrograman menggunakan Laravel dan Node.js.',
      'Melakukan asistensi pengembangan website pada UMKM dengan mengajarkan cara membuat test case dan melakukan pengujian pada website.',
      'Membimbing proses deployment serta implementasi fitur CRUD pada aplikasi web.',
    ],
    tags: ['Laravel', 'Node.js', 'QA & Testing', 'CRUD', 'Deployment'],
  },
  {
    id: 'freelance-web',
    title: 'Frontend & Project Manager (Freelance)',
    organization: 'Web Development Project — Internet Cafe',
    period: 'Oktober 2025 - Juni 2026',
    category: 'Web & Tech',
    badge: 'Freelance',
    summary:
      'Memimpin proyek dan merancang antarmuka digitalisasi sistem booking serta Food & Beverage berbasis Laravel dan Figma.',
    highlights: [
      'Mengembangkan website Internet Cafe menggunakan framework Laravel untuk digitalisasi sistem booking serta Food and Beverage.',
      'Merancang tampilan dashboard dan berbagai fitur untuk admin, user, dan kitchen menggunakan Figma.',
      'Memegang peran Project Lead sebagai Project Manager dengan menyusun schedule plan keseluruhan untuk penyelesaian proyek tepat waktu.',
    ],
    tags: ['Laravel', 'Figma', 'Project Management', 'UI/UX'],
  },
  {
    id: 'freelance-marketing',
    title: 'Project Lead - Marketing Campaign Analyst',
    organization: 'Freelance Data Analytics Project',
    period: 'Oktober 2025 - Juni 2026',
    category: 'Data & Bisnis',
    badge: 'Freelance',
    summary:
      'Membangun dashboard analitik komprehensif berbasis Machine Learning untuk segmentasi pelanggan, prediksi respon, dan estimasi belanja.',
    highlights: [
      'Menganalisis data menggunakan dataset Kaggle Marketing Campaign.',
      'Membuat dashboard yang mencakup analisis clustering (segmentasi pelanggan).',
      'Mengimplementasikan analisis klasifikasi (respon kampanye dan preferensi belanja) serta regresi (total spending pelanggan).',
    ],
    tags: ['Python', 'Clustering', 'Classification', 'Regression', 'Dashboard'],
  },
  {
    id: 'lab-psi',
    title: 'Laboratory Assistant - Pengantar Sistem Informasi',
    organization: 'Telkom University Jakarta',
    period: 'September 2025 - Januari 2026',
    category: 'Asisten Lab',
    badge: 'Asisten Lab',
    summary:
      'Membimbing mahasiswa dalam penggunaan perangkat produktivitas, visualisasi data, serta studi kasus permasalahan bisnis.',
    highlights: [
      'Mengajarkan materi penggunaan Microsoft Excel, Word, Power BI, Canva, dan WordPress.',
      'Melakukan asistensi tugas besar terkait studi kasus permasalahan bisnis pada perusahaan tertentu.',
    ],
    tags: ['Power BI', 'Microsoft Excel', 'WordPress', 'Business Case'],
  },
];

const ACHIEVEMENTS = [
  {
    id: 'gdgoc-itb',
    title: 'GDGOC ITB Hackathon Competition 2026',
    role: 'Data Researcher & Script Writer',
    period: 'Oktober 2026 - Desember 2026',
    result: 'Semifinalis',
    summary:
      'Mengembangkan BuzzerBuster, platform Open-Source Intelligence (OSINT) yang mendeteksi dan memvisualisasikan jaringan buzzer terkoordinasi secara otomatis.',
    highlights: [
      'Ikut serta dalam mengembangkan website BuzzerBuster: platform OSINT untuk mendeteksi dan memvisualisasikan perilaku jaringan buzzer terkoordinasi secara otomatis.',
      'Menyusun Laporan Abstrak dan melakukan riset data faktual terkait fenomena buzzer di media sosial.',
      'Berhasil melaju ke babak semifinal dengan perolehan skor yang memuaskan.',
    ],
    tags: ['OSINT', 'Data Research', 'Hackathon', 'Script Writing'],
  },
  {
    id: 'dreamcareer-2026',
    title: 'Dreamcareer Mini Case Competition 2026',
    role: 'Product Strategist',
    period: 'Februari 2026 - Maret 2026',
    result: 'Top 90+ Tim Nasional',
    summary:
      'Merumuskan strategi bisnis berkelanjutan untuk PT Darma Energi Lestari dalam menghadapi kebijakan Cap-and-Tax Indonesia.',
    highlights: [
      'Menyusun strategi bisnis berkelanjutan untuk PT Darma Energi Lestari dalam menghadapi kebijakan Cap-and-Tax Indonesia.',
      'Berhasil terpilih sebagai salah satu dari 90+ tim terbaik tingkat nasional dari ribuan tim pendaftar pada kompetisi yang diselenggarakan oleh Pertamina dan PLN.',
    ],
    tags: ['Business Strategy', 'Product Strategy', 'Sustainability', 'Cap-and-Tax'],
  },
];

const ACTIVITIES = [
  {
    title: 'Novo Club by ParagonCorp',
    role: 'Staff Member',
    period: 'April 2026 - September 2026',
    points: [
      'Bersinergi dengan tim dalam program pengembangan potensi mahasiswa yang relevan dengan kebutuhan industri.',
      'Lolos ke tahap lanjutan untuk mengikuti group project pada Event Management Class.',
      'Mengelola keterlibatan aktif anggota dalam program pengembangan diri untuk menciptakan ekosistem belajar kolaboratif.',
    ],
  },
  {
    title: 'Telkom University Language Club',
    role: 'Member',
    period: 'September 2024 - Sekarang',
    points: [
      'Menjadi anggota aktif Telkom University Language Club sejak September 2024.',
      'Rutin mengikuti kelas pengembangan bahasa yang diselenggarakan di kampus.',
    ],
  },
];

const SKILLS = {
  tools: [
<<<<<<< HEAD
    'React',
    'Vite',
    'Tailwind CSS',
    'Node.js',
    'Laravel',
    'JavaScript',
    'Python',
    'MySQL',
    'Power BI',
    'Visual Paradigm',
    'Figma',
    'Git & GitHub',
    'Microsoft Office Suite',
  ],
  interests: [
    'Full-Stack Developer',
=======
    'Laravel',
    'Python',
    'JavaScript',
    'MySQL',
    'Power BI',
    'Visual Paradigm',
    'Microsoft Office Suite',
    'Node.js',
    'Figma',
  ],
  interests: [
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
    'Business Analyst',
    'Data Analyst',
    'Business Development',
    'Internal Auditor',
  ],
  languages: [
    { name: 'Bahasa Indonesia', level: 'Native' },
    { name: 'English', level: 'Professional Working Proficiency' },
    { name: 'Spanish', level: 'Elementary' },
  ],
  certifications: [
    {
      issuer: 'Google Coursera Certificate',
      items: ['Project Manager', 'Google AI', 'People Management Essentials'],
    },
    {
      issuer: 'Rocket Digital Academy',
      items: ['Business Development Bootcamp'],
    },
  ],
};

<<<<<<< HEAD
const FILTERS = ['Semua', 'Web & Tech', 'Data & Bisnis', 'Asisten Lab'];
=======
const FILTERS = ['Semua', 'Data & Bisnis', 'Web & Tech', 'Asisten Lab'];
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedItem, setSelectedItem] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setToast(`${label} berhasil disalin!`);
    setTimeout(() => setToast(''), 2500);
  };

  const filteredExperiences =
    activeFilter === 'Semua'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.category === activeFilter);

  const navLinks = [
    { href: '#tentang', label: 'Tentang' },
<<<<<<< HEAD
    { href: '#pengalaman', label: 'Pengalaman & Proyek' },
=======
    { href: '#pengalaman', label: 'Pengalaman' },
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
    { href: '#prestasi', label: 'Prestasi' },
    { href: '#keahlian', label: 'Keahlian' },
    { href: '#kontak', label: 'Kontak' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-medium text-white shadow-lg shadow-emerald-900/20">
          <Check className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5 font-bold tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-indigo-600 text-sm font-extrabold text-white shadow-sm">
              SA
            </span>
            <span className="text-base sm:text-lg">{PROFILE.shortName}</span>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
<<<<<<< HEAD
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-xl border border-slate-200 bg-slate-100 p-2.5 text-slate-700 transition hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-emerald-400"
            >
              <Github className="h-4 w-4" />
            </a>

=======
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Ganti tema"
              className="rounded-xl border border-slate-200 bg-slate-100 p-2.5 text-slate-700 transition hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-emerald-400"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Menu navigasi"
              className="rounded-xl border border-slate-200 bg-slate-100 p-2.5 text-slate-700 md:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/15" />
            <div className="absolute right-10 top-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15" />
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
<<<<<<< HEAD
                  <span>Telkomsel Data Intern • Freelance Full-Stack Dev • IPK {PROFILE.gpa}</span>
=======
                  <span>Telkomsel Data Management Intern • IPK {PROFILE.gpa}</span>
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-tight dark:text-white">
                  {PROFILE.name}
                </h1>

                <p className="mt-4 text-base font-semibold text-indigo-600 sm:text-lg dark:text-indigo-400">
                  {PROFILE.role}
                </p>

                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {PROFILE.summary}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#pengalaman"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
                  >
<<<<<<< HEAD
                    <span>Lihat Proyek & Pengalaman</span>
=======
                    <span>Lihat Pengalaman</span>
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
                    <ChevronRight className="h-4 w-4" />
                  </a>

                  <button
                    onClick={() => handleCopy(PROFILE.email, 'Email')}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-500/60 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-emerald-400"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Salin Email</span>
                    <Copy className="h-3.5 w-3.5 opacity-60" />
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-emerald-500" />
                    {PROFILE.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-4 w-4 text-indigo-500" />
                    {PROFILE.university}
                  </span>
                </div>
              </div>

              {/* Right Highlights Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-none">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Fokus & Kapabilitas Utama
                  </h2>

                  <div className="mt-5 grid gap-4">
                    <div className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
<<<<<<< HEAD
                      <div className="rounded-xl bg-amber-500/15 p-2.5 text-amber-600 dark:text-amber-400">
                        <Code2 className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold">Full-Stack Web Development</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          Membangun aplikasi marketplace & web end-to-end dengan React, Vite, Tailwind CSS, Laravel, Node.js, dan MySQL.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
=======
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
                      <div className="rounded-xl bg-emerald-500/15 p-2.5 text-emerald-600 dark:text-emerald-400">
                        <Database className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold">Data Management & Governance</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          Data Engineering, Data Governance (DAMA-DMBOK), hingga analisis data bisnis.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                      <div className="rounded-xl bg-indigo-500/15 p-2.5 text-indigo-600 dark:text-indigo-400">
                        <BarChart3 className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold">IT Business & Analytics</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          Dashboard analitik, segmentasi pelanggan, strategi produk, dan pemodelan proses bisnis.
                        </p>
                      </div>
                    </div>
<<<<<<< HEAD
=======

                    <div className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                      <div className="rounded-xl bg-amber-500/15 p-2.5 text-amber-600 dark:text-amber-400">
                        <Code2 className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold">Web Development & QA</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          Pengembangan aplikasi web (Laravel, Node.js), desain UI/UX Figma, testing, dan deployment.
                        </p>
                      </div>
                    </div>
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Organization */}
        <section id="tentang" className="border-t border-slate-200/80 py-16 dark:border-slate-800/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Latar Belakang
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Pendidikan & Aktivitas Kepemimpinan
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Education Card */}
              <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-white to-white p-6 dark:from-emerald-500/10 dark:via-slate-900 dark:to-slate-900">
                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-emerald-500/15 p-2.5 text-emerald-600 dark:text-emerald-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    IPK {PROFILE.gpa}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold">{PROFILE.university}</h3>
                <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                  {PROFILE.major}
                </p>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Calendar className="h-3.5 w-3.5" />
                  {PROFILE.period}
                </p>
              </div>

              {/* Leadership Cards */}
              {ACTIVITIES.map((act) => (
                <div
                  key={act.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-indigo-500/15 p-2.5 text-indigo-600 dark:text-indigo-400">
                      <Users className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {act.period}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{act.title}</h3>
                  <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                    {act.role}
                  </p>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {act.points.map((pt, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="pengalaman" className="border-t border-slate-200/80 py-16 dark:border-slate-800/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                  Rekam Jejak
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
<<<<<<< HEAD
                  Pengalaman Kerja & Proyek Unggulan
=======
                  Pengalaman Kerja & Proyek
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
                </h2>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {FILTERS.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      activeFilter === filter
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-500/40 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {filteredExperiences.map((exp) => (
                <article
                  key={exp.id}
                  onClick={() => setSelectedItem({ type: 'Pengalaman', ...exp })}
<<<<<<< HEAD
                  className={`group cursor-pointer rounded-2xl border p-6 transition hover:-translate-y-0.5 hover:shadow-lg dark:bg-slate-900 ${
                    exp.badge === 'Featured Project'
                      ? 'border-emerald-500/50 bg-gradient-to-br from-emerald-500/5 via-white to-white hover:border-emerald-500 dark:from-emerald-500/10 dark:via-slate-900 dark:to-slate-900'
                      : 'border-slate-200 bg-white hover:border-emerald-500/50 hover:shadow-emerald-500/5 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        exp.badge === 'Featured Project'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      <Briefcase className="h-3.5 w-3.5" />
=======
                  className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      <Briefcase className="h-3.5 w-3.5 text-emerald-500" />
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
                      {exp.badge}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{exp.period}</span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold transition group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                    {exp.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                    {exp.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {exp.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

<<<<<<< HEAD
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <span>Lihat detail tanggung jawab</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>

                    {exp.repoUrl && (
                      <a
                        href={exp.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-200"
                      >
                        <Github className="h-3.5 w-3.5" /> GitHub Repo
                      </a>
                    )}
=======
                  <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <span>Lihat detail tanggung jawab</span>
                    <ExternalLink className="h-3.5 w-3.5" />
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="prestasi" className="border-t border-slate-200/80 py-16 dark:border-slate-800/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Kompetisi & Penghargaan
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Prestasi Nasional & Hackathon
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {ACHIEVEMENTS.map((ach) => (
                <article
                  key={ach.id}
                  onClick={() =>
                    setSelectedItem({
                      type: 'Prestasi',
                      organization: `${ach.role} • ${ach.result}`,
                      ...ach,
                    })
                  }
                  className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-indigo-500/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                      <Award className="h-3.5 w-3.5" />
                      {ach.result}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{ach.period}</span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold transition group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    {ach.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    {ach.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {ach.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {ach.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills & Certifications */}
        <section id="keahlian" className="border-t border-slate-200/80 py-16 dark:border-slate-800/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Kompetensi
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Keahlian, Minat & Sertifikasi
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Tools & Tech */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-5 w-5 text-emerald-500" />
                  <h3 className="text-base font-bold">Tools & Teknologi</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {SKILLS.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Minat Karier
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SKILLS.interests.map((interest) => (
                      <span
                        key={interest}
                        className="rounded-lg bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-indigo-500" />
                  <h3 className="text-base font-bold">Sertifikasi</h3>
                </div>
                <div className="mt-4 space-y-5">
                  {SKILLS.certifications.map((cert) => (
                    <div key={cert.issuer}>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                        {cert.issuer}
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                        {cert.items.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2.5">
                  <Globe className="h-5 w-5 text-emerald-500" />
                  <h3 className="text-base font-bold">Bahasa</h3>
                </div>
                <div className="mt-4 space-y-4">
                  {SKILLS.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <p className="text-sm font-bold">{lang.name}</p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {lang.level}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="kontak" className="border-t border-slate-200/80 py-16 dark:border-slate-800/80">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Terhubung
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Mari Berkolaborasi
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
<<<<<<< HEAD
              Terbuka untuk peluang magang, kolaborasi proyek data, pengembangan aplikasi web full-stack, maupun diskusi seputar IT Business & Data Management.
=======
              Terbuka untuk peluang magang, kolaborasi proyek data, pengembangan aplikasi web, maupun diskusi seputar IT Business & Data Management.
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <button
                onClick={() => handleCopy(PROFILE.email, 'Email')}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-emerald-500/60 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-3.5">
                  <div className="rounded-xl bg-emerald-500/15 p-3 text-emerald-600 dark:text-emerald-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                    <p className="text-sm font-semibold">{PROFILE.email}</p>
                  </div>
                </div>
                <Copy className="h-4 w-4 text-slate-400" />
              </button>

              <button
                onClick={() => handleCopy(PROFILE.phone, 'Nomor telepon')}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-indigo-500/60 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-3.5">
                  <div className="rounded-xl bg-indigo-500/15 p-3 text-indigo-600 dark:text-indigo-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Telepon / WhatsApp</p>
                    <p className="text-sm font-semibold">{PROFILE.phone}</p>
                  </div>
                </div>
                <Copy className="h-4 w-4 text-slate-400" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <p>© {new Date().getFullYear()} {PROFILE.name}. Dibuat dengan React, Vite & Tailwind CSS.</p>
      </footer>

      {/* Detail Modal */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {selectedItem.type} • {selectedItem.period}
                </span>
                <h3 className="mt-1 text-xl font-bold">{selectedItem.title}</h3>
                <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                  {selectedItem.organization}
                </p>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                aria-label="Tutup modal"
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedItem.highlights.map((point, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedItem.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
<<<<<<< HEAD

            {selectedItem.repoUrl && (
              <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                <a
                  href={selectedItem.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
                >
                  <Github className="h-4 w-4" />
                  <span>Buka Repositori GitHub</span>
                </a>
              </div>
            )}
=======
>>>>>>> abba74e48b5c960c970cbaa6a701ac3cf35e2e41
          </div>
        </div>
      )}
    </div>
  );
}
