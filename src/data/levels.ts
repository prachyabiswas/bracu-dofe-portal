/** Level rules of the International Award Foundation, and what BRAC University does with them. */
export const LEVELS = [
  {
    name: "Bronze",
    fromAge: 14,
    time: "6 months",
    timeAfterLast: "6 months",
    journey: "2 days, 1 night",
    here: "Starts in the residential semester at TARC",
    open: true,
    dot: "bg-bronze",
  },
  {
    name: "Silver",
    fromAge: 15,
    time: "12 months, or 6 with a Bronze Award",
    timeAfterLast: "6 months after Bronze",
    journey: "3 days, 2 nights",
    here: "Open now, with the Online Record Book",
    open: true,
    dot: "bg-silver",
  },
  {
    name: "Gold",
    fromAge: 16,
    time: "18 months, or 12 with a Silver Award",
    timeAfterLast: "12 months after Silver",
    journey: "4 days, 3 nights",
    here: "To be announced by the Award office",
    open: false,
    dot: "bg-gold",
  },
];

/** The five places on the way to Bronze, in the order of the posts in the landscape. */
export const BRONZE_ROUTE = [
  { place: "TARC, Savar", text: "You join a group of 20 to 30 with its own Award Leader, and choose your three activities." },
  { place: "Back on campus", text: "The residential semester ends, your activities go on. You log each week online." },
  { place: "Leader review", text: "Your Award Leader checks that all three sections are complete." },
  { place: "Camp Mati-Ta", text: "The Adventurous Journey at Bhatiary, Chattogram: trekking, rock climbing and a zip line." },
  { place: "Bronze Award", text: "Your certificate, and the way on to Silver." },
];

export const SECTIONS = [
  {
    name: "Skills",
    text: "Get better at something you care about.",
    ideas: ["Painting, photography", "Music, dance", "Graphic design, web development", "Gardening, mushroom growing"],
  },
  {
    name: "Physical Recreation",
    text: "Move regularly, at your own level.",
    ideas: ["Outdoor sports", "Indoor sports", "Running, cycling", "Gym, brisk walking"],
  },
  {
    name: "Voluntary Service",
    text: "Give your time to people who need it.",
    ideas: ["Community work near TARC", "Teaching children", "Clean-ups, tree planting", "Helping at campus events"],
  },
];
