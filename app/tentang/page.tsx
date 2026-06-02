import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import WhyUs from "@/components/WhyUs";
import CTA from "@/components/CTA";
import Reveal, { Stagger } from "@/components/Reveal";
import { HeroGraphic } from "@/components/Graphics";
import { site, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Amanah Teknik — pusat service water heater & kompor gas di Bali. Kenali nilai, komitmen, dan keunggulan kami.",
};

const values = [
  {
    title: "Amanah",
    body: "Kami menjaga kepercayaan dengan diagnosa jujur dan rekomendasi yang benar-benar Anda butuhkan.",
  },
  {
    title: "Profesional",
    body: "Teknisi terlatih, peralatan memadai, dan pengerjaan rapi sesuai standar pabrikan.",
  },
  {
    title: "Transparan",
    body: "Estimasi biaya disampaikan di awal. Tidak ada tambahan biaya tanpa persetujuan Anda.",
  },
];

export default function TentangPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tentang Kami"
        title="Teknisi yang amanah untuk rumah & properti Anda"
        subtitle="Lebih dari sekadar memperbaiki — kami menjaga kenyamanan dan keamanan air panas serta dapur Anda."
      />

      <section className="section bg-white">
        <div className="container-px grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">Cerita Kami</span>
            <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
              Spesialis air panas &amp; dapur di Bali
            </h2>
            <div className="mt-5 space-y-4 text-ink-soft">
              <p>
                {site.name} hadir sebagai pusat service water heater dan kompor
                gas terpercaya di Bali. Berawal dari keinginan memberi layanan
                perbaikan yang jujur dan tidak mengecewakan, kami tumbuh
                mengandalkan satu hal: kepercayaan pelanggan.
              </p>
              <p>
                Kami melayani rumah tinggal, villa, dan hotel — dari keluhan
                sederhana seperti api kompor mengecil hingga water heater yang
                mati total. Setiap pekerjaan kami kerjakan dengan sparepart
                original dan kami sertai garansi.
              </p>
              <p>
                Bagi kami, “amanah” bukan sekadar nama. Itu cara kami bekerja
                setiap hari.
              </p>
            </div>
          </Reveal>

          <Reveal className="order-first lg:order-last">
            <div className="rounded-3xl border border-ink/5 bg-brand-50/50 p-8 shadow-soft">
              <HeroGraphic className="w-full" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Nilai Kami</span>
            <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
              Tiga hal yang kami pegang
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} className="card h-full">
                <span className="font-display text-3xl font-extrabold text-brand-100">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-lg font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.body}</p>
              </Reveal>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-ink py-16 text-white">
        <div className="container-px">
          <Stagger className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s) => (
              <Reveal key={s.label} className="text-center">
                <p className="font-display text-4xl font-extrabold text-flame-400">
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-white/60">{s.label}</p>
              </Reveal>
            ))}
          </Stagger>
        </div>
      </section>

      <WhyUs />
      <CTA />
    </>
  );
}
