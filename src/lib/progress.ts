/** People with the same number of weeks checked, and the same number waiting for their Award Leader. */
export type WeekCount = [checked: number, waiting: number, people: number];

export type Status = "on-track" | "behind" | "far-behind";

export const STATUS_LABEL: Record<Status, string> = {
  "on-track": "On track",
  behind: "2 or 3 weeks not handed in",
  "far-behind": "4 or more not handed in",
};

/** A week that is neither checked nor waiting for the leader has not been handed in. */
export function weeksNotHandedIn(checked: number, waiting: number, weekNow: number): number {
  return weekNow - checked - waiting;
}

/**
 * Counts only what a participant has not handed in, never what waits for the leader.
 * One week is normal. Two or three need a word, and four or more need help.
 */
export function statusOf(notHandedIn: number): Status {
  if (notHandedIn <= 1) return "on-track";
  return notHandedIn <= 3 ? "behind" : "far-behind";
}

export function countPeople(weeks: WeekCount[]): number {
  return weeks.reduce((sum, [, , people]) => sum + people, 0);
}

export function countByStatus(weeks: WeekCount[], weekNow: number): Record<Status, number> {
  const count: Record<Status, number> = { "on-track": 0, behind: 0, "far-behind": 0 };
  for (const [checked, waiting, people] of weeks) {
    count[statusOf(weeksNotHandedIn(checked, waiting, weekNow))] += people;
  }
  return count;
}

/** Everyone with two weeks or more that they have not handed in. */
export function countBehind(weeks: WeekCount[], weekNow: number): number {
  const count = countByStatus(weeks, weekNow);
  return count.behind + count["far-behind"];
}

/** The weeks a leader has not checked yet: those that wait for the leader, and those nobody has handed in. */
export function countUnchecked(weeks: WeekCount[], weekNow: number): { all: number; waiting: number; notHandedIn: number } {
  const count = { all: 0, waiting: 0, notHandedIn: 0 };
  for (const [checked, waiting, people] of weeks) {
    count.all += (weekNow - checked) * people;
    count.waiting += waiting * people;
    count.notHandedIn += weeksNotHandedIn(checked, waiting, weekNow) * people;
  }
  return count;
}

/** One week of a participant's log: "c" is checked, "h" is handed in and waits for the leader, "m" is not handed in. */
export type WeekMark = "c" | "h" | "m";

export function readWeeks(weeks: string): WeekMark[] {
  return [...weeks].map((mark) => (mark === "c" || mark === "h" ? mark : "m"));
}

/** The same three numbers for one participant. */
export function countWeeks(weeks: string): { checked: number; waiting: number; notHandedIn: number } {
  const marks = readWeeks(weeks);
  const count = (mark: WeekMark) => marks.filter((item) => item === mark).length;
  return { checked: count("c"), waiting: count("h"), notHandedIn: count("m") };
}
