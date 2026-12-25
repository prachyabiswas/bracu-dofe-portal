/** The two people who run the Award office. Both see everything. */
export const OFFICE = ["Head", "Co-Head"] as const;
export type OfficeRole = (typeof OFFICE)[number];

/** "Head" is "the Head" in a sentence. Every other name stays as it is. */
export function inSentence(name: string): string {
  return OFFICE.some((role) => role === name) ? `the ${name}` : name;
}
