import type { OfficeRole } from "@/lib/office";

export type RoleId = "office" | "leader" | "participant";

export const ROLES: { id: RoleId; name: string; home: string; sees: string }[] = [
  {
    id: "office",
    name: "Head and Co-Head",
    home: "/overview",
    sees: "Every group, leader, request, meeting and taka in the programme",
  },
  {
    id: "leader",
    name: "Award Leader",
    home: "/my-group",
    sees: "Your own 20 to 30 participants, their logs and their requests",
  },
  {
    id: "participant",
    name: "Participant",
    home: "/my-award",
    sees: "Your own record, this week's log and what is left",
  },
];

/** The office pages show what the Head sees. From part 4 of round 1 the sign-in page says who is looking. */
export const SIGNED_IN: OfficeRole = "Head";

/** Who may see and do what. The server has to check these again once there is a real sign-in. */
export const PERMISSIONS = [
  { what: "See a participant's record", participant: "Own", leader: "Own group", coHead: "Everyone", head: "Everyone", doctor: "No" },
  { what: "Check weekly logs", participant: "No", leader: "Own group", coHead: "Any group", head: "Any group", doctor: "No" },
  { what: "Send messages and set meetings", participant: "No", leader: "Own group", coHead: "Everyone", head: "Everyone", doctor: "No" },
  { what: "Open medical notes", participant: "Own", leader: "No", coHead: "Yes, recorded", head: "Yes, recorded", doctor: "Yes, recorded" },
  { what: "Approve spending", participant: "No", leader: "Can ask", coHead: "All but their own", head: "All but their own", doctor: "Can ask" },
  { what: "Go over a budget", participant: "No", leader: "No", coHead: "Only together", head: "Only together", doctor: "No" },
  { what: "Add leaders and change rules", participant: "No", leader: "No", coHead: "Yes", head: "Yes", doctor: "No" },
];
