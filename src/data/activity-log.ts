export const LOG_KINDS = ["Requests", "Records", "Money", "Private data"] as const;
export type LogKind = (typeof LOG_KINDS)[number];

export type LogEntry = { when: string; who: string; what: string; kind: LogKind };

/** Who did what, and when. Entries are only ever added, never changed or removed. */
export const ACTIVITY_LOG: LogEntry[] = [
  { when: "Today, 10:42 AM", who: "Farzana Haque", what: "Checked week 12 for 14 participants", kind: "Records" },
  { when: "Today, 10:15 AM", who: "Samiul Hasan", what: "Asked to change his skill from guitar to Python basics", kind: "Requests" },
  { when: "Today, 9:50 AM", who: "Camp doctor", what: "Cleared 6 medical forms", kind: "Private data" },
  { when: "Today, 9:31 AM", who: "Tasnim Ahmed", what: "Approved a change of skill for Ishrat Jahan", kind: "Requests" },
  { when: "Yesterday, 5:20 PM", who: "Head", what: "Approved ৳1,20,000 for the buses to Bhatiary", kind: "Money" },
  { when: "Yesterday, 3:05 PM", who: "Co-Head", what: "Opened the emergency contact of Rakib Uddin", kind: "Private data" },
  { when: "Yesterday, 11:12 AM", who: "Nadia Islam", what: "Sent back a log and asked for a photo", kind: "Records" },
  { when: "22 December, 4:40 PM", who: "Sharmin Akter", what: "Asked for ৳22,500 for saplings and tools", kind: "Money" },
  { when: "21 December, 6:02 PM", who: "Rubina Yasmin", what: "Sent Mahir Hossain's request up to the Co-Head", kind: "Requests" },
];
