import type { Metadata } from "next";
import { GroupLanes } from "@/components/overview/group-lanes";
import { RouteBand } from "@/components/overview/route-band";
import { WaitingForYou } from "@/components/overview/waiting-for-you";

export const metadata: Metadata = { title: "Overview" };

export default function OverviewPage() {
  return (
    <main id="main">
      <RouteBand />
      <div className="wrap pt-9">
        <GroupLanes />
        <div className="mt-7 flex flex-wrap items-start gap-6">
          <WaitingForYou />
        </div>
      </div>
    </main>
  );
}
