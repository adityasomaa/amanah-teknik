"use client";

import { motion } from "framer-motion";
import { site, telLink, waLink } from "@/lib/site";
import { DotPattern } from "./Graphics";

export default function CTA() {
  return (
    <section className="section">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 px-7 py-14 text-center text-white sm:px-12 sm:py-16"
        >
          <DotPattern className="absolute inset-0 text-white/[0.07]" />
          <div className="pointer-events-none absolute -right-10 top-0 h-60 w-60 rounded-full bg-flame-500/30 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="h-display text-3xl sm:text-4xl">
              Water heater atau kompor bermasalah?
            </h2>
            <p className="mt-4 text-lg text-white/75">
              Chat sekarang, ceritakan keluhannya, dan teknisi kami siap datang ke
              lokasi Anda di {site.region}. Cepat, tepat, dan bergaransi.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={waLink(
                  "Halo Amanah Teknik, saya mau booking service. Keluhan saya: "
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-flame w-full sm:w-auto"
              >
                Booking via WhatsApp
              </a>
              <a href={telLink} className="btn-light w-full sm:w-auto">
                Telepon {site.phoneDisplay}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
