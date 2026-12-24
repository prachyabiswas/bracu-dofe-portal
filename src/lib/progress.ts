/** People counted by how many weeks their Award Leader has checked. */
export type WeekCount = [weeksChecked: number, people: number];

export type Status = "on-track" | "behind" | "far-behind";

export const STATUS_LABEL: Record<Status, string> = {
  "on-track": "On track",
  behind: "2 or 3 weeks behind",
  "far-behind": "4 or more behind",
};

/** One week late is normal. Two or three need a word, and four or more need help. */
export function statusOf(weeksChecked: number, weekNow: number): Status {
  const late = weekNow - weeksChecked;
  if (late <= 1) return "on-track";
  return late <= 3 ? "behind" : "far-behind";
}

export function countPeople(weeks: WeekCount[]): number {
  return weeks.reduce((sum, [, people]) => sum + people, 0);
}

export function countByStatus(weeks: WeekCount[], weekNow: number): Record<Status, number> {
  const count: Record<Status, number> = { "on-track": 0, behind: 0, "far-behind": 0 };
  for (const [checked, people] of weeks) count[statusOf(checked, weekNow)] += people;
  return count;
}

/** Everyone who is two weeks behind or more. */
export function countBehind(weeks: WeekCount[], weekNow: number): number {
  const count = countByStatus(weeks, weekNow);
  return count.behind + count["far-behind"];
}

/** One week of a participant's log: "c" is checked, "h" handed in, "m" missing. */
export type WeekMark = "c" | "h" | "m";

export function readWeeks(weeks: string): WeekMark[] {
  return [...weeks].map((mark) => (mark === "c" || mark === "h" ? mark : "m"));
}

export function weeksChecked(weeks: string): number {
  return readWeeks(weeks).filter((mark) => mark === "c").length;
}
