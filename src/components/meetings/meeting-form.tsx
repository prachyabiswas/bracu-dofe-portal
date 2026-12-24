import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox, Field, FormError, Input } from "@/components/ui/field";
import { CALENDAR_DAYS, CALENDAR_START, INVITE_LISTS, type Meeting } from "@/data/meetings";
import { CALENDAR_GUEST_LIMIT, reach } from "@/lib/audience";
import { addDays, dayAndMonth, plural } from "@/lib/format";

const LAST_DAY = addDays(CALENDAR_START, CALENDAR_DAYS - 1);

type Props = { onInvite: (meeting: Omit<Meeting, "id">) => void; onCancel: () => void };

export function MeetingForm({ onInvite, onCancel }: Props) {
  const [form, setForm] = useState({
    title: "Teesta group: catching up",
    date: "2026-12-29",
    time: "15:00",
    place: "TARC seminar room",
  });
  const [meetLink, setMeetLink] = useState(true);
  const [chosen, setChosen] = useState(new Set(["teesta"]));
  const [error, setError] = useState("");
  const people = reach(INVITE_LISTS, chosen);

  function change(field: keyof typeof form, value: string) {
    setForm({ ...form, [field]: value });
    setError("");
  }

  function toggle(id: string) {
    const next = new Set(chosen);
    if (!next.delete(id)) next.add(id);
    setChosen(next);
    setError("");
  }

  function invite() {
    if (!form.title.trim()) return setError("Give the meeting a title.");
    if (!form.date || form.date < CALENDAR_START || form.date > LAST_DAY) {
      return setError(`Choose a date between ${dayAndMonth(CALENDAR_START)} and ${dayAndMonth(LAST_DAY)}.`);
    }
    if (!form.time) return setError("Choose a time.");
    if (people === 0) return setError("Invite at least one list.");
    onInvite({
      ...form,
      place: [form.place, meetLink && "Google Meet"].filter(Boolean).join(", and "),
      invited: people,
      coming: 0,
      cannot: 0,
      agenda: [],
      fresh: true,
    });
  }

  return (
    <>
      <h2 className="title-2 text-[25px]">New meeting</h2>
      <div className="mt-3.5 flex flex-col gap-3.5">
        <Field id="meeting-title" label="Title">
          <Input id="meeting-title" value={form.title} onChange={(event) => change("title", event.target.value)} />
        </Field>
        <div className="flex flex-wrap gap-3">
          <Field id="meeting-date" label="Date" className="flex-[1_1_160px]">
            <Input
              id="meeting-date"
              type="date"
              min={CALENDAR_START}
              max={LAST_DAY}
              value={form.date}
              onChange={(event) => change("date", event.target.value)}
            />
          </Field>
          <Field id="meeting-time" label="Time" className="flex-[1_1_130px]">
            <Input id="meeting-time" type="time" value={form.time} onChange={(event) => change("time", event.target.value)} />
          </Field>
        </div>
        <Field id="meeting-place" label="Place">
          <Input id="meeting-place" value={form.place} onChange={(event) => change("place", event.target.value)} />
        </Field>
        <Checkbox checked={meetLink} onChange={(event) => setMeetLink(event.target.checked)}>
          Add a Google Meet link
        </Checkbox>
        <fieldset>
          <legend className="mb-1.5 text-sm font-semibold">Invite</legend>
          {INVITE_LISTS.map((list) => (
            <Checkbox
              key={list.id}
              className="border-t border-line-soft"
              checked={chosen.has(list.id)}
              onChange={() => toggle(list.id)}
            >
              <span className="flex-1">{list.name}</span>
              <span className="font-semibold">{list.people}</span>
            </Checkbox>
          ))}
        </fieldset>
        {people > CALENDAR_GUEST_LIMIT && (
          <p className="text-sm text-muted">
            More than {CALENDAR_GUEST_LIMIT} guests, so this goes out through a Google Group.
          </p>
        )}
        <FormError>{error}</FormError>
        <div className="flex flex-wrap gap-2.5">
          <Button onClick={invite}>Invite {plural(people, "person", "people")}</Button>
          <Button look="plain" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </div>
    </>
  );
}
