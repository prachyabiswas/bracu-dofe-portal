"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FormError, Input, Select, Textarea } from "@/components/ui/field";
import { Notice } from "@/components/ui/marks";
import { ME } from "@/data/my-award";
import { TODAY } from "@/data/programme";
import { REQUEST_RULES } from "@/data/settings";
import { longDate } from "@/lib/format";
import { afterWorkingDays } from "@/lib/working-days";

const GOES_UP = afterWorkingDays(TODAY, REQUEST_RULES.leaderDays, REQUEST_RULES.daysOff);
const EMPTY = { section: ME.activities[1].section, instead: "", why: "" };

/** Asks the Award Leader for a different activity. The current one goes on until there is an answer. */
export function ChangeRequest() {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const [sent, setSent] = useState<typeof EMPTY>();

  function change(field: keyof typeof form, value: string) {
    setForm({ ...form, [field]: value });
    setError("");
  }

  function send() {
    if (!form.instead.trim()) return setError("Say what you would like to do instead.");
    if (!form.why.trim()) return setError("Tell your Award Leader what has changed.");
    setSent(form);
    setForm(EMPTY);
    setIsOpen(false);
  }

  return (
    <div className="border-t border-line-soft pt-4">
      <Button look="plain" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "Close" : "Ask to change an activity"}
      </Button>
      {isOpen && (
        <div className="mt-4 flex flex-col gap-3.5">
          <Field id="change-section" label="Which activity?">
            <Select id="change-section" value={form.section} onChange={(event) => change("section", event.target.value)}>
              {ME.activities.map((activity) => (
                <option key={activity.id} value={activity.section}>
                  {activity.section}: {activity.activity}
                </option>
              ))}
            </Select>
          </Field>
          <Field id="change-instead" label="What would you like to do instead?">
            <Input
              id="change-instead"
              placeholder="For example, brisk walking, five times a week"
              value={form.instead}
              onChange={(event) => change("instead", event.target.value)}
            />
          </Field>
          <Field id="change-why" label="Why?">
            <Textarea
              id="change-why"
              rows={3}
              placeholder="Tell your Award Leader what has changed"
              value={form.why}
              onChange={(event) => change("why", event.target.value)}
            />
          </Field>
          <FormError>{error}</FormError>
          <div>
            <Button onClick={send}>Send to my Award Leader</Button>
          </div>
        </div>
      )}
      {sent && (
        <Notice tone="wait" className="mt-3.5">
          <strong className="block font-bold">
            {sent.section}: {sent.instead}
          </strong>
          With {ME.leader}. Without an answer it goes up to the Award office on {longDate(GOES_UP)}. Keep going with your
          current activity until then.
        </Notice>
      )}
    </div>
  );
}
