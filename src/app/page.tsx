import { Achievement } from "@/components/home/achievement";
import { Activities } from "@/components/home/activities";
import { BronzeRoute } from "@/components/home/bronze-route";
import { Closing } from "@/components/home/closing";
import { Hero } from "@/components/home/hero";
import { Levels } from "@/components/home/levels";
import { Notices } from "@/components/home/notices";
import { PreviewStrip } from "@/components/layout/preview-strip";

export default function HomePage() {
  return (
    <>
      <PreviewStrip />
      <main id="main">
        <Hero />
        <Achievement />
        <Activities />
        <BronzeRoute />
        <Levels />
        <Notices />
      </main>
      <Closing />
    </>
  );
}
