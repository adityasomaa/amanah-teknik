export default function Stars({
  rating = 5,
  className = "h-4 w-4",
}: {
  rating?: number;
  className?: string;
}) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} dari 5 bintang`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={`${className} ${i < rating ? "text-flame-500" : "text-ink/15"}`}
          fill="currentColor"
          aria-hidden
        >
          <path d="m12 2 2.9 6.26L21.5 9.3l-4.75 4.46L17.9 21 12 17.5 6.1 21l1.15-7.24L2.5 9.3l6.6-1.04L12 2Z" />
        </svg>
      ))}
    </span>
  );
}
