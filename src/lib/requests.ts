import { dayAndMonth, daysBetween, plural } from "@/lib/format";

export type RequestKind = "activity" | "goal" | "group" | "organisation" | "pause" | "journey";

/** Whose yes settles a request. "office" is the Head or the Co-Head. */
export type Decider = "leader" | "office";

export type Rules = {
  decider: Record<RequestKind, Decider>;
  /** After this many days without an answer, a request goes up to the office by itself. */
  goesUpAfterDays: number;
};

export type AwardRequest = {
  id: string;
  name: string;
  group: string;
  kind: RequestKind;
  /** Which activity would change, when it is about one. */
  section?: "skill" | "physical" | "service";
  short: string;
  title: string;
  from: string;
  to: string;
  why: string;
  record: string;
  askedOn: string;
  /** The Award Leader's answer, once there is one. */
  leader?: { said: "yes" | "sent-up"; on: string; by: string; note?: string };
};

export type Stage = "leader" | "office" | "decided";
export type Decision = "approved" | "declined" | "sent-back";
export type Step = { who: string; what: string; state: "done" | "now" | "later" };

/** Every request starts with the Award Leader. This says where it is today. */
export function stageOf(request: AwardRequest, today: string, rules: Rules): Stage {
  if (request.leader) {
    const settled = request.leader.said === "yes" && rules.decider[request.kind] === "leader";
    return settled ? "decided" : "office";
  }
  return daysBetween(request.askedOn, today) >= rules.goesUpAfterDays ? "office" : "leader";
}

/** Where a request is after the office has decided on it, or has sent it back. */
export function stageAfter(request: AwardRequest, today: string, rules: Rules, decision?: Decision): Stage {
  if (decision === "sent-back") return "leader";
  return decision ? "decided" : stageOf(request, today, rules);
}

/** How long ago something happened, short enough for a list. */
export function waitingSince(iso: string, today: string): string {
  const days = daysBetween(iso, today);
  return days === 0 ? "Today" : plural(days, "day");
}

function when(iso: string, today: string): string {
  const days = daysBetween(iso, today);
  if (days === 0) return "today";
  return days === 1 ? "yesterday" : `on ${dayAndMonth(iso)}`;
}

const JUST_NOW: Record<Decision, string> = {
  approved: "Approved just now",
  declined: "Declined just now",
  "sent-back": "Sent back just now",
};

/** The road a request takes, from the participant up to the Head. */
export function stepsOf(request: AwardRequest, today: string, rules: Rules, decision?: Decision): Step[] {
  const steps = (leader: Omit<Step, "who">, coHead: Omit<Step, "who">, head: Omit<Step, "who">): Step[] => [
    { who: "Participant", what: `Asked ${when(request.askedOn, today)}`, state: "done" },
    { who: "Award Leader", ...leader },
    { who: "Co-Head", ...coHead },
    { who: "Head", ...head },
  ];
  const told = { what: "Told", state: "done" } as const;
  const waiting = { what: "Waiting now", state: "now" } as const;
  const canStepIn = { what: "Can step in", state: "later" } as const;
  const decided = decision && ({ what: JUST_NOW[decision], state: "done" } as const);

  const stage = stageOf(request, today, rules);
  if (stage === "decided" && request.leader) {
    return steps({ what: `Approved ${when(request.leader.on, today)}`, state: "done" }, told, told);
  }
  if (decided && decision === "sent-back") {
    return steps({ what: "Has it again", state: "now" }, decided, canStepIn);
  }
  if (stage === "leader") {
    return decided ? steps(told, decided, told) : steps(waiting, canStepIn, canStepIn);
  }

  const answer = !request.leader
    ? `No answer in ${plural(rules.goesUpAfterDays, "day")}`
    : request.leader.said === "yes"
      ? "Supports it, sent up"
      : "Sent it up";
  return decided
    ? steps({ what: answer, state: "done" }, decided, told)
    : steps({ what: answer, state: "done" }, waiting, canStepIn);
}
