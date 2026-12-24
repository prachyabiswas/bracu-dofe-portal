"use client";

import { useState } from "react";
import { Filters } from "@/components/ui/choice";
import { Table } from "@/components/ui/table";
import { ACTIVITY_LOG, LOG_KINDS, type LogKind } from "@/data/activity-log";

const EVERYTHING = "Everything";

export function ActivityLog() {
  const [kind, setKind] = useState<LogKind | typeof EVERYTHING>(EVERYTHING);
  const entries = ACTIVITY_LOG.filter((entry) => kind === EVERYTHING || entry.kind === kind);

  return (
    <section className="card mt-8 px-6.5 py-5.5 phone:px-4.5 print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div>
          <h2 className="title-2">Activity log</h2>
          <p className="mt-1 text-muted">Who did what, and when. Nobody can edit or delete it.</p>
        </div>
        <Filters
          label="Show"
          value={kind}
          onChange={setKind}
          options={[EVERYTHING, ...LOG_KINDS].map((value) => ({ value: value as LogKind | typeof EVERYTHING, text: value }))}
        />
      </div>
      <Table
        className="mt-2.5"
        minWidth={820}
        columns={[
          { label: "When", width: "20%" },
          { label: "Who", width: "20%" },
          { label: "What", width: "44%" },
          { label: "About", width: "16%" },
        ]}
        rows={entries.map((entry) => ({
          id: `${entry.when} ${entry.who}`,
          cells: [entry.when, entry.who, entry.what, entry.kind],
        }))}
      />
    </section>
  );
}
