import { describe, expect, it } from "vitest";
import {
  countBehind,
  countByStatus,
  countPeople,
  countUnchecked,
  countWeeks,
  readWeeks,
  statusOf,
  weeksNotHandedIn,
  type WeekCount,
} from "./progress";

describe("statusOf", () => {
  it("lets a participant have one week that is not handed in", () => {
    expect(statusOf(0)).toBe("on-track");
    expect(statusOf(1)).toBe("on-track");
  });

  it("calls two and three weeks behind, and four far behind", () => {
    expect(statusOf(2)).toBe("behind");
    expect(statusOf(3)).toBe("behind");
    expect(statusOf(4)).toBe("far-behind");
  });

  it("does not count a week that waits for the leader", () => {
    expect(weeksNotHandedIn(8, 4, 12)).toBe(0);
    expect(weeksNotHandedIn(8, 1, 12)).toBe(3);
    expect(weeksNotHandedIn(8, 0, 12)).toBe(4);
  });
});

describe("counting a group", () => {
  const group: WeekCount[] = [[10, 2, 18], [9, 1, 5], [8, 0, 2], [4, 0, 1]];

  it("counts everyone once", () => {
    expect(countPeople(group)).toBe(26);
    expect(countByStatus(group, 12)).toEqual({ "on-track": 18, behind: 5, "far-behind": 3 });
    expect(countBehind(group, 12)).toBe(8);
  });

  it("keeps the leader's weeks and the participants' weeks apart", () => {
    expect(countUnchecked(group, 12)).toEqual({ all: 67, waiting: 41, notHandedIn: 26 });
    expect(countUnchecked([], 12)).toEqual({ all: 0, waiting: 0, notHandedIn: 0 });
  });
});

describe("a participant's weeks", () => {
  it("are checked, waiting for the leader or not handed in", () => {
    expect(countWeeks("ccccccccccmh")).toEqual({ checked: 10, waiting: 1, notHandedIn: 1 });
  });

  it("treats anything it does not know as not handed in", () => {
    expect(readWeeks("ch?")).toEqual(["c", "h", "m"]);
  });
});
