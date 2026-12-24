import Link from "next/link";
import { Landscape } from "@/components/landscape/landscape";
import { Brand } from "@/components/layout/brand";
import { ButtonLink } from "@/components/ui/button";

const LINKS = [
  { href: "#sections", name: "What you do" },
  { href: "#route", name: "The five steps" },
  { href: "#levels", name: "Levels" },
  { href: "#notices", name: "Notices" },
];

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-day text-day-ink">
      <div className="absolute right-0 -bottom-px aspect-[1440/800] w-[max(100%,920px)]">
        <Landscape light="day" walkers />
      </div>
      <div className="relative">
        <header className="wrap flex flex-wrap items-center justify-between gap-x-7 gap-y-2 pt-4 pb-3">
          <Brand onSky />
          <nav aria-label="Main" className="flex flex-wrap items-center gap-x-6 gap-y-1 text-base font-semibold">
            {LINKS.map(({ href, name }) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center hover:underline phone:hidden">
                {name}
              </a>
            ))}
            <Link
              href="/sign-in"
              className="inline-flex min-h-11 items-center rounded-md bg-white px-5 font-bold hover:bg-deep-text"
            >
              Sign in
            </Link>
          </nav>
        </header>
        <div className="wrap pt-[clamp(28px,4vw,52px)] pb-[clamp(270px,21.5vw,360px)]">
          <h1 className="max-w-[760px] font-head text-[clamp(38px,4.7vw,64px)] leading-[1.04] font-bold tracking-[-0.01em] text-balance">
            The Duke of Edinburgh&apos;s International Award at BRAC University
          </h1>
          <p className="mt-5.5 max-w-[560px] text-[19px] leading-normal font-medium text-pretty text-day-text">
            Learn a skill, stay active and serve your community. Then take on the hills at Bhatiary. Bronze begins in your
            residential semester at TARC.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/sign-in" look="navy" size="large">
              Sign in to your record
            </ButtonLink>
            <ButtonLink href="#route" look="white" size="large" className="phone:hidden">
              See the five steps
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
