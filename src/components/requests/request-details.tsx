import type { Ref } from "react";
import { Button } from "@/components/ui/button";
import { Field, Textarea } from "@/components/ui/field";
import { Pill } from "@/components/ui/marks";
import { TODAY } from "@/data/programme";
import { SIGNED_IN } from "@/data/roles";
import { REQUEST_RULES } from "@/data/settings";
import { longDate } from "@/lib/format";
import { decisionOf, stepsOf, waitingSince, type Handover, type Step } from "@/lib/requests";
import { FromTo } from "./from-to";
import type { OpenRequest } from "./request-list";

export type OfficeAnswer = Extract<Handover, { by: "office" }>["did"];

type Props = OpenRequest & {
  note: string;
  onNote: (note: string) => void;
  /** With no answer, the office takes its last one back. */
  onAnswer: (answer?: OfficeAnswer) => void;
};

export function RequestDetails({ ref, ...props }: Props & { ref?: Ref<HTMLElement> }) {
  const { request, standing } = props;
  return (
    <section ref={ref} aria-label="The request you opened" className="card min-w-0 scroll-mt-4 flex-[999_1_620px] px-7 pt-6.5 phone:px-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
        <h2 className="title-2 text-[27px]">{request.name}</h2>
        <span className="text-muted">{request.group}</span>
      </div>
      <p className="mt-1 text-lead">{request.title}</p>
      <Steps steps={stepsOf(request, TODAY, REQUEST_RULES)} />
      <FromTo from={request.from} to={request.to} className="mt-6" />

      <h3 className="title-3 mt-5.5">In the participant&apos;s words</h3>
      <p className="mt-1 max-w-[640px]">“{request.why}”</p>
      <h3 className="title-3 mt-4.5">What the record says</h3>
      <p className="mt-1 max-w-[640px]">{request.record}</p>
      {standing.handovers.map(
        (step, i) =>
          step.note && (
            <div key={i}>
              <h3 className="title-3 mt-4.5">From the {step.by === "office" ? step.name : "Award Leader"}</h3>
              <p className="mt-1 max-w-[640px]">
                “{step.note}” {step.by === "leader" && step.name}
              </p>
            </div>
          ),
      )}

      <div className="-mx-7 mt-6 rounded-b-card border-t border-line bg-ground px-7 pt-5 pb-6 phone:-mx-5 phone:px-5">
        <AnswerBar {...props} />
      </div>
    </section>
  );
}

function AnswerBar({ request, standing, isJustAnswered, note, onNote, onAnswer }: Props) {
  const { stage, since, limit = "", isLate } = standing;
  const decision = decisionOf(standing);

  if (isJustAnswered) {
    const told = `${request.name} and the leader have been told`;
    const after = decision
      ? `${told}. ${decision.word === "Approved" ? "The record has changed." : "Nothing in the record changes."}`
      : `The leader has it again${note.trim() && ", with your note"}. Without an answer it comes back on ${longDate(limit)}.`;
    return (
      <>
        <p role="status" className="text-base">
          <strong className="font-bold">
            {decision ? `${decision.word} by ${decision.by}.` : `Sent back by the ${SIGNED_IN}.`}
          </strong>{" "}
          {after}
        </p>
        <Button look="plain" className="mt-3" onClick={() => onAnswer(undefined)}>
          Open it again
        </Button>
      </>
    );
  }

  if (decision) {
    return (
      <p className="text-base">
        <strong className="font-bold">
          {decision.word} by {decision.by}.
        </strong>{" "}
        The Head and Co-Head were told at the same time.
      </p>
    );
  }

  return (
    <>
      <p className="mb-3 font-semibold">
        {isLate ? (
          <>
            <Pill tone="late">Late</Pill>{" "}
            <span className="ml-1">
              The office has had this for {waitingSince(since, TODAY, REQUEST_RULES.daysOff)} without an answer.
            </span>
          </>
        ) : stage === "office" ? (
          `This one needs you. Without an answer it gets a red mark on ${longDate(limit)}.`
        ) : stage === "leader" ? (
          `The Award Leader decides first. Without an answer it comes to you on ${longDate(limit)}. You can step in at any time.`
        ) : (
          "The leader has asked a question. The clock starts again when the answer comes. You can step in at any time."
        )}
      </p>
      <Field id="note" label="Note to the participant and the leader">
        <Textarea id="note" rows={2} placeholder="Optional" value={note} onChange={(event) => onNote(event.target.value)} />
      </Field>
      <div className="mt-3.5 flex flex-wrap gap-2.5">
        <Button onClick={() => onAnswer("approved")}>Approve</Button>
        {stage === "office" && (
          <Button look="plain" onClick={() => onAnswer("sent-back")}>
            Send back to the leader
          </Button>
        )}
        <Button look="decline" onClick={() => onAnswer("declined")}>
          Decline
        </Button>
      </div>
    </>
  );
}

const MARK: Record<Step["state"], string> = {
  done: "bg-green",
  now: "border-[3px] border-ink bg-lamp",
  late: "border-[3px] border-late bg-late-soft",
  later: "border-2 border-edge bg-white",
};

const TEXT: Record<Step["state"], string> = { done: "text-muted", now: "", late: "font-semibold text-late-ink", later: "text-muted" };

function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol
      aria-label="Where the request has been"
      className="mt-5.5 grid grid-cols-[repeat(auto-fit,minmax(min(140px,100%),1fr))] gap-y-4"
    >
      {steps.map((step, i) => (
        <li key={i} aria-current={step.state === "now" || step.state === "late" ? "step" : undefined} className="pr-3.5">
          <span aria-hidden className="flex items-center">
            <span className={`size-4.5 shrink-0 rounded-full ${MARK[step.state]}`} />
            {i < steps.length - 1 && (
              <span className={`flex-1 border-t-2 border-edge ${step.state === "done" ? "" : "border-dotted"}`} />
            )}
          </span>
          <strong className="mt-2 block font-semibold">{step.who}</strong>
          <span className={`block text-sm leading-snug ${TEXT[step.state]}`}>{step.what}</span>
          {step.when && <span className="block text-sm leading-snug text-muted">{step.when}</span>}
        </li>
      ))}
    </ol>
  );
}
