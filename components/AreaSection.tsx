import Link from "next/link";
import { areas, site } from "@/lib/site";
import { BaliGraphic } from "./Graphics";
import Reveal, { Stagger } from "./Reveal";

export default function AreaSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className="section bg-white">
      <div className="container-px grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <span className="eyebrow">Cakupan Area</span>
          <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
            Melayani seluruh {site.region}
          </h2>
          <p className="mt-4 max-w-md text-ink-soft">
            Dari Denpasar sampai pelosok kabupaten, teknisi kami siap datang ke
            rumah, villa, dan hotel Anda.
          </p>

          <Stagger className="mt-6 flex flex-wrap gap-2">
            {(compact ? areas.slice(0, 10) : areas).map((a) => (
              <Reveal
                as="span"
                key={a}
                className="rounded-full border border-brand-100 bg-brand-50 px-3.5 py-1.5 text-sm font-semibold text-brand-700"
              >
                {a}
              </Reveal>
            ))}
          </Stagger>

          {compact && (
            <Link href="/area-layanan" className="btn-blue mt-7">
              Cek Area Anda
            </Link>
          )}
        </Reveal>

        <Reveal className="order-first lg:order-last">
          <div className="rounded-3xl border border-ink/5 bg-brand-50/50 p-6 shadow-soft">
            <BaliGraphic className="w-full" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
