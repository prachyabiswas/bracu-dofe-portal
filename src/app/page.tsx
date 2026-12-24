import { Achievement } from "@/components/home/achievement";
import { Activities } from "@/components/home/activities";
import { BronzeRoute } from "@/components/home/bronze-route";
import { Hero } from "@/components/home/hero";
import { Levels } from "@/components/home/levels";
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
      </main>
    </>
  );
}
