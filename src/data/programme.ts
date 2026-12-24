import type { WeekCount } from "@/lib/progress";

/** The sample data stands still on this day, a Thursday. */
export const TODAY = "2026-12-24";

export type Group = {
  name: string;
  leader: string;
  weeks: WeekCount[];
  logsToCheck: number;
};

/** A group at TARC, with what the office can see about its leader this week. */
export type TarcGroup = Group & { lastSignedIn: string; answersIn: string };

/** More logs than this in one leader's pile, and the office should ask why. */
export const TOO_MANY_LOGS = 20;

export const TARC = {
  weekNow: 12,
  lastWeek: 13,
  groups: [
    { name: "Padma", leader: "Tasnim Ahmed", weeks: [[12, 15], [11, 7], [10, 3], [8, 1]], logsToCheck: 4, lastSignedIn: "Today", answersIn: "1 day" },
    { name: "Meghna", leader: "Rezaul Karim", weeks: [[12, 16], [11, 6], [10, 2]], logsToCheck: 2, lastSignedIn: "Today", answersIn: "1 day" },
    { name: "Jamuna", leader: "Nadia Islam", weeks: [[12, 14], [11, 8], [10, 3], [9, 1], [7, 1], [6, 1]], logsToCheck: 7, lastSignedIn: "Yesterday", answersIn: "2 days" },
    { name: "Surma", leader: "Arif Mahmud", weeks: [[12, 17], [11, 4], [10, 1]], logsToCheck: 0, lastSignedIn: "Today", answersIn: "Same day" },
    { name: "Karnaphuli", leader: "Sharmin Akter", weeks: [[12, 13], [11, 7], [10, 3], [8, 1], [5, 1]], logsToCheck: 5, lastSignedIn: "Yesterday", answersIn: "2 days" },
    { name: "Teesta", leader: "Kamrul Hasan", weeks: [[10, 18], [9, 5], [8, 2], [7, 1], [4, 1]], logsToCheck: 49, lastSignedIn: "9 December", answersIn: "9 days" },
    { name: "Sangu", leader: "Farzana Haque", weeks: [[12, 14], [11, 6], [10, 2], [8, 1], [7, 1]], logsToCheck: 3, lastSignedIn: "Today", answersIn: "1 day" },
    { name: "Halda", leader: "Mehedi Hasan", weeks: [[12, 13], [11, 6], [10, 2], [9, 1], [6, 1]], logsToCheck: 6, lastSignedIn: "22 December", answersIn: "2 days" },
  ] satisfies TarcGroup[] as TarcGroup[],
};

export const SILVER = {
  weekNow: 7,
  groups: [
    { name: "Silver 1", leader: "Rubina Yasmin", weeks: [[7, 15], [6, 5], [5, 2], [4, 1], [2, 1]], logsToCheck: 3 },
    { name: "Silver 2", leader: "Shafiqul Alam", weeks: [[7, 12], [6, 6], [5, 2], [3, 2]], logsToCheck: 5 },
  ] satisfies Group[] as Group[],
};

/** The Summer 2026 batch, whose Adventurous Journey is next. */
export const MATI_TA_BATCH = { groups: 6, cleared: 148, needForm: 9, needWeeks: 6 };

/** Bronze certificates given to the Spring 2026 batch. */
export const CERTIFICATES = 171;

/** The next batch, before its semester opens. */
export const NEXT_BATCH = { semester: "Spring 2027", found: 212, twice: 1, wrongEmails: 2 };
