import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/marks";
import type { Meeting } from "@/data/meetings";
import { clock, longDate } from "@/lib/format";

export function MeetingDetails({ meeting, carriedOver }: { meeting: Meeting; carriedOver: string[] }) {
  const [reminded, setReminded] = useState(false);
  const noReply = meeting.invited - meeting.coming - meeting.cannot;
  const share = (people: number) => `${(people / meeting.invited) * 100}%`;

  return (
    <>
      {meeting.fresh && (
        <Notice className="mb-4">
          <strong className="font-bold">Invited {meeting.invited} people.</strong> Google has emailed each of them, and it is in
          their calendars.
        </Notice>
      )}
      <h2 className="title-2 text-[25px]">{meeting.title}</h2>
      <p className="mt-1.5">
        <strong className="block font-semibold">
          {longDate(meeting.date)}, {clock(meeting.time)}
        </strong>
        {meeting.place}
      </p>

      <div aria-hidden className="mt-4 flex h-3.5 overflow-hidden rounded-full bg-track">
        <span className="bg-green" style={{ width: share(meeting.coming) }} />
        <span className="bg-late" style={{ width: share(meeting.cannot) }} />
      </div>
      <p className="mt-2">
        {meeting.fresh
          ? "No replies yet. They will fill this bar."
          : `${meeting.coming} coming, ${meeting.cannot} cannot, ${noReply} no reply`}
      </p>

      {meeting.agenda.length + carriedOver.length > 0 && (
        <>
          <h3 className="title-3 mt-5">Agenda</h3>
          <ol className="mt-1.5 list-decimal pl-5.5">
            {meeting.agenda.map((item) => (
              <li key={item} className="py-0.75">
                {item}
              </li>
            ))}
            {carriedOver.map((item) => (
              <li key={item} className="py-0.75">
                {item} <span className="text-muted">(carried over)</span>
              </li>
            ))}
          </ol>
        </>
      )}

      <div className="mt-5 flex flex-wrap gap-2.5">
        <Button look="plain" onClick={() => setReminded(true)}>
          {reminded ? "Reminder sent" : noReply ? `Remind ${noReply} who have not replied` : "Email everyone"}
        </Button>
        <ButtonLink look="plain" href="/reports/attendance-sheet">
          Print attendance sheet
        </ButtonLink>
      </div>
    </>
  );
}
