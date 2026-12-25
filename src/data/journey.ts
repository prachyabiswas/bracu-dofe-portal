import { MATI_TA_BATCH } from "@/data/programme";
import { LARGEST_JOURNEY_TEAM } from "@/data/settings";
import { splitIntoGroups } from "@/lib/groups";

export const JOURNEY = {
  name: "Camp Mati-Ta",
  batch: "Adventurous Journey for the Summer 2026 Bronze batch",
  starts: "2027-01-21",
  dates: "Thursday 21 to Saturday 23 January 2027, Bhatiary",
  weeksComplete: 157,
  consentForms: 153,
  medicalForms: 152,
};

/** Who cannot travel yet, and what they have not handed in. */
export const TO_CHASE = [
  { name: "Raisa Karim", missing: "Medical form" },
  { name: "Fahad Reza", missing: "Medical form" },
  { name: "Maliha Tasnim", missing: "Consent form" },
  { name: "Sourav Dey", missing: "Weeks 24 to 26" },
  { name: "Puja Das", missing: "Medical form" },
  { name: "Zarif Hossain", missing: "Medical form" },
  { name: "Nabila Sarker", missing: "Medical form" },
  { name: "Rifat Hasan", missing: "Consent form" },
  { name: "Sadman Islam", missing: "Consent form" },
  { name: "Tasfia Rahman", missing: "Consent form" },
  { name: "Shafin Ahmed", missing: "Weeks 25 and 26" },
  { name: "Galib Mahmud", missing: "Weeks 25 and 26" },
  { name: "Anika Tabassum", missing: "Weeks 25 and 26" },
  { name: "Ritu Moni", missing: "Weeks 25 and 26" },
  { name: "Sneha Saha", missing: "Weeks 25 and 26" },
];

/** Bronze needs at least this many hours of purposeful effort on the journey. */
export const HOURS_NEEDED = 12;

export const CAMP_DAYS = [
  {
    day: "Thursday",
    date: "21 January",
    hours: 4,
    plan: [
      ["7:00 AM", "Buses leave Merul Badda, roll call"],
      ["2:30 PM", "Reach Bhatiary, tents up"],
      ["4:00 PM", "Team tasks and map work"],
      ["7:30 PM", "Dinner and bonfire"],
    ],
  },
  {
    day: "Friday",
    date: "22 January",
    hours: 7,
    plan: [
      ["6:30 AM", "Breakfast and kit check"],
      ["7:30 AM", "Hill trek in teams"],
      ["1:00 PM", "Jumma prayer and lunch"],
      ["3:00 PM", "Rock climbing, Tyrolean traverse"],
    ],
  },
  {
    day: "Saturday",
    date: "23 January",
    hours: 3,
    plan: [
      ["6:30 AM", "Breakfast, camp packed"],
      ["8:00 AM", "Zip line, teams take turns"],
      ["10:00 AM", "Team review with assessors"],
      ["12:30 PM", "Buses leave for Dhaka"],
    ],
  },
];

const TEAMS = splitIntoGroups(MATI_TA_BATCH.cleared, LARGEST_JOURNEY_TEAM).length;

export const CREW = [
  { role: `Participants, in ${TEAMS} teams`, people: MATI_TA_BATCH.cleared },
  { role: "Student Life", people: 7 },
  { role: "RS faculty and dorm supervisors", people: 6 },
  { role: "Student volunteers", people: 3 },
  { role: "Doctor", people: 1 },
];

export const CHECKPOINTS = [
  "Buses leave Merul Badda",
  "Reach Bhatiary",
  "Trek starts",
  "Trek ends",
  "Buses leave for Dhaka",
];

export const TEAM_4 = ["Raisul Amin", "Tania Sultana", "Joy Barua", "Mim Akter", "Fardin Khan", "Oishi Paul", "Hasib Alam"];

/** Opened only by the camp doctor, the Head and the Co-Head. Counts, never names. */
export const MEDICAL_NOTES = [
  { note: "Asthma, carries an inhaler", people: 4 },
  { note: "Food allergy", people: 5 },
  { note: "Daily medicine", people: 3 },
];
