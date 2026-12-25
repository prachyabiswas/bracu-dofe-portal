import { dayAndMonth, plural } from "@/lib/format";
import type { OfficeRole } from "@/lib/office";
import { afterWorkingDays, workingDaysBetween, type DaysOff } from "@/lib/working-days";

export type RequestKind = "activity" | "goal" | "group" | "organisation" | "pause" | "journey";

/** Whose yes settles a request. "office" is the Head or the Co-Head. */
export type Decider = "leader" | "office";

export type Rules = {
  decider: Record<RequestKind, Decider>;
  /** After this many working days without an answer from the leader, a request goes up by itself. */
  leaderDays: number;
  /** After this many working days without an answer from the office, it gets a red mark. */
  officeDays: number;
  daysOff: DaysOff;
};

/** One handover: who did what, and when. Entries are added, never changed. */
export type Handover = { on: string; note?: string } & (
  | { by: "participant"; did: "asked" | "answered" }
  | { by: "leader"; name: string; did: "approved" | "declined" | "questioned" | "sent-up" }
  | { by: "office"; name: OfficeRole; did: "approved" | "declined" | "sent-back" }
  | { by: "timer"; did: "went-up" }
);

export type AwardRequest = {
  id: string;
  name: string;
  group: string;
  leader: string;
  kind: RequestKind;
  /** Which activity would change, when it is about one. */
  section?: "skill" | "physical" | "service";
  short: string;
  title: string;
  from: string;
  to: string;
  why: string;
  record: string;
  handovers: [Handover, ...Handover[]];
};

/** Who has a request now, or that it is decided. */
export type Stage = "participant" | "leader" | "office" | "decided";

export type Standing = {
  stage: Stage;
  /** The day it got there. The clock started again on this day. */
  since: string;
  /** The day it goes up by itself, or the day the office gets a red mark. */
  limit?: string;
  /** The office has let its time pass. */
  isLate: boolean;
  /** Every handover so far, with those that the timer made. */
  handovers: Handover[];
};

type Place = Pick<Standing, "stage" | "since" | "handovers">;

function stageAfter(step: Handover, kind: RequestKind, rules: Rules): Stage {
  switch (step.did) {
    case "asked":
    case "answered":
    case "sent-back":
      return "leader";
    case "questioned":
      return "participant";
    case "sent-up":
    case "went-up":
      return "office";
    case "approved":
    case "declined":
      return step.by === "leader" && rules.decider[kind] === "office" ? "office" : "decided";
  }
}

function limitOf({ stage, since }: Place, rules: Rules): string | undefined {
  if (stage === "leader") return afterWorkingDays(since, rules.leaderDays, rules.daysOff);
  if (stage === "office") return afterWorkingDays(since, rules.officeDays, rules.daysOff);
}

/** Where a request is today, after every handover. The clock starts again each time it changes hands. */
export function standingOf(request: AwardRequest, today: string, rules: Rules): Standing {
  const hand = (from: Place | undefined, step: Handover): Place => {
    const stage = stageAfter(step, request.kind, rules);
    return {
      stage,
      since: from?.stage === stage ? from.since : step.on,
      handovers: [...(from?.handovers ?? []), step],
    };
  };
  // Nobody presses a button for this one: a leader's time is over, and the request goes up.
  const goUpIfDue = (place: Place, day: string): Place => {
    const limit = limitOf(place, rules);
    const isDue = place.stage === "leader" && limit !== undefined && limit <= day;
    return isDue ? hand(place, { by: "timer", did: "went-up", on: limit }) : place;
  };

  const [asked, ...later] = request.handovers;
  const last = later.reduce((place, step) => hand(goUpIfDue(place, step.on), step), hand(undefined, asked));
  const now = goUpIfDue(last, today);
  const limit = limitOf(now, rules);
  return { ...now, limit, isLate: now.stage === "office" && limit !== undefined && limit <= today };
}

export function stageOf(request: AwardRequest, today: string, rules: Rules): Stage {
  return standingOf(request, today, rules).stage;
}

/** The same request with one more entry at the end. */
export function withStep(request: AwardRequest, step?: Handover): AwardRequest {
  return step ? { ...request, handovers: [...request.handovers, step] } : request;
}

/** "Today" or "21 December". */
export function dayInWords(iso: string, today: string): string {
  return iso === today ? "Today" : dayAndMonth(iso);
}

/** How long somebody has had a request, short enough for a list. */
export function waitingSince(iso: string, today: string, daysOff: DaysOff): string {
  if (iso === today) return "Today";
  const days = workingDaysBetween(iso, today, daysOff);
  return days === 0 ? `Since ${dayAndMonth(iso)}` : plural(days, "working day");
}

/** Who settled a request, by name: an Award Leader, the Head or the Co-Head. */
export function decisionOf(standing: Standing): { word: "Approved" | "Declined"; by: string } | undefined {
  const last = standing.handovers.at(-1);
  if (standing.stage !== "decided" || !last || !("name" in last)) return undefined;
  return { word: last.did === "declined" ? "Declined" : "Approved", by: last.by === "office" ? `the ${last.name}` : last.name };
}

/** One sentence on where a request is, for a page that is about something else. */
export function whereIs(request: AwardRequest, standing: Standing): string {
  const { stage, since, limit = "" } = standing;
  const decision = decisionOf(standing);
  if (decision) return `${decision.word} by ${decision.by} on ${dayAndMonth(since)}.`;
  if (stage === "participant") return `${request.leader} asked a question on ${dayAndMonth(since)} and waits for the answer.`;
  if (stage === "office") return `The Head and the Co-Head have had the request since ${dayAndMonth(since)}.`;
  return `${request.leader} has had the request since ${dayAndMonth(since)}. Without an answer it goes up to the office on ${dayAndMonth(limit)}.`;
}

export type Step = { who: string; what: string; when?: string; state: "done" | "now" | "late" | "later" };

const LEADER = "Award Leader";
const EITHER = "Head or Co-Head";

const BY_THE_OFFICE = { approved: "Approved it", declined: "Declined it", "sent-back": "Sent it back to the leader" };
const BY_A_LEADER = {
  leader: { approved: "approved it", declined: "declined it", questioned: "asked a question", "sent-up": "sent it up" },
  office: {
    approved: "supports it and sent it up",
    declined: "does not support it and sent it up",
    questioned: "asked a question",
    "sent-up": "sent it up",
  },
};

function describe(step: Handover, request: AwardRequest, rules: Rules): Pick<Step, "who" | "what"> {
  switch (step.by) {
    case "participant":
      return { who: "Participant", what: `${request.name} ${step.did}` };
    case "leader":
      return { who: LEADER, what: `${step.name} ${BY_A_LEADER[rules.decider[request.kind]][step.did]}` };
    case "timer":
      return {
        who: LEADER,
        what: `${request.leader} did not answer in ${plural(rules.leaderDays, "working day")}, so it went up`,
      };
    case "office":
      return { who: step.name, what: BY_THE_OFFICE[step.did] };
  }
}

function whatIsNext(standing: Standing, request: AwardRequest, today: string, rules: Rules): Step[] {
  const { stage, since, limit = "", isLate } = standing;
  const when = `Since ${since === today ? "today" : dayAndMonth(since)}`;
  switch (stage) {
    case "participant":
      return [
        { who: "Participant", what: `${request.name} has a question to answer`, when, state: "now" },
        { who: LEADER, what: `Gets ${plural(rules.leaderDays, "new working day")} when the answer comes`, state: "later" },
      ];
    case "leader":
      return [
        { who: LEADER, what: `${request.leader} has it now`, when, state: "now" },
        { who: EITHER, what: "Gets it if there is no answer", when: `On ${dayAndMonth(limit)}`, state: "later" },
      ];
    case "office":
      return isLate
        ? [{ who: EITHER, what: `No answer in ${plural(rules.officeDays, "working day")}`, when, state: "late" }]
        : [{ who: EITHER, what: "Has it now", when, state: "now" }];
    case "decided":
      return [];
  }
}

/** The road a request has taken: one step for every handover, then who has it now and what comes after. */
export function stepsOf(request: AwardRequest, today: string, rules: Rules): Step[] {
  const standing = standingOf(request, today, rules);
  return [
    ...standing.handovers.map(
      (step): Step => ({ ...describe(step, request, rules), when: dayInWords(step.on, today), state: "done" }),
    ),
    ...whatIsNext(standing, request, today, rules),
  ];
}
