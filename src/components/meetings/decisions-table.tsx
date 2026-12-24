import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { DECISIONS, type DecisionStatus } from "@/data/meetings";

const COLOURS: Record<DecisionStatus, string> = {
  done: "border-green bg-green-soft text-green-ink",
  open: "border-edge bg-white text-ink",
  carry: "border-amber bg-lamp-soft text-lamp-ink",
};

type Props = { statuses: Record<string, DecisionStatus>; onChange: (id: string, status: DecisionStatus) => void };

export function DecisionsTable({ statuses, onChange }: Props) {
  return (
    <Card title="Decisions to follow up" note="Whatever you carry over joins Monday's agenda" className="mt-7">
      <Table
        className="mt-2"
        minWidth={820}
        columns={[
          { label: "Decision", width: "42%" },
          { label: "Who", width: "18%" },
          { label: "Agreed on", width: "17%" },
          { label: "Status", width: "23%" },
        ]}
        rows={DECISIONS.map((decision) => ({
          id: decision.id,
          cells: [
            decision.text,
            decision.who,
            decision.agreedOn,
            <select
              key="status"
              aria-label={`Status: ${decision.text}`}
              value={statuses[decision.id]}
              onChange={(event) => onChange(decision.id, event.target.value as DecisionStatus)}
              className={`min-h-11 w-full rounded-md border px-2.5 text-sm font-semibold ${COLOURS[statuses[decision.id]]}`}
            >
              <option value="done">Done</option>
              <option value="open">Not done yet</option>
              <option value="carry">Carry to next meeting</option>
            </select>,
          ],
        }))}
      />
    </Card>
  );
}
