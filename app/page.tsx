import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import ServicesSection from "@/components/ServicesSection";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import AreaSection from "@/components/AreaSection";
import Reviews from "@/components/Reviews";
import CTA from "@/components/CTA";
import BrandsMarquee from "@/components/BrandsMarquee";
import Reveal from "@/components/Reveal";
import { brands } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesSection />

      {/* Brands */}
      <section className="section bg-white">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Dukungan Merk</span>
            <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
              Menangani puluhan merk ternama
            </h2>
            <p className="mt-4 text-ink-soft">
              Standar pabrikan untuk water heater dan kompor gas — built-in
              maupun standing.
            </p>
          </Reveal>
        </div>
        <div className="mt-10 space-y-3">
          <BrandsMarquee items={brands.waterHeater} />
          <BrandsMarquee items={brands.kompor} />
        </div>
      </section>

      <WhyUs />
      <Process />
      <AreaSection compact />
      <Reviews />
      <CTA />
    </>
  );
}
