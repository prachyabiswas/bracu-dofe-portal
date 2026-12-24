import Link from "next/link";
import type { ComponentProps } from "react";

const LOOKS = {
  primary: "border-blue bg-blue text-white hover:border-blue-ink hover:bg-blue-ink",
  plain: "border-edge bg-white text-blue-ink hover:bg-blue-wash",
  decline: "border-edge bg-white text-late-ink hover:bg-late-soft",
  lamp: "border-lamp bg-lamp text-lamp-dark hover:border-lamp-line hover:bg-lamp-line",
  brown: "border-lamp-dark bg-lamp-dark text-white hover:border-lamp-ink hover:bg-lamp-ink",
  navy: "border-blue-ink bg-blue-ink text-white hover:border-deep-dark hover:bg-deep-dark",
  white: "border-white bg-white text-day-ink hover:border-deep-text hover:bg-deep-text",
};

const SIZES = {
  small: "min-h-11 px-3.5 text-sm",
  normal: "min-h-11 px-[18px] text-body",
  large: "min-h-12 px-6 text-base",
};

type Style = { look?: keyof typeof LOOKS; size?: keyof typeof SIZES };

function style({ look = "primary", size = "normal" }: Style, className = "") {
  return `inline-flex items-center justify-center gap-2 rounded-md border text-center font-semibold leading-tight ${LOOKS[look]} ${SIZES[size]} ${className}`;
}

export function Button({ look, size, className, ...rest }: Style & ComponentProps<"button">) {
  return <button type="button" className={style({ look, size }, className)} {...rest} />;
}

export function ButtonLink({ look, size, className, ...rest }: Style & ComponentProps<typeof Link>) {
  return <Link className={style({ look, size }, className)} {...rest} />;
}
