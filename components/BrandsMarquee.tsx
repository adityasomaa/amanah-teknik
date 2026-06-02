"use client";

const all = (items: string[]) => [...items, ...items];

export default function BrandsMarquee({ items }: { items: string[] }) {
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee gap-3">
        {all(items).map((b, i) => (
          <span
            key={`${b}-${i}`}
            className="whitespace-nowrap rounded-full border border-ink/10 bg-white px-5 py-2.5 text-sm font-semibold text-ink-soft shadow-sm"
          >
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}
