"use client";

import { useState } from "react";
import { Brand } from "@/components/layout/brand";
import { navItemClass } from "@/components/layout/nav-item";
import { CountBadge } from "@/components/ui/marks";
import { TARC, TODAY } from "@/data/programme";
import { REQUESTS_TODAY } from "@/data/requests";
import { SANGU, SANGU_LOGS, SANGU_PEOPLE } from "@/data/sangu";
import { REQUEST_RULES } from "@/data/settings";
import { countWeeks, statusOf } from "@/lib/progress";
import { decisionOf, standingOf, withStep, type Handover } from "@/lib/requests";
import { GroupRequests, type LeaderAnswer } from "./group-requests";
import { LogsToCheck, type LogAnswer } from "./logs-to-check";
import { PeopleTab } from "./people-tab";
import { WriteToGroup } from "./write-to-group";

type Tab = "people" | "logs" | "requests" | "write";

const requests = REQUESTS_TODAY.filter(
  ({ request, standing }) => request.group.includes(SANGU.name) && standing.stage === "leader",
).map(({ request }) => request);

/** Everything one Award Leader needs for one group. */
export function GroupWorkspace() {
  const [tab, setTab] = useState<Tab>("people");
  const [logs, setLogs] = useState<Record<string, LogAnswer | undefined>>({});
  const [answers, setAnswers] = useState<Record<string, Handover | undefined>>({});

  const open = requests.map((item) => {
    const request = withStep(item, answers[item.id]);
    return { request, standing: standingOf(request, TODAY, REQUEST_RULES), isJustAnswered: Boolean(answers[item.id]) };
  });

  function answer(id: string, did?: LeaderAnswer) {
    setAnswers({ ...answers, [id]: did && { by: "leader", name: SANGU.leader, did, on: TODAY } });
  }

  // A checked log turns its week green at once, and an approved change shows in the list.
  const people = SANGU_PEOPLE.map((person) => {
    const log = logs[person.name];
    const change = open.find(
      ({ request, standing }) => request.name === person.name && decisionOf(standing)?.word === "Approved",
    )?.request;
    return {
      ...person,
      weeks: log ? person.weeks.replace("h", log === "checked" ? "c" : "m") : person.weeks,
      ...(change?.section && { [change.section]: change.to.split(",")[0] }),
    };
  });
  const counts = people.map((person) => countWeeks(person.weeks));
  const onTrack = counts.filter((count) => statusOf(count.notHandedIn) === "on-track").length;
  const sum = (part: "waiting" | "notHandedIn") => counts.reduce((total, count) => total + count[part], 0);
  const openLogs = SANGU_LOGS.filter((log) => !logs[log.name]);
  const openRequests = open.filter((item) => !item.isJustAnswered);

  const tabs: { id: Tab; name: string; count?: number }[] = [
    { id: "people", name: "People" },
    { id: "logs", name: "Logs to check", count: openLogs.length },
    { id: "requests", name: "Requests", count: openRequests.length },
    { id: "write", name: "Write to the group" },
  ];
  const figures = [
    { value: people.length, label: "participants" },
    { value: onTrack, label: "on track" },
    { value: sum("notHandedIn"), label: "weeks not handed in" },
    { value: sum("waiting"), label: "waiting for you" },
  ];

  return (
    <>
      <header className="bg-dawn text-white">
        <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-2 py-3">
          <Brand />
          <nav
            aria-label="My group"
            className="no-scrollbar flex min-w-0 flex-[1_1_560px] items-center gap-0.5 overflow-x-auto phone:order-3"
          >
            {tabs.map(({ id, name, count }) => (
              <button
                key={id}
                type="button"
                aria-current={id === tab ? "page" : undefined}
                onClick={() => setTab(id)}
                className={navItemClass(id === tab)}
              >
                {name}
                {id !== tab && !!count && <CountBadge>{count}</CountBadge>}
              </button>
            ))}
          </nav>
          <p className="text-sm leading-snug text-dawn-text phone:ml-auto phone:text-right">
            {SANGU.leader}
            <br />
            Award Leader
          </p>
        </div>
      </header>

      <main id="main">
        <section className="border-t border-dawn-line bg-dawn text-white">
          <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-4.5 py-6.5">
            <div>
              <h1 className="title-1">{SANGU.name} group</h1>
              <p className="mt-1.5 text-lead text-dawn-text">
                Bronze at TARC, end of week {TARC.weekNow} of {TARC.lastWeek}
              </p>
            </div>
            <dl className="flex flex-wrap gap-x-9 gap-y-2.5 phone:grid phone:grid-cols-2 phone:gap-x-6">
              {figures.map((figure) => (
                <div key={figure.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-dawn-text">{figure.label}</dt>
                  <dd className="figure text-[32px]">{figure.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="wrap pt-7">
          {tab === "people" && <PeopleTab people={people} />}
          {tab === "logs" && (
            <LogsToCheck logs={openLogs} onAnswer={(name, answer) => setLogs({ ...logs, [name]: answer })} />
          )}
          {tab === "requests" && (
            <GroupRequests items={open} onAnswer={answer} />
          )}
          {tab === "write" && <WriteToGroup people={people.length} />}
        </div>
      </main>
    </>
  );
}
