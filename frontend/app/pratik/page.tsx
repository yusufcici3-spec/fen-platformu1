"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import PracticeSession from "@/components/questions/PracticeSession";

export default function PracticePage() {
  return (
    <Suspense fallback={<div>Yükleniyor...</div>}>
      <PracticeContent />
    </Suspense>
  );
}

function PracticeContent() {
  const params = useSearchParams();

  const topicId = params.get("topicId") ?? undefined;
  const unitId = params.get("unitId") ?? undefined;

  const classLevelParam = params.get("classLevel");
  const classLevel = classLevelParam
    ? Number(classLevelParam)
    : undefined;

  const title = params.get("title") ?? "Soru Çöz";
  const maxQuestionsParam = Number(params.get("count") ?? 0);
  const maxQuestions = Number.isFinite(maxQuestionsParam) && maxQuestionsParam > 0 ? Math.min(50, maxQuestionsParam) : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Pratik Modu"
        title={title}
        description="Soruları tek tek çöz, anında geri bildirim al."
      />

      <section className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
        <PracticeSession
          maxQuestions={maxQuestions}
          scope={{
            topicId,
            unitId,
            classLevel,
            title,
          }}
        />
      </section>
    </>
  );
}
