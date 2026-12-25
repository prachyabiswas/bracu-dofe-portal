import { EXPENSE_RULES } from "@/data/settings";
import { reviewExpenses, type Approval, type BudgetEvent, type Expense } from "@/lib/finance";

export const BUDGET: BudgetEvent[] = [
  { id: "mati-ta", name: "Camp Mati-Ta", detail: "21 to 23 January, 165 people", budget: 650_000 },
  { id: "ceremony", name: "Certificate ceremony", detail: "March 2027", budget: 120_000 },
  { id: "service", name: "Service days, Savar", detail: "Fall 2026, 8 groups", budget: 60_000 },
  { id: "orientation", name: "TARC orientation", detail: "October 2026", budget: 45_000 },
  { id: "silver", name: "Silver training", detail: "November 2026", budget: 25_000 },
];

export const EXPENSES: Expense[] = [
  { id: "saplings", title: "Saplings and tools", askedBy: "Sharmin Akter", askedOn: "2026-12-22", eventId: "service", amount: 22_500, hasReceipt: true },
  { id: "backdrop", title: "Stage and backdrop, advance", askedBy: "Head", askedOn: "2026-12-22", eventId: "ceremony", amount: 18_000, hasReceipt: true },
  { id: "first-aid", title: "First-aid supplies", askedBy: "the camp doctor", askedOn: "2026-12-23", eventId: "mati-ta", amount: 6_400, hasReceipt: false },
  { id: "buses", title: "Buses to Bhatiary, advance", askedBy: "Student Life", askedOn: "2026-12-20", eventId: "mati-ta", amount: 120_000, hasReceipt: true },
  { id: "camp", title: "Camp booking, first payment", askedBy: "Student Life", askedOn: "2026-12-08", eventId: "mati-ta", amount: 200_000, hasReceipt: true },
  { id: "transport", title: "Transport to schools", askedBy: "Nadia Islam", askedOn: "2026-11-28", eventId: "service", amount: 26_000, hasReceipt: true },
  { id: "lunch", title: "Lunch for service volunteers", askedBy: "Arif Mahmud", askedOn: "2026-11-21", eventId: "service", amount: 15_000, hasReceipt: true },
  { id: "lab", title: "Lab and refreshments", askedBy: "Rubina Yasmin", askedOn: "2026-11-09", eventId: "silver", amount: 9_200, hasReceipt: true },
  { id: "hall", title: "Hall and sound", askedBy: "Student Life", askedOn: "2026-10-12", eventId: "orientation", amount: 18_000, hasReceipt: true },
  { id: "refreshments", title: "Refreshments", askedBy: "Student Life", askedOn: "2026-10-12", eventId: "orientation", amount: 14_300, hasReceipt: true },
  { id: "cards", title: "Printed record cards", askedBy: "Student Life", askedOn: "2026-10-10", eventId: "orientation", amount: 9_500, hasReceipt: true },
];

/** Every yes so far, the oldest first. */
export const APPROVALS: Approval[] = [
  { expenseId: "cards", by: "Co-Head", on: "2026-10-11" },
  { expenseId: "hall", by: "Head", on: "2026-10-14" },
  { expenseId: "refreshments", by: "Head", on: "2026-10-14" },
  { expenseId: "lab", by: "Head", on: "2026-11-10" },
  { expenseId: "lunch", by: "Co-Head", on: "2026-11-22" },
  { expenseId: "transport", by: "Head", on: "2026-11-30" },
  { expenseId: "camp", by: "Co-Head", on: "2026-12-09" },
  { expenseId: "buses", by: "Head", on: "2026-12-23" },
];

/** Where every expense stands today. */
export const REVIEWS = reviewExpenses(EXPENSES, APPROVALS, BUDGET, EXPENSE_RULES);
