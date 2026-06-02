import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import Reveal, { Stagger } from "@/components/Reveal";
import { BaliGraphic } from "@/components/Graphics";
import { areas, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Area Layanan",
  description:
    "Amanah Teknik melayani service water heater & kompor gas di seluruh Bali: Denpasar, Badung, Gianyar, Tabanan, dan sekitarnya.",
};

export default function AreaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Area Layanan"
        title="Teknisi datang ke seluruh Bali"
        subtitle="Cek apakah lokasi Anda termasuk dalam cakupan layanan kami. Bila kota Anda tidak tertera, tanyakan saja via WhatsApp."
      />

      <section className="section bg-white">
        <div className="container-px grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="rounded-3xl border border-ink/5 bg-brand-50/50 p-6 shadow-soft">
              <BaliGraphic className="w-full" />
            </div>
          </Reveal>
          <Reveal>
            <h2 className="h-display text-3xl text-ink sm:text-4xl">
              16 kabupaten/kota terjangkau
            </h2>
            <p className="mt-4 text-ink-soft">
              Kami melayani panggilan ke rumah, villa, dan hotel di seluruh{" "}
              {site.region}. Jadwalkan kunjungan teknisi dengan satu pesan
              WhatsApp.
            </p>
            <a
              href={waLink("Halo Amanah Teknik, apakah melayani area saya?")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-flame mt-7"
            >
              Tanya Ketersediaan Area
            </a>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Daftar Area</span>
            <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
              Daftar wilayah layanan
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {areas.map((a) => (
              <Reveal
                key={a}
                className="flex items-center gap-3 rounded-2xl border border-ink/5 bg-white px-4 py-3.5 shadow-sm"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand-700">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="2.4" />
                  </svg>
                </span>
                <span className="text-sm font-semibold text-ink">{a}</span>
              </Reveal>
            ))}
          </Stagger>
        </div>
      </section>

      <CTA />
    </>
  );
}
