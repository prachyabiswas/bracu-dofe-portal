import { BUDGET, EXPENSES } from "@/data/finance";
import { moneyFor, type BudgetEvent, type EventMoney, type Expense, type moneyForAll } from "@/lib/finance";
import { taka } from "@/lib/format";

type IsApproved = (expense: Expense) => boolean;

export function BudgetPanel({ total, isApproved }: { total: ReturnType<typeof moneyForAll>; isApproved: IsApproved }) {
  const figures = [
    { label: "Budget this year", value: total.budget },
    { label: "Approved so far", value: total.approved },
    { label: "Left", value: total.left },
    { label: "Waiting for approval", value: total.waiting },
  ];
  return (
    <section aria-label="Budgets" className="card px-6.5 pt-6 pb-3">
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,44%),1fr))] gap-x-6 gap-y-4.5">
        {figures.map((figure) => (
          <div key={figure.label}>
            <dt className="text-muted">{figure.label}</dt>
            <dd className="figure text-[clamp(24px,2.6vw,34px)] leading-tight">{taka(figure.value)}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-6.5">
        {BUDGET.map((event) => (
          <EventRow key={event.id} event={event} money={moneyFor(event, EXPENSES, isApproved)} />
        ))}
      </ul>
    </section>
  );
}

function noteFor(event: BudgetEvent, money: EventMoney): string {
  if (money.over) return `${taka(money.over)} over budget`;
  if (money.wouldBeOver) return `${taka(money.waiting)} waiting, would be ${taka(money.wouldBeOver)} over`;
  if (money.waiting) return `${taka(money.waiting)} waiting`;
  return money.approved ? `${taka(event.budget - money.approved)} left` : "Nothing spent yet";
}

/** Solid is approved, striped is waiting. Both turn red when they pass the budget. */
function EventRow({ event, money }: { event: BudgetEvent; money: EventMoney }) {
  const width = Math.max(event.budget, money.approved + money.waiting);
  const share = (amount: number) => `${(amount / width) * 100}%`;
  const isTrouble = money.over > 0 || money.wouldBeOver > 0;
  return (
    <li className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] items-center gap-x-6 gap-y-1.5 border-t border-line-soft py-3.5">
      <div>
        <strong className="block text-base font-semibold">{event.name}</strong>
        <span className="text-muted">{event.detail}</span>
      </div>
      <div
        role="img"
        aria-label={`${event.name}: ${taka(money.approved)} approved of ${taka(event.budget)}`}
        className="flex h-4.5 overflow-hidden rounded bg-track"
      >
        <span className={money.over ? "bg-late" : "bg-green"} style={{ width: share(money.approved) }} />
        <span
          className={`bg-[repeating-linear-gradient(135deg,currentColor_0_4px,white_4px_7px)] ${money.wouldBeOver ? "text-late" : "text-green"}`}
          style={{ width: share(money.waiting) }}
        />
      </div>
      <div>
        <strong className="font-semibold">{taka(money.approved)}</strong> of {taka(event.budget)}
        <span className={`block ${isTrouble ? "text-late-ink" : "text-muted"}`}>{noteFor(event, money)}</span>
      </div>
    </li>
  );
}
