"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/marks";
import { TARC } from "@/data/programme";
import type { ParticipantRecord } from "@/data/records";
import { REQUESTS_TODAY } from "@/data/requests";
import { plural } from "@/lib/format";
import { statusOf, weeksNotHandedIn } from "@/lib/progress";
import { whereIs } from "@/lib/requests";
import { EmergencyContact } from "./emergency-contact";
import { RecordBook } from "./record-book";

/** One participant, as the Head and the Co-Head see them. */
export function RecordView({ record }: { record: ParticipantRecord }) {
  const [emailed, setEmailed] = useState(false);
  const [leaderEmailed, setLeaderEmailed] = useState(false);
  const [isReopened, setIsReopened] = useState(false);

  const firstName = record.name.split(" ")[0];
  const notHandedIn = weeksNotHandedIn(record.weeksChecked, record.weeksWaiting, TARC.weekNow);
  const open = REQUESTS_TODAY.find(({ request }) => request.id === record.requestId);
  const history = isReopened
    ? [
        { on: "Just now", what: `Weeks 1 to ${record.weeksChecked} reopened by Head. The leader can edit them again.` },
        ...record.history,
      ]
    : record.history;

  return (
    <main id="main" className="wrap pt-4.5">
      <Link href="/my-group" className="link inline-flex min-h-11 items-center font-semibold">
        {record.group} group
      </Link>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h1 className="title-1">{record.name}</h1>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
            <Pill tone="bronze">{record.level}</Pill>
            <Pill tone={statusOf(notHandedIn) === "on-track" ? "good" : "late"}>
              {plural(notHandedIn, "week")} not handed in
            </Pill>
            <span>{record.weeksWaiting} waiting for the leader</span>
            <span className="text-muted">Award Leader: {record.leader}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button look="plain" onClick={() => setEmailed(true)}>
            {emailed ? "Email sent" : `Email ${firstName}`}
          </Button>
          <Button look="plain" onClick={() => setLeaderEmailed(true)}>
            {leaderEmailed ? "Email sent to the leader" : "Email the leader"}
          </Button>
        </div>
      </div>

      {open && (
        <div className="mt-5.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-card border border-lamp-line bg-lamp-soft px-5.5 py-4 text-lamp-dark">
          <p className="flex-[1_1_300px]">
            <strong className="font-bold">Asked for a change: {open.request.short.toLowerCase()}.</strong>{" "}
            {whereIs(open.request, open.standing)}
          </p>
          <ButtonLink href="/requests" look="brown">
            See the request
          </ButtonLink>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-start gap-6">
        <RecordBook
          record={record}
          notHandedIn={notHandedIn}
          isReopened={isReopened}
          onReopen={() => setIsReopened(!isReopened)}
        />
        <div className="flex min-w-0 flex-[1_1_330px] flex-col gap-6">
          <Card title="What has happened">
            <ol className="mt-2">
              {history.map((event) => (
                <li key={event.on} className="border-t border-line-soft py-2.75 last:pb-0">
                  <strong className="block font-semibold">{event.on}</strong>
                  {event.what}
                </li>
              ))}
            </ol>
          </Card>
          <Card title="Private note" note="Leaders, Head and Co-Head only">
            <p className="mt-2.5">
              “{record.privateNote.text}” {record.privateNote.by}
            </p>
            <EmergencyContact />
          </Card>
        </div>
      </div>
    </main>
  );
}
