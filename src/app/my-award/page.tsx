import type { Metadata } from "next";
import { MeetingReply } from "@/components/award/meeting-reply";
import { MyRecord } from "@/components/award/my-record";
import { WeeklyLog } from "@/components/award/weekly-log";
import { Landscape } from "@/components/landscape/landscape";
import { placeAfterWeeks } from "@/components/landscape/trail";
import { Brand } from "@/components/layout/brand";
import { Footer } from "@/components/layout/footer";
import { PreviewStrip } from "@/components/layout/preview-strip";
import { Card } from "@/components/ui/card";
import { ReadyList } from "@/components/ui/marks";
import { BRONZE_WEEKS } from "@/components/ui/weeks";
import { ME } from "@/data/my-award";
import { TARC } from "@/data/programme";

export const metadata: Metadata = { title: "My award" };

export default function MyAwardPage() {
  return (
    <>
      <PreviewStrip role="participant" />
      <header className="bg-dawn text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
          <Brand />
          <p className="text-right text-sm leading-snug text-dawn-text">
            <strong className="block font-semibold text-white">{ME.name}</strong>
            {ME.group}
          </p>
        </div>
      </header>

      <main id="main">
        <section className="relative overflow-hidden border-t border-dawn-line bg-dawn text-white">
          <div className="absolute -bottom-px left-0 aspect-[1440/800] w-[max(100%,800px)]">
            <Landscape light="dawn" view="whole, keep TARC" signs you={placeAfterWeeks(ME.weeksChecked, TARC.lastWeek)} />
          </div>
          <div className="wrap relative pt-6.5 pb-[clamp(176px,25vw,390px)]">
            <h1 className="title-1">
              Week {ME.openWeek} is open, {ME.firstName}
            </h1>
            <p className="mt-2 max-w-[520px] text-lead">
              {ME.weeksChecked} of {BRONZE_WEEKS} weeks checked. You are on track for{" "}
              <span className="whitespace-nowrap">Camp Mati-Ta</span> in April.
            </p>
          </div>
        </section>

        <div className="wrap flex flex-wrap items-start gap-5.5 pt-6">
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-5.5">
            <WeeklyLog />
            <MyRecord />
          </div>
          <div className="flex min-w-0 flex-[1_1_330px] flex-col gap-5.5">
            <MeetingReply />
            <Messages />
            <Card title="Ready for Mati-Ta" className="phone:px-5">
              <p className="mt-1 text-muted">
                {ME.ready.filter((item) => item.done).length} of {ME.ready.length} done
              </p>
              <ReadyList items={ME.ready} className="mt-2" />
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Messages() {
  return (
    <Card title="Messages" className="phone:px-5">
      <ul className="mt-1.5">
        {ME.messages.map((message) => (
          <li key={message.subject} className="border-t border-line-soft py-3 last:pb-0">
            <strong className="block font-semibold">{message.subject}</strong>
            <span className="text-muted">{message.from}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
