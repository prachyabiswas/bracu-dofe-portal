"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FormError, Input } from "@/components/ui/field";
import { Notice } from "@/components/ui/marks";
import { ME } from "@/data/my-award";
import { plural } from "@/lib/format";
import { weeksNotHandedIn } from "@/lib/progress";

/** One log a week covers all three activities. Every line needs something before it can go. */
export function WeeklyLog() {
  const [lines, setLines] = useState<Record<string, string>>(
    Object.fromEntries(ME.activities.map((activity) => [activity.id, activity.started])),
  );
  const [files, setFiles] = useState(1);
  const [error, setError] = useState("");
  const [isHandedIn, setIsHandedIn] = useState(false);
  const waiting = ME.weeksWaiting + (isHandedIn ? 1 : 0);

  function handIn() {
    const empty = ME.activities.filter((activity) => !lines[activity.id].trim()).length;
    if (empty === 1) return setError("One activity is still empty. Write a line, or say why you could not do it.");
    if (empty > 1) {
      return setError(`${empty} activities are still empty. Write a line for each, or say why you could not do them.`);
    }
    setError("");
    setIsHandedIn(true);
  }

  return (
    <Card title="This week's log" note={`Due ${ME.logDue}`} className="phone:px-5">
      <p className="mt-1 text-muted">
        Weeks 1 to {ME.openWeek}: {ME.weeksChecked} checked, {waiting} waiting for your leader,{" "}
        {weeksNotHandedIn(ME.weeksChecked, waiting, ME.openWeek)} not handed in.
      </p>
      {isHandedIn ? (
        <>
          <Notice className="mt-3.5">
            <strong className="font-bold">Handed in.</strong> {ME.leader} will check it, and week {ME.openWeek} turns green.
          </Notice>
          <Button look="plain" className="mt-3" onClick={() => setIsHandedIn(false)}>
            Change my log
          </Button>
        </>
      ) : (
        <div className="mt-3.5 flex flex-col gap-3.5">
          {ME.activities.map((activity) => (
            <Field key={activity.id} id={`log-${activity.id}`} label={`${activity.section}: ${activity.activity}`}>
              <Input
                id={`log-${activity.id}`}
                placeholder={activity.question}
                value={lines[activity.id]}
                onChange={(event) => {
                  setLines({ ...lines, [activity.id]: event.target.value });
                  setError("");
                }}
              />
            </Field>
          ))}
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2.5">
            <Button look="plain" onClick={() => setFiles(files + 1)}>
              Add a photo or signed sheet
            </Button>
            <span className="text-muted">{plural(files, "file")} added</span>
          </div>
          <FormError>{error}</FormError>
          <div>
            <Button size="large" onClick={handIn}>
              Hand in week {ME.openWeek}
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
