import type { ReactNode } from "react";

type Column = { label: string; width?: string; align?: "right"; hideLabel?: boolean };

type Props = {
  columns: Column[];
  /** The first cell of a row is its name. */
  rows: { id: string; cells: ReactNode[] }[];
  /** On a wide screen the table keeps this width and scrolls if it has to. */
  minWidth?: number;
  className?: string;
};

const CELL = "border-b border-line-soft px-3 py-3 text-left align-middle group-last/row:border-b-0";
const STACKED_CELL =
  "phone:grid phone:grid-cols-[114px_minmax(0,1fr)] phone:gap-x-2.5 phone:border-b-0 phone:px-0 phone:py-0.5 phone:text-left " +
  "phone:before:text-muted phone:before:content-[attr(data-label)]";

/** A table on a wide screen. On a phone each row becomes a small block with its labels on the left. */
export function Table({ columns, rows, minWidth = 0, className = "" }: Props) {
  const align = (i: number) => (columns[i].align === "right" ? "text-right" : "");
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table
        className="w-full min-w-(--min-width) border-separate border-spacing-0 phone:block phone:min-w-0"
        style={{ "--min-width": `${minWidth}px` } as React.CSSProperties}
      >
        <thead className="phone:sr-only">
          <tr>
            {columns.map((column, i) => (
              <th
                key={column.label}
                scope="col"
                style={{ width: column.width }}
                className={`border-b border-line px-3 py-2.5 text-left align-bottom text-note font-semibold text-muted first:pl-0 ${align(i)}`}
              >
                {column.hideLabel ? <span className="sr-only">{column.label}</span> : column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="phone:block">
          {rows.map((row) => (
            <tr
              key={row.id}
              className="group/row phone:block phone:border-b phone:border-line-soft phone:py-3 phone:last:border-b-0"
            >
              {row.cells.map((cell, i) =>
                i === 0 ? (
                  <th
                    key={i}
                    scope="row"
                    className={`${CELL} pl-0 font-semibold phone:block phone:border-b-0 phone:px-0 phone:py-0.5`}
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={i}
                    data-label={columns[i].label}
                    className={`${CELL} ${cell === "" ? "phone:hidden" : STACKED_CELL} ${align(i)}`}
                  >
                    <div>{cell}</div>
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
