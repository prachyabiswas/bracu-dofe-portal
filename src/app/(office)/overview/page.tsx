import type { Metadata } from "next";
import { GroupLanes } from "@/components/overview/group-lanes";
import { RouteBand } from "@/components/overview/route-band";

export const metadata: Metadata = { title: "Overview" };

export default function OverviewPage() {
  return (
    <main id="main">
      <RouteBand />
      <div className="wrap pt-9">
        <GroupLanes />
      </div>
    </main>
  );
}
