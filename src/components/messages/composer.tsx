"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/choice";
import { Checkbox, Field, FormError, Input, Select, Textarea } from "@/components/ui/field";
import { Notice } from "@/components/ui/marks";
import { AUDIENCES, TEMPLATES, type TemplateId } from "@/data/messages";
import { reach, sizeOf } from "@/lib/audience";
import { plural } from "@/lib/format";
import { EmailPreview } from "./email-preview";

/** Writes one email to one or more lists, and shows it the way its reader will see it. */
export function Composer() {
  const [chosen, setChosen] = useState(new Set(["tarc", "leaders"]));
  const [who, setWho] = useState<"everyone" | "behind">("everyone");
  const [template, setTemplate] = useState<TemplateId>("log");
  const [subject, setSubject] = useState(TEMPLATES.log.subject);
  const [body, setBody] = useState(TEMPLATES.log.body);
  const [askToConfirm, setAskToConfirm] = useState(true);
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState(0);
  const [draftSaved, setDraftSaved] = useState(false);

  const onlyBehind = who === "behind";
  const people = reach(AUDIENCES, chosen, onlyBehind);

  function toggle(id: string) {
    const next = new Set(chosen);
    if (!next.delete(id)) next.add(id);
    setChosen(next);
    setError("");
  }

  function startFrom(id: TemplateId) {
    setTemplate(id);
    setSubject(TEMPLATES[id].subject);
    setBody(TEMPLATES[id].body);
    setDraftSaved(false);
  }

  function send() {
    if (people === 0) return setError("Choose at least one list first.");
    if (!subject.trim() || !body.trim()) return setError("Add a subject and a message first.");
    setError("");
    setSentTo(people);
  }

  function writeAnother() {
    setSentTo(0);
    startFrom("empty");
  }

  return (
    <div className="flex flex-wrap items-start gap-6">
      <section aria-label="New message" className="card min-w-0 flex-[999_1_600px] p-6 phone:p-4.5">
        {sentTo > 0 ? (
          <>
            <Notice className="py-5">
              <strong className="title-2 block">Sent to {plural(sentTo, "person", "people")}</strong>
              You will see below who has opened it, and can write again to those who have not.
            </Notice>
            <Button look="plain" className="mt-4" onClick={writeAnother}>
              Write another
            </Button>
          </>
        ) : (
          <>
            <fieldset>
              <legend className="title-3 text-[19px]">Who should get it?</legend>
              <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-2.5">
                {AUDIENCES.map((audience) => (
                  <label
                    key={audience.id}
                    className="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-line bg-white px-3.5 py-1.5 has-checked:border-blue has-checked:bg-blue-wash"
                  >
                    <input
                      type="checkbox"
                      className="size-5 accent-blue"
                      checked={chosen.has(audience.id)}
                      onChange={() => toggle(audience.id)}
                    />
                    <span className="flex-1">
                      <strong className="block font-semibold">{audience.name}</strong>
                      <span className="text-sm text-muted">{audience.detail}</span>
                    </span>
                    <span className="figure text-xl font-bold">{sizeOf(audience, onlyBehind)}</span>
                  </label>
                ))}
              </div>
              <Segmented
                className="mt-3.5"
                label="Everyone or only those behind"
                value={who}
                onChange={setWho}
                options={[
                  { value: "everyone", text: "Everyone" },
                  { value: "behind", text: "Only those behind" },
                ]}
              />
              {onlyBehind && (
                <p role="status" className="mt-3 text-muted">
                  Only people with two weeks or more that they have not handed in. Logs that wait for an Award Leader do not
                  count.
                </p>
              )}
            </fieldset>

            <div className="mt-5.5 flex flex-col gap-4 border-t border-line-soft pt-5">
              <Field id="template" label="Start from">
                <Select
                  id="template"
                  className="max-w-[360px]"
                  value={template}
                  onChange={(event) => startFrom(event.target.value as TemplateId)}
                >
                  {Object.entries(TEMPLATES).map(([id, item]) => (
                    <option key={id} value={id}>
                      {item.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field id="subject" label="Subject">
                <Input
                  id="subject"
                  value={subject}
                  onChange={(event) => {
                    setSubject(event.target.value);
                    setError("");
                  }}
                />
              </Field>
              <Field id="body" label="Message">
                <Textarea
                  id="body"
                  rows={6}
                  value={body}
                  onChange={(event) => {
                    setBody(event.target.value);
                    setError("");
                  }}
                />
              </Field>
              <Checkbox checked={askToConfirm} onChange={(event) => setAskToConfirm(event.target.checked)}>
                Ask everyone to confirm that they have read it
              </Checkbox>
              <FormError>{error}</FormError>
              <div className="flex flex-wrap gap-2.5">
                <Button size="large" onClick={send}>
                  Send to {plural(people, "person", "people")}
                </Button>
                <Button size="large" look="plain" onClick={() => setDraftSaved(true)}>
                  {draftSaved ? "Draft saved" : "Save as draft"}
                </Button>
              </div>
            </div>
          </>
        )}
      </section>
      <EmailPreview subject={subject} body={body} askToConfirm={askToConfirm} />
    </div>
  );
}
