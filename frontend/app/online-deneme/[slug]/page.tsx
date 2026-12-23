import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OnlineExam } from "../OnlineExam";

export const metadata: Metadata = { title: "Prova Sınavı", robots: { index: false } };

export default function PracticeExamPage({ params }: { params: { slug: string } }) {
  if (params.slug !== "prova") notFound();
  return <OnlineExam slug="prova" />;
}
