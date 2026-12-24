/** What a participant does now, beside what they ask for. */
export function FromTo({ from, to, className = "" }: { from: string; to: string; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <div className="flex-[1_1_200px] rounded-lg border border-line px-4 py-3.5">
        <span className="text-note font-semibold text-muted">Now</span>
        <p className="text-base">{from}</p>
      </div>
      <div className="flex-[1_1_200px] rounded-lg border border-blue bg-blue-wash px-4 py-3.5">
        <span className="text-note font-semibold text-blue-ink">Asks for</span>
        <p className="text-base">{to}</p>
      </div>
    </div>
  );
}
