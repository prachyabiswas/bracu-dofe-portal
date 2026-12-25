/**
 * Excel runs a cell that starts with one of these signs as a formula, also in their wide form. A tab in front
 * makes it plain text: https://owasp.org/www-community/attacks/CSV_Injection
 * Excel in some languages starts a new cell after a semicolon, so the same goes for what follows one.
 */
const FORMULA = /(^|[;\t\r\n])(?=\s*[=+\-@＝＋－＠])/g;

function cell(text: string): string {
  const safe = text.replace(FORMULA, "$1\t");
  return /[",;\t\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}

/** The mark at the start tells Excel that the file is UTF-8, so that ৳ and Bangla names survive. */
export function toCsv(rows: string[][]): string {
  return `\uFEFF${rows.map((row) => row.map(cell).join(",")).join("\r\n")}`;
}
