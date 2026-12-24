import type { ComponentProps, ReactNode } from "react";

const CONTROL =
  "block min-h-11 w-full rounded-md border border-edge bg-white px-3 py-2.5 text-body text-ink placeholder:text-muted";

export function Field({ id, label, className = "", children }: { id: string; label: ReactNode; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {children}
    </div>
  );
}

export function Input({ className = "", ...rest }: ComponentProps<"input">) {
  return <input className={`${CONTROL} ${className}`} {...rest} />;
}

export function Textarea({ className = "", ...rest }: ComponentProps<"textarea">) {
  return <textarea className={`${CONTROL} resize-y ${className}`} {...rest} />;
}

export function Select({ className = "", ...rest }: ComponentProps<"select">) {
  return <select className={`${CONTROL} ${className}`} {...rest} />;
}

export function Checkbox({ children, className = "", ...rest }: ComponentProps<"input">) {
  return (
    <label className={`flex min-h-11 cursor-pointer items-center gap-2.5 ${className}`}>
      <input type="checkbox" className="size-5 shrink-0 accent-blue" {...rest} />
      {children}
    </label>
  );
}

/** Says what still has to be filled in before a form can go. */
export function FormError({ children }: { children: ReactNode }) {
  if (!children) return null;
  return (
    <p role="alert" className="font-semibold text-late-ink">
      {children}
    </p>
  );
}
