import { Request, Response } from "express";
import { prisma } from "../config/db";
import { catchAsync } from "../utils/catchAsync";
import { sendSuccess } from "../utils/apiResponse";

type StaticAttemptRow = {
  quiz_title: string;
  question_key: string;
  is_correct: boolean;
  answered_at: Date;
};

/** Öğrencinin deneme, pratik ve konu içi sabit test cevaplarını birleştirir. */
export const getMyStats = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.id;

  // Konu sayfalarındaki sabit testler static_attempts tablosuna yazılır.
  // İlk kullanımda tablo yoksa oluştur; böylece yeni öğrencide de endpoint çalışır.
  await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "static_attempts" (
    "id" TEXT PRIMARY KEY,
    "user_id" TEXT NOT NULL REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    "quiz_title" TEXT NOT NULL,
    "question_key" TEXT NOT NULL,
    "question_text" TEXT NOT NULL,
    "selected_text" TEXT NOT NULL,
    "correct_text" TEXT NOT NULL,
    "is_correct" BOOLEAN NOT NULL,
    "answered_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`);
  await prisma.$executeRawUnsafe(
    `CREATE UNIQUE INDEX IF NOT EXISTS "static_attempts_user_id_question_key_key" ON "static_attempts"("user_id", "question_key")`
  );

  const [examAnswers, wrongQuestions, favoriteCount, staticAttempts] = await Promise.all([
    prisma.studentAnswer.findMany({
      where: { result: { userId } },
      include: { question: { include: { topic: { include: { unit: true } } } } },
    }),
    prisma.wrongQuestion.findMany({ where: { userId } }),
    prisma.favoriteQuestion.count({ where: { userId } }),
    prisma.$queryRaw<StaticAttemptRow[]>\`
      SELECT "quiz_title", "question_key", "is_correct", "answered_at"
      FROM "static_attempts" WHERE "user_id" = ${userId}
    \`,
  ]);

  const totalAnswered = examAnswers.length + staticAttempts.length;
  const correctCount =
    examAnswers.filter((a) => a.isCorrect === true).length +
    staticAttempts.filter((a) => a.is_correct).length;
  const wrongCount =
    examAnswers.filter((a) => a.isCorrect === false).length +
    staticAttempts.filter((a) => !a.is_correct).length;
  const blankCount = 0;
  const successPercent = totalAnswered > 0
    ? Math.round((correctCount / totalAnswered) * 1000) / 10
    : 0;

  const today = new Date();
  const dailyMap = new Map<string, number>();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    dailyMap.set(d.toISOString().slice(0, 10), 0);
  }
  const allDates = [
    ...examAnswers.map((a) => a.answeredAt),
    ...staticAttempts.map((a) => a.answered_at),
  ];
  allDates.forEach((date) => {
    const key = date.toISOString().slice(0, 10);
    if (dailyMap.has(key)) dailyMap.set(key, (dailyMap.get(key) ?? 0) + 1);
  });
  const dailyChart = Array.from(dailyMap.entries()).map(([date, count]) => ({ date, count }));

  const weeklyMap = new Map<string, number>();
  for (let i = 7; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i * 7);
    const weekKey = `${d.getFullYear()}-W${String(getWeekNumber(d)).padStart(2, "0")}`;
    weeklyMap.set(weekKey, 0);
  }
  allDates.forEach((date) => {
    const weekKey = `${date.getFullYear()}-W${String(getWeekNumber(date)).padStart(2, "0")}`;
    if (weeklyMap.has(weekKey)) weeklyMap.set(weekKey, (weeklyMap.get(weekKey) ?? 0) + 1);
  });
  const weeklyChart = Array.from(weeklyMap.entries()).map(([week, count]) => ({ week, count }));

  const topicStatsMap = new Map<string, { title: string; correct: number; total: number }>();
  examAnswers.forEach((a) => {
    const topic = a.question.topic;
    const entry = topicStatsMap.get(topic.id) ?? { title: topic.title, correct: 0, total: 0 };
    entry.total += 1;
    if (a.isCorrect) entry.correct += 1;
    topicStatsMap.set(topic.id, entry);
  });
  // Sabit konu testleri de konu performansına dahil edilir.
  staticAttempts.forEach((a) => {
    const key = `static:${a.quiz_title}`;
    const entry = topicStatsMap.get(key) ?? { title: a.quiz_title, correct: 0, total: 0 };
    entry.total += 1;
    if (a.is_correct) entry.correct += 1;
    topicStatsMap.set(key, entry);
  });

  const topicStats = Array.from(topicStatsMap.entries()).map(([topicId, s]) => ({
    topicId,
    title: s.title,
    successRate: s.total > 0 ? Math.round((s.correct / s.total) * 1000) / 10 : 0,
    total: s.total,
  }));
  const bestTopics = [...topicStats].sort((a, b) => b.successRate - a.successRate).slice(0, 5);
  const weakestTopics = [...topicStats].sort((a, b) => a.successRate - b.successRate).slice(0, 5);

  return sendSuccess(res, {
    totalAnswered,
    correctCount,
    wrongCount,
    blankCount,
    successPercent,
    favoriteCount,
    wrongQuestionCount: wrongQuestions.filter((w) => !w.resolved).length,
    dailyChart,
    weeklyChart,
    bestTopics,
    weakestTopics,
  }, "İstatistikler hesaplandı.");
});

function getWeekNumber(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}
