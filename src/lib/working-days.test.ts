import { describe, expect, it } from "vitest";
import { afterWorkingDays, isWorkingDay, workingDaysBetween, type DaysOff } from "./working-days";

const daysOff: DaysOff = { weekdays: ["Friday", "Saturday"], holidays: [] };
const sundayOff: DaysOff = { ...daysOff, holidays: [{ on: "2026-12-27", name: "A holiday" }] };

const THURSDAY = "2026-12-24";

describe("working days", () => {
  it("leave out Friday, Saturday and holidays", () => {
    expect(isWorkingDay(THURSDAY, daysOff)).toBe(true);
    expect(isWorkingDay("2026-12-25", daysOff)).toBe(false);
    expect(isWorkingDay("2026-12-26", daysOff)).toBe(false);
    expect(isWorkingDay("2026-12-27", daysOff)).toBe(true);
    expect(isWorkingDay("2026-12-27", sundayOff)).toBe(false);
  });

  it("start to count on the day after", () => {
    expect(afterWorkingDays(THURSDAY, 3, daysOff)).toBe("2026-12-29");
    expect(afterWorkingDays(THURSDAY, 3, sundayOff)).toBe("2026-12-30");
    expect(afterWorkingDays("2026-12-29", 3, daysOff)).toBe("2027-01-03");
  });

  it("give the same answer for a Friday as for the Thursday before it", () => {
    expect(afterWorkingDays("2026-12-25", 3, daysOff)).toBe("2026-12-29");
  });

  it("count back to the same number", () => {
    expect(workingDaysBetween(THURSDAY, THURSDAY, daysOff)).toBe(0);
    expect(workingDaysBetween(THURSDAY, "2026-12-26", daysOff)).toBe(0);
    expect(workingDaysBetween(THURSDAY, "2026-12-29", daysOff)).toBe(3);
    expect(workingDaysBetween("2026-12-21", THURSDAY, daysOff)).toBe(3);
  });
});
