import { useState } from "react";
import { FromTo } from "@/components/requests/from-to";
import type { OpenRequest } from "@/components/requests/request-list";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/field";
import { Notice } from "@/components/ui/marks";
import { TODAY } from "@/data/programme";
import { SANGU_PEOPLE } from "@/data/sangu";
import { DAYS_OFF, REQUEST_RULES } from "@/data/settings";
import { longDate, plural } from "@/lib/format";
import { countWeeks } from "@/lib/progress";
import { decisionOf, waitingSince, type Handover, type Standing } from "@/lib/requests";

export type LeaderAnswer = Extract<Handover, { by: "leader" }>["did"];

/** What the leader reads after an answer. The rules have already moved the request on. */
function afterAnswer(standing: Standing): { tone: "good" | "plain" | "stop"; text: string } {
  const decision = decisionOf(standing);
  if (decision?.word === "Approved") {
    return { tone: "good", text: "Approved. The plan has changed, the Head and Co-Head can see it, and the decision is on record." };
  }
  if (decision) return { tone: "stop", text: "Declined. The current activity stays." };
  if (standing.stage === "participant") {
    const days = plural(REQUEST_RULES.leaderDays, "working day");
    return { tone: "plain", text: `Your question is on its way. Your ${days} start again when the answer comes.` };
  }
  return { tone: "plain", text: "Sent to the Head and the Co-Head. You will see the decision here." };
}

type Props = { items: OpenRequest[]; onAnswer: (id: string, answer?: LeaderAnswer) => void };

export function GroupRequests({ items, onAnswer }: Props) {
  return (
    <>
      <h2 className="title-2 text-[26px]">Requests from your group</h2>
      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-5">
        {items.map((item) => (
          <RequestCard key={item.request.id} item={item} onAnswer={(answer) => onAnswer(item.request.id, answer)} />
        ))}
      </div>
    </>
  );
}

function RequestCard({ item, onAnswer }: { item: OpenRequest; onAnswer: (answer?: LeaderAnswer) => void }) {
  const { request, standing, isJustAnswered } = item;
  const [keepWeeks, setKeepWeeks] = useState(true);
  const person = SANGU_PEOPLE.find((other) => other.name === request.name);
  const weeks = person ? countWeeks(person.weeks).checked : 0;
  const kept = keepWeeks ? `The ${weeks} weeks already checked still count.` : "Weeks start again from one.";
  const { tone, text } = afterAnswer(standing);

  return (
    <article className="card px-6 py-5.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="title-3 text-xl">{request.name}</h3>
        <span className="text-muted">{isJustAnswered ? "Just now" : waitingSince(standing.since, TODAY, DAYS_OFF)}</span>
      </div>
      <p className="mt-0.5 text-muted">{request.title}</p>
      <FromTo from={request.from} to={request.to} className="mt-3.5" />
      <p className="mt-3.5">“{request.why}”</p>

      {isJustAnswered ? (
        <Notice tone={tone} className="mt-3.5 flex items-center justify-between gap-4 py-2">
          <p>
            {text} {tone === "good" && kept}
          </p>
          <button type="button" className="min-h-11 px-2 font-semibold underline" onClick={() => onAnswer(undefined)}>
            Undo
          </button>
        </Notice>
      ) : (
        <>
          <Checkbox className="mt-2" checked={keepWeeks} onChange={(event) => setKeepWeeks(event.target.checked)}>
            Count the {weeks} weeks already checked
          </Checkbox>
          <div className="mt-2 flex flex-wrap gap-2.5">
            <Button onClick={() => onAnswer("approved")}>Approve</Button>
            <Button look="plain" onClick={() => onAnswer("questioned")}>
              Ask a question
            </Button>
            <Button look="plain" onClick={() => onAnswer("sent-up")}>
              Send to the office
            </Button>
            <Button look="decline" onClick={() => onAnswer("declined")}>
              Decline
            </Button>
          </div>
          {standing.limit && (
            <p className="mt-3 text-sm text-muted">
              Without an answer it goes up to the office on {longDate(standing.limit)}.
            </p>
          )}
        </>
      )}
    </article>
  );
}
