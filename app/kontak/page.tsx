import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { site, telLink, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Amanah Teknik untuk service water heater & kompor gas di Bali. WhatsApp 0823-3975-5789, layanan ke rumah, villa, dan hotel.",
};

function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.02ZM12.04 20.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43-.14-.01-.31-.01-.48-.01a.92.92 0 0 0-.67.31c-.23.25-.88.86-.88 2.1 0 1.24.9 2.43 1.03 2.6.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

const contacts = [
  {
    label: "WhatsApp",
    value: site.phoneDisplay,
    href: waLink("Halo Amanah Teknik, saya ingin booking service."),
    cta: "Chat sekarang",
    accent: "bg-[#25D366]",
  },
  {
    label: "Telepon",
    value: site.phoneDisplay,
    href: telLink,
    cta: "Telepon",
    accent: "bg-brand-600",
  },
];

export default function KontakPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kontak"
        title="Mari kami bantu perbaiki"
        subtitle="Isi form di bawah atau langsung chat WhatsApp. Teknisi kami siap menjadwalkan kunjungan ke lokasi Anda."
      />

      <section className="section bg-white">
        <div className="container-px grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          {/* Left: contact details */}
          <Reveal className="space-y-4">
            <h2 className="h-display text-2xl text-ink sm:text-3xl">
              Informasi kontak
            </h2>
            <p className="text-ink-soft">
              Pengiriman form akan diarahkan ke WhatsApp kami agar respon lebih
              cepat dan riwayat percakapan tersimpan di ponsel Anda.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.label === "WhatsApp" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="card group block transition-transform hover:-translate-y-1"
                >
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-xl text-white ${c.accent}`}
                  >
                    {c.label === "WhatsApp" ? (
                      <WaIcon />
                    ) : (
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                        <path d="M22 16.9v2a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 3.2 2 2 0 0 1 4.1 1h2a2 2 0 0 1 2 1.7c.1 1 .4 1.8.7 2.7a2 2 0 0 1-.5 2.1L7.1 8.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.7.6 2.7.7a2 2 0 0 1 1.7 2Z" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wide text-ink-muted">
                    {c.label}
                  </p>
                  <p className="text-lg font-extrabold text-ink">{c.value}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-brand-700 group-hover:text-flame-600">
                    {c.cta} <span aria-hidden>→</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="card">
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="font-semibold text-ink-muted">Jam operasional</dt>
                  <dd className="text-right font-semibold text-ink">{site.hours}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-ink/5 pt-3">
                  <dt className="font-semibold text-ink-muted">Area</dt>
                  <dd className="text-right font-semibold text-ink">
                    Seluruh {site.region}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-ink/5 pt-3">
                  <dt className="font-semibold text-ink-muted">Layanan</dt>
                  <dd className="text-right font-semibold text-ink">
                    Rumah · Villa · Hotel
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
