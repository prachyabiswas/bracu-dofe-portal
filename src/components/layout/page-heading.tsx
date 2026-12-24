import type { ReactNode } from "react";

/** The title of an office page, what the page is for, and the one thing people come to do. */
export function PageHeading({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-5.5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 print:hidden">
      <div>
        <h1 className="title-1">{title}</h1>
        <p className="mt-1.5 text-lead text-muted">{children}</p>
      </div>
      {action}
    </div>
  );
}
