"use client";

import { useState, type ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/field";
import { RULE_LABELS } from "@/data/requests";
import { REQUEST_RULES } from "@/data/settings";
import type { Decider } from "@/lib/requests";

const DAYS = [2, 3, 5, 7];

export function RequestRules() {
  const [rules, setRules] = useState(REQUEST_RULES);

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
          <Select
            id="leader-days"
            value={rules.leaderDays}
            onChange={(event) => setRules({ ...rules, leaderDays: Number(event.target.value) })}
          >
            {DAYS.map((days) => (
              <option key={days} value={days}>
                {days} working days
              </option>
            ))}
          </Select>
        </Rule>
      </div>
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
