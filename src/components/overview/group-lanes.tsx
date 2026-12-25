"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/choice";
import { Key, StatusMark } from "@/components/ui/marks";
import { SILVER, TARC, TOO_MANY_LOGS, type Group } from "@/data/programme";
import {
  countByStatus,
  countPeople,
  countUnchecked,
  STATUS_LABEL,
  statusOf,
  weeksNotHandedIn,
  type Status,
  type WeekCount,
} from "@/lib/progress";

type Level = "bronze" | "silver";

const FIRST_WEEK: Record<Level, number> = { bronze: 3, silver: 1 };
const LAST_WEEK = 13;

const STATUSES: Status[] = ["on-track", "behind", "far-behind"];

/** Every group as a road of weeks, with one dot for each participant. */
export function GroupLanes() {
  const [level, setLevel] = useState<Level>("bronze");
  const { groups, weekNow }: { groups: Group[]; weekNow: number } = level === "bronze" ? TARC : SILVER;
  const firstWeek = FIRST_WEEK[level];
  const span = LAST_WEEK - firstWeek + 1;
  const weeks = Array.from({ length: span }, (_, i) => firstWeek + i);
  const middleOf = (week: number) => ((week - firstWeek + 0.5) / span) * 100;
  const today = ((weekNow - firstWeek + 1) / span) * 100;

  const everyone = groups.flatMap((group) => group.weeks);
  const total = countByStatus(everyone, weekNow);
  const unchecked = countUnchecked(everyone, weekNow);

  return (
    <section aria-labelledby="lanes" className="card px-6 pt-5.5 phone:px-4">
      <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-3.5">
        <div>
          <h2 id="lanes" className="title-2 text-2xl">
            {level === "bronze" ? "Bronze at TARC, group by group" : "Silver, group by group"}
          </h2>
          <p className="mt-1 max-w-[760px] text-muted">
            Each dot is one participant. It stands at the last week their Award Leader has checked, and its colour and shape
            show how many weeks they have not handed in.
          </p>
        </div>
        <Segmented
          label="Choose a level"
          value={level}
          onChange={setLevel}
          options={[
            { value: "bronze", text: "Bronze at TARC" },
            { value: "silver", text: "Silver" },
          ]}
        />
      </div>
      <Key
        className="mt-3.5"
        items={STATUSES.map((status) => ({
          mark: <StatusMark status={status} />,
          text: (
            <>
              {STATUS_LABEL[status]} <strong className="font-bold">{total[status]}</strong>
            </>
          ),
        }))}
      />
      <p className="mt-2.5 text-sm">
        <strong className="font-bold">{unchecked.waiting}</strong> weeks are waiting for an Award Leader, and{" "}
        <strong className="font-bold">{unchecked.notHandedIn}</strong> are not handed in.
      </p>

      <div className="relative mt-2.5 pt-14">
        <div aria-hidden className="absolute top-0 right-0 left-0 h-14 md:right-[216px] md:left-[190px]">
          <div className="absolute top-6.5 bottom-0 w-0.5 bg-ink" style={{ left: `${today}%` }} />
          <div
            className="trail-sign absolute top-0 bg-ink py-1.75 pr-5 pl-2.5 font-head text-sm leading-none font-bold whitespace-nowrap text-white phone:-translate-x-full"
            style={{ left: `${today}%` }}
          >
            {level === "bronze" ? "Today" : `Today, end of week ${weekNow} of 26`}
          </div>
          {weeks.map((week, i) => (
            <span
              key={week}
              className="absolute top-8.5 -translate-x-1/2 text-xs whitespace-nowrap text-muted"
              style={{ left: `${middleOf(week)}%` }}
            >
              {i === 0 && <span className="phone:hidden">Week </span>}
              {week}
            </span>
          ))}
        </div>

        {groups.map((group) => (
          <div
            key={group.name}
            className="grid grid-cols-[190px_minmax(0,1fr)_216px] items-center border-t border-line-soft hover:bg-blue-wash phone:grid-cols-[minmax(0,1fr)_auto] phone:pt-2.5"
          >
            <Link href="/my-group" className="block py-2.5 pr-3 pl-0.5 phone:pr-0">
              <span className="block font-head text-[19px] leading-tight font-bold">{group.name}</span>
              <span className="block text-sm text-muted">{group.leader}</span>
            </Link>
            <Lane weeks={group.weeks} weekNow={weekNow} today={today} middleOf={middleOf} name={group.name} />
            <GroupSummary group={group} weekNow={weekNow} />
          </div>
        ))}
      </div>

      <LaneNote level={level} />
    </section>
  );
}

function Lane({ weeks, weekNow, today, middleOf, name }: { weeks: WeekCount[]; weekNow: number; today: number; middleOf: (week: number) => number; name: string }) {
  const onTrack = countByStatus(weeks, weekNow)["on-track"];
  const stops = [...new Set(weeks.map(([checked]) => checked))];
  return (
    <div
      role="img"
      aria-label={`${name}: ${onTrack} of ${countPeople(weeks)} participants on track`}
      className="dotted-road relative h-20 phone:order-last phone:col-span-full phone:h-29"
    >
      <span className="absolute top-0 -bottom-px w-0.5 bg-ink" style={{ left: `${today}%` }} />
      {stops.map((stop) => (
        <span
          key={stop}
          className="absolute bottom-4.5 flex w-max max-w-[19px] -translate-x-1/2 flex-wrap-reverse gap-px md:max-w-[53px] md:gap-0.5"
          style={{ left: `${middleOf(stop)}%` }}
        >
          {weeks
            .filter(([checked]) => checked === stop)
            .flatMap(([checked, waiting, people]) => {
              const notHandedIn = weeksNotHandedIn(checked, waiting, weekNow);
              return Array.from({ length: people }, (_, i) => (
                <StatusMark
                  key={`${waiting} ${i}`}
                  status={statusOf(notHandedIn)}
                  title={`${checked} weeks checked, ${waiting} waiting for the leader, ${notHandedIn} not handed in`}
                  className="size-[9px]"
                />
              ));
            })}
        </span>
      ))}
    </div>
  );
}

function GroupSummary({ group, weekNow }: { group: Group; weekNow: number }) {
  const { waiting, notHandedIn } = countUnchecked(group.weeks, weekNow);
  return (
    <div className="py-2 pl-4.5 text-sm phone:pl-2">
      <span className="block">
        <strong className="font-bold">{countPeople(group.weeks)}</strong> participants,{" "}
        {countByStatus(group.weeks, weekNow)["on-track"]} on track
      </span>
      <span className={`block ${waiting > TOO_MANY_LOGS ? "font-bold text-late-ink" : "text-muted"}`}>
        {waiting} waiting for the leader
      </span>
      <span className="block text-muted">{notHandedIn} not handed in</span>
    </div>
  );
}

/** Points out the one thing in the picture that a glance would miss. */
function LaneNote({ level }: { level: Level }) {
  const [reminded, setReminded] = useState(false);
  const stuck = TARC.groups
    .map((group) => ({ ...group, ...countUnchecked(group.weeks, TARC.weekNow) }))
    .find((group) => group.waiting > TOO_MANY_LOGS);

  return (
    <div className="-mx-6 mt-1 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-b-card border-t border-lamp-line bg-lamp-soft px-6 py-4 text-lamp-dark phone:-mx-4 phone:px-4">
      {level === "silver" || !stuck ? (
        <p className="max-w-[760px]">
          Silver keeps its official record in the Online Record Book. Leaders mark each month here that the two agree.
        </p>
      ) : (
        <>
          <p className="max-w-[760px]">
            {stuck.name} looks late, but {stuck.waiting} of its {stuck.all} unchecked weeks are handed in. They are waiting for
            the Award Leader, who last signed in on {stuck.lastSignedIn}. The other {stuck.notHandedIn} are not handed in.
          </p>
          {reminded ? (
            <span role="status" className="font-semibold">
              Email sent. You are both in copy.
            </span>
          ) : (
            <Button look="brown" onClick={() => setReminded(true)}>
              Email {stuck.leader}
            </Button>
          )}
        </>
      )}
    </div>
  );
}
