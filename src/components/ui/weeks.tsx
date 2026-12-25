import { countWeeks, readWeeks, type WeekMark } from "@/lib/progress";

/** A Bronze Award takes 26 weeks: 13 at TARC and 13 on campus. */
export const BRONZE_WEEKS = 26;
const WEEKS_AT_TARC = 13;

const weeks = Array.from({ length: BRONZE_WEEKS }, (_, i) => i + 1);

/** A thin row of 26 weeks. With no number it only shows the shape of the journey. */
export function WeekBar({ checked }: { checked?: number }) {
  const colour = (week: number) => {
    if (checked === undefined) return week <= WEEKS_AT_TARC ? "bg-blue" : "bg-blue-pale";
    return week <= checked ? "bg-green" : "bg-track";
  };
  return (
    <div aria-hidden className="flex gap-[3px]">
      {weeks.map((week) => (
        <span
          key={week}
          className={`h-3.5 flex-1 rounded-xs ${colour(week)} ${checked !== undefined && week === WEEKS_AT_TARC ? "mr-1" : ""}`}
        />
      ))}
    </div>
  );
}

/** The 26 weeks of a record book, in two rows: TARC above, campus below. */
export function WeekSquares({ checked, notHandedIn }: { checked: number; notHandedIn: number }) {
  const colour = (week: number) => {
    if (week <= checked) return "bg-green";
    return week <= checked + notHandedIn ? "border-2 border-late bg-white" : "bg-track";
  };
  const gap = notHandedIn ? `, weeks ${checked + 1} to ${checked + notHandedIn} not handed in` : "";
  return (
    <div
      role="img"
      aria-label={`${checked} of ${BRONZE_WEEKS} weeks checked${gap}`}
      className="grid max-w-[330px] grid-cols-13 gap-1"
    >
      {weeks.map((week) => (
        <span key={week} className={`aspect-square rounded-[3px] ${colour(week)}`} />
      ))}
    </div>
  );
}

const STRIP: Record<WeekMark, { look: string; text: string }> = {
  c: { look: "bg-green", text: "checked" },
  h: { look: "border-2 border-green bg-white", text: "waiting for the leader" },
  m: { look: "bg-track", text: "not handed in" },
};

export function WeekStripMark({ mark }: { mark: WeekMark }) {
  return <span aria-hidden className={`inline-block h-4.5 w-3 rounded-xs ${STRIP[mark].look}`} />;
}

/** The weeks so far, one mark for each, in a leader's list. */
export function WeekStrip({ weeks }: { weeks: string }) {
  const { checked, waiting, notHandedIn } = countWeeks(weeks);
  return (
    <span
      role="img"
      aria-label={`${checked} weeks checked, ${waiting} waiting for the leader, ${notHandedIn} not handed in`}
      className="flex gap-[3px]"
    >
      {readWeeks(weeks).map((mark, i) => (
        <span
          key={i}
          title={`Week ${i + 1}: ${STRIP[mark].text}`}
          className={`h-5 w-3 shrink-0 rounded-xs ${STRIP[mark].look}`}
        />
      ))}
    </span>
  );
}
