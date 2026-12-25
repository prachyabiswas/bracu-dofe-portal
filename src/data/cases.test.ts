import { describe, expect, it } from "vitest";
import { AUDIENCES } from "@/data/messages";
import { TARC, TODAY } from "@/data/programme";
import { REQUESTS, REQUESTS_TODAY } from "@/data/requests";
import { SIGNED_IN } from "@/data/roles";
import { REQUEST_RULES } from "@/data/settings";
import { reach } from "@/lib/audience";
import { countBehind, countPeople, countUnchecked } from "@/lib/progress";
import { decisionOf, standingOf, stepsOf, withStep, type AwardRequest, type Handover } from "@/lib/requests";

/*
  The rules of round 1, part 2, told as cases on the sample data.
  The sample day is Thursday 24 December 2026.
*/

const byId = (id: string) => REQUESTS.find((request) => request.id === id)!;
const today = (id: string) => REQUESTS_TODAY.find(({ request }) => request.id === id)!.standing;

describe("1. A request sent on Thursday 24 December", () => {
  const samiul = byId("samiul");

  it("goes up to the office on Tuesday 29 December, not on Sunday 27", () => {
    expect(samiul.handovers).toEqual([{ by: "participant", did: "asked", on: "2026-12-24" }]);
    expect(standingOf(samiul, "2026-12-27", REQUEST_RULES).stage).toBe("leader");
    expect(standingOf(samiul, "2026-12-28", REQUEST_RULES).stage).toBe("leader");
    expect(standingOf(samiul, "2026-12-29", REQUEST_RULES)).toMatchObject({ stage: "office", since: "2026-12-29" });
  });

  it("goes up on Wednesday 30 when Sunday 27 is a holiday", () => {
    const { daysOff } = REQUEST_RULES;
    const rules = {
      ...REQUEST_RULES,
      daysOff: { ...daysOff, holidays: [...daysOff.holidays, { on: "2026-12-27", name: "A holiday" }] },
    };
    expect(standingOf(samiul, "2026-12-29", rules).stage).toBe("leader");
    expect(standingOf(samiul, "2026-12-30", rules)).toMatchObject({ stage: "office", since: "2026-12-30" });
  });

  it("gets the red mark on Sunday 3 January when the office does not answer", () => {
    expect(standingOf(samiul, "2027-01-02", REQUEST_RULES)).toMatchObject({ limit: "2027-01-03", isLate: false });
    expect(standingOf(samiul, "2027-01-03", REQUEST_RULES).isLate).toBe(true);
  });
});

describe("2. The clock starts again at every handover", () => {
  const sentBack: Handover = { by: "office", name: "Head", did: "sent-back", on: TODAY };

  it("gives the leader three new working days when the office sends a request back, and then it goes up again", () => {
    const mahir = withStep(byId("mahir"), sentBack);
    expect(standingOf(mahir, TODAY, REQUEST_RULES)).toMatchObject({ stage: "leader", since: TODAY, limit: "2026-12-29" });
    expect(standingOf(mahir, "2026-12-28", REQUEST_RULES).stage).toBe("leader");
    expect(standingOf(mahir, "2026-12-29", REQUEST_RULES)).toMatchObject({
      stage: "office",
      since: "2026-12-29",
      limit: "2027-01-03",
      isLate: false,
    });
  });

  it("stops while the participant has a question, and starts again with the answer", () => {
    const question: Handover = { by: "leader", name: "Farzana Haque", did: "questioned", on: TODAY };
    const farhana = withStep(byId("farhana"), question);
    expect(standingOf(farhana, "2027-01-20", REQUEST_RULES)).toMatchObject({ stage: "participant", isLate: false });

    const answered = withStep(farhana, { by: "participant", did: "answered", on: "2026-12-28" });
    expect(standingOf(answered, "2026-12-30", REQUEST_RULES)).toMatchObject({ stage: "leader", since: "2026-12-28", limit: "2026-12-31" });
    expect(standingOf(answered, "2026-12-31", REQUEST_RULES).stage).toBe("office");
  });
});

describe("3. The red mark today", () => {
  it("is on Mahir's request, which the office has had since 21 December", () => {
    expect(today("mahir")).toMatchObject({ stage: "office", since: "2026-12-21", limit: TODAY, isLate: true });
  });

  it("is not on Rafia's, which went up on 23 December", () => {
    expect(today("rafia")).toMatchObject({ stage: "office", since: "2026-12-23", limit: "2026-12-28", isLate: false });
    expect(today("rafia").handovers.at(-1)).toEqual({ by: "timer", did: "went-up", on: "2026-12-23" });
  });
});

describe("4. The page names the person who decided", () => {
  it("is the Head when the Head approves Mahir's request, and never the Co-Head", () => {
    const approved: AwardRequest = withStep(byId("mahir"), { by: "office", name: SIGNED_IN, did: "approved", on: TODAY });
    expect(decisionOf(standingOf(approved, TODAY, REQUEST_RULES))).toEqual({ word: "Approved", by: "the Head" });
    const steps = stepsOf(approved, TODAY, REQUEST_RULES);
    expect(steps.at(-1)).toEqual({ who: "Head", what: "Approved it", when: "Today", state: "done" });
    expect(steps.some((step) => step.who.includes("Co-Head"))).toBe(false);
  });
});

describe("5. The 72 unchecked weeks of Teesta", () => {
  const { weeks } = TARC.groups.find((group) => group.name === "Teesta")!;
  const allHandedIn = weeks.filter(([checked, waiting]) => checked + waiting === TARC.weekNow);

  it("are 49 that wait for the leader and 23 that are not handed in", () => {
    expect(countUnchecked(weeks, TARC.weekNow)).toEqual({ all: 72, waiting: 49, notHandedIn: 23 });
  });

  it("do not make anyone behind whose logs are all handed in", () => {
    expect(countPeople(allHandedIn)).toBe(18);
    expect(countBehind(allHandedIn, TARC.weekNow)).toBe(0);
    expect(countBehind(weeks, TARC.weekNow)).toBe(5);
  });

  it("goes the same way for every list a message can go to", () => {
    const behind = (id: string) => reach(AUDIENCES, new Set([id]), true);
    const others = TARC.groups.flatMap((group) => group.weeks).filter(([checked, waiting]) => checked + waiting < TARC.weekNow);
    expect(behind("tarc")).toBe(23);
    expect(countBehind(others, TARC.weekNow)).toBe(23);
    expect(behind("leaders")).toBe(0);
  });
});
