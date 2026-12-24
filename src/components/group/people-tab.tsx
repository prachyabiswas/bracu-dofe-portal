import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Filters } from "@/components/ui/choice";
import { Key, ProgressBar } from "@/components/ui/marks";
import { Table } from "@/components/ui/table";
import { WeekStrip, WeekStripMark } from "@/components/ui/weeks";
import { TARC } from "@/data/programme";
import { recordAddress } from "@/data/records";
import { SANGU, SANGU_PEOPLE, SANGU_TASKS, type Participant } from "@/data/sangu";
import { readWeeks, statusOf, weeksChecked, type Status } from "@/lib/progress";

type Filter = "all" | "behind" | "handed-in";

const SHOWN_FIRST = 12;

const COUNT_COLOUR: Record<Status, string> = {
  "on-track": "",
  behind: "text-lamp-ink",
  "far-behind": "text-late-ink",
};

export function PeopleTab({ people }: { people: Participant[] }) {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <PeopleTable people={people} />
      <aside className="flex min-w-0 flex-[1_1_290px] flex-col gap-6">
        <WeekTasks />
        <NextMeeting />
      </aside>
    </div>
  );
}

function PeopleTable({ people }: { people: Participant[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [showAll, setShowAll] = useState(false);

  const behind = people
    .filter((person) => statusOf(weeksChecked(person.weeks), TARC.weekNow) !== "on-track")
    .sort((a, b) => weeksChecked(a.weeks) - weeksChecked(b.weeks));
  const handedIn = people.filter((person) => person.weeks.includes("h"));
  const lists: Record<Filter, Participant[]> = {
    all: showAll ? people : people.slice(0, SHOWN_FIRST),
    behind,
    "handed-in": handedIn,
  };

  return (
    <section aria-labelledby="people" className="card min-w-0 flex-[999_1_720px] px-5.5 py-5">
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <h2 id="people" className="title-2">
          Participants
        </h2>
        <Filters
          label="Show"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", text: `All ${people.length}` },
            { value: "behind", text: `Behind, ${behind.length}` },
            { value: "handed-in", text: `Handed in, ${handedIn.length}` },
          ]}
        />
      </div>
      <Table
        className="mt-2 text-sm"
        minWidth={820}
        columns={[
          { label: "Name", width: "18%" },
          { label: "Skill", width: "15%" },
          { label: "Physical Recreation", width: "15%" },
          { label: "Voluntary Service", width: "19%" },
          { label: `Weeks 1 to ${TARC.weekNow}`, width: "22%" },
          { label: "Checked", width: "11%" },
        ]}
        rows={lists[filter].map((person) => {
          const checked = weeksChecked(person.weeks);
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
              person.skill,
              person.physical,
              person.service,
              <WeekStrip key="weeks" marks={readWeeks(person.weeks)} />,
              <span key="checked" className={`font-semibold whitespace-nowrap ${COUNT_COLOUR[statusOf(checked, TARC.weekNow)]}`}>
                {checked} of {TARC.weekNow}
              </span>,
            ],
          };
        })}
      />
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 pt-3.5">
        <Key
          items={[
            { mark: <WeekStripMark mark="c" />, text: "Checked" },
            { mark: <WeekStripMark mark="h" />, text: "Handed in" },
            { mark: <WeekStripMark mark="m" />, text: "Missing" },
          ]}
        />
        {filter === "all" && (
          <Button look="plain" onClick={() => setShowAll(!showAll)}>
            {showAll ? `Show ${SHOWN_FIRST}` : `Show all ${people.length}`}
          </Button>
        )}
      </div>
    </section>
  );
}

function WeekTasks() {
  return (
    <Card title="This week's tasks">
      <p className="mt-1 text-muted">Set by the Head for every group</p>
      <ul className="mt-2">
        {SANGU_TASKS.map((task) => (
          <li key={task.title} className="border-t border-line-soft py-3 last:pb-0">
            <strong className="font-semibold">{task.title}</strong>
            <span className="flex justify-between text-muted">
              <span>{task.due}</span>
              <span>
                {task.done} of {SANGU_PEOPLE.length}
              </span>
            </span>
            <ProgressBar value={task.done} max={SANGU_PEOPLE.length} className="mt-1.5 h-2" />
          </li>
        ))}
      </ul>
    </Card>
  );
}

function NextMeeting() {
  const { title, when, place, coming, cannot } = SANGU.next;
  return (
    <Card title="Next with your group">
      <p className="mt-2">
        <strong className="block font-semibold">{title}</strong>
        <span className="block text-muted">{when}</span>
        <span className="block text-muted">{place}</span>
      </p>
      <p className="mt-2.5">
        {coming} coming, {cannot} cannot, {SANGU_PEOPLE.length - coming - cannot} no reply
      </p>
    </Card>
  );
}
