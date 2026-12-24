import { Footer } from "@/components/layout/footer";
import { OfficeHeader } from "@/components/layout/office-header";
import { PreviewStrip } from "@/components/layout/preview-strip";

/** Everything the Head and the Co-Head use. */
export default function OfficeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PreviewStrip role="office" />
      <OfficeHeader />
      {children}
      <Footer />
    </>
  );
}
