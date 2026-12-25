import { describe, expect, it } from "vitest";
import { toCsv } from "./csv";

it("keeps commas, quotes and Bangla in one cell", () => {
  const file = toCsv([
    ["Event", "Approved"],
    ["Camp Mati-Ta", "৳3,20,000"],
    ['The "last" day', "শেষ দিন"],
  ]);
  expect(file).toBe('\uFEFFEvent,Approved\r\nCamp Mati-Ta,"৳3,20,000"\r\n"The ""last"" day",শেষ দিন');
});

describe("text that looks like a formula", () => {
  const oneCell = (text: string) => toCsv([[text]]).slice(1);

  it.each(["=1+1", "+880 1700 000000", "-5", "@SUM(1)", "＝1+1", "＋1", "－1", "＠A1"])("gets a tab in front: %s", (text) => {
    expect(oneCell(text)).toBe(`"\t${text}"`);
  });

  it("gets one after a space, a tab or a new line too", () => {
    expect(oneCell(" =1+1")).toBe('"\t =1+1"');
    expect(oneCell("\t=1+1")).toBe('"\t\t=1+1"');
    expect(oneCell("Rakib\n=1+1")).toBe('"Rakib\n\t=1+1"');
  });

  it("gets one after a semicolon, where some languages start a new cell", () => {
    expect(oneCell("Rakib;=1+1;")).toBe('"Rakib;\t=1+1;"');
  });

  it("keeps its quotes inside the cell", () => {
    expect(oneCell('=HYPERLINK("https://example.com")')).toBe('"\t=HYPERLINK(""https://example.com"")"');
  });
});

it("leaves the same signs alone in the middle of a text", () => {
  expect(toCsv([["Mati-Ta", "a@example.com", "2+2=4"]])).toBe("\uFEFFMati-Ta,a@example.com,2+2=4");
});
