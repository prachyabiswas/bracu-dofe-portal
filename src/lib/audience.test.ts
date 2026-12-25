import { describe, expect, it } from "vitest";
import { reach, type Audience } from "./audience";

const lists: Audience[] = [
  { id: "tarc", name: "Bronze at TARC", people: 199, behind: 23 },
  { id: "teesta", name: "Teesta group", people: 27, partOf: "tarc" },
  { id: "leaders", name: "Award Leaders", people: 16 },
];

describe("reach", () => {
  it("adds up the chosen lists", () => {
    expect(reach(lists, new Set(["tarc", "leaders"]))).toBe(215);
    expect(reach(lists, new Set())).toBe(0);
  });

  it("counts nobody twice when a group is inside a bigger list", () => {
    expect(reach(lists, new Set(["teesta"]))).toBe(27);
    expect(reach(lists, new Set(["teesta", "tarc"]))).toBe(199);
  });

  it("can keep to those who are behind, and an Award Leader never is", () => {
    expect(reach(lists, new Set(["tarc", "leaders"]), true)).toBe(23);
  });
});
