"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RequireRole } from "@/components/auth/RequireRole";
import { Card } from "@/components/ui/Card";
import { TrendChart } from "@/components/analysis/TrendChart";
import { DevelopmentScoreGauge } from "@/components/analysis/DevelopmentScoreGauge";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { AnalysisReport, TeacherNote, TopicRate } from "@/types/analysis";

interface ChildReportResponse {
  child: { id: string; firstName: string; lastName: string; classLevel: number | null; points: number; currentStreak: number };
  report: AnalysisReport;
  examResults: { id: string; successPercent: number; finishedAt: string | null; exam: { title: string; type: string } }[];
  teacherNotes: TeacherNote[];
  todayPlan: { id: string; title: string; description: string | null; estimatedMinutes: number; isCompleted: boolean; completedAt: string | null; topic: { title: string } | null }[];
  topicProgress: { id: string; completion: number; score: number; lastActivity: string; topic: { title: string; unit: { title: string } } }[];
  recentStudyLogs: { id: string; date: string; minutes: number; source: string }[];
}

export default function ChildReportPage({ params }: { params: { childId: string } }) {
  return (
    <RequireRole roles={["PARENT"]}>
      <ChildReportContent childId={params.childId} />
    </RequireRole>
  );
}

function ChildReportContent({ childId }: { childId: string }) {
  const { accessToken } = useAuth();
  const [data, setData] = useState<ChildReportResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!accessToken) return;
    apiFetch<ChildReportResponse>(`/veli/cocuk/${childId}/rapor`, { token: accessToken })
      .then((res) => setData(res.data ?? null))
      .catch((err) => setError(err instanceof Error ? err.message : "Rapor yüklenemedi."));
  }, [accessToken, childId]);

  if (error) return <p className="p-10 text-center text-sm text-reaction-dark">{error}</p>;
  if (!data) return <p className="p-10 text-center text-sm text-lab-inkMuted">Yükleniyor...</p>;

  const { child, report, examResults, teacherNotes, todayPlan, topicProgress, recentStudyLogs } = data;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/veli" className="text-sm font-semibold text-beaker hover:underline">
        ← Çocuklarıma Dön
      </Link>
      <h1 className="mt-2 font-display text-2xl font-bold">
        {child.firstName} {child.lastName}
      </h1>
      <p className="text-sm text-lab-inkMuted dark:text-lab-paper/60">
        {child.classLevel ?? "Sınıf bilgisi yok"}. Sınıf · ⭐ {child.points} puan · 🔥 {child.currentStreak} gün seri
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[auto_1fr] lg:items-center">
        <Card className="flex justify-center">
          <DevelopmentScoreGauge score={report.developmentScore} />
        </Card>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Card>
            <p className="text-xs font-mono text-lab-inkMuted dark:text-lab-paper/50">BAŞARI ORANI</p>
            <p className="mt-1 font-display text-2xl font-bold">%{report.successPercent}</p>
          </Card>
          <Card>
            <p className="text-xs font-mono text-lab-inkMuted dark:text-lab-paper/50">ÇALIŞMA SÜRESİ</p>
            <p className="mt-1 font-display text-2xl font-bold">{report.totalStudyMinutes} dk</p>
          </Card>
          <Card>
            <p className="text-xs font-mono text-lab-inkMuted dark:text-lab-paper/50">TAMAMLANAN KONU</p>
            <p className="mt-1 font-display text-2xl font-bold">{report.completedTopicsCount}</p>
          </Card>
          <Card>
            <p className="text-xs font-mono text-lab-inkMuted dark:text-lab-paper/50">DENEME ORT.</p>
            <p className="mt-1 font-display text-2xl font-bold">%{report.examPerformance.averageSuccess}</p>
          </Card>
        </div>
      </div>

      <Card className="mt-6">
        <h2 className="font-display text-sm font-semibold">🗓️ Bugünkü Çalışma Programı</h2>
        {todayPlan.length === 0 ? (
          <p className="mt-2 text-sm text-lab-inkMuted">Bugün için kayıtlı çalışma programı bulunmuyor.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {todayPlan.map((item) => (
              <li key={item.id} className="flex items-start justify-between gap-3 rounded-lg border border-lab-paperLine p-3 text-sm dark:border-white/10">
                <div>
                  <p className="font-medium">{item.title}</p>
                  {item.topic?.title && <p className="text-xs text-lab-inkMuted">{item.topic.title}</p>}
                  {item.description && <p className="mt-1 text-xs text-lab-inkMuted">{item.description}</p>}
                  <p className="mt-1 text-xs text-lab-inkMuted">Tahmini {item.estimatedMinutes} dakika</p>
                </div>
                <span className={item.isCompleted ? "shrink-0 text-xs font-semibold text-beaker" : "shrink-0 text-xs text-lab-inkMuted"}>
                  {item.isCompleted ? "✓ Tamamlandı" : "Bekliyor"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-sm font-semibold">📚 Konu İlerlemeleri</h2>
          {topicProgress.length === 0 ? (
            <p className="mt-2 text-sm text-lab-inkMuted">Henüz konu ilerlemesi kaydedilmedi.</p>
          ) : (
            <ul className="mt-3 space-y-3">
              {topicProgress.map((item) => (
                <li key={item.id} className="text-sm">
                  <div className="flex justify-between gap-2">
                    <span>{item.topic.title}</span>
                    <span className="font-mono text-xs">%{item.completion}</span>
                  </div>
                  <p className="text-xs text-lab-inkMuted">{item.topic.unit.title}</p>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-lab-paperLine dark:bg-white/10">
                    <div className="h-full rounded-full bg-beaker" style={{ width: `${Math.max(0, Math.min(100, item.completion))}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <h2 className="font-display text-sm font-semibold">⏱️ Son 7 Günün Çalışma Kayıtları</h2>
          {recentStudyLogs.length === 0 ? (
            <p className="mt-2 text-sm text-lab-inkMuted">Henüz çalışma süresi kaydı yok.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {recentStudyLogs.map((log) => (
                <li key={log.id} className="flex items-center justify-between gap-2 text-sm">
                  <span>{new Date(log.date).toLocaleDateString("tr-TR")} · {studySourceLabel(log.source)}</span>
                  <span className="font-mono">{log.minutes} dk</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card className="mt-6">
        <h2 className="font-display text-sm font-semibold">Haftalık Soru Çözme Grafiği</h2>
        <TrendChart data={report.weeklyChart} dataKeyLabel="Çözülen Soru" />
      </Card>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-sm font-semibold">💪 Güçlü Olduğu Konular</h2>
          <TopicRateList topics={report.strongestTopics} emptyText="Konu bazlı sonuç için henüz yeterli soru çözülmedi." tone="good" />
        </Card>
        <Card>
          <h2 className="font-display text-sm font-semibold">🎯 Geliştirmesi Gereken Konular</h2>
          <TopicRateList topics={report.weakestTopics} emptyText="Konu bazlı sonuç için henüz yeterli soru çözülmedi." tone="weak" />
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-sm font-semibold">📝 Son Deneme Sonuçları</h2>
          {examResults.length === 0 ? (
            <p className="mt-2 text-sm text-lab-inkMuted">Henüz deneme sonucu yok.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {examResults.map((r) => (
                <li key={r.id} className="flex items-center justify-between text-sm">
                  <span>{r.exam.title}</span>
                  <span className="font-mono">%{r.successPercent}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <h2 className="font-display text-sm font-semibold">👩‍🏫 Öğretmen Notları</h2>
          {teacherNotes.length === 0 ? (
            <p className="mt-2 text-sm text-lab-inkMuted">Henüz öğretmen notu yok.</p>
          ) : (
            <ul className="mt-3 space-y-3">
              {teacherNotes.map((n) => (
                <li key={n.id} className="rounded-lg border border-lab-paperLine p-3 text-sm dark:border-white/10">
                  <p>{n.note}</p>
                  <p className="mt-1 text-xs text-lab-inkMuted dark:text-lab-paper/50">
                    {n.teacher?.firstName} {n.teacher?.lastName} ·{" "}
                    {new Date(n.createdAt).toLocaleDateString("tr-TR")}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

function studySourceLabel(source: string) {
  const labels: Record<string, string> = {
    question: "Soru çözümü",
    exam: "Deneme",
    game: "Eğitsel oyun",
    experiment: "Deney",
    topic: "Konu çalışması",
  };
  return labels[source] ?? "Çalışma";
}

function TopicRateList({ topics, emptyText, tone }: { topics: TopicRate[]; emptyText: string; tone: "good" | "weak" }) {
  if (!topics || topics.length === 0) {
    return <p className="mt-2 text-sm text-lab-inkMuted">{emptyText}</p>;
  }
  const barColor = tone === "good" ? "bg-beaker" : "bg-reaction";
  return (
    <ul className="mt-3 space-y-3">
      {topics.map((t) => (
        <li key={t.topicId} className="text-sm">
          <div className="flex items-center justify-between gap-2">
            <span>{t.title}</span>
            <span className="font-mono text-xs">%{Math.round(t.successRate)}</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-lab-paperLine dark:bg-white/10">
            <div className={`h-full rounded-full ${barColor}`} style={{ width: `${Math.min(100, Math.max(0, t.successRate))}%` }} />
          </div>
          <p className="mt-0.5 text-xs text-lab-inkMuted dark:text-lab-paper/50">{t.total} soru</p>
        </li>
      ))}
    </ul>
  );
}
