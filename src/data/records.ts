import { slug } from "@/lib/format";

export type RecordSection = {
  section: string;
  activity: string;
  goal: string;
  assessor: string;
  approvedOn: string;
  weeksChecked: number;
};

export type ParticipantRecord = {
  name: string;
  level: string;
  group: string;
  leader: string;
  weeksChecked: number;
  /** Weeks that are handed in and wait for the leader. */
  weeksWaiting: number;
  sections: RecordSection[];
  journey: { title: string; ready: { text: string; done: boolean }[] };
  history: { on: string; what: string }[];
  /** For leaders, the Head and the Co-Head only. */
  privateNote: { text: string; by: string };
  requestId?: string;
};

export const RECORDS: ParticipantRecord[] = [
  {
    name: "Farhana Akter",
    level: "Bronze",
    group: "Sangu",
    leader: "Farzana Haque",
    weeksChecked: 8,
    weeksWaiting: 0,
    sections: [
      {
        section: "Skill",
        activity: "Photography",
        goal: "Build a series of 20 photographs of life at TARC by week 26.",
        assessor: "Tanima Dutta, photography club",
        approvedOn: "11 October",
        weeksChecked: 8,
      },
      {
        section: "Physical Recreation",
        activity: "Gym",
        goal: "Train three times a week for 45 minutes and lift with safe form.",
        assessor: "TARC gym instructor",
        approvedOn: "11 October",
        weeksChecked: 8,
      },
      {
        section: "Voluntary Service",
        activity: "Teaching Class 8",
        goal: "Teach maths for two hours every Friday at a school in Savar.",
        assessor: "the head teacher",
        approvedOn: "13 October",
        weeksChecked: 8,
      },
    ],
    journey: {
      title: "Camp Mati-Ta, April 2027",
      ready: [
        { text: "Consent form signed", done: true },
        { text: "First aid session", done: true },
        { text: "Medical form", done: false },
        { text: "Map and compass", done: false },
        { text: "Tents and cooking", done: false },
      ],
    },
    history: [
      { on: "23 December", what: "Asked to change gym to brisk walking" },
      { on: "16 December", what: "Farzana Haque called her. Private note added" },
      { on: "10 December", what: "Automatic reminder: no log for two weeks" },
      { on: "29 November", what: "Week 8 checked by Farzana Haque" },
      { on: "4 October", what: "Joined Sangu group at TARC" },
    ],
    privateNote: {
      text: "Membership ended and her knee hurts when she lifts. She still teaches every Friday but has not logged it. Help her catch up.",
      by: "Farzana Haque",
    },
    requestId: "farhana",
  },
];

export function findRecord(address: string): ParticipantRecord | undefined {
  return RECORDS.find((record) => slug(record.name) === address);
}

/** The address of a participant's record, if the sample data has one. */
export function recordAddress(name: string): string | undefined {
  return RECORDS.some((record) => record.name === name) ? `/participants/${slug(name)}` : undefined;
}
