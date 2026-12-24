"use client";

import { useState } from "react";
import { PageHeading } from "@/components/layout/page-heading";
import { MEETINGS, NEXT_LEADERS_MEETING } from "@/data/meetings";
import { useReveal } from "@/lib/use-reveal";
import { Calendar } from "./calendar";
import { MeetingDetails } from "./meeting-details";

/** The calendar, and the meeting that is open beside it. */
export function MeetingsBoard() {
  const [selectedId, setSelectedId] = useState(NEXT_LEADERS_MEETING);
  const [panel, reveal] = useReveal<HTMLElement>();
  const selected = MEETINGS.find((meeting) => meeting.id === selectedId) ?? MEETINGS[0];

  function open(id: string) {
    setSelectedId(id);
    reveal();
  }

  return (
    <>
      <PageHeading title="Meetings">
        Set it up once. It lands in everyone&apos;s Google Calendar, and their replies come back here.
      </PageHeading>

      <div className="flex flex-wrap items-start gap-6">
        <Calendar meetings={MEETINGS} selectedId={selected.id} onSelect={open} />
        <section ref={panel} aria-label="Meeting" className="card min-w-0 scroll-mt-4 flex-[1_1_400px] px-6 py-5.5">
          <MeetingDetails key={selected.id} meeting={selected} />
        </section>
      </div>
    </>
  );
}
