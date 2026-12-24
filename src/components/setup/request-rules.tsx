"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/field";
import { DEFAULT_RULES, RULE_LABELS } from "@/data/requests";
import type { Decider } from "@/lib/requests";

const DAYS = [2, 3, 5, 7];

export function RequestRules() {
  const [rules, setRules] = useState(DEFAULT_RULES);

  return (
    <Card title="Who decides a request" className="min-w-0 flex-[1_1_460px] scroll-mt-6">
      <div id="rules" className="mt-2">
        {RULE_LABELS.map(({ kind, label }) => (
          <div key={kind} className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-line-soft py-2.75">
            <label htmlFor={`rule-${kind}`} className="flex-[1_1_220px]">
              {label}
            </label>
            <div className="flex-[0_1_210px]">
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
            </div>
          </div>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-line pt-3.5">
          <label htmlFor="goes-up" className="flex-[1_1_220px]">
            If a leader has not answered, it goes up to you after
          </label>
          <div className="flex-[0_1_210px]">
            <Select
              id="goes-up"
              value={rules.goesUpAfterDays}
              onChange={(event) => setRules({ ...rules, goesUpAfterDays: Number(event.target.value) })}
            >
              {DAYS.map((days) => (
                <option key={days} value={days}>
                  {days} days
                </option>
              ))}
            </Select>
          </div>
        </div>
      </div>
    </Card>
  );
}
