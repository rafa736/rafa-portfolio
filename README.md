# Rafa Portfolio

Portfolio website pribadi yang dibangun dengan Next.js 15, TypeScript, Tailwind CSS, dan Framer Motion.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Dark Mode**: next-themes
- **Font**: Inter (Google Fonts)

## Cara Menjalankan

### Prerequisites

- Node.js versi 18.17 atau lebih baru
- npm atau yarn

### Install dependencies

```bash
npm install
```

### Jalankan development server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build untuk production

```bash
npm run build
npm run start
```

### Format kode

```bash
npm run format
```

## Deploy ke Vercel

1. Push kode ke GitHub repository
2. Buka [vercel.com](https://vercel.com) dan login
3. Klik **New Project** dan import repository
4. Vercel akan otomatis mendeteksi Next.js
5. Klik **Deploy**

Atau via Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Struktur Folder

```
rafa-portfolio/
├── app/                    # App Router Next.js
│   ├── globals.css         # Global styles + Tailwind directives
│   ├── layout.tsx          # Root layout dengan metadata SEO
│   └── page.tsx            # Halaman utama (Home)
│
├── components/
│   ├── layout/             # Komponen layout global
│   │   ├── Navbar.tsx      # Sticky navbar dengan hamburger menu
│   │   ├── Footer.tsx      # Footer dengan social links
│   │   └── ThemeToggle.tsx # Toggle dark/light mode
│   │
│   ├── sections/           # Section utama tiap halaman
│   │   ├── HeroSection.tsx         # Hero dengan typing animation
│   │   ├── AboutSection.tsx        # About + timeline pendidikan
│   │   ├── SkillsSection.tsx       # Skills dalam bentuk cards
│   │   ├── ProjectsSection.tsx     # Project cards dengan tags
│   │   ├── CertificatesSection.tsx # Certificate grid
│   │   └── ContactSection.tsx      # Contact links
│   │
│   └── ui/                 # Komponen UI reusable
│       ├── Button.tsx       # Button component (primary/outline/ghost)
│       └── index.tsx        # SectionTitle, Badge, Container
│
├── hooks/                  # Custom React hooks
│   ├── useTypingAnimation.ts  # Hook untuk typing animation
│   └── useScrolled.ts         # Hook untuk deteksi scroll
│
├── lib/                    # Data dan utility functions
│   ├── projects.ts         # Data project
│   ├── skills.ts           # Data skills
│   ├── certificates.ts     # Data sertifikat
│   └── utils.ts            # Utility: cn() untuk merge Tailwind
│
├── public/
│   └── images/             # Gambar statis (foto profil, project, dll)
│
├── styles/                 # (reserved untuk custom CSS tambahan)
│
└── types/
    └── index.ts            # TypeScript interface definitions
```

## Kustomisasi

### Ganti data project

Edit file `lib/projects.ts` dan tambahkan/ubah data sesuai kebutuhan.

### Ganti foto profil

Letakkan foto di `public/images/profile.jpg`.

### Ganti informasi kontak

Edit `components/sections/ContactSection.tsx` bagian array `contacts`.

### Tambah/hapus skills

Edit `lib/skills.ts`.

## Lisensi

MIT License - bebas digunakan untuk keperluan pribadi maupun komersial.
