"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Select } from "@/components/ui/field";
import { Notice } from "@/components/ui/marks";
import { NEXT_BATCH } from "@/data/programme";
import { GROUP_NAMES, GROUP_SIZE, OTHER_LEADERS, RETURNING_LEADERS } from "@/data/setup";
import { splitIntoGroups } from "@/lib/groups";

const STUDENTS = NEXT_BATCH.found - NEXT_BATCH.twice;
const NEXT_LABEL = ["Next: make the groups", "Next: choose leaders", "Next: open the semester"];

type NewGroup = { name: string; people: number };

/** Opens a new semester in four steps. Every step can be reached at any time. */
export function SemesterWizard() {
  const [step, setStep] = useState(1);
  const [largest, setLargest] = useState(GROUP_SIZE.usual);
  const [leaders, setLeaders] = useState<string[]>(GROUP_NAMES.map((_, i) => RETURNING_LEADERS[i] ?? ""));
  const [isOpen, setIsOpen] = useState(false);

  const groups: NewGroup[] = splitIntoGroups(STUDENTS, largest).map((people, i) => ({ name: GROUP_NAMES[i], people }));
  const withoutLeader = groups.filter((_, i) => !leaders[i]).length;

  const steps = [
    { title: "Student list", state: `${NEXT_BATCH.found} found` },
    { title: "Groups", state: `${groups.length} groups` },
    { title: "Leaders", state: withoutLeader ? `${withoutLeader} still to choose` : "All chosen" },
    { title: "Open", state: isOpen ? "Done" : "Welcome emails" },
  ];

  return (
    <section aria-labelledby="semester" className="card px-6.5 pt-6 pb-7 phone:px-4.5">
      <h2 id="semester" className="title-2 text-[26px]">
        Start {NEXT_BATCH.semester} at TARC
      </h2>
      <ol className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-2.5">
        {steps.map((item, i) => {
          const isHere = i === step;
          const isDone = i < step || isOpen;
          const colours = isHere ? "border-lamp bg-lamp-soft" : `bg-ground ${isDone ? "border-green" : "border-line"}`;
          return (
            <li key={item.title}>
              <button
                type="button"
                aria-current={isHere ? "step" : undefined}
                onClick={() => setStep(i)}
                className={`block min-h-13 w-full border-t-4 px-3.5 py-2 text-left font-semibold ${colours}`}
              >
                {item.title}
                <span className="block text-sm font-normal text-muted">{item.state}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 min-h-[250px]">
        {step === 0 && <StudentList />}
        {step === 1 && <MakeGroups groups={groups} largest={largest} onLargest={setLargest} />}
        {step === 2 && (
          <ChooseLeaders
            groups={groups}
            leaders={leaders}
            withoutLeader={withoutLeader}
            onChoose={(index, name) => setLeaders(leaders.map((leader, i) => (i === index ? name : leader)))}
          />
        )}
        {step === 3 && <OpenSemester groups={groups.length} isOpen={isOpen} onOpen={() => setIsOpen(true)} />}
      </div>

      <div className="mt-5.5 flex flex-wrap gap-2.5 border-t border-line-soft pt-4.5">
        {step > 0 && (
          <Button look="plain" onClick={() => setStep(step - 1)}>
            Back
          </Button>
        )}
        {step < steps.length - 1 && <Button onClick={() => setStep(step + 1)}>{NEXT_LABEL[step]}</Button>}
      </div>
    </section>
  );
}

function StudentList() {
  const [isLoaded, setIsLoaded] = useState(false);
  return (
    <>
      <h3 className="title-3 text-xl">Bring in the student list</h3>
      <p className="mt-1.5 max-w-[620px]">
        Upload the TARC list as Excel, or paste a Google Sheet link. Names, student IDs and email addresses are matched for you.
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <Button onClick={() => setIsLoaded(true)}>Use the sample list</Button>
        <Button look="plain" onClick={() => setIsLoaded(true)}>
          Paste a Google Sheet link
        </Button>
      </div>
      {isLoaded && (
        <Notice className="mt-4 max-w-[620px]">
          <strong className="font-bold">{NEXT_BATCH.found} students found.</strong> {NEXT_BATCH.wrongEmails} email addresses look
          wrong, and {NEXT_BATCH.twice} student is on the list twice. You can fix them here before going on.
        </Notice>
      )}
    </>
  );
}

function MakeGroups({ groups, largest, onLargest }: { groups: NewGroup[]; largest: number; onLargest: (size: number) => void }) {
  const sizes = [...new Set(groups.map((group) => group.people))].sort((a, b) => a - b);
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
        <div>
          <h3 className="title-3 text-xl">Make the groups</h3>
          <p className="mt-1.5">
            {STUDENTS} students become <strong className="font-bold">{groups.length} groups</strong> of {sizes.join(" or ")}.
          </p>
        </div>
        <Field id="group-size" label={`Largest group: ${largest} people`} className="flex-[0_1_380px]">
          <input
            id="group-size"
            type="range"
            min={GROUP_SIZE.smallest}
            max={GROUP_SIZE.largest}
            value={largest}
            onChange={(event) => onLargest(Number(event.target.value))}
            className="h-11 w-full accent-blue"
          />
          <span aria-hidden className="flex justify-between text-note text-muted">
            <span>{GROUP_SIZE.smallest}</span>
            <span>{GROUP_SIZE.largest}</span>
          </span>
        </Field>
      </div>
      <ul className="mt-4.5 grid grid-cols-[repeat(auto-fill,minmax(min(200px,100%),1fr))] gap-3">
        {groups.map((group) => (
          <li key={group.name} className="rounded-lg border border-line px-3.5 py-3">
            <span className="flex justify-between gap-2">
              <strong className="font-semibold">{group.name}</strong>
              <span className="text-muted">{group.people}</span>
            </span>
            <span aria-hidden className="mt-2.25 flex flex-wrap gap-[3px]">
              {Array.from({ length: group.people }, (_, i) => (
                <span key={i} className="size-2 rounded-full bg-green" />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

type ChooseLeadersProps = {
  groups: NewGroup[];
  leaders: string[];
  withoutLeader: number;
  onChoose: (index: number, name: string) => void;
};

function ChooseLeaders({ groups, leaders, withoutLeader, onChoose }: ChooseLeadersProps) {
  return (
    <>
      <h3 className="title-3 text-xl">Give each group a leader</h3>
      <p className="mt-1.5">
        {withoutLeader === 0
          ? "Every group has a leader."
          : `${withoutLeader === 1 ? "1 group still needs" : `${withoutLeader} groups still need`} a leader. Last semester's leaders are filled in for you.`}
      </p>
      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-5 gap-y-3">
        {groups.map((group, i) => (
          <Field key={group.name} id={`leader-${i}`} label={`${group.name}, ${group.people} people`}>
            <Select id={`leader-${i}`} value={leaders[i]} onChange={(event) => onChoose(i, event.target.value)}>
              <option value="">Choose a leader</option>
              {[...RETURNING_LEADERS, ...OTHER_LEADERS].map((name) => (
                <option key={name} disabled={leaders.includes(name) && leaders[i] !== name}>
                  {name}
                </option>
              ))}
            </Select>
          </Field>
        ))}
      </div>
    </>
  );
}

function OpenSemester({ groups, isOpen, onOpen }: { groups: number; isOpen: boolean; onOpen: () => void }) {
  if (isOpen) {
    return (
      <Notice className="max-w-[660px] py-5">
        <strong className="title-2 block">{NEXT_BATCH.semester} is open</strong>
        {STUDENTS} students are in {groups} groups and have their welcome email. Fall 2026 stays as it is, and nothing in it is
        lost.
      </Notice>
    );
  }
  return (
    <>
      <h3 className="title-3 text-xl">Open the semester</h3>
      <p className="mt-1.5 max-w-[620px]">
        Every student gets a welcome email with their group, their leader and a link to set their three goals. Every leader gets
        their group list.
      </p>
      <Button size="large" className="mt-4.5" onClick={onOpen}>
        Open {NEXT_BATCH.semester} for {STUDENTS} students
      </Button>
    </>
  );
}
