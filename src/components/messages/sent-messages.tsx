"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/marks";
import { Table } from "@/components/ui/table";
import { SENT_MESSAGES } from "@/data/messages";

export function SentMessages() {
  const [sentAgain, setSentAgain] = useState<string[]>([]);

  return (
    <Card title="Sent this month" className="mt-7">
      <Table
        className="mt-2"
        minWidth={860}
        columns={[
          { label: "Message", width: "32%" },
          { label: "To", width: "20%" },
          { label: "Sent", width: "12%" },
          { label: "Opened", width: "18%" },
          { label: "Not opened yet", width: "18%" },
        ]}
        rows={SENT_MESSAGES.map((message) => {
          const left = message.people - message.opened;
          return {
            id: message.subject,
            cells: [
              message.subject,
              message.to,
              message.on,
              <span key="opened" className="block max-w-[170px]">
                {message.opened} of {message.people}
                <ProgressBar value={message.opened} max={message.people} className="mt-1 h-1.5" />
              </span>,
              sentAgain.includes(message.subject) ? (
                <span key="again" role="status" className="font-semibold text-green-ink">
                  Sent again to {left}
                </span>
              ) : (
                <Button
                  key="again"
                  look="plain"
                  size="small"
                  onClick={() => setSentAgain([...sentAgain, message.subject])}
                >
                  Send again to {left}
                </Button>
              ),
            ],
          };
        })}
      />
    </Card>
  );
}
