"use client";

import { useState } from "react";
import { APPROVALS, BUDGET, EXPENSES } from "@/data/finance";
import { TODAY } from "@/data/programme";
import { SIGNED_IN } from "@/data/roles";
import { EXPENSE_RULES } from "@/data/settings";
import { approvedIn, moneyForAll, reviewExpenses, type Approval } from "@/lib/finance";
import { BudgetPanel } from "./budget-panel";
import { ExpensesTable } from "./expenses-table";

export function FinanceBoard() {
  const [given, setGiven] = useState<Approval[]>([]);
  const [asked, setAsked] = useState<string[]>([]);
  const reviews = reviewExpenses(EXPENSES, [...APPROVALS, ...given], BUDGET, EXPENSE_RULES);
  const isApproved = approvedIn(reviews);

  return (
    <>
      <BudgetPanel total={moneyForAll(BUDGET, EXPENSES, isApproved)} isApproved={isApproved} />
      <ExpensesTable
        reviews={reviews}
        asked={asked}
        onApprove={(expenseId) => setGiven([...given, { expenseId, by: SIGNED_IN, on: TODAY }])}
        onAsk={(expenseId) => setAsked([...asked, expenseId])}
      />
    </>
  );
}
