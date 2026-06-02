import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServicesSection from "@/components/ServicesSection";
import Process from "@/components/Process";
import CTA from "@/components/CTA";
import BrandsMarquee from "@/components/BrandsMarquee";
import Reveal from "@/components/Reveal";
import { WaterHeaterGraphic, StoveGraphic } from "@/components/Graphics";
import { brands, services, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Service water heater (listrik, gas, solar) & kompor gas (built-in/standing), maintenance, sparepart original, dan instalasi di Bali.",
};

const detail = [
  {
    service: services[0],
    graphic: <WaterHeaterGraphic className="w-full" />,
    flip: false,
  },
  {
    service: services[1],
    graphic: <StoveGraphic className="w-full" />,
    flip: true,
  },
];

export default function LayananPage() {
  return (
    <>
      <PageHeader
        eyebrow="Layanan"
        title="Solusi lengkap water heater & kompor gas"
        subtitle="Dari air yang tidak panas sampai api kompor yang merah — kami diagnosa, perbaiki, dan rawat dengan standar pabrikan."
      />

      <ServicesSection heading="Apa yang kami kerjakan" showAll />

      {/* Detailed alternating blocks */}
      <section className="section bg-white">
        <div className="container-px space-y-20">
          {detail.map(({ service, graphic, flip }) => (
            <div
              key={service.slug}
              className="grid items-center gap-10 lg:grid-cols-2"
            >
              <Reveal className={flip ? "lg:order-last" : ""}>
                <div className="rounded-3xl border border-ink/5 bg-brand-50/50 p-6 shadow-soft">
                  {graphic}
                </div>
              </Reveal>
              <Reveal>
                <h2 className="h-display text-2xl text-ink sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-3 text-ink-soft">{service.short}</p>
                <ul className="mt-5 space-y-2.5">
                  {service.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-ink-soft">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-flame-500" />
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(`Halo Amanah Teknik, saya butuh ${service.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-flame mt-7"
                >
                  Konsultasi {service.title}
                </a>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* Brands */}
      <section className="section">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Dukungan Merk</span>
            <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
              Merk yang kami tangani
            </h2>
          </Reveal>
        </div>
        <div className="mt-10 space-y-3">
          <BrandsMarquee items={brands.waterHeater} />
          <BrandsMarquee items={brands.kompor} />
        </div>
      </section>

      <Process />
      <CTA />
    </>
  );
}
