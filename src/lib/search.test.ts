import { describe, expect, it } from "vitest";
import { SEARCH_INDEX } from "@/data/search-index";
import { search } from "./search";

const entries = [
  { title: "Rafia Sultana", detail: "Bronze, Teesta group. Request waiting for you", href: "/requests" },
  { title: "Teesta group", detail: "Award Leader: Kamrul Hasan", href: "/overview" },
];

describe("search", () => {
  it("puts a match in the title first", () => {
    expect(search(entries, "teesta").map((entry) => entry.title)).toEqual(["Teesta group", "Rafia Sultana"]);
  });

  it("wants every word, in any order", () => {
    expect(search(entries, "sultana rafia")).toHaveLength(1);
    expect(search(entries, "rafia kamrul")).toHaveLength(0);
  });

  it("waits for a second letter", () => {
    expect(search(entries, "t")).toHaveLength(0);
    expect(search(entries, "   ")).toHaveLength(0);
  });
});

describe("the search index", () => {
  it("finds a person, a group, an event and a report", () => {
    for (const query of ["farhana", "teesta group", "safety briefing", "completion list"]) {
      expect(search(SEARCH_INDEX, query), query).not.toHaveLength(0);
    }
  });
});
