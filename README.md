# Amanah Teknik

Website resmi **Amanah Teknik** — Spesialis Service Water Heater & Kompor Gas Bali.
_Cepat · Tepat · Bergaransi._

🔗 Referensi bisnis: https://pusatservicekompor.id

## Tech Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** (design tokens: trust-blue + flame-orange)
- **Framer Motion** (loader, reveal, micro-interactions)
- **Lenis** smooth scroll (desktop only — mobile & tablet pakai native scroll)

## Fitur

- Preloader bermerek
- Navigasi responsif dengan hamburger menu (mobile & tablet)
- 6 halaman: Beranda, Layanan, Tentang, Area Layanan, FAQ, Kontak
- Placeholder visual berbasis SVG (tanpa stock photo)
- Form kontak yang langsung diarahkan ke WhatsApp
- Tombol WhatsApp mengambang
- Ulasan pelanggan, SEO metadata, JSON-LD (LocalBusiness + FAQ), sitemap & robots

## Pengembangan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Konfigurasi

Seluruh data bisnis (kontak, layanan, area, merk, ulasan, FAQ) terpusat di
[`lib/site.ts`](lib/site.ts) — cukup ubah satu file untuk memperbarui konten.

- WhatsApp / Telepon: `0823-3975-5789`
- Jam operasional: Senin–Minggu, 07.00–21.00 WITA
- Area: seluruh Bali
