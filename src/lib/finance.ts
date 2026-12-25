import { taka } from "@/lib/format";
import { OFFICE, type OfficeRole } from "@/lib/office";

export type BudgetEvent = { id: string; name: string; detail: string; budget: number };

export type Expense = {
  id: string;
  title: string;
  /** A name, or "Head" or "Co-Head" when one of them asked for it. */
  askedBy: string;
  askedOn: string;
  eventId: string;
  amount: number;
  hasReceipt: boolean;
};

/** One yes: who gave it, for which expense, and when. Entries are added, never changed. */
export type Approval = { expenseId: string; by: OfficeRole; on: string };

export type ExpenseRules = {
  /** May the Head or the Co-Head approve what they asked for themselves? */
  mayApproveOwn: boolean;
  /** Does going over a budget need a yes from both? */
  overBudgetNeedsBoth: boolean;
};

export type Review = {
  /** "stuck" means that nobody is left who may give the yes that is missing. */
  state: "approved" | "waiting" | "needs-receipt" | "stuck";
  approvals: Approval[];
  /** How far this expense takes its event past the budget. Zero when it fits. */
  over: number;
  needsBoth: boolean;
  /** The one of the two who asked for it, and so may not approve it. */
  asker?: OfficeRole;
  /** Who can still say yes. */
  waitsFor: OfficeRole[];
};

export type EventMoney = {
  approved: number;
  waiting: number;
  /** How far the approved money has gone past the budget. Zero when it has not. */
  over: number;
  /** How far it would go past the budget if everything waiting were approved. */
  wouldBeOver: number;
};

const total = (expenses: Expense[]) => expenses.reduce((sum, expense) => sum + expense.amount, 0);

export function moneyFor(event: BudgetEvent, expenses: Expense[], isApproved: (expense: Expense) => boolean): EventMoney {
  const own = expenses.filter((expense) => expense.eventId === event.id);
  const approved = total(own.filter(isApproved));
  const waiting = total(own.filter((expense) => !isApproved(expense)));
  return {
    approved,
    waiting,
    over: Math.max(0, approved - event.budget),
    wouldBeOver: Math.max(0, approved + waiting - event.budget),
  };
}

export function moneyForAll(events: BudgetEvent[], expenses: Expense[], isApproved: (expense: Expense) => boolean) {
  const budget = events.reduce((sum, event) => sum + event.budget, 0);
  const approved = total(expenses.filter(isApproved));
  const waiting = total(expenses.filter((expense) => !isApproved(expense)));
  return { budget, approved, waiting, left: budget - approved };
}

/**
 * Goes through every yes, the oldest first, and says where each expense stands.
 * A yes counts only from somebody the expense waits for. What is approved stays approved, whatever comes later.
 */
export function reviewExpenses(
  expenses: Expense[],
  approvals: Approval[],
  events: BudgetEvent[],
  rules: ExpenseRules,
): Record<string, Review> {
  const left = Object.fromEntries(events.map((event) => [event.id, event.budget]));
  const given: Record<string, Approval[]> = {};
  const approved: Record<string, Review> = {};

  function review(expense: Expense): Review {
    if (approved[expense.id]) return approved[expense.id];
    const yes = given[expense.id] ?? [];
    const over = Math.max(0, expense.amount - left[expense.eventId]);
    const needsBoth = over > 0 && rules.overBudgetNeedsBoth;
    const missing = (needsBoth ? OFFICE.length : 1) - yes.length;
    const asker = rules.mayApproveOwn ? undefined : OFFICE.find((role) => role === expense.askedBy);
    const open = OFFICE.filter((role) => role !== asker && !yes.some((approval) => approval.by === role));

    let state: Review["state"] = "waiting";
    if (!expense.hasReceipt) state = "needs-receipt";
    else if (missing <= 0) state = "approved";
    else if (missing > open.length) state = "stuck";
    return { state, approvals: yes, over, needsBoth, asker, waitsFor: state === "waiting" ? open : [] };
  }

  for (const approval of approvals) {
    const expense = expenses.find((item) => item.id === approval.expenseId);
    if (!expense || !review(expense).waitsFor.includes(approval.by)) continue;
    given[expense.id] = [...(given[expense.id] ?? []), approval];
    const now = review(expense);
    if (now.state === "approved") {
      approved[expense.id] = now;
      left[expense.eventId] -= expense.amount;
    }
  }
  return Object.fromEntries(expenses.map((expense) => [expense.id, review(expense)]));
}

/** Answers "is it approved?" for the sums above. */
export function approvedIn(reviews: Record<string, Review>): (expense: Expense) => boolean {
  return (expense) => reviews[expense.id].state === "approved";
}

/** Why one yes is not enough, or why one of the two cannot give theirs. Empty when neither is true. */
export function whyItWaits({ over, needsBoth, asker }: Review): string {
  const reasons = [];
  if (over > 0) reasons.push(`Takes this event ${taka(over)} over${needsBoth ? ", so it needs both the Head and the Co-Head" : ""}.`);
  if (asker) reasons.push(`The ${asker} asked for it, and nobody approves their own.`);
  return reasons.join(" ");
}
