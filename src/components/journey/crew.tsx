import { Card } from "@/components/ui/card";
import { CREW } from "@/data/journey";

export function Crew() {
  return (
    <Card title="Who is going" className="min-w-0 flex-[1_1_340px]">
      <dl className="mt-1.5">
        {CREW.map((crew) => (
          <div key={crew.role} className="flex justify-between gap-4 border-b border-line-soft py-3 last:border-b-0">
            <dt>{crew.role}</dt>
            <dd className="font-semibold">{crew.people}</dd>
          </div>
        ))}
      </dl>
      <p className="flex justify-between border-t border-line pt-3 font-bold">
        <span>Seats to book</span>
        <span>{CREW.reduce((sum, crew) => sum + crew.people, 0)}</span>
      </p>
    </Card>
  );
}
