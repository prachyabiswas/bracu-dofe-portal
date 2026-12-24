import Link from "next/link";
import { Card } from "@/components/ui/card";
import { BUDGET, EXPENSES } from "@/data/finance";
import { JOURNEY } from "@/data/journey";
import { MATI_TA_BATCH, TODAY } from "@/data/programme";
import { DEFAULT_RULES, REQUESTS } from "@/data/requests";
import { canApprove, moneyFor } from "@/lib/finance";
import { daysBetween, plural, taka } from "@/lib/format";
import { stageOf, waitingSince } from "@/lib/requests";

type Item = { title: string; detail: string; href: string };

const requests: Item[] = REQUESTS.filter((request) => stageOf(request, TODAY, DEFAULT_RULES) === "office").map((request) => ({
  title: `${request.name}: ${request.short.toLowerCase()}`,
  detail: request.leader
    ? `Sent up by ${request.leader.by}, ${request.group}, for your approval`
    : `Came up by itself. The Award Leader has not answered for ${waitingSince(request.askedOn, TODAY)}`,
  href: "/requests",
}));

const expenses: Item[] = EXPENSES.filter(canApprove).map((expense) => {
  const event = BUDGET.find((item) => item.id === expense.eventId)!;
  const over = moneyFor(event, EXPENSES, (item) => Boolean(item.approvedBy) || item.id === expense.id).over;
  return {
    title: `${expense.title}, ${taka(expense.amount)}`,
    detail: over ? `Would take ${event.name} ${taka(over)} over its budget` : `Fits in the budget of ${event.name}`,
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
            <Link href={item.href} className="link text-base font-semibold">
              {item.title}
            </Link>
            <span className="block text-muted">{item.detail}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
