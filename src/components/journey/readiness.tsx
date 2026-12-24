import { Key, StatusMark } from "@/components/ui/marks";
import { JOURNEY } from "@/data/journey";
import { MATI_TA_BATCH } from "@/data/programme";
import { programmeTotals } from "@/lib/programme";
import type { Status } from "@/lib/progress";

const { cleared, needForm, needWeeks } = MATI_TA_BATCH;
const everyone = programmeTotals().matiTa;

const PARTS: { status: Status; people: number; text: string }[] = [
  { status: "on-track", people: cleared, text: "cleared" },
  { status: "behind", people: needForm, text: "need a form" },
  { status: "far-behind", people: needWeeks, text: "need more weeks" },
];

const FIGURES = [
  { value: `${JOURNEY.weeksComplete} of ${everyone}`, text: "have all 26 weeks checked" },
  { value: `${JOURNEY.consentForms} of ${JOURNEY.weeksComplete}`, text: "handed in the consent form" },
  { value: `${JOURNEY.medicalForms} of ${JOURNEY.weeksComplete}`, text: "have a cleared medical form" },
];

/** One mark for each participant in the batch. */
export function Readiness() {
  return (
    <section className="card min-w-0 flex-[999_1_620px] px-6.5 pt-5.5 pb-6.5">
      <h2 className="title-2 text-[26px]">
        {cleared} of {everyone} can go
      </h2>
      <Key
        className="mt-2"
        items={PARTS.map((part) => ({
          mark: <StatusMark status={part.status} className="size-3" />,
          text: `${part.people} ${part.text}`,
        }))}
      />
      <div
        role="img"
        aria-label={`${everyone} participants: ${PARTS.map((part) => `${part.people} ${part.text}`).join(", ")}`}
        className="mt-4.5 flex flex-wrap gap-1.5"
      >
        {PARTS.flatMap((part) =>
          Array.from({ length: part.people }, (_, i) => (
            <StatusMark key={`${part.status} ${i}`} status={part.status} className="size-[13px]" />
          )),
        )}
      </div>
      <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(170px,100%),1fr))] gap-x-6 gap-y-4 border-t border-line-soft pt-4.5">
        {FIGURES.map((figure) => (
          <p key={figure.text}>
            <strong className="block font-head text-2xl leading-tight font-bold">{figure.value}</strong>
            {figure.text}
          </p>
        ))}
      </div>
    </section>
  );
}
