import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { TARC, TOO_MANY_LOGS } from "@/data/programme";
import { REQUESTS_TODAY } from "@/data/requests";
import { countUnchecked } from "@/lib/progress";

const openRequests = (group: string) =>
  REQUESTS_TODAY.filter(({ request, standing }) => request.group.includes(group) && standing.stage === "leader").length;

export function LeadersThisWeek() {
  return (
    <Card title="Award Leaders this week" note="Bronze at TARC" className="mt-6">
      <Table
        className="mt-2"
        minWidth={760}
        columns={[
          { label: "Leader", width: "20%" },
          { label: "Group", width: "14%" },
          { label: "Last signed in", width: "16%" },
          { label: "Waiting for the leader", width: "20%" },
          { label: "Open requests", width: "15%" },
          { label: "Answers in", width: "15%" },
        ]}
        rows={TARC.groups.map((group) => {
          const { waiting } = countUnchecked(group.weeks, TARC.weekNow);
          const warn = (text: string | number) =>
            waiting > TOO_MANY_LOGS ? <span className="font-bold text-late-ink">{text}</span> : text;
          return {
            id: group.name,
            cells: [
              group.leader,
              group.name,
              warn(group.lastSignedIn),
              warn(waiting),
              openRequests(group.name),
              warn(group.answersIn),
            ],
          };
        })}
      />
    </Card>
  );
}
