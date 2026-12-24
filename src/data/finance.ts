import type { BudgetEvent, Expense } from "@/lib/finance";

export const BUDGET: BudgetEvent[] = [
  { id: "mati-ta", name: "Camp Mati-Ta", detail: "21 to 23 January, 165 people", budget: 650_000 },
  { id: "ceremony", name: "Certificate ceremony", detail: "March 2027", budget: 120_000 },
  { id: "service", name: "Service days, Savar", detail: "Fall 2026, 8 groups", budget: 60_000 },
  { id: "orientation", name: "TARC orientation", detail: "October 2026", budget: 45_000 },
  { id: "silver", name: "Silver training", detail: "November 2026", budget: 25_000 },
];

export const EXPENSES: Expense[] = [
  { id: "saplings", title: "Saplings and tools", askedBy: "Sharmin Akter, 22 December", eventId: "service", amount: 22_500, hasReceipt: true },
  { id: "first-aid", title: "First-aid supplies", askedBy: "the camp doctor, 23 December", eventId: "mati-ta", amount: 6_400, hasReceipt: false },
  { id: "buses", title: "Buses to Bhatiary, advance", askedBy: "Student Life, 20 December", eventId: "mati-ta", amount: 120_000, hasReceipt: true, approvedBy: "You, 23 December" },
  { id: "camp", title: "Camp booking, first payment", askedBy: "Student Life, 8 December", eventId: "mati-ta", amount: 200_000, hasReceipt: true, approvedBy: "Co-Head, 9 December" },
  { id: "transport", title: "Transport to schools", askedBy: "Nadia Islam, 28 November", eventId: "service", amount: 26_000, hasReceipt: true, approvedBy: "You, 30 November" },
  { id: "lunch", title: "Lunch for service volunteers", askedBy: "Arif Mahmud, 21 November", eventId: "service", amount: 15_000, hasReceipt: true, approvedBy: "Co-Head, 22 November" },
  { id: "lab", title: "Lab and refreshments", askedBy: "Rubina Yasmin, 9 November", eventId: "silver", amount: 9_200, hasReceipt: true, approvedBy: "You, 10 November" },
  { id: "hall", title: "Hall and sound", askedBy: "Student Life, 12 October", eventId: "orientation", amount: 18_000, hasReceipt: true, approvedBy: "You, 14 October" },
  { id: "refreshments", title: "Refreshments", askedBy: "Student Life, 12 October", eventId: "orientation", amount: 14_300, hasReceipt: true, approvedBy: "You, 14 October" },
  { id: "cards", title: "Printed record cards", askedBy: "Student Life, 10 October", eventId: "orientation", amount: 9_500, hasReceipt: true, approvedBy: "Co-Head, 11 October" },
];
