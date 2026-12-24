type Props<T extends string> = {
  label: string;
  options: { value: T; text: string }[];
  /** Nothing is pressed until there is a value. */
  value: T | undefined;
  onChange: (value: T) => void;
  className?: string;
};

/** Two or three buttons in one frame, for switching the whole view. */
export function Segmented<T extends string>({ label, options, value, onChange, className = "" }: Props<T>) {
  return (
    <div role="group" aria-label={label} className={`inline-flex overflow-hidden rounded-md border border-edge ${className}`}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="min-h-11 border-l border-edge bg-white px-4.5 font-semibold text-blue-ink first:border-l-0 hover:bg-blue-wash aria-pressed:bg-blue aria-pressed:text-white"
        >
          {option.text}
        </button>
      ))}
    </div>
  );
}

/** Round buttons that narrow down a list. */
export function Filters<T extends string>({ label, options, value, onChange, className = "" }: Props<T>) {
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="min-h-11 rounded-full border border-edge bg-white px-4 text-sm font-semibold text-blue-ink hover:bg-blue-wash aria-pressed:border-blue aria-pressed:bg-blue aria-pressed:text-white"
        >
          {option.text}
        </button>
      ))}
    </div>
  );
}
