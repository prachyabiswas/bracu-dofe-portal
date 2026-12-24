export type SearchEntry = { title: string; detail: string; href: string };

const SHORTEST_QUERY = 2;
const MOST_RESULTS = 6;

/** Finds entries that hold every word of the query, with matches in the title first. */
export function search(entries: SearchEntry[], query: string): SearchEntry[] {
  const text = query.trim().toLowerCase();
  if (text.length < SHORTEST_QUERY) return [];
  const words = text.split(/\s+/);
  const holds = (value: string) => words.every((word) => value.toLowerCase().includes(word));

  const byTitle = entries.filter((entry) => holds(entry.title));
  const byDetail = entries.filter((entry) => !byTitle.includes(entry) && holds(`${entry.title} ${entry.detail}`));
  return [...byTitle, ...byDetail].slice(0, MOST_RESULTS);
}

export const isSearching = (query: string) => query.trim().length >= SHORTEST_QUERY;
