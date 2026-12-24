import { NOTICES } from "@/data/notices";
import { SectionTitle } from "./section-title";

export function Notices() {
  return (
    <section id="notices" className="wrap pt-[clamp(48px,5vw,72px)]">
      <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
        <SectionTitle>Notices</SectionTitle>
        <span className="text-note text-muted">Sample notices for this preview</span>
      </div>
      <ul className="border-b border-line">
        {NOTICES.map((notice) => (
          <li key={notice.title} className="flex flex-wrap gap-x-7 gap-y-1 border-t border-line py-4.5">
            <span className="shrink-0 basis-[150px] font-head text-lead font-semibold text-blue-ink">{notice.on}</span>
            <span className="flex-[1_1_420px]">
              <strong className="block text-lead font-semibold">{notice.title}</strong>
              <span className="text-muted">{notice.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
