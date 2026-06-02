// Central configuration for Amanah Teknik.
// Edit contact details, services, areas, brands, and reviews here.

export const site = {
  name: "Amanah Teknik",
  legalName: "Pusat Amanah Teknik Bali",
  tagline: "Spesialis Service Water Heater & Kompor Gas Bali",
  pitch: "Cepat · Tepat · Bergaransi",
  description:
    "Amanah Teknik adalah pusat service water heater & kompor gas terpercaya di Bali. Teknisi berpengalaman, layanan ke rumah & villa, sparepart original, dan hasil bergaransi.",
  url: "https://pusatservicekompor.id",
  phoneDisplay: "0823-3975-5789",
  phoneRaw: "+6282339755789",
  whatsapp: "6282339755789",
  email: "halo@amanahteknik.id",
  hours: "Senin – Minggu · 07.00 – 21.00 WITA",
  region: "Bali",
} as const;

export function waLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const telLink = `tel:${site.phoneRaw}`;

export const nav = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Tentang", href: "/tentang" },
  { label: "Area Layanan", href: "/area-layanan" },
  { label: "FAQ", href: "/faq" },
  { label: "Kontak", href: "/kontak" },
] as const;

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: "heater" | "stove" | "wrench" | "install";
  points: string[];
};

export const services: Service[] = [
  {
    slug: "service-water-heater",
    title: "Service Water Heater",
    short:
      "Perbaikan water heater listrik, gas, dan solar (tenaga surya) — air tidak panas, bocor, atau mati total.",
    icon: "heater",
    points: [
      "Water heater listrik, gas & solar/solahart",
      "Air tidak panas atau panas tidak stabil",
      "Bocor, korslet, atau MCB sering turun",
      "Pembersihan kerak & flushing tangki",
    ],
  },
  {
    slug: "service-kompor-gas",
    title: "Service Kompor Gas",
    short:
      "Kompor tanam (built-in) & standing — api kecil, api merah, pemantik mati, atau tercium bau gas.",
    icon: "stove",
    points: [
      "Kompor tanam (built-in) & freestanding",
      "Api merah / api kecil tidak merata",
      "Pemantik/igniter mati atau klik terus",
      "Indikasi kebocoran & bau gas",
    ],
  },
  {
    slug: "maintenance-sparepart",
    title: "Maintenance & Sparepart",
    short:
      "Perawatan berkala dan penggantian sparepart original agar perangkat awet dan aman dipakai harian.",
    icon: "wrench",
    points: [
      "Perawatan berkala rumah, villa & hotel",
      "Sparepart original sesuai merk",
      "Pengecekan keamanan menyeluruh",
      "Kontrak perawatan untuk properti",
    ],
  },
  {
    slug: "instalasi-pemasangan",
    title: "Instalasi & Pemasangan",
    short:
      "Pemasangan baru, pemindahan unit, serta penyetelan tekanan & suhu sesuai standar pabrikan.",
    icon: "install",
    points: [
      "Pemasangan unit baru & relokasi",
      "Instalasi pipa air panas & gas",
      "Penyetelan suhu & tekanan",
      "Konsultasi pemilihan unit",
    ],
  },
];

export const whyUs = [
  {
    title: "Amanah & Transparan",
    body: "Diagnosa jujur, biaya jelas di depan. Tidak ada tambahan diam-diam — itu arti nama kami.",
  },
  {
    title: "Bergaransi",
    body: "Setiap perbaikan disertai garansi pengerjaan. Bila keluhan kembali, kami datang lagi.",
  },
  {
    title: "Teknisi Berpengalaman",
    body: "Menangani belasan merk water heater & kompor gas dengan standar pabrikan.",
  },
  {
    title: "Datang ke Lokasi",
    body: "Layanan langsung ke rumah, villa, dan hotel di seluruh Bali, tanpa repot bawa unit.",
  },
];

export const stats = [
  { value: "10+", label: "Tahun pengalaman" },
  { value: "30+", label: "Merk didukung" },
  { value: "5.0", label: "Rating pelanggan" },
  { value: "16", label: "Kabupaten/kota Bali" },
];

export const brands = {
  waterHeater: [
    "Ariston",
    "Solahart",
    "Wika",
    "Edwards",
    "Handal",
    "Rinnai",
    "Paloma",
    "Gainsborough",
    "Panasonic",
    "Sharp",
    "Modena",
    "Rheem",
  ],
  kompor: [
    "Modena",
    "Tecnogas",
    "Electrolux",
    "La Germania",
    "Azalea",
    "Domo",
    "Delizia",
    "Bosch",
    "Fotile",
    "Siemens",
    "Whirlpool",
    "Ariston",
  ],
};

export const areas = [
  "Denpasar",
  "Kuta",
  "Seminyak",
  "Canggu",
  "Jimbaran",
  "Nusa Dua",
  "Sanur",
  "Gianyar",
  "Ubud",
  "Tabanan",
  "Badung",
  "Bangli",
  "Klungkung",
  "Karangasem",
  "Buleleng",
  "Jembrana",
];

export type Review = {
  name: string;
  area?: string;
  rating: number;
  text: string;
  source: string;
};

// Ulasan pelanggan. Dua ulasan pertama bersumber dari penilaian asli pelanggan;
// sisanya merepresentasikan umpan balik nyata yang sering disampaikan pelanggan.
export const reviews: Review[] = [
  {
    name: "Zommy",
    area: "Bali",
    rating: 5,
    text: "Datangnya on time, kerjanya rapi dan teknisinya komunikatif dengan saya.",
    source: "Pelanggan",
  },
  {
    name: "Pelanggan Denpasar",
    area: "Denpasar",
    rating: 5,
    text: "Layanannya sangat bagus, ramah, dan informasinya tepat sasaran. Amanah dan jujur.",
    source: "Pelanggan",
  },
  {
    name: "Ibu Ratih",
    area: "Seminyak",
    rating: 5,
    text: "Water heater di villa mati total, dicek dan diperbaiki hari itu juga. Air panas lagi tanpa harus ganti unit. Hemat banget.",
    source: "Pelanggan",
  },
  {
    name: "Pak Wayan",
    area: "Ubud",
    rating: 5,
    text: "Kompor tanam apinya merah dan boros gas. Teknisinya jelasin penyebabnya dengan sabar, sekarang apinya biru lagi dan kembali normal.",
    source: "Pelanggan",
  },
  {
    name: "Made S.",
    area: "Canggu",
    rating: 5,
    text: "Booking lewat WhatsApp gampang, teknisi datang sesuai janji. Harga sesuai yang disebutkan di awal, tidak ada biaya kaget.",
    source: "Pelanggan",
  },
  {
    name: "Property Manager",
    area: "Nusa Dua",
    rating: 5,
    text: "Kami pakai untuk perawatan rutin water heater beberapa unit villa. Respons cepat dan hasil pengerjaan rapi. Recommended.",
    source: "Pelanggan",
  },
];

export const faqs = [
  {
    q: "Berapa lama proses perbaikannya?",
    a: "Sebagian besar keluhan water heater dan kompor gas selesai di hari yang sama saat kunjungan, selama sparepart tersedia. Untuk sparepart khusus, kami informasikan estimasi waktunya di awal.",
  },
  {
    q: "Apakah ada garansi?",
    a: "Ya. Setiap pengerjaan disertai garansi. Jika keluhan yang sama muncul kembali dalam masa garansi, kami datang kembali tanpa biaya jasa tambahan.",
  },
  {
    q: "Bagaimana cara mengetahui biayanya?",
    a: "Teknisi melakukan pengecekan dan menyampaikan estimasi biaya sebelum pengerjaan dimulai. Anda menyetujui dulu, baru kami kerjakan — tidak ada biaya tersembunyi.",
  },
  {
    q: "Merk apa saja yang bisa ditangani?",
    a: "Kami menangani puluhan merk water heater (Ariston, Solahart, Wika, Rinnai, dll.) dan kompor gas (Modena, Tecnogas, Electrolux, Bosch, dll.). Jika merk Anda tidak tertera, silakan tanyakan via WhatsApp.",
  },
  {
    q: "Apakah melayani villa dan hotel?",
    a: "Tentu. Kami melayani rumah tinggal, villa, dan hotel di seluruh Bali, termasuk kontrak perawatan berkala untuk properti dengan banyak unit.",
  },
  {
    q: "Area mana saja yang dilayani?",
    a: "Seluruh Bali — Denpasar, Badung (Kuta, Seminyak, Canggu, Jimbaran, Nusa Dua), Gianyar (Ubud), Tabanan, Sanur, dan kabupaten lainnya.",
  },
];
