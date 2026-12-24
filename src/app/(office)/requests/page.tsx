import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/layout/page-heading";
import { RequestsBoard } from "@/components/requests/requests-board";

export const metadata: Metadata = { title: "Requests" };

export default function RequestsPage() {
  return (
    <main id="main" className="wrap pt-8">
      <PageHeading
        title="Requests"
        action={
          <Link href="/setup#rules" className="link inline-flex min-h-11 items-center font-semibold underline underline-offset-3">
            Who decides what
          </Link>
        }
      >
        Every change a participant asks for, from the first message to the decision.
      </PageHeading>
      <RequestsBoard />
    </main>
  );
}
