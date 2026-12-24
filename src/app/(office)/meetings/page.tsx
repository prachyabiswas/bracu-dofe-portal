import type { Metadata } from "next";
import { MeetingsBoard } from "@/components/meetings/meetings-board";

export const metadata: Metadata = { title: "Meetings" };

export default function MeetingsPage() {
  return (
    <main id="main" className="wrap pt-8">
      <MeetingsBoard />
    </main>
  );
}
