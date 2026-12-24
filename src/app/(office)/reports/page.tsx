import type { Metadata } from "next";
import { ReportView } from "@/components/reports/report-view";
import { REPORTS } from "@/data/reports";

export const metadata: Metadata = { title: "Reports" };

export default function ReportsPage() {
  return <ReportView report={REPORTS[0]} />;
}
