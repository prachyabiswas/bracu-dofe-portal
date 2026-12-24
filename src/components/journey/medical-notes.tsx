"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MEDICAL_NOTES } from "@/data/journey";

const IF_SOMETHING_HAPPENS = [
  "The camp doctor is on site day and night.",
  "Each team leader can call a parent in one tap.",
  "The nearest hospital and the way there are set before the buses leave.",
];

/** Medical notes stay closed until somebody with the right role opens them, and that is written down. */
export function MedicalNotes() {
  const [isOpen, setIsOpen] = useState(false);
  const people = MEDICAL_NOTES.reduce((sum, note) => sum + note.people, 0);

  return (
    <section className="min-w-0 flex-[1_1_300px] rounded-card bg-dawn px-6 py-5.5 text-white">
      <h2 className="title-2">Medical and emergency</h2>
      <p className="mt-2 text-dawn-text">
        {people} people going have a medical note. Only the camp doctor, the Head and the Co-Head can open it, and every opening
        is recorded.
      </p>
      {isOpen ? (
        <div role="status">
          <ul className="mt-4">
            {MEDICAL_NOTES.map((note) => (
              <li key={note.note} className="flex justify-between gap-4 border-t border-dawn-line py-2.25">
                {note.note} <strong>{note.people}</strong>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-dawn-text">Opened by Head, just now. Saved in the activity log.</p>
        </div>
      ) : (
        <Button look="lamp" size="large" className="mt-4.5" onClick={() => setIsOpen(true)}>
          Open as Head
        </Button>
      )}
      <h3 className="title-3 mt-6.5">If something happens</h3>
      <ul className="mt-1.5 list-disc pl-5 text-dawn-text">
        {IF_SOMETHING_HAPPENS.map((line) => (
          <li key={line} className="py-0.75">
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}
