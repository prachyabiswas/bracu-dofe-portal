import { BUDGET } from "@/data/finance";
import { CALENDAR_START, MEETINGS } from "@/data/meetings";
import { SILVER, TARC, TODAY, type Group } from "@/data/programme";
import { recordAddress } from "@/data/records";
import { REPORTS } from "@/data/reports";
import { DEFAULT_RULES, REQUESTS } from "@/data/requests";
import { SANGU_PEOPLE } from "@/data/sangu";
import { clock, longDate, plural } from "@/lib/format";
import { statusOf, weeksChecked } from "@/lib/progress";
import { stageOf } from "@/lib/requests";
import type { SearchEntry } from "@/lib/search";

const STAGE = {
  office: "Request waiting for you",
  leader: "Request with the Award Leader",
  decided: "Request approved",
};

const requests = REQUESTS.map((request) => ({
  title: request.name,
  detail: `${request.group}. ${STAGE[stageOf(request, TODAY, DEFAULT_RULES)]}`,
  href: "/requests",
}));

const people = SANGU_PEOPLE.map((person) => {
  const checked = weeksChecked(person.weeks);
  const late = TARC.weekNow - checked;
  const progress = statusOf(checked, TARC.weekNow) === "on-track" ? "On track" : `Behind by ${plural(late, "week")}`;
  return {
    title: person.name,
    detail: `Bronze, Sangu group. ${progress}`,
    href: recordAddress(person.name) ?? "/my-group",
  };
});

const group = (item: Group) => ({
  title: item.name.startsWith("Silver") ? item.name : `${item.name} group`,
  detail: `Award Leader: ${item.leader}. ${item.logsToCheck ? `${plural(item.logsToCheck, "log")} to check` : "All logs checked"}`,
  href: item.name === "Sangu" ? "/my-group" : "/overview",
});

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
  ...[...TARC.groups, ...SILVER.groups].map(group),
  ...meetings,
  ...budgets,
  ...reports,
];
