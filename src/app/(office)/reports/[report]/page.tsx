import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReportView } from "@/components/reports/report-view";
import { REPORTS } from "@/data/reports";

type Props = { params: Promise<{ report: string }> };

const findReport = async ({ params }: Props) => {
  const { report } = await params;
  return REPORTS.find((item) => item.id === report);
};

export function generateStaticParams() {
  return REPORTS.map((report) => ({ report: report.id }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await findReport(props))?.title };
}

export default async function OneReportPage(props: Props) {
  const report = await findReport(props);
  if (!report) notFound();
  return <ReportView report={report} startAtReport />;
}
