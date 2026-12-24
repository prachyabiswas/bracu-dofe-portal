import { Card } from "@/components/ui/card";
import { BRONZE_WEEKS, WeekBar } from "@/components/ui/weeks";
import { ME } from "@/data/my-award";
import { ChangeRequest } from "./change-request";

export function MyRecord() {
  return (
    <Card title="My record" className="phone:px-5">
      <div className="mt-2.5">
        {ME.activities.map((activity) => (
          <div key={activity.id} className="border-t border-line-soft py-4">
            <div className="flex flex-wrap justify-between gap-x-4 gap-y-0.5">
              <h3 className="title-3">
                {activity.section}: {activity.activity}
              </h3>
              <span className="text-muted">
                {ME.weeksChecked} of {BRONZE_WEEKS} weeks
              </span>
            </div>
            <p className="mt-1 mb-2.5">{activity.goal}</p>
            <WeekBar checked={ME.weeksChecked} />
          </div>
        ))}
      </div>
      <ChangeRequest />
    </Card>
  );
}
