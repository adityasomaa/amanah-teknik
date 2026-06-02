"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { site, waLink, telLink } from "@/lib/site";
import { HeroGraphic, DotPattern } from "./Graphics";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/60 to-[var(--bg)] pt-28 sm:pt-36">
      <DotPattern className="absolute inset-0 text-brand-900/[0.04]" />
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-brand-300/30 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-40 h-72 w-72 rounded-full bg-flame-300/25 blur-3xl" />

      <div className="container-px relative grid items-center gap-12 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="eyebrow">Spesialis Bali</span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft">
              <Dot /> Garansi pengerjaan
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
            className="h-display mt-5 text-4xl text-ink sm:text-5xl lg:text-[3.4rem]"
          >
            Service{" "}
            <span className="relative whitespace-nowrap text-brand-700">
              Water Heater
            </span>{" "}
            &amp;{" "}
            <span className="relative whitespace-nowrap text-flame-600">
              Kompor Gas
              <svg
                viewBox="0 0 220 12"
                className="absolute -bottom-2 left-0 h-2.5 w-full text-flame-400"
                preserveAspectRatio="none"
              >
                <path d="M2 9c50-7 166-7 216 0" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>{" "}
            di {site.region}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.12 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft text-pretty"
          >
            Perbaikan cepat, tepat, dan bergaransi langsung di rumah, villa,
            maupun hotel Anda. Teknisi berpengalaman, sparepart original, harga
            jelas di depan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.18 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href={waLink(
                "Halo Amanah Teknik, saya mau booking service. Keluhan saya: "
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-flame"
            >
              Booking via WhatsApp
            </a>
            <Link href="/layanan" className="btn-ghost">
              Lihat Layanan
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted"
          >
            <span className="inline-flex items-center gap-2"><Check /> Datang ke lokasi</span>
            <span className="inline-flex items-center gap-2"><Check /> 30+ merk didukung</span>
            <span className="inline-flex items-center gap-2"><Check /> {site.hours.split("·")[0]}</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="relative"
        >
          <div className="animate-float">
            <HeroGraphic className="mx-auto w-full max-w-md drop-shadow-xl" />
          </div>

          {/* Floating rating card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute -bottom-2 left-2 rounded-2xl border border-ink/5 bg-white/90 px-4 py-3 shadow-soft backdrop-blur sm:left-6"
          >
            <p className="text-2xl font-extrabold text-ink">5.0★</p>
            <p className="text-xs text-ink-muted">Rating pelanggan</p>
          </motion.div>

          {/* Floating response card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="absolute -top-1 right-2 rounded-2xl border border-ink/5 bg-white/90 px-4 py-3 shadow-soft backdrop-blur sm:right-4"
          >
            <p className="text-sm font-extrabold text-brand-700">Respon cepat</p>
            <p className="text-xs text-ink-muted">via WhatsApp</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Dot() {
  return <span className="h-1.5 w-1.5 rounded-full bg-flame-500" />;
}
function Check() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-brand-600" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m20 6-11 11-5-5" />
    </svg>
  );
}
