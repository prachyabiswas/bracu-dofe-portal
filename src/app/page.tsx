import { Achievement } from "@/components/home/achievement";
import { Activities } from "@/components/home/activities";
import { Hero } from "@/components/home/hero";
import { PreviewStrip } from "@/components/layout/preview-strip";

export default function HomePage() {
  return (
    <>
      <PreviewStrip />
      <main id="main">
        <Hero />
        <Achievement />
        <Activities />
      </main>
    </>
  );
}
