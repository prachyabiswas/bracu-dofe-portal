import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { BUDGET, EXPENSES } from "@/data/finance";
import type { Review } from "@/lib/finance";
import { dayAndMonth, taka } from "@/lib/format";
import { inSentence } from "@/lib/office";
import { ApprovalCell } from "./approval-cell";

type Props = {
  reviews: Record<string, Review>;
  /** The expenses that the office has asked something about in this visit. */
  asked: string[];
  onApprove: (id: string) => void;
  onAsk: (id: string) => void;
};

export function ExpensesTable({ reviews, asked, onApprove, onAsk }: Props) {
  return (
    <Card title="Expenses" note="Nothing is approved without a receipt, or by the person who asked" className="mt-6">
      <Table
        className="mt-2"
        minWidth={900}
        columns={[
          { label: "What for", width: "27%" },
          { label: "Event", width: "18%" },
          { label: "Amount", width: "12%", align: "right" },
          { label: "Receipt", width: "13%" },
          { label: "Approval", width: "30%" },
        ]}
        rows={EXPENSES.map((expense) => ({
          id: expense.id,
          cells: [
            <span key="title">
              {expense.title}
              <span className="block font-normal text-muted">
                Asked by {inSentence(expense.askedBy)}, {dayAndMonth(expense.askedOn)}
              </span>
            </span>,
            BUDGET.find((event) => event.id === expense.eventId)?.name,
            <strong key="amount" className="font-semibold">
              {taka(expense.amount)}
            </strong>,
            <span key="receipt" className={`md:pl-4 ${expense.hasReceipt ? "text-green-ink" : "text-late-ink"}`}>
              {expense.hasReceipt ? "Attached" : "Missing"}
            </span>,
            <ApprovalCell
              key="approval"
              review={reviews[expense.id]}
              isAsked={asked.includes(expense.id)}
              onApprove={() => onApprove(expense.id)}
              onAsk={() => onAsk(expense.id)}
            />,
          ],
        }))}
      />
    </Card>
  );
}
