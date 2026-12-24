"use client";

import { useState } from "react";
import { PageHeading } from "@/components/layout/page-heading";
import { Button } from "@/components/ui/button";
import { MEETINGS, NEXT_LEADERS_MEETING, type Meeting } from "@/data/meetings";
import { useReveal } from "@/lib/use-reveal";
import { Calendar } from "./calendar";
import { MeetingDetails } from "./meeting-details";
import { MeetingForm } from "./meeting-form";

/** The calendar, and the meeting that is open beside it. */
export function MeetingsBoard() {
  const [added, setAdded] = useState<Meeting[]>([]);
  const [selectedId, setSelectedId] = useState(NEXT_LEADERS_MEETING);
  const [isAdding, setIsAdding] = useState(false);
  const [panel, reveal] = useReveal<HTMLElement>();

  const meetings = [...MEETINGS, ...added];
  const selected = meetings.find((meeting) => meeting.id === selectedId) ?? meetings[0];

  function open(id: string) {
    setSelectedId(id);
    setIsAdding(false);
    reveal();
  }

  function startAdding() {
    setIsAdding(true);
    reveal();
  }

  function add(meeting: Omit<Meeting, "id">) {
    const id = `new-${added.length + 1}`;
    setAdded([...added, { ...meeting, id }]);
    open(id);
  }

  return (
    <>
      <PageHeading
        title="Meetings"
        action={
          <Button size="large" onClick={startAdding}>
            New meeting
          </Button>
        }
      >
        Set it up once. It lands in everyone&apos;s Google Calendar, and their replies come back here.
      </PageHeading>

      <div className="flex flex-wrap items-start gap-6">
        <Calendar meetings={meetings} selectedId={isAdding ? undefined : selected.id} onSelect={open} />
        <section ref={panel} aria-label="Meeting" className="card min-w-0 scroll-mt-4 flex-[1_1_400px] px-6 py-5.5">
          {isAdding ? (
            <MeetingForm onInvite={add} onCancel={() => setIsAdding(false)} />
          ) : (
            <MeetingDetails key={selected.id} meeting={selected} />
          )}
        </section>
      </div>
    </>
  );
}
