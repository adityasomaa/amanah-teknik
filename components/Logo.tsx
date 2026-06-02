import Link from "next/link";
import { site } from "@/lib/site";

export default function Logo({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — beranda`}
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 shadow-glowblue">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          {/* Flame = kompor gas + water heater heat */}
          <path
            d="M12 2.5c1.2 2.4.6 3.9-.6 5.2-1.4 1.5-2.2 2.9-1 5 .4-.9 1-1.5 1.7-1.9-.3 1.6.4 2.5 1.4 3.2 1.7 1.2 2.4 3 1.6 4.9-.7 1.7-2.5 2.9-4.6 2.9-3 0-5.4-2.1-5.4-5.1 0-2.2 1.2-3.7 2.2-5.1-.1 1 .2 1.8.9 2.3.2-2.5.9-4.4 2.4-6 1.2-1.3 1.3-3 0.4-5.3Z"
            fill="#ff7a36"
          />
          <path
            d="M11.4 11.8c1.3 1 2 2.3 1.5 3.7-.4 1.1-1.5 1.8-2.8 1.8-1.6 0-2.8-1.1-2.8-2.6 0-1.6 1.3-2.6 2.2-3.6.2.7.6 1.2 1.2 1.4.1-.3.3-.5.7-.7Z"
            fill="#ffd9b0"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.05rem] font-extrabold tracking-tight ${
            light ? "text-white" : "text-ink"
          }`}
        >
          Amanah Teknik
        </span>
        <span
          className={`text-[0.6rem] font-semibold uppercase tracking-[0.22em] ${
            light ? "text-white/60" : "text-ink-muted"
          }`}
        >
          Water Heater & Kompor
        </span>
      </span>
    </Link>
  );
}
