import { describe, expect, it } from "vitest";
import { GROUP_NAMES, GROUP_SIZE } from "@/data/setup";
import { splitIntoGroups } from "./groups";

describe("splitIntoGroups", () => {
  it("places every student", () => {
    for (let students = 1; students <= 400; students += 1) {
      const groups = splitIntoGroups(students, 27);
      expect(groups.reduce((sum, people) => sum + people, 0)).toBe(students);
    }
  });

  it("keeps to the largest size and shares evenly", () => {
    for (let largest = GROUP_SIZE.smallest; largest <= GROUP_SIZE.largest; largest += 1) {
      const groups = splitIntoGroups(211, largest);
      expect(Math.max(...groups)).toBeLessThanOrEqual(largest);
      expect(Math.max(...groups) - Math.min(...groups)).toBeLessThanOrEqual(1);
    }
  });

  it("never needs more names than there are rivers on the list", () => {
    expect(splitIntoGroups(211, GROUP_SIZE.smallest).length).toBeLessThanOrEqual(GROUP_NAMES.length);
  });
});
