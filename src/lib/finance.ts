export type BudgetEvent = { id: string; name: string; detail: string; budget: number };

export type Expense = {
  id: string;
  title: string;
  askedBy: string;
  eventId: string;
  amount: number;
  hasReceipt: boolean;
  approvedBy?: string;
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

/** Nothing is approved without a receipt. */
export function canApprove(expense: Expense): boolean {
  return expense.hasReceipt && !expense.approvedBy;
}
