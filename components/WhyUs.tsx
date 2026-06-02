import { whyUs } from "@/lib/site";
import Reveal, { Stagger } from "./Reveal";

export default function WhyUs() {
  return (
    <section className="section bg-white">
      <div className="container-px grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <span className="eyebrow">Kenapa Amanah Teknik</span>
          <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
            Nama kami adalah janji kami
          </h2>
          <p className="mt-4 max-w-md text-ink-soft">
            “Amanah” berarti dapat dipercaya. Kami menjaga itu lewat diagnosa
            yang jujur, harga transparan, dan hasil kerja yang bergaransi —
            supaya Anda tenang menyerahkan perangkat ke kami.
          </p>
        </Reveal>

        <Stagger className="grid gap-4 sm:grid-cols-2">
          {whyUs.map((w, i) => (
            <Reveal key={w.title} className="card h-full">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-flame-400 to-flame-600 font-display text-sm font-extrabold text-white">
                0{i + 1}
              </span>
              <h3 className="mt-4 text-base font-bold text-ink">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.body}</p>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
