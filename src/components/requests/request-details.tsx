import type { Ref } from "react";
import { Button } from "@/components/ui/button";
import { Field, Textarea } from "@/components/ui/field";
import { TODAY } from "@/data/programme";
import { DEFAULT_RULES } from "@/data/requests";
import { stageOf, stepsOf, type AwardRequest, type Decision, type Step } from "@/lib/requests";
import { FromTo } from "./from-to";

type Props = {
  request: AwardRequest;
  decision?: Decision;
  note: string;
  onNote: (note: string) => void;
  onDecide: (decision?: Decision) => void;
};

export function RequestDetails({ ref, request, decision, note, onNote, onDecide }: Props & { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} aria-label="The request you opened" className="card min-w-0 scroll-mt-4 flex-[999_1_620px] px-7 pt-6.5 phone:px-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
        <h2 className="title-2 text-[27px]">{request.name}</h2>
        <span className="text-muted">{request.group}</span>
      </div>
      <p className="mt-1 text-lead">{request.title}</p>
      <Steps steps={stepsOf(request, TODAY, DEFAULT_RULES, decision)} />
      <FromTo from={request.from} to={request.to} className="mt-6" />

      <h3 className="title-3 mt-5.5">In the participant&apos;s words</h3>
      <p className="mt-1 max-w-[640px]">“{request.why}”</p>
      <h3 className="title-3 mt-4.5">What the record says</h3>
      <p className="mt-1 max-w-[640px]">{request.record}</p>
      {request.leader?.note && (
        <>
          <h3 className="title-3 mt-4.5">From the Award Leader</h3>
          <p className="mt-1 max-w-[640px]">
            “{request.leader.note}” {request.leader.by}
          </p>
        </>
      )}

      <div className="-mx-7 mt-6 rounded-b-card border-t border-line bg-ground px-7 pt-5 pb-6 phone:-mx-5 phone:px-5">
        <DecisionBar request={request} decision={decision} note={note} onNote={onNote} onDecide={onDecide} />
      </div>
    </section>
  );
}

function DecisionBar({ request, decision, note, onNote, onDecide }: Props) {
  if (decision) {
    const after: Record<Decision, string> = {
      approved: `${request.name} and the leader have been told, and the record has changed.`,
      declined: `${request.name} has been told. Nothing in the record changes.`,
      "sent-back": note ? "The leader has it again, with your note." : "The leader has it again.",
    };
    const word: Record<Decision, string> = { approved: "Approved.", declined: "Declined.", "sent-back": "Sent back." };
    return (
      <>
        <p role="status" className="text-base">
          <strong className="font-bold">{word[decision]}</strong> {after[decision]}
        </p>
        <Button look="plain" className="mt-3" onClick={() => onDecide(undefined)}>
          Open it again
        </Button>
      </>
    );
  }

  const stage = stageOf(request, TODAY, DEFAULT_RULES);
  if (stage === "decided") {
    return (
      <p className="text-base">
        <strong className="font-bold">Approved by {request.leader?.by}.</strong> The Head and Co-Head were told at the same time.
      </p>
    );
  }

  return (
    <>
      <p className="mb-3 font-semibold">
        {stage === "office" ? "This one needs you." : "The Award Leader decides first. You can step in at any time."}
      </p>
      <Field id="note" label="Note to the participant and the leader">
        <Textarea id="note" rows={2} placeholder="Optional" value={note} onChange={(event) => onNote(event.target.value)} />
      </Field>
      <div className="mt-3.5 flex flex-wrap gap-2.5">
        <Button onClick={() => onDecide("approved")}>Approve</Button>
        {stage === "office" && (
          <Button look="plain" onClick={() => onDecide("sent-back")}>
            Send back to the leader
          </Button>
        )}
        <Button look="decline" onClick={() => onDecide("declined")}>
          Decline
        </Button>
      </div>
    </>
  );
}

const MARK: Record<Step["state"], string> = {
  done: "bg-green",
  now: "border-[3px] border-ink bg-lamp",
  later: "border-2 border-edge bg-white",
};

function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol
      aria-label="Where the request is"
      className="mt-5.5 grid grid-cols-[repeat(auto-fit,minmax(min(140px,100%),1fr))] gap-y-4"
    >
      {steps.map((step, i) => (
        <li key={step.who} aria-current={step.state === "now" ? "step" : undefined} className="pr-3.5">
          <span aria-hidden className="flex items-center">
            <span className={`size-4.5 shrink-0 rounded-full ${MARK[step.state]}`} />
            {i < steps.length - 1 && (
              <span className={`flex-1 border-t-2 border-edge ${step.state === "done" ? "" : "border-dotted"}`} />
            )}
          </span>
          <strong className="mt-2 block font-semibold">{step.who}</strong>
          <span className={`block text-sm leading-snug ${step.state === "now" ? "" : "text-muted"}`}>{step.what}</span>
        </li>
      ))}
    </ol>
  );
}
