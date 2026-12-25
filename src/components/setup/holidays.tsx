import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FormError, Input } from "@/components/ui/field";
import { dayAndMonth } from "@/lib/format";
import type { DaysOff } from "@/lib/working-days";

type Holidays = DaysOff["holidays"];

const EMPTY = { on: "", name: "" };

/** The holidays of the University, which the office enters once a year. */
export function Holidays({ holidays, onChange }: { holidays: Holidays; onChange: (holidays: Holidays) => void }) {
  const [next, setNext] = useState(EMPTY);
  const [error, setError] = useState("");

  function change(field: keyof typeof next, value: string) {
    setNext({ ...next, [field]: value });
    setError("");
  }

  function add() {
    if (!next.on || !next.name.trim()) return setError("Add a date and a name first.");
    const others = holidays.filter((holiday) => holiday.on !== next.on);
    onChange([...others, next].sort((a, b) => a.on.localeCompare(b.on)));
    setNext(EMPTY);
  }

  return (
    <fieldset>
      <legend className="font-semibold">Fridays, Saturdays and these holidays do not count</legend>
      <ul className="mt-1">
        {holidays.map((holiday) => (
          <li key={holiday.on} className="flex items-center justify-between gap-3 border-b border-line-soft">
            <span>
              {dayAndMonth(holiday.on)}, <span className="text-muted">{holiday.name}</span>
            </span>
            <button
              type="button"
              aria-label={`Remove ${holiday.name}`}
              onClick={() => onChange(holidays.filter((other) => other.on !== holiday.on))}
              className="min-h-11 px-2 text-sm font-semibold text-late-ink hover:underline"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <Field id="holiday-date" label="Date" className="flex-[1_1_150px]">
          <Input id="holiday-date" type="date" value={next.on} onChange={(event) => change("on", event.target.value)} />
        </Field>
        <Field id="holiday-name" label="Holiday" className="flex-[2_1_150px]">
          <Input id="holiday-name" value={next.name} onChange={(event) => change("name", event.target.value)} />
        </Field>
        <Button look="plain" onClick={add}>
          Add the holiday
        </Button>
      </div>
      <FormError>{error}</FormError>
    </fieldset>
  );
}
