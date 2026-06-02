"use client";

import { motion } from "framer-motion";
import { reviews } from "@/lib/site";
import Stars from "./Stars";
import Reveal, { Stagger } from "./Reveal";

export default function Reviews() {
  return (
    <section className="section bg-white">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Ulasan Pelanggan</span>
          <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
            Dipercaya pelanggan di seluruh Bali
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <Stars rating={5} className="h-5 w-5" />
            <span className="text-sm font-semibold text-ink-soft">
              5.0 rata-rata · pengerjaan amanah &amp; bergaransi
            </span>
          </div>
        </Reveal>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <Reveal key={r.name + r.text} as="article" className="card flex h-full flex-col">
              <Stars rating={r.rating} />
              <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">
                “{r.text}”
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-ink/5 pt-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 font-bold text-brand-700">
                  {r.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{r.name}</p>
                  <p className="text-xs text-ink-muted">
                    {r.area ? `${r.area} · ` : ""}
                    {r.source}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
