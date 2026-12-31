import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OnlineExam } from "../OnlineExam";
import { GRADE_EXAMS } from "../exams";

export const metadata: Metadata = { title: "Online Deneme", robots: { index: false } };

export default function ExamPage({ params }: { params: { slug: string } }) {
  const known = params.slug === "deneme-1" || GRADE_EXAMS.some((exam) => exam.slug === params.slug);
  if (!known && params.slug !== "prova" && !params.slug.startsWith("gercek-prova-")) notFound();
  return <OnlineExam slug={params.slug} />;
}
