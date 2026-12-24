"use client";

import { useState } from "react";
import { REQUESTS } from "@/data/requests";
import { useReveal } from "@/lib/use-reveal";
import { RequestDetails } from "./request-details";
import { RequestList, type Decisions } from "./request-list";

export function RequestsBoard() {
  const [selectedId, setSelectedId] = useState("mahir");
  const [decisions, setDecisions] = useState<Decisions>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [details, reveal] = useReveal<HTMLElement>();
  const selected = REQUESTS.find((request) => request.id === selectedId) ?? REQUESTS[0];

  function open(id: string) {
    setSelectedId(id);
    reveal();
  }

  return (
    <div className="flex flex-wrap items-start gap-6">
      <RequestList selectedId={selected.id} decisions={decisions} onSelect={open} />
      <RequestDetails
        ref={details}
        request={selected}
        decision={decisions[selected.id]}
        note={notes[selected.id] ?? ""}
        onNote={(note) => setNotes({ ...notes, [selected.id]: note })}
        onDecide={(decision) => setDecisions({ ...decisions, [selected.id]: decision })}
      />
    </div>
  );
}
