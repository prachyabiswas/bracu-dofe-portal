import { describe, expect, it } from "vitest";
import { REQUEST_RULES } from "@/data/settings";
import {
  decisionOf,
  stageOf,
  standingOf,
  stepsOf,
  waitingSince,
  whereIs,
  withStep,
  type AwardRequest,
  type Handover,
} from "./requests";

const TODAY = "2026-12-24";

const askedOn = (on: string): Handover => ({ by: "participant", did: "asked", on });
const leader = (did: "approved" | "declined" | "questioned" | "sent-up", on = TODAY): Handover => ({
  by: "leader",
  name: "Farzana Haque",
  did,
  on,
});
const head = (did: "approved" | "declined" | "sent-back", on = TODAY): Handover => ({ by: "office", name: "Head", did, on });

const request: AwardRequest = {
  id: "test",
  name: "Test Participant",
  group: "Bronze, Sangu group",
  leader: "Farzana Haque",
  kind: "activity",
  short: "Gym to brisk walking",
  title: "Physical Recreation: a different activity",
  from: "Gym",
  to: "Brisk walking",
  why: "My membership has ended.",
  record: "8 of 12 weeks checked.",
  handovers: [askedOn("2026-12-23")],
};
const asked = (on: string): AwardRequest => ({ ...request, handovers: [askedOn(on)] });

describe("where a request is", () => {
  it("starts with the Award Leader", () => {
    expect(stageOf(request, TODAY, REQUEST_RULES)).toBe("leader");
  });

  it("goes up to the office after three working days without an answer", () => {
    expect(stageOf(asked("2026-12-21"), "2026-12-23", REQUEST_RULES)).toBe("leader");
    expect(stageOf(asked("2026-12-21"), TODAY, REQUEST_RULES)).toBe("office");
    expect(standingOf(asked("2026-12-21"), TODAY, REQUEST_RULES).handovers.at(-1)).toEqual({ by: "timer", did: "went-up", on: TODAY });
  });

  it("is settled by the leader when the rules allow it", () => {
    expect(stageOf(withStep(request, leader("approved")), TODAY, REQUEST_RULES)).toBe("decided");
    expect(stageOf(withStep(request, leader("declined")), TODAY, REQUEST_RULES)).toBe("decided");
  });

  it("still needs the office for a new organisation, whatever the leader thinks of it", () => {
    const organisation: AwardRequest = { ...request, kind: "organisation" };
    expect(stageOf(withStep(organisation, leader("approved")), TODAY, REQUEST_RULES)).toBe("office");
    expect(stageOf(withStep(organisation, leader("declined")), TODAY, REQUEST_RULES)).toBe("office");
  });

  it("follows the rules when the office changes them", () => {
    const rules = { ...REQUEST_RULES, decider: { ...REQUEST_RULES.decider, activity: "office" as const }, leaderDays: 1 };
    expect(stageOf(withStep(request, leader("approved")), TODAY, rules)).toBe("office");
    expect(stageOf(request, TODAY, rules)).toBe("office");
  });

  it("goes back to the leader when the office sends it back", () => {
    expect(stageOf(withStep(request, head("sent-back")), TODAY, REQUEST_RULES)).toBe("leader");
    expect(stageOf(withStep(request, head("declined")), TODAY, REQUEST_RULES)).toBe("decided");
  });

  it("does not start the clock again when it stays in the same hands", () => {
    const wentUp = withStep(asked("2026-12-20"), leader("sent-up"));
    expect(standingOf(wentUp, TODAY, REQUEST_RULES).since).toBe("2026-12-23");
  });
});

describe("what the page says about it", () => {
  it("counts the working days in words", () => {
    expect(waitingSince(TODAY, TODAY, REQUEST_RULES.daysOff)).toBe("Today");
    expect(waitingSince("2026-12-23", TODAY, REQUEST_RULES.daysOff)).toBe("1 working day");
    expect(waitingSince("2026-12-17", TODAY, REQUEST_RULES.daysOff)).toBe("5 working days");
    expect(waitingSince(TODAY, "2026-12-26", REQUEST_RULES.daysOff)).toBe("Since 24 December");
  });

  it("shows one step that is waiting, and no more", () => {
    for (const day of [TODAY, "2026-12-20", "2026-12-10"]) {
      const waiting = stepsOf(asked(day), TODAY, REQUEST_RULES).filter((step) => step.state === "now" || step.state === "late");
      expect(waiting).toHaveLength(1);
    }
  });

  it("has nothing waiting once it is approved", () => {
    const steps = stepsOf(withStep(request, leader("approved")), TODAY, REQUEST_RULES);
    expect(steps.map((step) => [step.who, step.what, step.when])).toEqual([
      ["Participant", "Test Participant asked", "23 December"],
      ["Award Leader", "Farzana Haque approved it", "Today"],
    ]);
    expect(steps.every((step) => step.state === "done")).toBe(true);
  });

  it("says who decided, or who has it", () => {
    const says = (step?: Handover) => {
      const now = withStep(request, step);
      return whereIs(now, standingOf(now, TODAY, REQUEST_RULES));
    };
    expect(says()).toBe(
      "Farzana Haque has had the request since 23 December. Without an answer it goes up to the office on 28 December.",
    );
    expect(says(leader("questioned"))).toBe("Farzana Haque asked a question on 24 December and waits for the answer.");
    expect(says(leader("sent-up"))).toBe("The Head and the Co-Head have had the request since 24 December.");
    expect(says(leader("approved"))).toBe("Approved by Farzana Haque on 24 December.");
    expect(says(head("declined"))).toBe("Declined by the Head on 24 December.");
    expect(decisionOf(standingOf(request, TODAY, REQUEST_RULES))).toBeUndefined();
  });
});
