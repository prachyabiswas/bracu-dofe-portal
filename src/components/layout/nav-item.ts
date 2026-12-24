/** A menu item. The page you are on is cut like a trail sign and comes first on a phone. */
export function navItemClass(isHere: boolean): string {
  const base = "inline-flex min-h-11 shrink-0 items-center gap-1.75 whitespace-nowrap";
  return isHere
    ? `${base} trail-sign bg-lamp pr-6 pl-3.5 font-bold text-lamp-dark phone:order-first`
    : `${base} rounded-md px-3 font-medium text-white hover:bg-dawn-line`;
}
