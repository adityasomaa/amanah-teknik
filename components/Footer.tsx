import Link from "next/link";
import Logo from "./Logo";
import { nav, site, telLink, waLink, areas, services } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-flame-500/15 blur-3xl" />

      <div className="container-px relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              {site.description}
            </p>
            <a
              href={waLink("Halo Amanah Teknik, saya butuh teknisi.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-flame mt-6"
            >
              Pesan Teknisi Sekarang
            </a>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/40">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-sm text-white/70 transition-colors hover:text-flame-400"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/40">
              Layanan
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href="/layanan"
                    className="text-sm text-white/70 transition-colors hover:text-flame-400"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/40">
              Kontak
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li>
                <a href={telLink} className="hover:text-flame-400">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-flame-400"
                >
                  WhatsApp · {site.phoneDisplay}
                </a>
              </li>
              <li className="text-white/70">{site.hours}</li>
              <li className="text-white/70">Melayani seluruh {site.region}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-xs leading-relaxed text-white/40">
            Area layanan: {areas.join(" · ")}
          </p>
          <div className="mt-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} {site.name}. Hak cipta dilindungi.
            </p>
            <p className="text-xs text-white/40">
              Spesialis Service Water Heater &amp; Kompor Gas Bali
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
