import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import FaqAccordion from "@/components/FaqAccordion";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Pertanyaan yang sering diajukan seputar layanan service water heater & kompor gas Amanah Teknik di Bali.",
};

export default function FaqPage() {
  // FAQ structured data for SEO.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Pertanyaan yang sering diajukan"
        subtitle="Belum menemukan jawaban? Chat kami via WhatsApp — kami senang membantu."
      />
      <section className="section bg-white">
        <div className="container-px">
          <FaqAccordion />
        </div>
      </section>
      <CTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
