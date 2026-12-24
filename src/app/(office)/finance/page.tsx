import type { Metadata } from "next";
import { FinanceBoard } from "@/components/finance/finance-board";
import { PageHeading } from "@/components/layout/page-heading";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Finance" };

export default function FinancePage() {
  return (
    <main id="main" className="wrap pt-8">
      <PageHeading
        title="Finance"
        action={
          <ButtonLink href="/reports/finance-statement" look="plain">
            Download the statement
          </ButtonLink>
        }
      >
        What each event may cost, what it has cost, and the receipt behind every taka.
      </PageHeading>
      <FinanceBoard />
    </main>
  );
}
