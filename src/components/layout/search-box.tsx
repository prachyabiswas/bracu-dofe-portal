"use client";

import Link from "next/link";
import { useState } from "react";
import { isSearching, search, type SearchEntry } from "@/lib/search";

export function SearchBox({ entries }: { entries: SearchEntry[] }) {
  const [query, setQuery] = useState("");
  const results = search(entries, query);
  const close = () => setQuery("");

  return (
    <div
      role="search"
      className="relative min-w-45 flex-[0_1_220px] phone:min-w-0 phone:flex-[1_1_150px]"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <label htmlFor="search" className="sr-only">
        Search people, requests and events
      </label>
      <input
        id="search"
        type="search"
        autoComplete="off"
        placeholder="Search anyone"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="block min-h-11 w-full rounded-md border border-dawn-line bg-dawn-field px-3.5 text-white placeholder:text-dawn-text"
      />
      {isSearching(query) && (
        <div className="absolute top-12.5 right-0 z-10 w-[min(330px,86vw)] overflow-hidden rounded-card border border-line bg-white text-ink">
          {results.map((result, i) => (
            <Link
              key={i}
              href={result.href}
              onClick={close}
              className="block border-b border-line-soft px-3.5 py-2.5 last:border-b-0 hover:bg-blue-wash"
            >
              <span className="block font-semibold">{result.title}</span>
              <span className="block text-note text-muted">{result.detail}</span>
            </Link>
          ))}
          {results.length === 0 && (
            <p role="status" className="p-3.5 text-muted">
              Nothing found. Try a name, a group or an event.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
