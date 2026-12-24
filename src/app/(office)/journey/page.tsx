import type { Metadata } from "next";
import { CampDays } from "@/components/journey/camp-days";
import { ChaseList } from "@/components/journey/chase-list";
import { Crew } from "@/components/journey/crew";
import { MedicalNotes } from "@/components/journey/medical-notes";
import { Readiness } from "@/components/journey/readiness";
import { RollCall } from "@/components/journey/roll-call";
import { CAMP_LIGHTS } from "@/components/landscape/geometry";
import { Landscape } from "@/components/landscape/landscape";
import { JOURNEY } from "@/data/journey";
import { TODAY } from "@/data/programme";
import { daysBetween, plural } from "@/lib/format";

export const metadata: Metadata = { title: "Adventurous Journey" };

export default function JourneyPage() {
  return (
    <main id="main">
      <section className="relative overflow-hidden border-t border-dawn-line bg-dawn text-white">
        <div className="absolute inset-0 phone:top-auto phone:right-0 phone:left-auto phone:aspect-[780/290] phone:w-[560px]">
          <Landscape light="dawn" view="way to the camp" lights={CAMP_LIGHTS} />
        </div>
        <div className="wrap relative pt-8.5 pb-[clamp(120px,11vw,170px)] phone:pb-56">
          <h1 className="font-head text-[clamp(32px,3.8vw,52px)] leading-tight font-bold">{JOURNEY.name}</h1>
          <p className="mt-2 max-w-[500px] text-lg leading-normal">
            {JOURNEY.batch}
            <br />
            {JOURNEY.dates}
          </p>
          <p className="trail-sign mt-3.5 inline-block bg-lamp py-2.5 pr-6 pl-3.5 font-head text-base leading-none font-bold text-lamp-dark">
            {plural(daysBetween(TODAY, JOURNEY.starts), "day")} to go
          </p>
        </div>
      </section>

      <div className="wrap pt-7">
        <div className="flex flex-wrap items-start gap-6">
          <Readiness />
          <ChaseList />
        </div>
        <CampDays />
        <div className="mt-8 flex flex-wrap items-stretch gap-6">
          <RollCall />
          <Crew />
          <MedicalNotes />
        </div>
      </div>
    </main>
  );
}
