import { Button } from "@/components/ui/button";
import { Key, ReadyList } from "@/components/ui/marks";
import { BRONZE_WEEKS, WeekSquares } from "@/components/ui/weeks";
import type { ParticipantRecord } from "@/data/records";

const STAMP_ANGLES = ["rotate-4", "-rotate-5", "rotate-6"];

type Props = { record: ParticipantRecord; notHandedIn: number; isReopened: boolean; onReopen: () => void };

/** The four parts of the Award, laid out like the paper record book. */
export function RecordBook({ record, notHandedIn, isReopened, onReopen }: Props) {
  return (
    <section aria-label="Record book" className="card min-w-0 flex-[999_1_640px] overflow-hidden">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(330px,100%),1fr))] gap-px bg-line">
        {record.sections.map((section, i) => (
          <article key={section.section} className="bg-white px-6 py-5.5">
            <div className="flex justify-between gap-3">
              <div>
                <p className="text-muted">{section.section}</p>
                <h2 className="title-2">{section.activity}</h2>
              </div>
              <Stamp date={section.approvedOn} angle={STAMP_ANGLES[i % STAMP_ANGLES.length]} />
            </div>
            <p className="mt-2.5 mb-3.5">{section.goal}</p>
            <WeekSquares checked={section.weeksChecked} notHandedIn={notHandedIn} />
            <p className="mt-3 text-muted">
              {section.weeksChecked} of {BRONZE_WEEKS} weeks. Assessor: {section.assessor}
            </p>
          </article>
        ))}
        <article className="bg-white px-6 py-5.5">
          <p className="text-muted">Adventurous Journey</p>
          <h2 className="title-2">{record.journey.title}</h2>
          <ReadyList items={record.journey.ready} className="mt-2.5" />
        </article>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 border-t border-line bg-ground px-6 py-4">
        <Key
          items={[
            { mark: <Square className="bg-green" />, text: "Checked and locked" },
            { mark: <Square className="border-2 border-late" />, text: "Not handed in" },
            { mark: <Square className="bg-track" />, text: "Still to come" },
          ]}
        />
        <Button look="plain" onClick={onReopen}>
          {isReopened ? `Lock weeks 1 to ${record.weeksChecked} again` : "Reopen a locked week"}
        </Button>
      </div>
    </section>
  );
}

function Square({ className }: { className: string }) {
  return <span aria-hidden className={`inline-block size-4 rounded-[3px] ${className}`} />;
}

function Stamp({ date, angle }: { date: string; angle: string }) {
  return (
    <span
      className={`inline-block shrink-0 self-start rounded-[7px] border-2 border-green px-3 py-1.5 text-center font-head text-sm leading-tight font-bold whitespace-nowrap text-green-ink ${angle}`}
    >
      Goal approved
      <span className="block text-note font-medium">{date}</span>
    </span>
  );
}
