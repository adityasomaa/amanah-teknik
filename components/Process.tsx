import Reveal, { Stagger } from "./Reveal";

const steps = [
  {
    title: "Hubungi via WhatsApp",
    body: "Ceritakan keluhan dan lokasi Anda. Kami bantu jadwalkan kunjungan teknisi.",
  },
  {
    title: "Diagnosa & Estimasi",
    body: "Teknisi mengecek unit di lokasi, lalu menyampaikan penyebab dan estimasi biaya.",
  },
  {
    title: "Perbaikan",
    body: "Setelah Anda setujui, perbaikan dikerjakan dengan sparepart original.",
  },
  {
    title: "Garansi",
    body: "Unit kembali normal dan pengerjaan kami garansi. Tenang dan tanpa biaya kaget.",
  },
];

export default function Process() {
  return (
    <section className="section">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Alur Layanan</span>
          <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
            Mudah, dari chat sampai bergaransi
          </h2>
        </Reveal>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} className="relative">
              <div className="card h-full">
                <span className="font-display text-4xl font-extrabold text-brand-100">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-base font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </div>
              {i < steps.length - 1 && (
                <span className="absolute right-[-14px] top-1/2 hidden -translate-y-1/2 text-2xl text-brand-200 lg:block">
                  →
                </span>
              )}
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
