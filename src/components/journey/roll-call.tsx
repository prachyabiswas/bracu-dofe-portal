"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Field, Select } from "@/components/ui/field";
import { CHECKPOINTS, TEAM_4 } from "@/data/journey";

/** "Oishi and Hasib", or "Raisul and Tania and 5 more" when many are missing. */
function nameThem(missing: string[]): string {
  const [named, others] = [missing.slice(0, 2).join(" and "), missing.length - 2];
  return others > 0 ? `${named} and ${others} more` : named;
}

/** Counts one team at each checkpoint, so that no bus leaves without somebody. */
export function RollCall() {
  const [checkpoint, setCheckpoint] = useState(0);
  const [present, setPresent] = useState<string[][]>(CHECKPOINTS.map((_, i) => (i === 0 ? TEAM_4.slice(0, 5) : [])));
  const here = present[checkpoint];
  const missing = TEAM_4.filter((name) => !here.includes(name));

  function toggle(name: string) {
    const next = here.includes(name) ? here.filter((other) => other !== name) : [...here, name];
    setPresent(present.map((names, i) => (i === checkpoint ? next : names)));
  }

  return (
    <Card title="Roll call" className="min-w-0 flex-[1_1_380px]">
      <p className="mt-1 text-muted">For leaders at camp, on a phone. It will work without a signal and catch up later.</p>
      <Field id="checkpoint" label="Checkpoint" className="mt-3.5">
        <Select id="checkpoint" value={checkpoint} onChange={(event) => setCheckpoint(Number(event.target.value))}>
          {CHECKPOINTS.map((name, i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </Select>
      </Field>
      <h3 className="title-3 mt-4">
        Team 4: {here.length} of {TEAM_4.length} here
      </h3>
      <div className="mt-2.5 grid grid-cols-[repeat(auto-fit,minmax(min(150px,100%),1fr))] gap-2">
        {TEAM_4.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={here.includes(name)}
            onClick={() => toggle(name)}
            className="min-h-12 rounded-md border border-edge bg-white px-3.5 text-left font-semibold text-blue-ink aria-pressed:border-blue aria-pressed:bg-blue aria-pressed:text-white"
          >
            {name}
          </button>
        ))}
      </div>
      <p role="status" className={`mt-3.5 font-semibold ${missing.length ? "text-late-ink" : "text-green-ink"}`}>
        {missing.length ? `Still waiting for ${nameThem(missing)}` : "Everyone is here. Team 4 can go."}
      </p>
    </Card>
  );
}
