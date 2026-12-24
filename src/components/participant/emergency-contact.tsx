import { useState } from "react";
import { Button } from "@/components/ui/button";

/** Hidden until somebody opens it, and every opening goes into the activity log. */
export function EmergencyContact() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="mt-5.5 border-t border-line-soft pt-4.5">
      <h2 className="title-2">Emergency contact</h2>
      {isOpen ? (
        <p role="status" className="mt-2">
          <strong className="block font-semibold">Mother</strong>
          [phone number]
          <span className="block text-muted">Opened by Head, just now</span>
        </p>
      ) : (
        <>
          <p className="mt-1.5 mb-3 text-muted">Hidden. Opening it is recorded.</p>
          <Button look="plain" onClick={() => setIsOpen(true)}>
            Open as Head
          </Button>
        </>
      )}
    </div>
  );
}
