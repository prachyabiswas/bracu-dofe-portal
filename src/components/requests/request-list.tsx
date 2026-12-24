import { TODAY } from "@/data/programme";
import { DECIDED_EARLIER, DEFAULT_RULES, REQUESTS } from "@/data/requests";
import { daysBetween } from "@/lib/format";
import { stageAfter, waitingSince, type Decision, type Stage } from "@/lib/requests";

/** What the office has decided in this visit, by the id of the request. */
export type Decisions = Record<string, Decision | undefined>;

const STAGES: { stage: Stage; title: string }[] = [
  { stage: "office", title: "Waiting for you" },
  { stage: "leader", title: "With an Award Leader" },
  { stage: "decided", title: "Decided this semester" },
];

type Props = { selectedId: string; decisions: Decisions; onSelect: (id: string) => void };

export function RequestList({ selectedId, decisions, onSelect }: Props) {
  return (
    <section aria-label="All requests" className="card min-w-0 flex-[1_1_360px] overflow-hidden">
      {STAGES.map(({ stage, title }) => {
        const requests = REQUESTS.filter(
          (request) => stageAfter(request, TODAY, DEFAULT_RULES, decisions[request.id]) === stage,
        );
        if (requests.length === 0) return null;
        return (
          <div key={stage} className="border-t border-line first:border-t-0">
            <div className="flex justify-between gap-3 bg-ground px-4.5 pt-3.5 pb-2">
              <h2 className="title-3 text-base">{title}</h2>
              <span className="text-muted">{requests.length + (stage === "decided" ? DECIDED_EARLIER : 0)}</span>
            </div>
            {requests.map((request) => {
              const noAnswer =
                !request.leader && !decisions[request.id] && daysBetween(request.askedOn, TODAY) >= DEFAULT_RULES.goesUpAfterDays;
              return (
                <button
                  key={request.id}
                  type="button"
                  aria-pressed={request.id === selectedId}
                  onClick={() => onSelect(request.id)}
                  className="block w-full border-t border-line-soft bg-white px-4.5 py-3.5 text-left hover:bg-blue-wash aria-pressed:bg-blue-soft"
                >
                  <span className="flex justify-between gap-3">
                    <strong className="text-base font-semibold">{request.name}</strong>
                    <span className={`whitespace-nowrap ${noAnswer ? "text-late-ink" : "text-muted"}`}>
                      {decisions[request.id] ? "Just now" : waitingSince(request.leader?.on ?? request.askedOn, TODAY)}
                    </span>
                  </span>
                  <span className="block">{request.short}</span>
                  <span className="block text-muted">{request.group}</span>
                </button>
              );
            })}
          </div>
        );
      })}
    </section>
  );
}
