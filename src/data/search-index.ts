import { BUDGET } from "@/data/finance";
import { CALENDAR_START, MEETINGS } from "@/data/meetings";
import { SILVER, TARC, type Group } from "@/data/programme";
import { recordAddress } from "@/data/records";
import { REPORTS } from "@/data/reports";
import { REQUESTS_TODAY } from "@/data/requests";
import { SANGU_PEOPLE } from "@/data/sangu";
import { clock, longDate, plural } from "@/lib/format";
import { countUnchecked, countWeeks, statusOf } from "@/lib/progress";
import { decisionOf, type Standing } from "@/lib/requests";
import type { SearchEntry } from "@/lib/search";

function place(standing: Standing): string {
  const decision = decisionOf(standing);
  if (decision) return `Request ${decision.word.toLowerCase()} by ${decision.by}`;
  if (standing.stage === "office") return "Request waiting for you";
  return `Request with the ${standing.stage === "leader" ? "Award Leader" : "participant"}`;
}

const requests = REQUESTS_TODAY.map(({ request, standing }) => ({
  title: request.name,
  detail: `${request.group}. ${place(standing)}`,
  href: "/requests",
}));

const people = SANGU_PEOPLE.map((person) => {
  const { notHandedIn } = countWeeks(person.weeks);
  const progress = statusOf(notHandedIn) === "on-track" ? "On track" : `${plural(notHandedIn, "week")} not handed in`;
  return {
    title: person.name,
    detail: `Bronze, Sangu group. ${progress}`,
    href: recordAddress(person.name) ?? "/my-group",
  };
});

const group = (item: Group, weekNow: number) => {
  const { waiting, notHandedIn } = countUnchecked(item.weeks, weekNow);
  return {
    title: item.name.startsWith("Silver") ? item.name : `${item.name} group`,
    detail: `Award Leader: ${item.leader}. ${plural(waiting, "week")} waiting for the leader, ${notHandedIn} not handed in`,
    href: item.name === "Sangu" ? "/my-group" : "/overview",
  };
};

const meetings = MEETINGS.filter(
  (meeting, i) => meeting.date >= CALENDAR_START && MEETINGS.findIndex((other) => other.title === meeting.title) === i,
).map((meeting) => ({
  title: meeting.title,
  detail: `${longDate(meeting.date)}, ${clock(meeting.time)}`,
  href: meeting.camp ? "/journey" : "/meetings",
}));

const budgets = BUDGET.map((event) => ({ title: `${event.name} budget`, detail: `Finance. ${event.detail}`, href: "/finance" }));
const reports = REPORTS.map((report) => ({ title: report.title, detail: `Report. ${report.reader}`, href: "/reports" }));

export const SEARCH_INDEX: SearchEntry[] = [
  ...requests,
  ...people,
  ...TARC.groups.map((item) => group(item, TARC.weekNow)),
  ...SILVER.groups.map((item) => group(item, SILVER.weekNow)),
  ...meetings,
  ...budgets,
  ...reports,
];
