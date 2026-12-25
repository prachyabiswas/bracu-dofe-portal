import { Tick } from "@/components/ui/marks";
import { CALENDAR_DAYS, CALENDAR_START, type Meeting } from "@/data/meetings";
import { DAYS_OFF } from "@/data/settings";
import { addDays, clock, dayAndMonth, month, parseDate, weekday } from "@/lib/format";
import { isWorkingDay } from "@/lib/working-days";

type Props = { meetings: Meeting[]; selectedId?: string; onSelect: (id: string) => void };

const DAYS = Array.from({ length: CALENDAR_DAYS }, (_, i) => addDays(CALENDAR_START, i));
const LAST_DAY = DAYS[DAYS.length - 1];
const WEEKDAYS = DAYS.slice(0, 7).map((day) => weekday(day).slice(0, 3));

function meetingColours(meeting: Meeting, isSelected: boolean): string {
  if (meeting.camp) return `bg-dawn text-white ${isSelected ? "border-amber" : "border-dawn"}`;
  if (meeting.fresh) return `bg-lamp text-lamp-dark ${isSelected ? "border-amber" : "border-lamp"}`;
  return `bg-blue-soft text-blue-ink ${isSelected ? "border-amber" : "border-blue-soft"}`;
}

/** Five weeks in a grid. On a phone it becomes a list of the days that have something on. */
export function Calendar({ meetings, selectedId, onSelect }: Props) {
  return (
    <section aria-label="Calendar" className="card min-w-0 flex-[999_1_640px] px-5.5 pt-5 pb-5.5">
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <h2 className="title-2">
          {dayAndMonth(CALENDAR_START)} to {dayAndMonth(LAST_DAY)}
        </h2>
        <span className="inline-flex items-center gap-2 text-sm text-green-ink">
          <Tick className="size-5" />
          Google Calendar connected
        </span>
      </div>

      <div className="mt-3 overflow-x-auto">
        <div className="md:min-w-[660px]">
          <div aria-hidden className="grid grid-cols-7 pb-1.5 text-note font-semibold text-muted phone:hidden">
            {WEEKDAYS.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
          <ol className="border-line phone:border-t md:grid md:grid-cols-7 md:border-t md:border-l">
            {DAYS.map((day, i) => {
              const today = meetings.filter((meeting) => meeting.date === day).sort((a, b) => a.time.localeCompare(b.time));
              const date = parseDate(day).getUTCDate();
              const isDayOff = !isWorkingDay(day, DAYS_OFF);
              return (
                <li
                  key={day}
                  className={`border-b border-line md:min-h-26 md:border-r md:p-1.5 ${isDayOff ? "md:bg-ground" : ""} ${today.length ? "phone:flex phone:gap-3.5 phone:py-2" : "phone:hidden"}`}
                >
                  <span className="block px-0.5 pb-1 text-note font-semibold text-muted phone:w-21 phone:shrink-0 phone:pt-3">
                    <span className="md:hidden">{weekday(day).slice(0, 3)} </span>
                    {date}
                    <span className={date === 1 || i === 0 ? "" : "md:hidden"}> {month(day).slice(0, 3)}</span>
                  </span>
                  <div className="flex-1">
                    {today.map((meeting) => (
                      <button
                        key={meeting.id}
                        type="button"
                        aria-pressed={meeting.id === selectedId}
                        onClick={() => onSelect(meeting.id)}
                        className={`mb-1 block min-h-11 w-full rounded-[5px] border-2 px-1.75 py-1.25 text-left text-note leading-tight font-semibold wrap-anywhere ${meetingColours(meeting, meeting.id === selectedId)}`}
                      >
                        <Title text={meeting.title} />
                        <span className="block font-normal">{clock(meeting.time)}</span>
                      </button>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Keeps "Mati-Ta" in one piece in a narrow cell, where a browser would break the line after the hyphen. */
function Title({ text }: { text: string }) {
  return text.split(/(Mati-Ta)/).map((part, i) =>
    part === "Mati-Ta" ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
