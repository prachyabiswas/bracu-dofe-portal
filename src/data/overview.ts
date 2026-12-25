/** Five of the participants with the most weeks not handed in, and the reason if there is one. */
export const TO_CHECK_ON = [
  { name: "Rakib Uddin", group: "Teesta", notHandedIn: 8, known: "No log since 4 November" },
  { name: "Lamia Chowdhury", group: "Karnaphuli", notHandedIn: 7, known: "Ill in November, asked for a pause" },
  { name: "Sadia Afrin", group: "Jamuna", notHandedIn: 6, known: "Two logs sent back for evidence" },
  { name: "Zubair Khan", group: "Halda", notHandedIn: 6, known: "No service activity chosen yet" },
  { name: "Farhana Akter", group: "Sangu", notHandedIn: 4, known: "Asked to change her activity" },
];

export const JUST_NOW = [
  { at: "10:42 AM", who: "Farzana Haque", did: "checked week 12 for 14 participants", about: "Sangu" },
  { at: "10:15 AM", who: "Samiul Hasan", did: "asked to change his skill from guitar to Python", about: "Sangu" },
  { at: "9:50 AM", who: "Camp doctor", did: "cleared 6 medical forms for the journey", about: "Camp Mati-Ta" },
  { at: "9:31 AM", who: "Tasnim Ahmed", did: "approved a change of skill for Ishrat Jahan", about: "Padma" },
  { at: "Yesterday", who: "Head", did: "approved the bus advance, ৳1,20,000", about: "Finance" },
  { at: "Yesterday", who: "Nadia Islam", did: "sent back a log and asked for a photo", about: "Jamuna" },
];

export const COMING_UP: { on: string; title: string; detail: string; href?: string }[] = [
  { on: "28 Dec", title: "Award Leaders' weekly meeting", detail: "4:00 PM, 18 people invited", href: "/meetings" },
  { on: "31 Dec", title: "TARC semester ends", detail: "199 participants move to campus" },
  { on: "12 Jan", title: "Mati-Ta safety briefing", detail: "148 participants and 17 staff", href: "/meetings" },
  { on: "21 Jan", title: "Adventurous Journey", detail: "Three days at Camp Mati-Ta", href: "/journey" },
];
