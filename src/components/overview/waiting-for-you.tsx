import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/marks";
import { BUDGET, EXPENSES, REVIEWS } from "@/data/finance";
import { JOURNEY } from "@/data/journey";
import { MATI_TA_BATCH, TODAY } from "@/data/programme";
import { REQUESTS_TODAY } from "@/data/requests";
import { SIGNED_IN } from "@/data/roles";
import { REQUEST_RULES } from "@/data/settings";
import { dayAndMonth, daysBetween, plural, taka } from "@/lib/format";
import type { AwardRequest, Standing } from "@/lib/requests";

type Item = { title: string; detail: string; href: string; isLate?: boolean };

function howItCame(request: AwardRequest, { handovers, since }: Standing): string {
  if (handovers.at(-1)?.by === "timer") {
    return `Came up by itself on ${dayAndMonth(since)}. ${request.leader} had not answered in ${plural(REQUEST_RULES.leaderDays, "working day")}`;
  }
  return `Sent up by ${request.leader}, ${request.group}, on ${dayAndMonth(since)}`;
}

const requests: Item[] = REQUESTS_TODAY.filter(({ standing }) => standing.stage === "office").map(({ request, standing }) => ({
  title: `${request.name}: ${request.short.toLowerCase()}`,
  detail: howItCame(request, standing),
  href: "/requests",
  isLate: standing.isLate,
}));

const expenses: Item[] = EXPENSES.filter(({ id }) => REVIEWS[id].waitsFor.includes(SIGNED_IN)).map((expense) => {
  const { name } = BUDGET.find((event) => event.id === expense.eventId)!;
  const { over, needsBoth } = REVIEWS[expense.id];
  const tooMuch = `Would take ${name} ${taka(over)} over its budget${needsBoth ? ", so it needs both of you" : ""}`;
  return {
    title: `${expense.title}, ${taka(expense.amount)}`,
    detail: over ? tooMuch : `Fits in the budget of ${name}`,
    href: "/finance",
  };
});

const travel: Item = {
  title: `${MATI_TA_BATCH.needForm} participants cannot travel yet`,
  detail: `Consent or medical form missing, ${plural(daysBetween(TODAY, JOURNEY.starts), "day")} left`,
  href: "/journey",
};

export function WaitingForYou() {
  return (
    <Card title="Waiting for you" className="min-w-0 flex-[1_1_400px]">
      <ul className="mt-2.5">
        {[...requests, ...expenses, travel].map((item) => (
          <li key={item.title} className="border-t border-line-soft py-3.5 last:pb-0">
            <span className="flex items-start justify-between gap-3">
              <Link href={item.href} className="link text-base font-semibold">
                {item.title}
              </Link>
              {item.isLate && <Pill tone="late">Late</Pill>}
            </span>
            <span className="block text-muted">{item.detail}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
