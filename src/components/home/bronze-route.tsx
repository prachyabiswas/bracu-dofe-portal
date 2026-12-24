import { CAMP_LIGHTS } from "@/components/landscape/geometry";
import { Landscape } from "@/components/landscape/landscape";
import { BRONZE_ROUTE } from "@/data/levels";

/** Five numbered posts on the road, and what happens at each one. */
export function BronzeRoute() {
  return (
    <section id="route" aria-labelledby="route-title" className="bg-dawn-dark text-white">
      <div className="relative overflow-hidden bg-dawn">
        <div className="absolute right-0 -bottom-px aspect-[1440/800] w-[max(100%,920px)]">
          <Landscape light="dawn" signs lights={CAMP_LIGHTS} walkers />
        </div>
        <div className="wrap relative pt-[clamp(44px,5vw,72px)] pb-[clamp(280px,26vw,430px)]">
          <h2
            id="route-title"
            className="font-head text-[clamp(30px,3.6vw,50px)] leading-[1.1] font-bold tracking-[-0.006em]"
          >
            Bronze in five steps
          </h2>
          <p className="mt-3 max-w-[480px] text-lg leading-normal text-pretty text-dawn-text">
            It takes at least six months, from your first week at TARC to the hills at Bhatiary.
          </p>
        </div>
      </div>
      <ol
        aria-label="The Bronze route at BRAC University"
        className="grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-y-6.5 pt-3.5 pb-11"
      >
        {BRONZE_ROUTE.map((step, i) => (
          <li key={step.place} className="pr-4.5 pl-[max(16px,3.4vw)]">
            <h3 className="font-head text-xl leading-tight font-bold">
              {i + 1}. {step.place}
            </h3>
            <p className="mt-1.5 text-dawn-text">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
