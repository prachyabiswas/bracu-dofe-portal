import Link from "next/link";
import { PageHeading } from "@/components/layout/page-heading";
import { Table } from "@/components/ui/table";
import { REPORTS, type Report } from "@/data/reports";
import { ActivityLog } from "./activity-log";
import { ReportActions } from "./report-actions";

/** The list of reports, the one that is open, and the activity log. Only the open report is printed. */
export function ReportView({ report, startAtReport = false }: { report: Report; startAtReport?: boolean }) {
  return (
    <main id="main" className="wrap pt-8 print:max-w-none print:p-0">
      <PageHeading title="Reports">Ready the moment someone asks, with today&apos;s numbers.</PageHeading>
      <div className="flex flex-wrap items-start gap-6">
        <nav aria-label="Choose a report" className="card min-w-0 flex-[1_1_400px] overflow-hidden print:hidden">
          {REPORTS.map((item) => (
            <Link
              key={item.id}
              href={`/reports/${item.id}`}
              scroll={false}
              aria-current={item.id === report.id ? "page" : undefined}
              className="block border-b border-line-soft px-5 py-3.75 last:border-b-0 hover:bg-blue-wash aria-[current=page]:bg-blue-soft"
            >
              <strong className="block text-base font-semibold">{item.title}</strong>
              <span className="text-muted">{item.reader}</span>
            </Link>
          ))}
        </nav>

        <section aria-label="Preview" className="min-w-0 flex-[999_1_620px]">
          <ReportActions key={report.id} report={report} revealOnOpen={startAtReport} />
          <ReportSheet report={report} />
        </section>
      </div>
      <ActivityLog />
    </main>
  );
}

function ReportSheet({ report }: { report: Report }) {
  return (
    <article className="border border-line bg-white px-[clamp(18px,4vw,56px)] py-[clamp(22px,4vw,52px)] print:border-0 print:p-0">
      <p className="text-muted">BRAC University, Student Life</p>
      <p>The Duke of Edinburgh&apos;s International Award</p>
      <h2 className="mt-4.5 font-head text-[28px] leading-tight font-bold">{report.title}</h2>
      <p className="mt-1 text-muted">{report.subtitle}</p>
      <Table
        className="mt-5"
        minWidth={440}
        columns={[
          { label: report.columns[0], width: "46%" },
          { label: report.columns[1], width: "27%" },
          { label: report.columns[2], width: "27%" },
        ]}
        rows={report.rows.map((cells) => ({ id: cells[0], cells }))}
      />
      {report.note && <p className="mt-4">{report.note}</p>}
      <div className="mt-16 flex flex-wrap gap-x-15 gap-y-6">
        <span className="flex-[1_1_180px] border-t border-ink pt-2">Head of the Award</span>
        <span className="flex-[1_1_180px] border-t border-ink pt-2">Co-Head</span>
      </div>
    </article>
  );
}
