import type { ExpenseRules } from "@/lib/finance";
import type { Rules } from "@/lib/requests";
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

export const REQUEST_RULES: Rules = {
  decider: {
    activity: "leader",
    goal: "leader",
    pause: "leader",
    journey: "leader",
    group: "office",
    organisation: "office",
  },
  leaderDays: 3,
  officeDays: 3,
  daysOff: DAYS_OFF,
};

export const EXPENSE_RULES: ExpenseRules = {
  mayApproveOwn: false,
  overBudgetNeedsBoth: true,
};

/** The most people in one team on the Adventurous Journey. Eight are possible only where people travel in pairs. */
export const LARGEST_JOURNEY_TEAM = 7;
