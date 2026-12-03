# Restro — Premium Restaurant Landing Page

Rekonstruksi 1:1 landing page restoran [restroe.com](https://restroe.com/) menggunakan **React 19**, **Vite**, **Tailwind CSS v4**, **Motion** dan **Lenis**. Satu halaman, responsif dari ponsel 320px hingga layar 2560px, lengkap dengan animasi saat scroll dan smooth scrolling.

> Desain asli: [GreatStack](https://greatstack.dev). Proyek ini merekonstruksi tampilan dan perilakunya memakai aset yang disediakan.

## Fitur

- **12 section**: Navbar, Hero, About, Stats, Dishes, Features, Booking Process, Opening Time, Testimonials, FAQ, CTA, Footer.
- **Animasi masuk saat scroll**: elemen muncul dengan spring animation (Motion `whileInView`, sekali jalan).
- **Smooth scroll**: Lenis dengan offset anchor `-120px`, jadi judul section tidak tertutup navbar.
- **Navbar sticky**: transparan di atas, berubah jadi putih 70% + blur setelah scroll lebih dari 10px.
- **Menu mobile**: overlay layar penuh dengan blur, slide dari kanan.
- **Hover dish berputar**: tiap hover menambah rotasi 180° dengan spring.
- **FAQ accordion**: elemen native `<details>`/`<summary>`, ikon `+` berganti `×` saat terbuka.

## Tech Stack

| Paket | Versi | Fungsi |
|---|---|---|
| `react`, `react-dom` | 19.2.8 | UI |
| `vite` | 8 | Dev server & bundler |
| `tailwindcss`, `@tailwindcss/vite` | 4 | Styling |
| `motion` | 12.43.0 | Animasi scroll & hover |
| `lenis` | 1.3.26 | Smooth scrolling |
| `lucide-react` | 1.40.0 | Ikon |

Versi `lucide-react` sengaja dikunci di **1.40.0**: versi sesudahnya menggambar ulang ikon `chef-hat`, `leaf` dan `star`, sehingga tidak lagi sama dengan desain asli.

## Memulai

Butuh Node.js 20.19+ atau 22.12+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # hasil build di dist/
npm run preview   # sajikan hasil build secara lokal
```

## Struktur Proyek

```
restro/
├── index.html              # Entry HTML: title, favicon, #root
├── vite.config.js          # Plugin React + Tailwind
├── public/assets/          # Gambar, logo, ikon, favicon (disajikan di /assets/*)
└── src/
    ├── main.jsx            # Mount React
    ├── App.jsx             # Urutan section
    ├── index.css           # Import Tailwind, font, utility px-auto
    ├── data/data.jsx       # Semua konten: menu, fitur, jam buka, testimoni, FAQ, link
    └── components/
        ├── AnimateIn.jsx       # Wrapper animasi masuk saat scroll
        ├── LenisScroll.jsx     # Inisialisasi smooth scroll
        ├── SectionHeading.jsx  # Eyebrow + judul section
        ├── StarRating.jsx      # Baris bintang rating
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Stats.jsx
        ├── Dishes.jsx
        ├── Features.jsx
        ├── BookingProcess.jsx
        ├── Timing.jsx
        ├── Testimonials.jsx
        ├── Faq.jsx
        ├── Cta.jsx
        └── Footer.jsx
```

## Mengubah Konten

Semua teks dan data list ada di [`src/data/data.jsx`](src/data/data.jsx). Ubah di sana, komponen akan mengikuti.

| Export | Dipakai di |
|---|---|
| `navLinks` | Navbar & menu mobile |
| `statsData` | Stats (01, 02, 03) |
| `dishes` | Grid Dishes |
| `featuresData` | Features (`icon` = nama ikon lucide: `ChefHat`, `Leaf`, `Heart`) |
| `bookingSteps`, `bookingTestimonial` | Booking Process |
| `timingData` | Kartu jam buka (`"Closed"` tampil abu-abu muda) |
| `testimonials` | Grid testimoni |
| `faqs` | FAQ |
| `socialLinks`, `quickLinks`, `sitemapLinks` | Footer |

Teks judul dan paragraf per section ada langsung di komponennya masing-masing.

## Kustomisasi Gaya

- **Font**: Geist (teks utama) dan Urbanist (judul hero, CTA, watermark footer), dimuat dari Google Fonts di [`src/index.css`](src/index.css). Pakai class `font-urbanist` untuk Urbanist.
- **Warna aksen**: `orange-500` / `orange-600` bawaan Tailwind.
- **Padding horizontal halaman**: utility `px-auto` (`px-6` → `md:px-12` → `lg:px-24` → `xl:px-40`).
- **Animasi**: atur `delay`, `x`, `y`, `scale` lewat props `AnimateIn`.

```jsx
<AnimateIn y={80} delay={0.2}>
    <h2>Judul</h2>
</AnimateIn>
```

## Responsif

Breakpoint mengikuti default Tailwind: `md` 768px untuk layout dua kolom dan navbar desktop, `lg` 1024px untuk grid testimoni tiga kolom dan posisi gambar CTA. Di bawah 768px navbar berganti jadi tombol menu.

## Verifikasi Visual

Hasil build dibandingkan dengan restroe.com di 28 ukuran layar (320–2560px, termasuk landscape, retina 2×, dan tepi breakpoint 639/640, 767/768, 1023/1024, 1279/1280):

- Tinggi halaman serta posisi dan ukuran setiap section sama persis di semua ukuran.
- Screenshot per layar identik secara pixel, kecuali selisih 1–3 pixel di gambar dish. Penyebabnya file PNG yang disediakan menyimpan metadata warna dan pixel transparan sedikit berbeda dari file di situs asli. Isi gambarnya sama.
- Interaksi (navbar, menu mobile, anchor, FAQ, hover) menghasilkan state yang sama.

## Deploy

Proyek Vite statis. Di Vercel, framework terdeteksi otomatis (build `npm run build`, output `dist`).

```bash
vercel --prod
```

## Kredit

Desain dan konten asli oleh [GreatStack](https://greatstack.dev). Foto avatar testimoni dari [Unsplash](https://unsplash.com).
