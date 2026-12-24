import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RecordView } from "@/components/participant/record-view";
import { findRecord, RECORDS } from "@/data/records";
import { slug } from "@/lib/format";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return RECORDS.map((record) => ({ name: slug(record.name) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: findRecord((await params).name)?.name };
}

export default async function ParticipantPage({ params }: Props) {
  const record = findRecord((await params).name);
  if (!record) notFound();
  return <RecordView record={record} />;
}
