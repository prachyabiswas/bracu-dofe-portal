import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/page-heading";
import { Composer } from "@/components/messages/composer";
import { SentMessages } from "@/components/messages/sent-messages";

export const metadata: Metadata = { title: "Messages" };

export default function MessagesPage() {
  return (
    <main id="main" className="wrap pt-8">
      <PageHeading title="Messages">
        One email to everyone who needs it. The same message waits on their home page.
      </PageHeading>
      <Composer />
      <SentMessages />
    </main>
  );
}
