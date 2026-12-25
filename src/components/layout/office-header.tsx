import { Brand } from "./brand";
import { OfficeNav } from "./office-nav";
import { SearchBox } from "./search-box";
import { REQUESTS_TODAY } from "@/data/requests";
import { SEARCH_INDEX } from "@/data/search-index";

export function OfficeHeader() {
  const waiting = REQUESTS_TODAY.filter(({ standing }) => standing.stage === "office").length;
  return (
    <header className="bg-dawn text-white print:hidden">
      <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-2 py-3">
        <Brand />
        <OfficeNav requestsWaiting={waiting} />
        <SearchBox entries={SEARCH_INDEX} />
      </div>
    </header>
  );
}
