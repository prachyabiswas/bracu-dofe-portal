import { addDays, weekday, type Weekday } from "@/lib/format";

/** The days on which nobody has to answer. */
export type DaysOff = { weekdays: Weekday[]; holidays: { on: string; name: string }[] };

export function isWorkingDay(day: string, daysOff: DaysOff): boolean {
  return !daysOff.weekdays.includes(weekday(day)) && !daysOff.holidays.some((holiday) => holiday.on === day);
}

/** The day on which this many working days have passed. The day it starts on does not count. */
export function afterWorkingDays(from: string, count: number, daysOff: DaysOff): string {
  let day = from;
  let left = count;
  while (left > 0) {
    day = addDays(day, 1);
    if (isWorkingDay(day, daysOff)) left -= 1;
  }
  return day;
}

/** How many working days have passed from one day to another. */
export function workingDaysBetween(from: string, to: string, daysOff: DaysOff): number {
  let count = 0;
  for (let day = addDays(from, 1); day <= to; day = addDays(day, 1)) {
    if (isWorkingDay(day, daysOff)) count += 1;
  }
  return count;
}
