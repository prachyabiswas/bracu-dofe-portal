const quote = (value: string) => (/[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value);

/** The mark at the start tells Excel that the file is UTF-8, so that ৳ and Bangla names survive. */
export function toCsv(rows: string[][]): string {
  return `\uFEFF${rows.map((row) => row.map(quote).join(",")).join("\r\n")}`;
}
