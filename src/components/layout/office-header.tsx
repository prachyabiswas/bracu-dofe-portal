import { Brand } from "./brand";
import { OfficeNav } from "./office-nav";
import { TODAY } from "@/data/programme";
import { DEFAULT_RULES, REQUESTS } from "@/data/requests";
import { stageOf } from "@/lib/requests";

export function OfficeHeader() {
  const waiting = REQUESTS.filter((request) => stageOf(request, TODAY, DEFAULT_RULES) === "office").length;
  return (
    <header className="bg-dawn text-white print:hidden">
      <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-2 py-3">
        <Brand />
        <OfficeNav requestsWaiting={waiting} />
      </div>
    </header>
  );
}
