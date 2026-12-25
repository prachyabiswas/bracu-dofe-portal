import Link from "next/link";
import { ROLES, type RoleId } from "@/data/roles";

/** Says on every page that this is a proposal, and lets a visitor see it with other eyes. */
export function PreviewStrip({ role }: { role?: RoleId }) {
  return (
    <aside
      aria-label="About this preview"
      className={`text-note print:hidden ${role ? "bg-dawn-dark text-dawn-text" : "bg-deep-dark text-deep-text"}`}
    >
      <a
        href="#main"
        className="absolute -top-20 left-4 z-20 rounded-md bg-white px-4 py-3 font-semibold text-blue-ink focus:top-3"
      >
        Skip to the content
      </a>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-5">
        <p className="py-1.5">
          Design preview. {role ? "Names, numbers and dates are samples." : "Not an official university website."}
        </p>
        <nav aria-label="See it as" className="flex flex-wrap items-center">
          <span aria-hidden className="phone:hidden">
            See it as
          </span>
          {ROLES.map(({ id, name, home }) => (
            <Link
              key={id}
              href={home}
              aria-current={id === role ? "true" : undefined}
              className={`inline-flex min-h-11 items-center px-2.5 font-semibold hover:underline phone:first-of-type:pl-0 ${id === role ? "text-lamp" : "text-white"}`}
            >
              {name}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
