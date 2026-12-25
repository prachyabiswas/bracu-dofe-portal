"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TO_CHASE } from "@/data/journey";

const SHOWN_FIRST = 4;

export function ChaseList() {
  const [asked, setAsked] = useState<string[]>([]);
  const [showAll, setShowAll] = useState(false);
  const everyoneAsked = asked.length === TO_CHASE.length;

  return (
    <Card title={`${TO_CHASE.length} to chase`} className="min-w-0 flex-[1_1_380px]">
      <ul className="mt-2">
        {TO_CHASE.slice(0, showAll ? undefined : SHOWN_FIRST).map((person) => (
          <li
            key={person.name}
            className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2 border-t border-line-soft py-2.75"
          >
            <span>
              <strong className="block font-semibold">{person.name}</strong>
              <span className="text-muted">{person.missing} not handed in</span>
            </span>
            <Button
              look="plain"
              size="small"
              aria-label={asked.includes(person.name) ? `${person.name} has been asked` : `Ask ${person.name}`}
              onClick={() => setAsked([...new Set([...asked, person.name])])}
            >
              {asked.includes(person.name) ? "Asked" : "Ask"}
            </Button>
          </li>
        ))}
      </ul>
      <div className="mt-3.5 flex flex-wrap gap-2.5 border-t border-line-soft pt-4">
        <Button size="small" className="flex-auto" onClick={() => setAsked(TO_CHASE.map((person) => person.name))}>
          {everyoneAsked ? `All ${TO_CHASE.length} have been asked` : `Email all ${TO_CHASE.length}`}
        </Button>
        <Button look="plain" size="small" className="flex-auto" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show fewer" : `Show the other ${TO_CHASE.length - SHOWN_FIRST}`}
        </Button>
      </div>
    </Card>
  );
}
