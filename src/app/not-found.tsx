import { Brand } from "@/components/layout/brand";
import { PreviewStrip } from "@/components/layout/preview-strip";
import { ButtonLink } from "@/components/ui/button";
import { Landscape } from "@/components/landscape/landscape";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-day text-day-ink">
      <PreviewStrip />
      <main id="main" className="relative flex-1 overflow-hidden">
        <div className="absolute inset-0">
          <Landscape light="day" view="summit" />
        </div>
        <div className="wrap relative py-5">
          <Brand onSky />
          <h1 className="mt-10 max-w-md font-head text-4xl leading-tight font-bold">This path is not on the map</h1>
          <p className="mt-3 max-w-md text-lead font-medium">The page may have moved, or the address may have a typing mistake.</p>
          <ButtonLink href="/" look="navy" size="large" className="mt-6">
            Back to the home page
          </ButtonLink>
        </div>
      </main>
    </div>
  );
}
