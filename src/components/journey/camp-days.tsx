import { CAMP_DAYS, HOURS_NEEDED } from "@/data/journey";

export function CampDays() {
  const planned = CAMP_DAYS.reduce((sum, day) => sum + day.hours, 0);
  return (
    <section className="mt-9">
      <div className="flex flex-wrap items-baseline justify-between gap-x-7 gap-y-1">
        <h2 className="title-2 text-[26px]">Three days at camp</h2>
        <p className="text-muted">
          {planned} hours of purposeful effort planned. Bronze needs at least {HOURS_NEEDED}.
        </p>
      </div>
      <div className="mt-3.5 grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5">
        {CAMP_DAYS.map((day) => (
          <article key={day.day} className="card px-5.5 py-5">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="title-3 text-xl">{day.day}</h3>
              <span className="text-muted">{day.date}</span>
            </div>
            <ul className="mt-2.5">
              {day.plan.map(([time, what]) => (
                <li key={time} className="flex gap-3.5 border-t border-line-soft py-2.25">
                  <span className="shrink-0 basis-[72px] text-muted">{time}</span>
                  <span>{what}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-line pt-3 font-semibold">{day.hours} hours of purposeful effort</p>
          </article>
        ))}
      </div>
    </section>
  );
}
