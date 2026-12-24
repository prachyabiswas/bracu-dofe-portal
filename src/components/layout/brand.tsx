import Link from "next/link";

/** Our own drawing of the sun over the hills at Bhatiary. It stands in until the real logos may be used. */
export function HillMark({ className = "h-8 w-10", hill = "fill-white" }: { className?: string; hill?: string }) {
  return (
    <svg viewBox="0 0 40 32" aria-hidden className={className}>
      <circle cx="27" cy="12" r="7.5" className="fill-lamp" />
      <path d="M1,30 L14,11 L21,20 L27,13 L39,30z" className={hill} />
      <path
        d="M4,29 C12,24 15,27 20,24 S25,18 27,15"
        className="fill-none stroke-dawn"
        strokeWidth="1.8"
        strokeDasharray="1.2 3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Brand({ onSky = false }: { onSky?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="The Award at BRAC University, public home page"
      className={`inline-flex min-h-11 items-center gap-3 ${onSky ? "text-day-ink" : "text-white"}`}
    >
      <HillMark />
      <span>
        <span className="block font-head text-lg leading-[1.1] font-bold">The Award</span>
        <span className={`block text-xs ${onSky ? "text-day-text" : "text-dawn-text"}`}>BRAC University</span>
      </span>
    </Link>
  );
}
