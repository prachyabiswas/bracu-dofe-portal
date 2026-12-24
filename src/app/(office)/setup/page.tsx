import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/page-heading";
import { SemesterWizard } from "@/components/setup/semester-wizard";

export const metadata: Metadata = { title: "Setup" };

export default function SetupPage() {
  return (
    <main id="main" className="wrap pt-8">
      <PageHeading title="Setup">Open a new semester in four steps, and decide who may do what.</PageHeading>
      <SemesterWizard />
    </main>
  );
}
