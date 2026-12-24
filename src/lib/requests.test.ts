import { describe, expect, it } from "vitest";
import { DEFAULT_RULES } from "@/data/requests";
import { stageAfter, stageOf, stepsOf, waitingSince, type AwardRequest } from "./requests";

const TODAY = "2026-12-24";

const request: AwardRequest = {
  id: "test",
  name: "Test Participant",
  group: "Bronze, Sangu group",
  kind: "activity",
  short: "Gym to brisk walking",
  title: "Physical Recreation: a different activity",
  from: "Gym",
  to: "Brisk walking",
  why: "My membership has ended.",
  record: "8 of 12 weeks checked.",
  askedOn: "2026-12-23",
};
const leaderSaysYes = { said: "yes", on: TODAY, by: "Farzana Haque" } as const;

describe("where a request is", () => {
  it("starts with the Award Leader", () => {
    expect(stageOf(request, TODAY, DEFAULT_RULES)).toBe("leader");
  });

  it("goes up to the office after three days without an answer", () => {
    expect(stageOf({ ...request, askedOn: "2026-12-22" }, TODAY, DEFAULT_RULES)).toBe("leader");
    expect(stageOf({ ...request, askedOn: "2026-12-21" }, TODAY, DEFAULT_RULES)).toBe("office");
  });

  it("is settled by the leader when the rules allow it", () => {
    expect(stageOf({ ...request, leader: leaderSaysYes }, TODAY, DEFAULT_RULES)).toBe("decided");
  });

  it("still needs the office for a new organisation, even when the leader agrees", () => {
    expect(stageOf({ ...request, kind: "organisation", leader: leaderSaysYes }, TODAY, DEFAULT_RULES)).toBe("office");
  });

  it("follows the rules when the office changes them", () => {
    const rules = { ...DEFAULT_RULES, decider: { ...DEFAULT_RULES.decider, activity: "office" as const } };
    expect(stageOf({ ...request, leader: leaderSaysYes }, TODAY, rules)).toBe("office");
  });

  it("goes back to the leader when the office sends it back", () => {
    expect(stageAfter(request, TODAY, DEFAULT_RULES, "sent-back")).toBe("leader");
    expect(stageAfter(request, TODAY, DEFAULT_RULES, "declined")).toBe("decided");
  });
});

describe("what the page says about it", () => {
  it("counts the days in words", () => {
    expect(waitingSince(TODAY, TODAY)).toBe("Today");
    expect(waitingSince("2026-12-23", TODAY)).toBe("1 day");
    expect(waitingSince("2026-12-20", TODAY)).toBe("4 days");
  });

  it("shows one step that is waiting, and no more", () => {
    for (const askedOn of [TODAY, "2026-12-20"]) {
      const waiting = stepsOf({ ...request, askedOn }, TODAY, DEFAULT_RULES).filter((step) => step.state === "now");
      expect(waiting).toHaveLength(1);
    }
  });

  it("has nothing waiting once it is approved", () => {
    const steps = stepsOf(request, TODAY, DEFAULT_RULES, "approved");
    expect(steps.map((step) => step.what)).toEqual(["Asked yesterday", "Told", "Approved just now", "Told"]);
    expect(steps.every((step) => step.state === "done")).toBe(true);
  });
});
