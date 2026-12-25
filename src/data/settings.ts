import type { DaysOff } from "@/lib/working-days";

/*
  What the office has decided and can change later. docs/ARCHITECTURE.md lists every setting.
  A setting gets its value here in the part of round 1 that builds it.
*/

/** The two holidays are the national ones near the sample day. The office adds the rest. */
export const DAYS_OFF: DaysOff = {
  weekdays: ["Friday", "Saturday"],
  holidays: [
    { on: "2026-12-16", name: "Victory Day" },
    { on: "2026-12-25", name: "Christmas Day" },
  ],
};
