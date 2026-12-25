import type { WeekCount } from "@/lib/progress";

/** The sample data stands still on this day, a Thursday. */
export const TODAY = "2026-12-24";

export type Group = {
  name: string;
  leader: string;
  /** [10, 2, 15] is fifteen people with 10 weeks checked and 2 that wait for the leader. */
  weeks: WeekCount[];
};

/** A group at TARC, with what the office can see about its leader this week. */
export type TarcGroup = Group & { lastSignedIn: string; answersIn: string };

/** More logs than this waiting for one leader, and the office should ask why. */
export const TOO_MANY_LOGS = 20;

export const TARC = {
  weekNow: 12,
  lastWeek: 13,
  groups: [
    { name: "Padma", leader: "Tasnim Ahmed", weeks: [[12, 0, 15], [11, 1, 3], [11, 0, 4], [10, 1, 1], [10, 0, 2], [8, 0, 1]], lastSignedIn: "Today", answersIn: "1 day" },
    { name: "Meghna", leader: "Rezaul Karim", weeks: [[12, 0, 16], [11, 1, 2], [11, 0, 4], [10, 0, 2]], lastSignedIn: "Today", answersIn: "1 day" },
    { name: "Jamuna", leader: "Nadia Islam", weeks: [[12, 0, 14], [11, 1, 4], [11, 0, 4], [10, 2, 1], [10, 1, 1], [10, 0, 1], [9, 0, 1], [7, 0, 1], [6, 0, 1]], lastSignedIn: "Yesterday", answersIn: "2 days" },
    { name: "Surma", leader: "Arif Mahmud", weeks: [[12, 0, 17], [11, 0, 4], [10, 0, 1]], lastSignedIn: "Today", answersIn: "Same day" },
    { name: "Karnaphuli", leader: "Sharmin Akter", weeks: [[12, 0, 13], [11, 1, 3], [11, 0, 4], [10, 1, 2], [10, 0, 1], [8, 0, 1], [5, 0, 1]], lastSignedIn: "Yesterday", answersIn: "2 days" },
    { name: "Teesta", leader: "Kamrul Hasan", weeks: [[10, 2, 15], [10, 1, 3], [9, 3, 3], [9, 2, 1], [9, 1, 1], [8, 2, 1], [8, 1, 1], [7, 1, 1], [4, 0, 1]], lastSignedIn: "9 December", answersIn: "9 days" },
    { name: "Sangu", leader: "Farzana Haque", weeks: [[12, 0, 14], [11, 1, 2], [11, 0, 4], [10, 1, 1], [10, 0, 1], [8, 0, 1], [7, 0, 1]], lastSignedIn: "Today", answersIn: "1 day" },
    { name: "Halda", leader: "Mehedi Hasan", weeks: [[12, 0, 13], [11, 1, 3], [11, 0, 3], [10, 2, 1], [10, 1, 1], [9, 0, 1], [6, 0, 1]], lastSignedIn: "22 December", answersIn: "2 days" },
  ] satisfies TarcGroup[] as TarcGroup[],
};

export const SILVER = {
  weekNow: 7,
  groups: [
    { name: "Silver 1", leader: "Rubina Yasmin", weeks: [[7, 0, 15], [6, 1, 2], [6, 0, 3], [5, 1, 1], [5, 0, 1], [4, 0, 1], [2, 0, 1]] },
    { name: "Silver 2", leader: "Shafiqul Alam", weeks: [[7, 0, 12], [6, 1, 3], [6, 0, 3], [5, 2, 1], [5, 0, 1], [3, 0, 2]] },
  ] satisfies Group[] as Group[],
};

/** The Summer 2026 batch, whose Adventurous Journey is next. */
export const MATI_TA_BATCH = { groups: 6, cleared: 148, needForm: 9, needWeeks: 6 };

/** Bronze certificates given to the Spring 2026 batch. */
export const CERTIFICATES = 171;

/** The next batch, before its semester opens. */
export const NEXT_BATCH = { semester: "Spring 2027", found: 212, twice: 1, wrongEmails: 2 };
