import { expect, it } from "vitest";
import { toCsv } from "./csv";

it("keeps commas, quotes and Bangla in one cell", () => {
  const file = toCsv([
    ["Event", "Approved"],
    ["Camp Mati-Ta", "৳3,20,000"],
    ['The "last" day', "শেষ দিন"],
  ]);
  expect(file).toBe('\uFEFFEvent,Approved\r\nCamp Mati-Ta,"৳3,20,000"\r\n"The ""last"" day",শেষ দিন');
});
