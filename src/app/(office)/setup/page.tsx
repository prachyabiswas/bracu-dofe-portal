import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/page-heading";
import { LevelSwitch } from "@/components/setup/level-switch";
import { Permissions } from "@/components/setup/permissions";
import { RequestRules } from "@/components/setup/request-rules";
import { SemesterWizard } from "@/components/setup/semester-wizard";

export const metadata: Metadata = { title: "Setup" };

export default function SetupPage() {
  return (
    <main id="main" className="wrap pt-8">
      <PageHeading title="Setup">Open a new semester in four steps, and decide who may do what.</PageHeading>
      <SemesterWizard />
      <Permissions />
      <div className="mt-7 flex flex-wrap items-stretch gap-6">
        <RequestRules />
        <LevelSwitch />
      </div>
    </main>
  );
}
