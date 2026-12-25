"use client";

import { useState } from "react";
import { TODAY } from "@/data/programme";
import { REQUESTS } from "@/data/requests";
import { SIGNED_IN } from "@/data/roles";
import { REQUEST_RULES } from "@/data/settings";
import { standingOf, withStep, type Handover } from "@/lib/requests";
import { useReveal } from "@/lib/use-reveal";
import { RequestDetails, type OfficeAnswer } from "./request-details";
import { RequestList } from "./request-list";

export function RequestsBoard() {
  const [selectedId, setSelectedId] = useState("mahir");
  const [answers, setAnswers] = useState<Record<string, Handover | undefined>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [details, reveal] = useReveal<HTMLElement>();

  // The office's answer is one more entry at the end, and the same rules say where the request goes.
  const open = REQUESTS.map((item) => {
    const request = withStep(item, answers[item.id]);
    return { request, standing: standingOf(request, TODAY, REQUEST_RULES), isJustAnswered: Boolean(answers[item.id]) };
  });
  const selected = open.find(({ request }) => request.id === selectedId) ?? open[0];
  const id = selected.request.id;

  function answer(did?: OfficeAnswer) {
    const note = notes[id]?.trim() || undefined;
    setAnswers({ ...answers, [id]: did && { by: "office", name: SIGNED_IN, did, on: TODAY, note } });
  }

  function select(nextId: string) {
    setSelectedId(nextId);
    reveal();
  }

  return (
    <div className="flex flex-wrap items-start gap-6">
      <RequestList items={open} selectedId={id} onSelect={select} />
      <RequestDetails
        ref={details}
        {...selected}
        note={notes[id] ?? ""}
        onNote={(note) => setNotes({ ...notes, [id]: note })}
        onAnswer={answer}
      />
    </div>
  );
}
