import { describe, expect, it } from "vitest";
import { addDays, clock, dayAndMonth, daysBetween, longDate, plural, slug, taka } from "./format";

describe("dates", () => {
  it("names the weekday and the month", () => {
    expect(longDate("2026-12-24")).toBe("Thursday 24 December");
    expect(dayAndMonth("2027-01-03")).toBe("3 January");
  });

  it("counts across a new year", () => {
    expect(addDays("2026-12-27", 34)).toBe("2027-01-30");
    expect(daysBetween("2026-12-24", "2027-01-21")).toBe(28);
  });

  it("writes noon and midnight the way people say them", () => {
    expect(clock("00:05")).toBe("12:05 AM");
    expect(clock("12:30")).toBe("12:30 PM");
    expect(clock("16:00")).toBe("4:00 PM");
  });
});

describe("taka", () => {
  it("puts commas at lakh and crore", () => {
    expect(taka(0)).toBe("৳0");
    expect(taka(6_400)).toBe("৳6,400");
    expect(taka(412_000)).toBe("৳4,12,000");
    expect(taka(12_345_678)).toBe("৳1,23,45,678");
  });
});

describe("words", () => {
  it("adds an s only when there is more than one, or none", () => {
    expect(plural(1, "log")).toBe("1 log");
    expect(plural(0, "log")).toBe("0 logs");
    expect(plural(3, "person", "people")).toBe("3 people");
  });

  it("turns a name into an address", () => {
    expect(slug("Farhana Akter")).toBe("farhana-akter");
  });
});
