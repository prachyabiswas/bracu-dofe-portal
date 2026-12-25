/** Sangu group at TARC, as its Award Leader sees it. */
export const SANGU = {
  name: "Sangu",
  leader: "Farzana Haque",
  next: { title: "Weekly check-in", when: "Wednesday 30 December, 5:00 PM", place: "TARC seminar room", coming: 19, cannot: 2 },
};

export type Participant = {
  name: string;
  skill: string;
  physical: string;
  service: string;
  /** One letter for each week: c is checked, h is handed in and waits for the leader, m is not handed in. */
  weeks: string;
};

export const SANGU_PEOPLE: Participant[] = [
  { name: "Farhana Akter", skill: "Photography", physical: "Gym", service: "Teaching Class 8", weeks: "ccccccccmmmm" },
  { name: "Samiul Hasan", skill: "Guitar", physical: "Football", service: "Campus events", weeks: "cccccccmmmmm" },
  { name: "Nusrat Jahan", skill: "Web development", physical: "Badminton", service: "Teaching Class 5", weeks: "cccccccccccc" },
  { name: "Tahmid Rahman", skill: "Public speaking", physical: "Cricket", service: "Tree planting", weeks: "cccccccccccc" },
  { name: "Ishrat Sultana", skill: "Painting", physical: "Badminton", service: "Reading with children", weeks: "ccccccccccch" },
  { name: "Rafiq Chowdhury", skill: "Graphic design", physical: "Running", service: "Library help", weeks: "cccccccccccc" },
  { name: "Anika Tabassum", skill: "Dance", physical: "Yoga", service: "Teaching Class 3", weeks: "cccccccccccc" },
  { name: "Mehrab Hossain", skill: "Tabla", physical: "Running", service: "Library help", weeks: "ccccccccccmh" },
  { name: "Sumaiya Islam", skill: "Embroidery", physical: "Brisk walking", service: "Health campaign", weeks: "cccccccccccc" },
  { name: "Arafat Kabir", skill: "Web development", physical: "Football", service: "Tree planting", weeks: "ccccccccccch" },
  { name: "Jannatul Ferdous", skill: "Baking", physical: "Volleyball", service: "Teaching Class 5", weeks: "cccccccccccc" },
  { name: "Shadman Haider", skill: "Chess", physical: "Swimming", service: "Campus events", weeks: "cccccccccccc" },
  { name: "Priyanka Saha", skill: "Singing", physical: "Yoga", service: "Teaching Class 3", weeks: "cccccccccccc" },
  { name: "Nafis Iqbal", skill: "Video editing", physical: "Cricket", service: "Clean-up team", weeks: "cccccccccccm" },
  { name: "Rubaiya Khan", skill: "Creative writing", physical: "Badminton", service: "Reading with children", weeks: "cccccccccccc" },
  { name: "Tanjim Ahmed", skill: "Robotics", physical: "Football", service: "Tree planting", weeks: "cccccccccccc" },
  { name: "Mithila Roy", skill: "Painting", physical: "Dance fitness", service: "Health campaign", weeks: "ccccccccmccc" },
  { name: "Adnan Karim", skill: "Photography", physical: "Gym", service: "Clean-up team", weeks: "cccccccccmcm" },
  { name: "Sabiha Noor", skill: "Gardening", physical: "Brisk walking", service: "Teaching Class 8", weeks: "cccccccccccc" },
  { name: "Omar Faruk", skill: "Public speaking", physical: "Running", service: "Library help", weeks: "cccccccccccc" },
  { name: "Tasfia Rahman", skill: "Graphic design", physical: "Table tennis", service: "Campus events", weeks: "cccccccccccm" },
  { name: "Imtiaz Mahmud", skill: "Guitar", physical: "Cricket", service: "Clean-up team", weeks: "cccccccccccc" },
  { name: "Puja Sarker", skill: "Singing", physical: "Volleyball", service: "Reading with children", weeks: "cccccccccccc" },
  { name: "Rakin Hasan", skill: "Chess", physical: "Table tennis", service: "Tree planting", weeks: "cccccmcccccc" },
];

/** Week 12 logs that are waiting for the leader. One log covers all three activities. */
export const SANGU_LOGS = [
  {
    name: "Ishrat Sultana",
    skill: "Finished the second watercolour of the pond.",
    physical: "Three games, about 40 minutes each.",
    service: "Two hours with a Class 3 reading group.",
    evidence: "2 photos, 1 signed sheet",
  },
  {
    name: "Arafat Kabir",
    skill: "Built the contact form for the club page.",
    physical: "Two practice matches.",
    service: "Planted 40 saplings with the Savar team.",
    evidence: "1 link, 2 photos, 1 signed sheet",
  },
  {
    name: "Mehrab Hossain",
    skill: "Learned two new rhythms.",
    physical: "5 km on three mornings.",
    service: "Sorted books at the community library.",
    evidence: "1 photo. The library has not signed yet.",
  },
];

/** Tasks the Head has set for every group. */
export const SANGU_TASKS = [
  { title: "Week 12 log", due: "Due 28 December", done: 19 },
  { title: "Consent form for Mati-Ta", due: "Due 7 January", done: 21 },
  { title: "SMART goals reviewed", due: "Done", done: 24 },
];
