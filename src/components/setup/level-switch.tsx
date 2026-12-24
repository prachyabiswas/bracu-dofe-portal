"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { LEVELS } from "@/data/levels";

/** Gold is not open at the University yet, so it stays hidden until the Head turns it on. */
export function LevelSwitch() {
  const [goldIsOn, setGoldIsOn] = useState(false);

  return (
    <Card title="Levels" className="min-w-0 flex-[1_1_460px]">
      <Table
        className="mt-1.5"
        columns={[
          { label: "Level", width: "22%" },
          { label: "Least time", width: "26%" },
          { label: "Journey", width: "30%" },
          { label: "Status", width: "22%" },
        ]}
        rows={LEVELS.map((level) => ({
          id: level.name,
          cells: [
            level.name,
            level.timeAfterLast,
            level.journey,
            level.open ? (
              <span key="status" className="text-green-ink">
                Open
              </span>
            ) : (
              <Button key="status" look="plain" size="small" aria-pressed={goldIsOn} onClick={() => setGoldIsOn(!goldIsOn)}>
                {goldIsOn ? "Turn off" : "Turn on"}
              </Button>
            ),
          ],
        }))}
      />
      <p className="mt-3 text-muted">
        {goldIsOn
          ? "Gold is on. It adds a Residential Project of at least five days and four nights."
          : "Gold stays hidden from students until you turn it on."}
      </p>
    </Card>
  );
}
