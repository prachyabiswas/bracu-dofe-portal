import { MATI_TA_BATCH } from "@/data/programme";
import type { Audience } from "@/lib/audience";
import { programmeTotals } from "@/lib/programme";

const totals = programmeTotals();

export const AUDIENCES: Audience[] = [
  { id: "tarc", name: "Bronze at TARC", detail: "Fall 2026, 8 groups", people: totals.tarc, behind: totals.tarcBehind },
  { id: "matiTa", name: "Bronze going to Mati-Ta", detail: "Summer 2026, 6 groups", people: totals.matiTa, behind: MATI_TA_BATCH.needWeeks },
  { id: "silver", name: "Silver", detail: "2 groups", people: totals.silver, behind: totals.silverBehind },
  { id: "leaders", name: "Award Leaders", detail: `All ${totals.leaders} groups`, people: totals.leaders },
];

export type TemplateId = "log" | "kit" | "ceremony" | "empty";

export const TEMPLATES: Record<TemplateId, { name: string; subject: string; body: string }> = {
  log: {
    name: "Weekly log reminder",
    subject: "Week 12 logs close on Monday",
    body: "Please hand in your week 12 log by Monday 28 December.\n\nOne log covers all three activities. Add a photo or a signed sheet as evidence.",
  },
  kit: {
    name: "Kit list for Mati-Ta",
    subject: "What to pack for Camp Mati-Ta",
    body: "We leave on Thursday 21 January.\n\nBring a sleeping bag, a torch, a water bottle, rain cover, walking shoes and any medicine you take. The full list is attached.",
  },
  ceremony: {
    name: "Certificate ceremony",
    subject: "Your Bronze certificate ceremony",
    body: "You have finished your Bronze Award. Well done.\n\nWe would like to hand you your certificate in person. The date and place are in the calendar invitation.",
  },
  empty: { name: "Empty message", subject: "", body: "" },
};

export const SENT_MESSAGES = [
  { subject: "Week 12 logs close on Monday", to: "Bronze at TARC", on: "23 December", opened: 171, people: 199 },
  { subject: "TARC ছাড়ার আগে যা যা জমা দিতে হবে", to: "Sangu group, by Farzana Haque", on: "24 December", opened: 19, people: 24 },
  { subject: "Leaders' meeting on 28 December", to: "Award Leaders", on: "22 December", opened: 15, people: 16 },
  { subject: "Consent forms for Mati-Ta", to: "Bronze going to Mati-Ta", on: "21 December", opened: 158, people: 163 },
  { subject: "How to get your service signed", to: "All participants", on: "12 December", opened: 396, people: 408 },
];
