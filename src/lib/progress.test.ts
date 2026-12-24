import { describe, expect, it } from "vitest";
import { countBehind, countByStatus, countPeople, readWeeks, statusOf, weeksChecked, type WeekCount } from "./progress";

describe("statusOf", () => {
  it("lets a participant be one week late", () => {
    expect(statusOf(12, 12)).toBe("on-track");
    expect(statusOf(11, 12)).toBe("on-track");
  });

  it("calls two and three weeks behind, and four far behind", () => {
    expect(statusOf(10, 12)).toBe("behind");
    expect(statusOf(9, 12)).toBe("behind");
    expect(statusOf(8, 12)).toBe("far-behind");
  });
});

describe("counting a group", () => {
  const teesta: WeekCount[] = [[10, 18], [9, 5], [8, 2], [7, 1], [4, 1]];

  it("counts everyone once", () => {
    expect(countPeople(teesta)).toBe(27);
    expect(countByStatus(teesta, 12)).toEqual({ "on-track": 0, behind: 23, "far-behind": 4 });
    expect(countBehind(teesta, 12)).toBe(27);
  });
});

describe("a participant's weeks", () => {
  it("counts only the weeks that a leader has checked", () => {
    expect(weeksChecked("ccccccccccmh")).toBe(10);
  });

  it("treats anything it does not know as missing", () => {
    expect(readWeeks("ch?")).toEqual(["c", "h", "m"]);
  });
});
