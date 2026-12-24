import Link from "next/link";
import { Landscape } from "@/components/landscape/landscape";
import { lightsAt } from "@/components/landscape/trail";
import { CERTIFICATES, MATI_TA_BATCH } from "@/data/programme";
import { programmeTotals } from "@/lib/programme";

const totals = programmeTotals();

const STAGES: { people: number; title: string; detail: string; href?: string }[] = [
  { people: totals.tarc, title: "At TARC, Savar", detail: "Fall 2026 batch, end of week 12" },
  { people: MATI_TA_BATCH.needWeeks, title: "Back on campus", detail: "Still finishing their weeks" },
  { people: MATI_TA_BATCH.needForm, title: "In leader review", detail: "Weeks complete, forms missing" },
  { people: MATI_TA_BATCH.cleared, title: "Cleared for Mati-Ta", detail: "Leaving 21 January", href: "/journey" },
  { people: CERTIFICATES, title: "Bronze awarded", detail: "Certificates, Spring 2026 batch", href: "/reports" },
];

const LEVELS = [
  { name: "Bronze", value: totals.bronze, dot: "bg-[#c67a42]" },
  { name: "Silver", value: totals.silver, dot: "bg-silver" },
  { name: "Gold", value: "not open yet", dot: "border-2 border-gold" },
];

/** The Bronze road with a light for every ten people, standing where they are today. */
export function RouteBand() {
  return (
    <section className="bg-dawn-dark text-white">
      <div className="relative overflow-hidden border-t border-dawn-line bg-dawn">
        <div className="absolute right-0 -bottom-px aspect-[1440/800] w-[max(100%,860px)]">
          <Landscape light="dawn" signs lights={STAGES.flatMap((stage, i) => lightsAt(i, stage.people))} />
        </div>
        <div className="wrap relative flex flex-wrap items-start justify-between gap-x-10 gap-y-4 pt-7.5 pb-[clamp(280px,29vw,470px)]">
          <div>
            <h1 className="title-1">Where everyone is today</h1>
            <p className="mt-2 text-lead text-dawn-text">
              Thursday 24 December 2026. {totals.everyone} participants in {totals.groups} groups. On the route below, one light
              is about ten people.
            </p>
          </div>
          <dl className="flex flex-wrap gap-x-8 gap-y-2 pt-3">
            {LEVELS.map((level) => (
              <div key={level.name} className="flex items-center gap-2.25">
                <span aria-hidden className={`size-3.5 rounded-full ${level.dot}`} />
                <dt>{level.name}</dt>
                <dd className={typeof level.value === "number" ? "font-bold" : ""}>{level.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <ol
        aria-label="Bronze participants at each stage"
        className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-y-5 pt-1.5 pb-7.5"
      >
        {STAGES.map((stage, i) => (
          <li key={stage.title} className="pr-3.5 pl-[max(16px,3.4vw)]">
            <span className="figure block text-[38px]">{stage.people}</span>
            <strong className="mt-1.5 block text-base font-semibold">
              {stage.href ? (
                <Link href={stage.href} className="underline underline-offset-3 hover:text-lamp">
                  {i + 1}. {stage.title}
                </Link>
              ) : (
                `${i + 1}. ${stage.title}`
              )}
            </strong>
            <span className="text-dawn-text">{stage.detail}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
