import { Pill } from "@/components/ui/marks";
import { TODAY } from "@/data/programme";
import { DECIDED_EARLIER } from "@/data/requests";
import { DAYS_OFF } from "@/data/settings";
import { dayInWords, waitingSince, type AwardRequest, type Stage, type Standing } from "@/lib/requests";

/** A request, where it is today, and whether the office has answered it in this visit. */
export type OpenRequest = { request: AwardRequest; standing: Standing; isJustAnswered: boolean };

const STAGES: { stage: Stage; title: string }[] = [
  { stage: "office", title: "Waiting for you" },
  { stage: "leader", title: "With an Award Leader" },
  { stage: "participant", title: "With the participant" },
  { stage: "decided", title: "Decided this semester" },
];

type Props = { items: OpenRequest[]; selectedId: string; onSelect: (id: string) => void };

export function RequestList({ items, selectedId, onSelect }: Props) {
  return (
    <section aria-label="All requests" className="card min-w-0 flex-[1_1_360px] overflow-hidden">
      {STAGES.map(({ stage, title }) => {
        // The longest wait comes first.
        const here = items
          .filter((item) => item.standing.stage === stage)
          .sort((a, b) => a.standing.since.localeCompare(b.standing.since));
        if (here.length === 0) return null;
        return (
          <div key={stage} className="border-t border-line first:border-t-0">
            <div className="flex justify-between gap-3 bg-ground px-4.5 pt-3.5 pb-2">
              <h2 className="title-3 text-base">{title}</h2>
              <span className="text-muted">{here.length + (stage === "decided" ? DECIDED_EARLIER : 0)}</span>
            </div>
            {here.map((item) => (
              <Row
                key={item.request.id}
                item={item}
                isSelected={item.request.id === selectedId}
                onSelect={() => onSelect(item.request.id)}
              />
            ))}
          </div>
        );
      })}
    </section>
  );
}

function Row({ item, isSelected, onSelect }: { item: OpenRequest; isSelected: boolean; onSelect: () => void }) {
  const { request, standing, isJustAnswered } = item;
  const { stage, since, isLate } = standing;
  const time = stage === "decided" ? dayInWords(since, TODAY) : waitingSince(since, TODAY, DAYS_OFF);
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onSelect}
      className="block w-full border-t border-line-soft bg-white px-4.5 py-3.5 text-left hover:bg-blue-wash aria-pressed:bg-blue-soft"
    >
      <span className="flex justify-between gap-3">
        <strong className="text-base font-semibold">{request.name}</strong>
        <span className={`whitespace-nowrap ${isLate ? "font-semibold text-late-ink" : "text-muted"}`}>
          {isJustAnswered ? "Just now" : time}
        </span>
      </span>
      <span className="block">{request.short}</span>
      <span className="flex items-center justify-between gap-3">
        <span className="text-muted">{request.group}</span>
        {isLate && <Pill tone="late">Late</Pill>}
      </span>
    </button>
  );
}
