import { useState } from "react";
import { FromTo } from "@/components/requests/from-to";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/field";
import { Notice } from "@/components/ui/marks";
import { TODAY } from "@/data/programme";
import { SANGU_PEOPLE } from "@/data/sangu";
import { weeksChecked } from "@/lib/progress";
import { waitingSince, type AwardRequest } from "@/lib/requests";

export type LeaderAnswer = "approved" | "asked" | "sent-up" | "declined";

const ANSWERS: Record<LeaderAnswer, { tone: "good" | "plain" | "stop"; text: string }> = {
  approved: {
    tone: "good",
    text: "Approved. The plan has changed, the Head and Co-Head can see it, and the decision is on record.",
  },
  asked: { tone: "plain", text: "Your question is on its way. The request waits for the answer." },
  "sent-up": { tone: "plain", text: "Sent to the Co-Head. You will see the decision here." },
  declined: { tone: "stop", text: "Declined. The current activity stays." },
};

type Props = {
  requests: AwardRequest[];
  answers: Record<string, LeaderAnswer | undefined>;
  onAnswer: (id: string, answer?: LeaderAnswer) => void;
};

export function GroupRequests({ requests, answers, onAnswer }: Props) {
  return (
    <>
      <h2 className="title-2 text-[26px]">Requests from your group</h2>
      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-5">
        {requests.map((request) => (
          <RequestCard
            key={request.id}
            request={request}
            answer={answers[request.id]}
            onAnswer={(answer) => onAnswer(request.id, answer)}
          />
        ))}
      </div>
    </>
  );
}

type CardProps = { request: AwardRequest; answer?: LeaderAnswer; onAnswer: (answer?: LeaderAnswer) => void };

function RequestCard({ request, answer, onAnswer }: CardProps) {
  const [keepWeeks, setKeepWeeks] = useState(true);
  const person = SANGU_PEOPLE.find((item) => item.name === request.name);
  const weeks = person ? weeksChecked(person.weeks) : 0;
  const kept = keepWeeks ? `The ${weeks} weeks already checked still count.` : "Weeks start again from one.";

  return (
    <article className="card px-6 py-5.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="title-3 text-xl">{request.name}</h3>
        <span className="text-muted">{waitingSince(request.askedOn, TODAY)}</span>
      </div>
      <p className="mt-0.5 text-muted">{request.title}</p>
      <FromTo from={request.from} to={request.to} className="mt-3.5" />
      <p className="mt-3.5">“{request.why}”</p>

      {answer ? (
        <Notice tone={ANSWERS[answer].tone} className="mt-3.5 flex items-center justify-between gap-4 py-2">
          <p>
            {ANSWERS[answer].text} {answer === "approved" && kept}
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
            <Button look="plain" onClick={() => onAnswer("asked")}>
              Ask a question
            </Button>
            <Button look="plain" onClick={() => onAnswer("sent-up")}>
              Send to Co-Head
            </Button>
            <Button look="decline" onClick={() => onAnswer("declined")}>
              Decline
            </Button>
          </div>
        </>
      )}
    </article>
  );
}
