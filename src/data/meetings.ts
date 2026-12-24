import type { Audience } from "@/lib/audience";
import { countPeople } from "@/lib/progress";
import { programmeTotals } from "@/lib/programme";
import { TARC } from "@/data/programme";

export type Meeting = {
  id: string;
  title: string;
  date: string;
  time: string;
  place: string;
  invited: number;
  coming: number;
  cannot: number;
  agenda: string[];
  /** Days at camp stand out in the calendar. */
  camp?: boolean;
  /** Just made on this page. */
  fresh?: boolean;
};

/** The calendar shows five weeks from this Sunday. */
export const CALENDAR_START = "2026-12-27";
export const CALENDAR_DAYS = 35;

/** Decisions that are carried over join the agenda of this meeting. */
export const NEXT_LEADERS_MEETING = "leaders-1";

const LEADERS_PLACE = "Student Life office, and Google Meet";

export const MEETINGS: Meeting[] = [
  {
    id: NEXT_LEADERS_MEETING,
    title: "Award Leaders' weekly",
    date: "2026-12-28",
    time: "16:00",
    place: LEADERS_PLACE,
    invited: 18,
    coming: 14,
    cannot: 1,
    agenda: ["Groups that are behind", "Handover from TARC to campus", "Mati-Ta: forms still missing"],
  },
  {
    id: "sangu",
    title: "Sangu check-in",
    date: "2026-12-30",
    time: "17:00",
    place: "TARC seminar room",
    invited: 24,
    coming: 19,
    cannot: 2,
    agenda: ["Week 12 evidence", "Plans for the next three months"],
  },
  {
    id: "last-day",
    title: "Last day at TARC",
    date: "2026-12-31",
    time: "10:00",
    place: "TARC, Savar",
    invited: 199,
    coming: 176,
    cannot: 4,
    agenda: ["Return equipment", "Photograph with every group"],
  },
  {
    id: "back",
    title: "Back on campus",
    date: "2027-01-03",
    time: "11:00",
    place: "Merul Badda auditorium",
    invited: 199,
    coming: 121,
    cannot: 9,
    agenda: ["How to log without TARC", "Who signs for you now"],
  },
  {
    id: "leaders-2",
    title: "Award Leaders' weekly",
    date: "2027-01-04",
    time: "16:00",
    place: LEADERS_PLACE,
    invited: 18,
    coming: 9,
    cannot: 0,
    agenda: [],
  },
  {
    id: "silver",
    title: "Silver check-in",
    date: "2027-01-07",
    time: "15:00",
    place: "Google Meet",
    invited: 48,
    coming: 31,
    cannot: 3,
    agenda: ["Online Record Book, month two"],
  },
  {
    id: "leaders-3",
    title: "Award Leaders' weekly",
    date: "2027-01-11",
    time: "16:00",
    place: LEADERS_PLACE,
    invited: 18,
    coming: 8,
    cannot: 0,
    agenda: [],
  },
  {
    id: "briefing",
    title: "Mati-Ta safety briefing",
    date: "2027-01-12",
    time: "14:00",
    place: "Merul Badda auditorium",
    invited: 165,
    coming: 132,
    cannot: 3,
    agenda: ["Bus times", "Kit check", "What to do if someone is hurt"],
  },
  {
    id: "leaders-4",
    title: "Award Leaders' weekly",
    date: "2027-01-18",
    time: "16:00",
    place: LEADERS_PLACE,
    invited: 18,
    coming: 6,
    cannot: 0,
    agenda: [],
  },
  {
    id: "camp-1",
    title: "Camp Mati-Ta",
    date: "2027-01-21",
    time: "07:00",
    place: "Bhatiary, Chattogram",
    invited: 165,
    coming: 148,
    cannot: 0,
    agenda: ["Travel and camp", "Briefing and roll call"],
    camp: true,
  },
  {
    id: "camp-2",
    title: "Camp Mati-Ta",
    date: "2027-01-22",
    time: "06:30",
    place: "Bhatiary, Chattogram",
    invited: 165,
    coming: 148,
    cannot: 0,
    agenda: ["Trek and climbing"],
    camp: true,
  },
  {
    id: "camp-3",
    title: "Camp Mati-Ta",
    date: "2027-01-23",
    time: "06:30",
    place: "Bhatiary, Chattogram",
    invited: 165,
    coming: 148,
    cannot: 0,
    agenda: ["Zip line, review, return"],
    camp: true,
  },
];

export type DecisionStatus = "done" | "open" | "carry";

export const DECISIONS: { id: string; text: string; who: string; agreedOn: string; status: DecisionStatus }[] = [
  { id: "reminder", text: "Share the week 12 reminder with every group", who: "All leaders", agreedOn: "21 December", status: "done" },
  { id: "forms", text: "Collect the last 9 medical forms", who: "Camp doctor", agreedOn: "21 December", status: "open" },
  { id: "teesta", text: "Agree how Teesta's 49 logs get checked", who: "Co-Head", agreedOn: "21 December", status: "carry" },
  { id: "buses", text: "Book the buses for Bhatiary", who: "Finance", agreedOn: "14 December", status: "done" },
  { id: "assessor", text: "Invite an outside assessor for the Silver journey", who: "Head", agreedOn: "14 December", status: "open" },
];

const totals = programmeTotals();
const teesta = TARC.groups.find((group) => group.name === "Teesta");

export const INVITE_LISTS: Audience[] = [
  { id: "leaders", name: "Award Leaders", people: totals.leaders },
  { id: "teesta", name: "Teesta group", people: teesta ? countPeople(teesta.weeks) : 0, partOf: "tarc" },
  { id: "tarc", name: "Bronze at TARC", people: totals.tarc },
  { id: "silver", name: "Silver", people: totals.silver },
];
