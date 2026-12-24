import type { Metadata } from "next";
import { GroupWorkspace } from "@/components/group/group-workspace";
import { Footer } from "@/components/layout/footer";
import { PreviewStrip } from "@/components/layout/preview-strip";

export const metadata: Metadata = { title: "My group" };

export default function MyGroupPage() {
  return (
    <>
      <PreviewStrip role="leader" />
      <GroupWorkspace />
      <Footer />
    </>
  );
}
