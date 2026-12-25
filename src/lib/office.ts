/** The two people who run the Award office. Both see everything. */
export const OFFICE = ["Head", "Co-Head"] as const;
export type OfficeRole = (typeof OFFICE)[number];
