import Link from "next/link";
import { services, waLink } from "@/lib/site";
import { ServiceIcon } from "./Graphics";
import Reveal, { Stagger } from "./Reveal";

export default function ServicesSection({
  heading = "Layanan Unggulan Kami",
  showAll = false,
}: {
  heading?: string;
  showAll?: boolean;
}) {
  return (
    <section className="section" id="layanan">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Layanan</span>
          <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">{heading}</h2>
          <p className="mt-4 text-ink-soft">
            Satu tim untuk semua kebutuhan air panas dan dapur Anda — dari
            diagnosa, perbaikan, hingga perawatan berkala.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Reveal key={s.slug} as="article" className="card group flex h-full flex-col">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <ServiceIcon type={s.icon} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.short}</p>
              {showAll && (
                <ul className="mt-4 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-ink-soft">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-flame-500" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
              <a
                href={waLink(`Halo Amanah Teknik, saya butuh ${s.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition-colors hover:text-flame-600"
              >
                Konsultasi
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </Reveal>
          ))}
        </Stagger>

        {!showAll && (
          <div className="mt-10 text-center">
            <Link href="/layanan" className="btn-blue">
              Pelajari Semua Layanan
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
