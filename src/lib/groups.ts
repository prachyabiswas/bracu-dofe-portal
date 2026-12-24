/**
 * Share a number of students between the fewest groups that keep to the largest size.
 * No two groups differ by more than one person.
 */
export function splitIntoGroups(students: number, largest: number): number[] {
  const groups = Math.ceil(students / largest);
  const smallest = Math.floor(students / groups);
  const withOneMore = students % groups;
  return Array.from({ length: groups }, (_, i) => smallest + (i < withOneMore ? 1 : 0));
}
