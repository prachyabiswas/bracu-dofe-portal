"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CountBadge } from "@/components/ui/marks";
import { navItemClass } from "./nav-item";

const PAGES = [
  { href: "/overview", name: "Overview" },
  { href: "/requests", name: "Requests" },
  { href: "/messages", name: "Messages" },
  { href: "/meetings", name: "Meetings" },
  { href: "/journey", name: "Journey" },
  { href: "/finance", name: "Finance" },
  { href: "/reports", name: "Reports" },
  { href: "/setup", name: "Setup" },
];

export function OfficeNav({ requestsWaiting }: { requestsWaiting: number }) {
  const path = usePathname();
  // A participant's record is reached from the overview and belongs to it.
  const here = path.startsWith("/participants") ? "/overview" : path;

  return (
    <nav
      aria-label="Main"
      className="no-scrollbar flex min-w-0 flex-[1_1_640px] items-center gap-0.5 overflow-x-auto phone:order-3"
    >
      {PAGES.map(({ href, name }) => {
        const isHere = here === href || here.startsWith(`${href}/`);
        return (
          <Link key={href} href={href} aria-current={isHere ? "page" : undefined} className={navItemClass(isHere)}>
            {name}
            {href === "/requests" && !isHere && requestsWaiting > 0 && <CountBadge>{requestsWaiting}</CountBadge>}
          </Link>
        );
      })}
    </nav>
  );
}
