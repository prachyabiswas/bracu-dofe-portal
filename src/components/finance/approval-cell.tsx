import { Button } from "@/components/ui/button";
import { SIGNED_IN } from "@/data/roles";
import { whyItWaits, type Review } from "@/lib/finance";
import { dayAndMonth } from "@/lib/format";

type Props = { review: Review; isAsked: boolean; onApprove: () => void; onAsk: () => void };

/** Who has said yes to an expense, whose yes is missing, and the buttons for the person who is looking. */
export function ApprovalCell({ review, isAsked, onApprove, onAsk }: Props) {
  if (review.state === "needs-receipt") {
    return (
      <Button look="plain" size="small" onClick={onAsk}>
        {isAsked ? "Receipt asked for" : "Ask for the receipt"}
      </Button>
    );
  }
  return (
    <>
      {review.approvals.map((yes) => (
        <span key={yes.by} className="block text-green-ink">
          {yes.by}, {dayAndMonth(yes.on)}
        </span>
      ))}
      {review.state !== "approved" && (
        <>
          <NextYes review={review} isAsked={isAsked} onApprove={onApprove} onAsk={onAsk} />
          <span className="mt-1.5 block text-sm text-muted empty:hidden">{whyItWaits(review)}</span>
        </>
      )}
    </>
  );
}

function NextYes({ review, isAsked, onApprove, onAsk }: Props) {
  if (review.state === "stuck") return <strong className="font-semibold text-late-ink">Nobody can approve this</strong>;
  if (!review.waitsFor.includes(SIGNED_IN)) {
    return <strong className="font-semibold text-lamp-ink">Waits for the {review.waitsFor.join(" and the ")}</strong>;
  }
  if (isAsked) return <span className="text-green-ink">Question sent</span>;
  return (
    <span className="flex flex-wrap gap-2">
      <Button size="small" onClick={onApprove}>
        Approve
      </Button>
      <Button look="plain" size="small" onClick={onAsk}>
        Query
      </Button>
    </span>
  );
}
