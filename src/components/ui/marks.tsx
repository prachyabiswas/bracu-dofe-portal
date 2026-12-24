import type { ReactNode } from "react";
import type { Status } from "@/lib/progress";

/** Shape and colour both change with the status, so that nobody has to tell green from red. */
const STATUS_MARK: Record<Status, string> = {
  "on-track": "rounded-full bg-green",
  behind: "rounded-full border-2 border-lamp-ink bg-lamp",
  "far-behind": "rotate-45 scale-90 bg-late",
};

export function StatusMark({ status, title, className = "size-2.5" }: { status: Status; title?: string; className?: string }) {
  return <span aria-hidden title={title} className={`inline-block shrink-0 ${STATUS_MARK[status]} ${className}`} />;
}

/** Explains the marks in a picture. */
export function Key({ items, className = "" }: { items: { mark: ReactNode; text: ReactNode }[]; className?: string }) {
  return (
    <ul aria-label="Key" className={`flex flex-wrap gap-x-6 gap-y-1.5 text-sm ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-2">
          {item.mark}
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

const PILLS = {
  bronze: "bg-bronze-soft text-bronze-ink",
  late: "bg-late-soft text-late-ink",
  good: "bg-green-soft text-green-ink",
};

export function Pill({ tone, children }: { tone: keyof typeof PILLS; children: ReactNode }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-1 text-note font-semibold whitespace-nowrap ${PILLS[tone]}`}>
      {children}
    </span>
  );
}

export function CountBadge({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-lamp px-1.75 py-px text-xs font-bold text-lamp-dark">{children}</span>;
}

const NOTICES = {
  good: "bg-green-soft text-green-ink",
  wait: "bg-lamp-soft text-lamp-dark",
  plain: "bg-line-soft text-ink",
  stop: "bg-late-soft text-late-ink",
};

/** Tells the person what has just happened, and says it aloud to a screen reader. */
export function Notice({ tone = "good", className = "", children }: { tone?: keyof typeof NOTICES; className?: string; children: ReactNode }) {
  return (
    <div role="status" className={`rounded-lg px-4 py-3.5 ${NOTICES[tone]} ${className}`}>
      {children}
    </div>
  );
}

export function Tick({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`shrink-0 ${className}`}>
      <circle cx="12" cy="12" r="11" className="fill-green" />
      <path d="M7,12.5 l3.4,3.4 L17,9" className="fill-none stroke-white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** What a participant has ready for the Adventurous Journey. */
export function ReadyList({ items, className = "" }: { items: { text: string; done: boolean }[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.text} className="flex items-center gap-3 border-t border-line-soft py-2.25">
          {item.done ? (
            <Tick />
          ) : (
            <span aria-hidden className="size-5.5 shrink-0 rounded-full border-[1.6px] border-edge" />
          )}
          <span>
            {item.text}
            <span className="sr-only">{item.done ? ": done" : ": still to do"}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ProgressBar({ value, max, className = "h-2" }: { value: number; max: number; className?: string }) {
  return (
    <span aria-hidden className={`block overflow-hidden rounded-full bg-track ${className}`}>
      <span className="block h-full rounded-full bg-green" style={{ width: `${(value / max) * 100}%` }} />
    </span>
  );
}
