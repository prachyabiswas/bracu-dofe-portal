const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
export type Weekday = (typeof WEEKDAYS)[number];
const DAY = 86_400_000;

/** Dates are plain "2026-12-24" text, read as UTC so that no time zone can move them to another day. */
export function parseDate(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`);
}

export function addDays(iso: string, days: number): string {
  return new Date(parseDate(iso).getTime() + days * DAY).toISOString().slice(0, 10);
}

export function daysBetween(from: string, to: string): number {
  return Math.round((parseDate(to).getTime() - parseDate(from).getTime()) / DAY);
}

export function weekday(iso: string): Weekday {
  return WEEKDAYS[parseDate(iso).getUTCDay()];
}

export function month(iso: string): string {
  return MONTHS[parseDate(iso).getUTCMonth()];
}

/** "2026-12-28" becomes "28 December". */
export function dayAndMonth(iso: string): string {
  return `${parseDate(iso).getUTCDate()} ${month(iso)}`;
}

/** "2026-12-28" becomes "Monday 28 December". */
export function longDate(iso: string): string {
  return `${weekday(iso)} ${dayAndMonth(iso)}`;
}

/** "16:00" becomes "4:00 PM". */
export function clock(time: string): string {
  const [hours, minutes] = time.split(":");
  const hour = Number(hours);
  return `${((hour + 11) % 12) + 1}:${minutes} ${hour < 12 ? "AM" : "PM"}`;
}

/** 412000 becomes "৳4,12,000", with commas at lakh and crore. */
export function taka(amount: number): string {
  return `৳${Math.round(amount).toLocaleString("en-IN")}`;
}

/** plural(1, "log") is "1 log" and plural(3, "log") is "3 logs". */
export function plural(count: number, one: string, many = `${one}s`): string {
  return `${count} ${count === 1 ? one : many}`;
}

/** "Farhana Akter" becomes "farhana-akter", for addresses. */
export function slug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
