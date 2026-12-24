import type { Metadata } from "next";
import { RouteBand } from "@/components/overview/route-band";

export const metadata: Metadata = { title: "Overview" };

export default function OverviewPage() {
  return (
    <main id="main">
      <RouteBand />
    </main>
  );
}
