"use client";

import { useCallback, useEffect, useState } from "react";
import { RequireRole } from "@/components/auth/RequireRole";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { Assignment } from "@/types/analysis";

const NAV = [
  { href: "/ogrenci", label: "Genel Bakış", icon: "🏠" },
  { href: "/ogrenci/analiz", label: "Gelişim Analizim", icon: "📈" },
  { href: "/ogrenci/takvim", label: "Çalışma Takvimim", icon: "🗓️" },
  { href: "/ogrenci/calisma-programim", label: "Öğretmenimin Programı", icon: "📅" },
  { href: "/ogrenci/odevlerim", label: "Ödevlerim", icon: "📚" },
  { href: "/ogrenci/favorilerim", label: "Favorilerim", icon: "⭐" },
  { href: "/ogrenci/yanlislarim", label: "Yanlışlarım", icon: "📌" },
  { href: "/ogrenci/istatistiklerim", label: "İstatistiklerim", icon: "📊" },
];

function Content() {
  const { accessToken } = useAuth();
  const [items, setItems] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    if (!accessToken) return;
    try {
      const r = await apiFetch<Assignment[]>("/odevler/sinifim", { token: accessToken });
      setItems(r.data ?? []);
    } finally { setLoading(false); }
  }, [accessToken]);
  useEffect(() => { load(); }, [load]);
  async function complete(id: string) {
    if (!accessToken) return;
    await apiFetch(`/odevler/${id}/tamamla`, { method: "POST", token: accessToken, body: JSON.stringify({}) });
    setItems((old) => old.map((x) => x.id === id ? { ...x, isCompleted: true } : x));
  }
  const planned = items.filter((x) => x.startTime || x.testTarget !== undefined || x.questionTarget !== undefined);
  return (
    <DashboardShell title="Öğrenci Paneli" navItems={NAV}>
      <h1 className="font-display text-2xl font-bold">📅 Öğretmenimin Çalışma Programı</h1>
      <p className="mt-1 text-sm text-lab-inkMuted dark:text-lab-paper/60">Öğretmeninin sana gönderdiği çalışma görevleri ve hedeflerin.</p>
      {loading ? <p className="mt-6 text-sm">Programlar yükleniyor...</p> : planned.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-lab-paperLine p-8 text-center dark:border-white/10">
          <p className="text-3xl">🗓️</p><h2 className="mt-3 font-semibold">Henüz atanmış program yok</h2>
          <p className="mt-1 text-sm text-lab-inkMuted">Öğretmenin program gönderdiğinde burada görünecek.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {planned.map((item) => (
            <article key={item.id} className={`rounded-2xl border p-4 ${item.isCompleted ? "border-leaf/40 bg-leaf/5" : "border-lab-paperLine bg-white dark:border-white/10 dark:bg-lab-inkSoft"}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2"><h2 className="font-semibold">{item.title}</h2>{item.isCompleted && <span className="rounded-full bg-leaf/10 px-2 py-1 text-xs text-leaf">Tamamlandı</span>}</div>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-lab-inkMuted dark:text-lab-paper/60">{item.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-beaker/10 px-3 py-1.5">📆 {new Date(item.dueDate).toLocaleDateString("tr-TR")}</span>
                    {item.startTime && <span className="rounded-full bg-beaker/10 px-3 py-1.5">🕒 {item.startTime}{item.endTime ? ` – ${item.endTime}` : ""}</span>}
                    {item.testTarget != null && <span className="rounded-full bg-beaker/10 px-3 py-1.5">📝 {item.testTarget} test</span>}
                    {item.questionTarget != null && <span className="rounded-full bg-beaker/10 px-3 py-1.5">❓ {item.questionTarget} soru</span>}
                  </div>
                </div>
                {!item.isCompleted && <button onClick={() => complete(item.id)} className="rounded-full bg-beaker px-4 py-2 text-xs font-semibold text-white hover:bg-beaker-dark">Tamamladım</button>}
              </div>
            </article>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
export default function StudentStudyPlannerPage() {
  return <RequireRole roles={["STUDENT"]}><Content /></RequireRole>;
}
