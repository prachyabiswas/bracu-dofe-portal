import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { BUDGET, EXPENSES } from "@/data/finance";
import { canApprove, moneyFor, type Expense } from "@/lib/finance";
import { taka } from "@/lib/format";

/** What the office has done with an expense in this visit. */
export type Answer = "approved" | "queried" | "receipt-asked";

type Props = {
  answers: Record<string, Answer | undefined>;
  isApproved: (expense: Expense) => boolean;
  onAnswer: (id: string, answer: Answer) => void;
};

export function ExpensesTable({ answers, isApproved, onAnswer }: Props) {
  function approval(expense: Expense): ReactNode {
    const answer = answers[expense.id];
    if (expense.approvedBy) return <span className="text-green-ink">{expense.approvedBy}</span>;
    if (answer === "approved") return <span className="text-green-ink">You, just now</span>;
    if (answer === "queried") return <span className="text-green-ink">Question sent</span>;
    if (!canApprove(expense)) {
      return (
        <Button look="plain" size="small" onClick={() => onAnswer(expense.id, "receipt-asked")}>
          {answer === "receipt-asked" ? "Receipt asked for" : "Ask for the receipt"}
        </Button>
      );
    }
    const event = BUDGET.find((item) => item.id === expense.eventId)!;
    const { over } = moneyFor(event, EXPENSES, (item) => isApproved(item) || item.id === expense.id);
    return (
      <>
        <span className="flex flex-wrap gap-2">
          <Button size="small" onClick={() => onAnswer(expense.id, "approved")}>
            Approve
          </Button>
          <Button look="plain" size="small" onClick={() => onAnswer(expense.id, "queried")}>
            Query
          </Button>
        </span>
        {over > 0 && <span className="mt-1.5 block text-sm text-late-ink">Takes this event {taka(over)} over</span>}
      </>
    );
  }

  return (
    <Card title="Expenses" note="Nothing is approved without a receipt" className="mt-6">
      <Table
        className="mt-2"
        minWidth={900}
        columns={[
          { label: "What for", width: "29%" },
          { label: "Event", width: "20%" },
          { label: "Amount", width: "13%", align: "right" },
          { label: "Receipt", width: "15%" },
          { label: "Approval", width: "23%" },
        ]}
        rows={EXPENSES.map((expense) => ({
          id: expense.id,
          cells: [
            <span key="title">
              {expense.title}
              <span className="block font-normal text-muted">Asked by {expense.askedBy}</span>
            </span>,
            BUDGET.find((event) => event.id === expense.eventId)?.name,
            <strong key="amount" className="font-semibold">
              {taka(expense.amount)}
            </strong>,
            <span key="receipt" className={`md:pl-4 ${expense.hasReceipt ? "text-green-ink" : "text-late-ink"}`}>
              {expense.hasReceipt ? "Attached" : "Missing"}
            </span>,
            approval(expense),
          ],
        }))}
      />
    </Card>
  );
}
