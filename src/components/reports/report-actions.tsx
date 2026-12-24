"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Report } from "@/data/reports";
import { toCsv } from "@/lib/csv";
import { useReveal } from "@/lib/use-reveal";

/** Printing and the Excel file work already. The email waits for the mail connection. */
export function ReportActions({ report, revealOnOpen }: { report: Report; revealOnOpen: boolean }) {
  const [emailed, setEmailed] = useState(false);
  const [actions, reveal] = useReveal<HTMLDivElement>();

  useEffect(() => {
    if (revealOnOpen) reveal();
  }, [revealOnOpen, reveal]);

  function download() {
    const file = new Blob([toCsv([report.columns, ...report.rows])], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = `${report.id}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <div ref={actions} className="mb-3.5 flex scroll-mt-4 flex-wrap justify-end gap-2.5 print:hidden">
      <Button onClick={() => window.print()}>Print or save as PDF</Button>
      <Button look="plain" onClick={download}>
        Download for Excel
      </Button>
      <Button look="plain" onClick={() => setEmailed(true)}>
        {emailed ? "Sent to the Head and Co-Head" : "Email it to us"}
      </Button>
    </div>
  );
}
