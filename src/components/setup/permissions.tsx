import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { PERMISSIONS } from "@/data/roles";

const answer = (text: string) => (text === "No" ? <span className="text-muted">No</span> : text);

export function Permissions() {
  return (
    <Card title="Who may see and do what" className="mt-7">
      <Table
        className="mt-2"
        minWidth={880}
        columns={[
          { label: "Permission", width: "30%", hideLabel: true },
          { label: "Participant", width: "16%" },
          { label: "Award Leader", width: "16%" },
          { label: "Co-Head", width: "13%" },
          { label: "Head", width: "12%" },
          { label: "Camp doctor", width: "13%" },
        ]}
        rows={PERMISSIONS.map((permission) => ({
          id: permission.what,
          cells: [
            permission.what,
            answer(permission.participant),
            answer(permission.leader),
            answer(permission.coHead),
            answer(permission.head),
            answer(permission.doctor),
          ],
        }))}
      />
    </Card>
  );
}
