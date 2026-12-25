import type { Metadata } from "next";
import Link from "next/link";
import { GroupLanes } from "@/components/overview/group-lanes";
import { LeadersThisWeek } from "@/components/overview/leaders-this-week";
import { RouteBand } from "@/components/overview/route-band";
import { WaitingForYou } from "@/components/overview/waiting-for-you";
import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { COMING_UP, JUST_NOW, TO_CHECK_ON } from "@/data/overview";
import { TARC } from "@/data/programme";
import { recordAddress } from "@/data/records";
import { plural } from "@/lib/format";
import { countByStatus } from "@/lib/progress";

export const metadata: Metadata = { title: "Overview" };

const farBehind = countByStatus(
  TARC.groups.flatMap((group) => group.weeks),
  TARC.weekNow,
)["far-behind"];

export default function OverviewPage() {
  return (
    <main id="main">
      <RouteBand />
      <div className="wrap pt-9">
        <GroupLanes />
        <div className="mt-7 flex flex-wrap items-start gap-6">
          <WaitingForYou />
          <ParticipantsToCheckOn />
        </div>
        <LeadersThisWeek />
        <div className="mt-6 flex flex-wrap items-start gap-6">
          <JustNow />
          <ComingUp />
        </div>
      </div>
    </main>
  );
}

function ParticipantsToCheckOn() {
  return (
    <Card
      title="Participants to check on"
      note={`${TO_CHECK_ON.length} of the ${farBehind} furthest behind`}
      className="min-w-0 flex-[1_1_560px]"
    >
      <Table
        className="mt-2"
        minWidth={540}
        columns={[
          { label: "Name", width: "28%" },
          { label: "Group", width: "18%" },
          { label: "Not handed in", width: "18%" },
          { label: "What we know", width: "36%" },
        ]}
        rows={TO_CHECK_ON.map((person) => {
          const address = recordAddress(person.name);
          return {
            id: person.name,
            cells: [
              address ? (
                <Link key="name" href={address} className="link underline underline-offset-3">
                  {person.name}
                </Link>
              ) : (
                person.name
              ),
              person.group,
              plural(person.notHandedIn, "week"),
              person.known,
            ],
          };
        })}
      />
    </Card>
  );
}

function JustNow() {
  return (
    <Card title="Just now" className="min-w-0 flex-[1_1_520px]">
      <ul className="mt-2">
        {JUST_NOW.map((event) => (
          <li key={`${event.at} ${event.who}`} className="flex flex-wrap gap-x-4.5 gap-y-0.5 border-t border-line-soft py-3 last:pb-0">
            <span className="shrink-0 basis-[78px] text-muted">{event.at}</span>
            <span className="flex-[1_1_300px]">
              <strong className="font-semibold">{event.who}</strong> {event.did}{" "}
              <span className="text-muted">{event.about}</span>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function ComingUp() {
  return (
    <Card title="Coming up" className="min-w-0 flex-[1_1_380px]">
      <ul className="mt-2">
        {COMING_UP.map((event) => (
          <li key={event.title} className="flex gap-4.5 border-t border-line-soft py-3 last:pb-0">
            <span className="shrink-0 basis-[74px] font-head text-lead font-semibold text-blue-ink">{event.on}</span>
            <span>
              {event.href ? (
                <Link href={event.href} className="link font-semibold">
                  {event.title}
                </Link>
              ) : (
                <strong className="font-semibold">{event.title}</strong>
              )}
              <span className="block text-muted">{event.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
