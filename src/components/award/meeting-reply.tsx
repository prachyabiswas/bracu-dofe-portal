"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Filters } from "@/components/ui/choice";
import { ME } from "@/data/my-award";

type Reply = "coming" | "cannot";

const AFTER: Record<Reply, string> = {
  coming: "See you there. It is in your Google Calendar.",
  cannot: `${ME.leader} can see that you cannot come.`,
};

export function MeetingReply() {
  const [reply, setReply] = useState<Reply>();
  return (
    <Card title="Next meeting" className="phone:px-5">
      <p className="mt-2">
        <strong className="block text-lead font-semibold">{ME.meeting.title}</strong>
        <span className="block text-muted">{ME.meeting.when}</span>
        <span className="block text-muted">{ME.meeting.place}</span>
      </p>
      <Filters
        className="mt-3.5"
        label="Your answer"
        value={reply}
        onChange={setReply}
        options={[
          { value: "coming", text: "I am coming" },
          { value: "cannot", text: "I cannot" },
        ]}
      />
      <p role="status" className="mt-3 text-muted">
        {reply ? AFTER[reply] : "The invitation is in your Google Calendar too."}
      </p>
    </Card>
  );
}
