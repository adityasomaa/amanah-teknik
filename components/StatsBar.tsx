import { stats } from "@/lib/site";
import Reveal, { Stagger } from "./Reveal";

export default function StatsBar() {
  return (
    <section className="relative z-10 -mt-8">
      <div className="container-px">
        <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/5 bg-ink/5 shadow-soft lg:grid-cols-4">
          {stats.map((s) => (
            <Reveal key={s.label} className="bg-white px-5 py-7 text-center">
              <p className="font-display text-3xl font-extrabold text-brand-700 sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-ink-muted">{s.label}</p>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
