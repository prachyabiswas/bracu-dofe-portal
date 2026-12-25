import { BUDGET, EXPENSES, REVIEWS } from "@/data/finance";
import { CREW } from "@/data/journey";
import { MATI_TA_BATCH, SILVER, TARC } from "@/data/programme";
import { approvedIn, moneyFor, moneyForAll } from "@/lib/finance";
import { plural, taka } from "@/lib/format";
import { programmeTotals } from "@/lib/programme";
import { countUnchecked } from "@/lib/progress";

export type Report = {
  id: string;
  title: string;
  reader: string;
  subtitle: string;
  columns: string[];
  rows: string[][];
  note?: string;
};

const totals = programmeTotals();
const isApproved = approvedIn(REVIEWS);
const stillWaiting = EXPENSES.filter((expense) => !isApproved(expense)).length;
const money = moneyForAll(BUDGET, EXPENSES, isApproved);
const travelling = CREW.reduce((sum, crew) => sum + crew.people, 0);

/** Every report takes its numbers from the same data as the pages, so the two cannot disagree. */
export const REPORTS: Report[] = [
  {
    id: "semester-report",
    title: "Semester report",
    reader: "For Student Life and the Registrar",
    subtitle: "Fall 2026, on 24 December 2026",
    columns: ["Stage", "Participants", "Groups"],
    rows: [
      ["Bronze at TARC", String(totals.tarc), String(TARC.groups.length)],
      ["Bronze going to Mati-Ta", String(totals.matiTa), String(MATI_TA_BATCH.groups)],
      ["Silver", String(totals.silver), String(SILVER.groups.length)],
      ["Total", String(totals.everyone), String(totals.groups)],
    ],
    note: `${totals.certificates} Bronze certificates were issued to the Spring 2026 batch.`,
  },
  {
    id: "completion-list",
    title: "Completion list",
    reader: "For the National Award Operator",
    subtitle: `Bronze, Spring 2026 batch, first 5 of ${totals.certificates}`,
    columns: ["Name", "All sections signed", "Journey"],
    rows: [
      ["Aditi Barua", "2 August 2026", "Mati-Ta"],
      ["Ahnaf Tahmid", "2 August 2026", "Mati-Ta"],
      ["Anindita Roy", "4 August 2026", "Mati-Ta"],
      ["Ashfaq Karim", "30 July 2026", "Mati-Ta"],
      ["Bushra Alam", "5 August 2026", "Mati-Ta"],
    ],
    note: "Every line links to the participant's record and evidence.",
  },
  {
    id: "attendance-sheet",
    title: "Attendance sheet",
    reader: "For any meeting, ready to sign",
    subtitle: "Award Leaders' weekly, Monday 28 December 2026, 4:00 PM",
    columns: ["Name", "Group", "Signature"],
    rows: [...TARC.groups, ...SILVER.groups].map((group) => [group.leader, group.name, ""]),
    note: "Page 1 of 2. Upload the signed copy and it stays with the meeting.",
  },
  {
    id: "journey-list",
    title: "Journey list",
    reader: "For the camp, the buses and security",
    subtitle: "Camp Mati-Ta, 21 to 23 January 2027",
    columns: ["On the journey", "People", "Detail"],
    rows: [
      ...CREW.map(({ role, people }) => {
        const [name, detail = ""] = role.split(", in ");
        return [name, String(people), detail || (role === "Doctor" ? "On site throughout" : "")];
      }),
      ["Total", String(travelling), ""],
    ],
    note: "Medical notes are left out of this list on purpose.",
  },
  {
    id: "finance-statement",
    title: "Finance statement",
    reader: "For accounts",
    subtitle: "Approved spending to 24 December 2026",
    columns: ["Event", "Budget", "Approved"],
    rows: [
      ...BUDGET.map((event) => [
        event.name,
        taka(event.budget),
        taka(moneyFor(event, EXPENSES, isApproved).approved),
      ]),
      ["Total", taka(money.budget), taka(money.approved)],
    ],
    note: `Still waiting: ${plural(stillWaiting, "expense")}, ${taka(money.waiting)} together.`,
  },
  {
    id: "leader-summary",
    title: "Award Leader summary",
    reader: "For thanking and for helping leaders",
    subtitle: "Bronze at TARC, Fall 2026",
    columns: ["Leader", "Weeks waiting for the leader", "Weeks not handed in", "Answers in"],
    rows: TARC.groups.map((group) => {
      const { waiting, notHandedIn } = countUnchecked(group.weeks, TARC.weekNow);
      return [group.leader, String(waiting), String(notHandedIn), group.answersIn];
    }),
  },
];
