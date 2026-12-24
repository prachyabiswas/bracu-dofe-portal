import { HillMark } from "@/components/layout/brand";

export function EmailPreview({ subject, body, askToConfirm }: { subject: string; body: string; askToConfirm: boolean }) {
  return (
    <aside aria-labelledby="preview-title" className="min-w-0 flex-[1_1_380px]">
      <h2 id="preview-title" className="title-3 mb-3 text-[19px]">
        What they will see
      </h2>
      <div className="card overflow-hidden">
        <div className="flex items-center gap-3 border-b border-line-soft px-5 py-4">
          <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-dawn">
            <HillMark className="h-5.5 w-7" />
          </span>
          <span className="min-w-0">
            <strong className="block font-semibold">The Award, BRAC University</strong>
            <span className="text-sm text-muted">to Farhana Akter</span>
          </span>
        </div>
        <div className="px-5 pt-4.5 pb-5.5">
          <p className="font-head text-[21px] leading-snug font-bold wrap-anywhere">{subject}</p>
          <p className="mt-3">Dear Farhana,</p>
          <p className="mt-2.5 wrap-anywhere whitespace-pre-line">{body}</p>
          {askToConfirm && (
            <p className="mt-4.5">
              <span className="inline-block rounded-md bg-blue px-4.5 py-2.75 font-semibold text-white">I have read this</span>
            </p>
          )}
          <p className="mt-4.5 text-muted">Student Life, BRAC University</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted">English and বাংলা both work. Each email greets its reader by name.</p>
    </aside>
  );
}
