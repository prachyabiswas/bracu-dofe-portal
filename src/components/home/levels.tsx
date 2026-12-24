import { Table } from "@/components/ui/table";
import { LEVELS } from "@/data/levels";
import { SectionTitle } from "./section-title";

export function Levels() {
  return (
    <section id="levels" className="border-y border-line bg-white">
      <div className="wrap py-[clamp(48px,5vw,72px)]">
        <SectionTitle>Three levels</SectionTitle>
        <Table
          className="mt-4 text-base"
          minWidth={820}
          columns={[
            { label: "Level", width: "15%" },
            { label: "From age", width: "12%" },
            { label: "Minimum time", width: "26%" },
            { label: "Adventurous Journey", width: "20%" },
            { label: "At BRAC University", width: "27%" },
          ]}
          rows={LEVELS.map((level) => ({
            id: level.name,
            cells: [
              <span key="name" className="inline-flex items-center gap-2.5 py-1.5 font-head text-[21px] font-bold">
                <span aria-hidden className={`size-4.5 rounded-full ${level.dot}`} />
                {level.name}
              </span>,
              level.fromAge,
              level.time,
              level.journey,
              level.here,
            ],
          }))}
        />
        <p className="mt-3.5 text-sm text-muted">
          Gold also has a Residential Project. These are the level rules of the{" "}
          <a href="https://intaward.org/do/the-framework/" className="link underline underline-offset-3">
            International Award Foundation
          </a>
          .
        </p>
      </div>
    </section>
  );
}
