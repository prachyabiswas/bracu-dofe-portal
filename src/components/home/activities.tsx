import { Landscape } from "@/components/landscape/landscape";
import { WeekBar } from "@/components/ui/weeks";
import { SECTIONS } from "@/data/levels";
import { SectionTitle } from "./section-title";

/** Three weekly activities side by side, and the journey that they lead to. */
export function Activities() {
  return (
    <section id="sections" className="wrap pt-[clamp(52px,6vw,84px)] pb-[clamp(56px,6vw,88px)]">
      <SectionTitle>Three activities, week after week. One journey at the end.</SectionTitle>
      <div className="mt-6.5 flex flex-wrap gap-5">
        <div className="grid min-w-0 flex-[999_1_560px] grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] gap-5">
          {SECTIONS.map((section) => (
            <article key={section.name} className="card p-5.5">
              <WeekBar />
              <h3 className="title-2 mt-4.5">{section.name}</h3>
              <p className="mt-2 text-muted">{section.text}</p>
              <ul className="mt-3.5">
                {section.ideas.map((idea) => (
                  <li key={idea} className="border-t border-line-soft py-1.75">
                    {idea}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <article className="flex min-w-0 flex-[1_1_340px] flex-col overflow-hidden rounded-card bg-deep text-white">
          <div className="min-h-[230px] flex-[1_1_230px] bg-day">
            <Landscape light="day" view="camp" />
          </div>
          <div className="px-5.5 pt-4.5 pb-6">
            <h3 className="title-2">Adventurous Journey</h3>
            <p className="mt-2 text-deep-text">Days in the hills with your team, after training and with staff beside you.</p>
          </div>
        </article>
      </div>
    </section>
  );
}
