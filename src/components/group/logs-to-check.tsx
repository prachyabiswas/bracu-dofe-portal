import { Button } from "@/components/ui/button";
import { TARC } from "@/data/programme";
import { SANGU_LOGS, SANGU_PEOPLE } from "@/data/sangu";

export type LogAnswer = "checked" | "sent-back";
type Log = (typeof SANGU_LOGS)[number];

export function LogsToCheck({ logs, onAnswer }: { logs: Log[]; onAnswer: (name: string, answer: LogAnswer) => void }) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
        <h2 className="title-2 text-[26px]">Logs to check</h2>
        <p className="text-muted">One log covers all three activities for the week.</p>
      </div>
      {logs.length === 0 && (
        <div role="status" className="card mt-4 px-6 py-10 text-center">
          <p className="title-2">Every log is checked</p>
          <p className="mt-1.5 text-muted">The Head&apos;s overview shows it already.</p>
        </div>
      )}
      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-5">
        {logs.map((log) => (
          <LogCard key={log.name} log={log} onAnswer={(answer) => onAnswer(log.name, answer)} />
        ))}
      </div>
    </>
  );
}

function LogCard({ log, onAnswer }: { log: Log; onAnswer: (answer: LogAnswer) => void }) {
  const person = SANGU_PEOPLE.find((item) => item.name === log.name)!;
  const parts = [
    { section: `Skill: ${person.skill}`, text: log.skill },
    { section: `Physical Recreation: ${person.physical}`, text: log.physical },
    { section: `Voluntary Service: ${person.service}`, text: log.service },
  ];
  return (
    <article className="card flex flex-col px-5.5 py-5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="title-3 text-[19px]">{log.name}</h3>
        <span className="text-muted">Week {TARC.weekNow}</span>
      </div>
      <dl className="mt-2.5">
        {parts.map((part) => (
          <div key={part.section} className="mb-2.5">
            <dt className="text-note font-semibold text-muted">{part.section}</dt>
            <dd>{part.text}</dd>
          </div>
        ))}
      </dl>
      <p className="mb-4 border-t border-line-soft pt-3 text-muted">{log.evidence}</p>
      <div className="mt-auto flex flex-wrap gap-2.5">
        <Button onClick={() => onAnswer("checked")}>Check off</Button>
        <Button look="plain" onClick={() => onAnswer("sent-back")}>
          Send back
        </Button>
      </div>
    </article>
  );
}
