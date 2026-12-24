import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox, Field, FormError, Input, Textarea } from "@/components/ui/field";
import { Notice } from "@/components/ui/marks";
import { SANGU } from "@/data/sangu";

export function WriteToGroup({ people }: { people: number }) {
  const [subject, setSubject] = useState("Last check-in at TARC");
  const [body, setBody] = useState("Please bring your week 12 evidence and one question about the next three months.");
  const [isMeeting, setIsMeeting] = useState(true);
  const [meeting, setMeeting] = useState({ date: "2026-12-30", time: "17:00", place: "TARC seminar room" });
  const [error, setError] = useState("");
  const [isSent, setIsSent] = useState(false);

  function send() {
    if (!subject.trim() || !body.trim()) return setError("Add a subject and a message first.");
    if (isMeeting && (!meeting.date || !meeting.time)) return setError("Choose a date and a time for the meeting.");
    setError("");
    setIsSent(true);
  }

  return (
    <Card title={`Write to ${SANGU.name}`} className="max-w-[720px]">
      {isSent ? (
        <>
          <Notice className="mt-4">
            Sent to {people} people.{" "}
            {isMeeting
              ? "The meeting is in their Google Calendar, and replies will show under People."
              : "You can see here who has opened it."}
          </Notice>
          <Button look="plain" className="mt-3.5" onClick={() => setIsSent(false)}>
            Write another
          </Button>
        </>
      ) : (
        <div className="mt-4 flex flex-col gap-4">
          <Field id="subject" label="Subject">
            <Input id="subject" value={subject} onChange={(event) => setSubject(event.target.value)} />
          </Field>
          <Field id="body" label="Message">
            <Textarea id="body" rows={5} value={body} onChange={(event) => setBody(event.target.value)} />
          </Field>
          <Checkbox className="font-semibold" checked={isMeeting} onChange={(event) => setIsMeeting(event.target.checked)}>
            Also put it in everyone&apos;s Google Calendar
          </Checkbox>
          {isMeeting && (
            <div className="flex flex-wrap gap-3.5">
              <Field id="date" label="Date" className="flex-[1_1_150px]">
                <Input
                  id="date"
                  type="date"
                  value={meeting.date}
                  onChange={(event) => setMeeting({ ...meeting, date: event.target.value })}
                />
              </Field>
              <Field id="time" label="Time" className="flex-[1_1_130px]">
                <Input
                  id="time"
                  type="time"
                  value={meeting.time}
                  onChange={(event) => setMeeting({ ...meeting, time: event.target.value })}
                />
              </Field>
              <Field id="place" label="Place" className="flex-[2_1_220px]">
                <Input
                  id="place"
                  value={meeting.place}
                  onChange={(event) => setMeeting({ ...meeting, place: event.target.value })}
                />
              </Field>
            </div>
          )}
          <FormError>{error}</FormError>
          <div>
            <Button onClick={send}>Send to {people} people</Button>
          </div>
        </div>
      )}
    </Card>
  );
}
