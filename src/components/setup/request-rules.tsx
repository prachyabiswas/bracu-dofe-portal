"use client";

import { useState, type ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/field";
import { TODAY } from "@/data/programme";
import { RULE_LABELS } from "@/data/requests";
import { REQUEST_RULES } from "@/data/settings";
import { longDate, plural } from "@/lib/format";
import type { Decider } from "@/lib/requests";
import { afterWorkingDays } from "@/lib/working-days";
import { Holidays } from "./holidays";

const DAYS = [1, 2, 3, 5, 7];

/** Who decides, how long they have, and which days count. An example at the end shows what the choice means. */
export function RequestRules() {
  const [rules, setRules] = useState(REQUEST_RULES);
  const goesUp = afterWorkingDays(TODAY, rules.leaderDays, rules.daysOff);
  const isLate = afterWorkingDays(goesUp, rules.officeDays, rules.daysOff);

  return (
    <Card title="Who decides a request" className="min-w-0 flex-[1_1_460px] scroll-mt-6">
      <div id="rules" className="mt-2">
        {RULE_LABELS.map(({ kind, label }) => (
          <Rule key={kind} id={`rule-${kind}`} label={label}>
            <Select
              id={`rule-${kind}`}
              value={rules.decider[kind]}
              onChange={(event) =>
                setRules({ ...rules, decider: { ...rules.decider, [kind]: event.target.value as Decider } })
              }
            >
              <option value="leader">Award Leader</option>
              <option value="office">Head or Co-Head</option>
            </Select>
          </Rule>
        ))}
        <Rule id="leader-days" label="If a leader has not answered, it goes up to you after">
          <DaysSelect id="leader-days" value={rules.leaderDays} onChange={(leaderDays) => setRules({ ...rules, leaderDays })} />
        </Rule>
        <Rule id="office-days" label="If you have not answered, you both see a red mark after">
          <DaysSelect id="office-days" value={rules.officeDays} onChange={(officeDays) => setRules({ ...rules, officeDays })} />
        </Rule>
      </div>
      <div className="mt-1 border-t border-line-soft pt-4">
        <Holidays
          holidays={rules.daysOff.holidays}
          onChange={(holidays) => setRules({ ...rules, daysOff: { ...rules.daysOff, holidays } })}
        />
      </div>
      <p role="status" className="mt-4 rounded-lg bg-ground px-4 py-3.5">
        <strong className="font-semibold">For example:</strong> a request sent today, {longDate(TODAY)}, goes up to you on{" "}
        {longDate(goesUp)}. The red mark comes on {longDate(isLate)}.
      </p>
    </Card>
  );
}

function Rule({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-line-soft py-2.75">
      <label htmlFor={id} className="flex-[1_1_220px]">
        {label}
      </label>
      <div className="flex-[0_1_210px]">{children}</div>
    </div>
  );
}

function DaysSelect({ id, value, onChange }: { id: string; value: number; onChange: (days: number) => void }) {
  return (
    <Select id={id} value={value} onChange={(event) => onChange(Number(event.target.value))}>
      {DAYS.map((days) => (
        <option key={days} value={days}>
          {plural(days, "working day")}
        </option>
      ))}
    </Select>
  );
}
