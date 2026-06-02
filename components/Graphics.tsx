import type { Service } from "@/lib/site";

/* ----------------------------------------------------------------
   Placeholder imagery — all hand-built SVG so the site ships with
   crisp, on-brand graphics instead of stock photos.
-----------------------------------------------------------------*/

export function ServiceIcon({
  type,
  className = "h-7 w-7",
}: {
  type: Service["icon"];
  className?: string;
}) {
  const common = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
  };
  switch (type) {
    case "heater":
      return (
        <svg {...common} aria-hidden>
          <rect x="6" y="3" width="12" height="14" rx="3" />
          <circle cx="12" cy="10" r="2.5" />
          <path d="M9 20c0-1 .8-1.5.8-2.5M15 20c0-1-.8-1.5-.8-2.5M12 20.5v-2" />
        </svg>
      );
    case "stove":
      return (
        <svg {...common} aria-hidden>
          <rect x="3" y="8" width="18" height="12" rx="2.5" />
          <circle cx="8.5" cy="14" r="2.2" />
          <circle cx="15.5" cy="14" r="2.2" />
          <path d="M12 3.5c.8 1.2.4 2-.3 2.7-.7.7-1 1.4-.4 2.3" />
        </svg>
      );
    case "wrench":
      return (
        <svg {...common} aria-hidden>
          <path d="M15.5 5.5a3.5 3.5 0 0 0-4.6 4.3L4 16.7 7.3 20l6.9-6.9a3.5 3.5 0 0 0 4.3-4.6l-2 2-2-2 2-2Z" />
        </svg>
      );
    case "install":
      return (
        <svg {...common} aria-hidden>
          <path d="M3 21h18M6 21V9l6-4 6 4v12" />
          <path d="M10 21v-5h4v5" />
        </svg>
      );
  }
}

function Defs() {
  return (
    <defs>
      <linearGradient id="gBlue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2e7dee" />
        <stop offset="1" stopColor="#134fb0" />
      </linearGradient>
      <linearGradient id="gFlame" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffaa70" />
        <stop offset="1" stopColor="#ff5a14" />
      </linearGradient>
      <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#eef6ff" />
        <stop offset="1" stopColor="#d9eaff" />
      </linearGradient>
    </defs>
  );
}

/* Hero illustration — technician + water heater + stove flame, abstract. */
export function HeroGraphic({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 420" className={className} role="img" aria-label="Ilustrasi teknisi Amanah Teknik">
      <Defs />
      <circle cx="240" cy="210" r="200" fill="url(#gSky)" />
      <circle cx="240" cy="210" r="200" fill="none" stroke="#bcd9ff" strokeDasharray="2 10" />

      {/* Water heater unit */}
      <g transform="translate(96 78)">
        <rect x="0" y="0" width="120" height="170" rx="22" fill="#fff" stroke="#16438c" strokeWidth="3" />
        <rect x="0" y="0" width="120" height="170" rx="22" fill="url(#gBlue)" opacity="0.08" />
        <circle cx="60" cy="58" r="26" fill="url(#gBlue)" />
        <circle cx="60" cy="58" r="26" fill="none" stroke="#fff" strokeWidth="3" opacity="0.5" />
        <path d="M60 44c5 7 2 10-1 13s-2 7 1 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="30" y="104" width="60" height="10" rx="5" fill="#d9eaff" />
        <rect x="30" y="124" width="40" height="8" rx="4" fill="#eef6ff" />
        <circle cx="92" cy="150" r="6" fill="#ff5a14" />
      </g>

      {/* Stove with flame */}
      <g transform="translate(248 150)">
        <rect x="0" y="60" width="150" height="92" rx="18" fill="#fff" stroke="#16438c" strokeWidth="3" />
        <rect x="0" y="60" width="150" height="92" rx="18" fill="url(#gBlue)" opacity="0.06" />
        <ellipse cx="48" cy="104" rx="22" ry="9" fill="#d9eaff" />
        <ellipse cx="104" cy="104" rx="22" ry="9" fill="#d9eaff" />
        {/* flames */}
        <g className="animate-flicker" style={{ transformOrigin: "48px 96px" }}>
          <path d="M48 70c10 14 5 20-2 25 4-1 7-3 9-7 2 7-2 12-7 14 8 1 16-5 16-15 0-9-9-13-16-17Z" fill="url(#gFlame)" />
        </g>
        <g className="animate-flicker" style={{ transformOrigin: "104px 96px", animationDelay: "0.5s" }}>
          <path d="M104 74c8 11 4 16-2 20 3-1 6-2 7-5 2 5-1 9-5 11 6 1 13-4 13-12 0-7-7-11-13-14Z" fill="url(#gFlame)" />
        </g>
      </g>

      {/* Spark / tools accent */}
      <g stroke="#16438c" strokeWidth="3" strokeLinecap="round">
        <path d="M398 70l14-14M404 64h-20M404 64v20" opacity="0.5" />
      </g>
      <circle cx="120" cy="300" r="8" fill="#ff5a14" />
      <circle cx="360" cy="330" r="5" fill="#2e7dee" />
    </svg>
  );
}

export function WaterHeaterGraphic({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 240" className={className} role="img" aria-label="Service water heater">
      <Defs />
      <rect x="0" y="0" width="320" height="240" rx="24" fill="url(#gSky)" />
      <g transform="translate(110 38)">
        <rect x="0" y="0" width="100" height="150" rx="20" fill="#fff" stroke="#16438c" strokeWidth="3" />
        <circle cx="50" cy="50" r="24" fill="url(#gBlue)" />
        <path d="M50 36c5 7 2 10-1 13s-2 7 1 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="24" y="92" width="52" height="9" rx="4.5" fill="#d9eaff" />
        <rect x="24" y="110" width="34" height="7" rx="3.5" fill="#eef6ff" />
        <circle cx="78" cy="132" r="5" fill="#ff5a14" />
      </g>
      <path d="M40 200c20-8 40-8 60 0M220 200c20-8 40-8 60 0" stroke="#2e7dee" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
    </svg>
  );
}

export function StoveGraphic({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 240" className={className} role="img" aria-label="Service kompor gas">
      <Defs />
      <rect x="0" y="0" width="320" height="240" rx="24" fill="url(#gSky)" />
      <g transform="translate(70 70)">
        <rect x="0" y="40" width="180" height="110" rx="18" fill="#fff" stroke="#16438c" strokeWidth="3" />
        <ellipse cx="56" cy="92" rx="28" ry="11" fill="#d9eaff" />
        <ellipse cx="128" cy="92" rx="28" ry="11" fill="#d9eaff" />
        <g className="animate-flicker" style={{ transformOrigin: "56px 80px" }}>
          <path d="M56 44c12 16 6 24-2 30 5-1 8-4 10-8 3 8-2 14-8 17 10 1 19-6 19-18 0-11-11-15-19-21Z" fill="url(#gFlame)" />
        </g>
        <g className="animate-flicker" style={{ transformOrigin: "128px 80px", animationDelay: "0.4s" }}>
          <path d="M128 50c9 12 5 18-2 22 4-1 6-3 8-6 2 6-1 10-6 13 7 1 14-5 14-14 0-8-8-12-14-15Z" fill="url(#gFlame)" />
        </g>
      </g>
    </svg>
  );
}

/* Stylised Bali outline for the service-area section. */
export function BaliGraphic({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 220" className={className} role="img" aria-label="Peta layanan Bali">
      <Defs />
      <path
        d="M44 120c10-22 34-30 60-26 18 3 30-8 52-10 26-2 40 10 66 8 22-2 30-16 52-12 20 4 30 22 26 40-4 16-22 22-40 24-22 2-34 16-58 16-28 0-40-14-66-14-22 0-34 12-56 8-26-4-44-22-36-44Z"
        fill="url(#gBlue)"
        opacity="0.18"
      />
      <path
        d="M44 120c10-22 34-30 60-26 18 3 30-8 52-10 26-2 40 10 66 8 22-2 30-16 52-12 20 4 30 22 26 40-4 16-22 22-40 24-22 2-34 16-58 16-28 0-40-14-66-14-22 0-34 12-56 8-26-4-44-22-36-44Z"
        fill="none"
        stroke="#1763d6"
        strokeWidth="2"
        strokeDasharray="3 7"
      />
      {[
        [120, 110],
        [180, 96],
        [232, 118],
        [150, 140],
        [262, 92],
        [96, 132],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="6" fill="#ff5a14" />
          <circle cx={x} cy={y} r="6" fill="none" stroke="#ff5a14" strokeWidth="2" opacity="0.4">
            <animate attributeName="r" values="6;14" dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;0" dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
    </svg>
  );
}

/* Decorative background dots grid. */
export function DotPattern({ className = "" }: { className?: string }) {
  return (
    <svg className={className} aria-hidden width="100%" height="100%">
      <defs>
        <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dots)" />
    </svg>
  );
}
