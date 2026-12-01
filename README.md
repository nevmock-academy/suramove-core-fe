# suramove-core-fe
for suramove-core-fe

# Nevmock Academy — App Shell (Next.js + shadcn/ui)

Repo referensi untuk modul Next.js di Nevmock Academy. Isinya hasil akhir live coding: app shell dengan sidebar, navbar (breadcrumb), dan konten modular, ditulis dalam JavaScript.

## Versi yang diuji (20 Nov 2026)

| Komponen | Versi |
| --- | --- |
| Node.js | 26.13 (LTS). Minimal untuk Next.js 16: 20.9 |
| Next.js | 16.4.6 (App Router, Turbopack, Cache Components aktif) |
| React | 19.3 |
| Tailwind CSS | 4.3 |
| shadcn | 4.23.0, style `base-nova` (Base UI) |

## Menjalankan repo ini

Repo yang diunduh belum punya `node_modules`, jadi jalankan `npm install` dulu.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build produksi
npm run start   # jalankan hasil build
```

## Live coding: 23 langkah

Nomor langkah sama dengan nomor di slide. Kolom snapshot menunjuk isi proyek di akhir langkah itu.

| Langkah | Nama | Perintah atau file | Snapshot |
| --- | --- | --- | --- |
| 01 | Cek alat | `node -v`, `npm -v` | — |
| 02 | Buat proyek | `npx create-next-app@latest nevmock-academy-shell --js --app --tailwind --eslint --no-src-dir --no-react-compiler --import-alias "@/*" --use-npm --yes` | — |
| 03 | Jalankan | `cd nevmock-academy-shell`, lalu `npm run dev` | `langkah-03` |
| 04 | Halaman pertama | `app/page.js` | `langkah-04` |
| 05 | Pasang shadcn/ui | `npx shadcn@latest init -d` | `langkah-05` |
| 06 | Tombol pertama | `npx shadcn@latest add button`, `app/page.js` | `langkah-06` |
| 07 | Komponen app shell | `npx shadcn@latest add sidebar breadcrumb dropdown-menu avatar card badge skeleton` | `langkah-07` |
| 08 | Root layout | `app/layout.js` | `langkah-08` |
| 09 | Kerangka app shell | pindahkan `app/page.js` ke `app/(portal)/page.js`, buat `app/(portal)/layout.js` | `langkah-09` |
| 10 | Daftar menu | `lib/navigation.js`, `components/app-shell/nav-main.jsx`, `components/app-shell/app-sidebar.jsx`, `app/(portal)/layout.js` | `langkah-10` |
| 11 | Halaman lain | `app/(portal)/modul/page.js`, `app/(portal)/tugas/page.js`, `app/(portal)/pengaturan/page.js` | `langkah-11` |
| 12 | Menu aktif | `lib/navigation.js`, `components/app-shell/nav-main.jsx` | `langkah-12` |
| 13 | Logo | salin `public/nevmock-logogram.png`, `components/app-shell/sidebar-brand.jsx`, `components/app-shell/app-sidebar.jsx` | `langkah-13` |
| 14 | Profil | `lib/academy-data.js`, `components/app-shell/nav-user.jsx`, `components/app-shell/app-sidebar.jsx` | `langkah-14` |
| 15 | Sidebar ciut | `components/app-shell/app-sidebar.jsx`, `components/app-shell/nav-main.jsx` | `langkah-15` |
| 16 | Navbar dan breadcrumb | `lib/navigation.js`, `components/app-shell/app-breadcrumb.jsx`, `components/app-shell/site-header.jsx`, `app/(portal)/layout.js` | `langkah-16` |
| 17 | Isi Beranda | salin `lib/academy-data.js`, `components/content/page-header.jsx`, `components/content/stat-card.jsx`, `app/(portal)/page.js` | `langkah-17` |
| 18 | Kartu modul | `components/content/module-card.jsx`, `app/(portal)/modul/page.js`, `app/(portal)/page.js` | `langkah-18` |
| 19 | Halaman detail | `app/(portal)/modul/[slug]/page.js`, `module-detail.jsx`, `module-detail-skeleton.jsx` | `langkah-19` |
| 20 | Judul di breadcrumb | `lib/navigation.js` | `langkah-20` |
| 21 | Tampilan HP | `components/app-shell/nav-main.jsx` | `langkah-21` |
| 22 | Tema Nevmock | `app/globals.css` (blok `:root`) | `langkah-22` |
| 23 | Build produksi | `npm run build` | sama dengan `langkah-22` |

## Tertinggal saat live coding?

Jangan menyalin snapshot ke atas proyek lama: file yang sudah dipindah atau dihapus di langkah tertentu bisa tertinggal dan membuat error. Lanjutkan dari salinan snapshot:

```bash
# hentikan dev server lama dulu (Ctrl + C)
cp -r snapshot/langkah-12 ~/academy-langkah-12
cd ~/academy-langkah-12
npm install
npm run dev
```

## Struktur akhir

```
app/
  layout.js                   root layout: font, metadata, TooltipProvider
  globals.css                 Tailwind + tema Nevmock (CSS variables)
  (portal)/                   route group: berbagi app shell, tidak masuk URL
    layout.js                 SidebarProvider + AppSidebar + SiteHeader
    page.js                   /
    modul/page.js             /modul
    modul/[slug]/             /modul/:slug (page.js, module-detail.jsx, module-detail-skeleton.jsx)
    tugas/page.js             /tugas
    pengaturan/page.js        /pengaturan
components/
  ui/                         dibuat oleh shadcn CLI, boleh diubah
  app-shell/                  sidebar, menu, profil, navbar, breadcrumb
  content/                    PageHeader, StatCard, ModuleCard
lib/
  navigation.js               satu sumber menu untuk sidebar dan breadcrumb
  academy-data.js             data demo
hooks/use-mobile.js           dibuat oleh shadcn (sidebar)
public/nevmock-logogram.png
snapshot/langkah-NN/          isi proyek di akhir setiap langkah
```

## Catatan

- Halaman detail membaca `params` di dalam `Suspense`. Di Next.js 16.4 dengan Cache Components, membaca data URL di luar `Suspense` memunculkan error "URL data outside of Suspense" saat dev.
- `components/ui/*` mengikuti shadcn 4.23.0. Versi CLI yang lebih baru bisa menghasilkan isi yang sedikit berbeda; kode di slide tidak bergantung pada detail itu.
- `npm run lint` menandai `hooks/use-mobile.js` (kode bawaan shadcn). Build tetap lolos.
- Folder `snapshot/` diabaikan ESLint lewat `eslint.config.mjs`.
- Format kode: Prettier dengan `semi: false` dan `printWidth: 100` (`.prettierrc.json`).
- Semua data di `lib/academy-data.js` adalah data demo, bukan data klien.
