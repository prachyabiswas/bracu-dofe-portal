"use client";

import { useState } from "react";
import { BUDGET, EXPENSES } from "@/data/finance";
import { moneyForAll, type Expense } from "@/lib/finance";
import { BudgetPanel } from "./budget-panel";
import { ExpensesTable, type Answer } from "./expenses-table";

export function FinanceBoard() {
  const [answers, setAnswers] = useState<Record<string, Answer | undefined>>({});
  const isApproved = (expense: Expense) => Boolean(expense.approvedBy) || answers[expense.id] === "approved";

  return (
    <>
      <BudgetPanel total={moneyForAll(BUDGET, EXPENSES, isApproved)} isApproved={isApproved} />
      <ExpensesTable
        answers={answers}
        isApproved={isApproved}
        onAnswer={(id, answer) => setAnswers({ ...answers, [id]: answer })}
      />
    </>
  );
}
