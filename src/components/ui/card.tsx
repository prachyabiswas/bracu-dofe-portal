import type { ReactNode } from "react";

type Props = { title: string; note?: ReactNode; className?: string; children: ReactNode };

/** A white panel with a title, and a short note beside it or under it. */
export function Card({ title, note, className = "", children }: Props) {
  return (
    <section className={`card px-6 py-5.5 ${className}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="title-2">{title}</h2>
        {note && <p className="text-muted">{note}</p>}
      </div>
      {children}
    </section>
  );
}
