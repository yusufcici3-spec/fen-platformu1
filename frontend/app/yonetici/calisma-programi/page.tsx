"use client";

import { useEffect, useState } from "react";
import { CurriculumShell } from "@/components/admin/CurriculumShell";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";

type Student = { id: string; firstName: string; lastName: string; email: string };

export default function StudyPlannerTeacherPage() {
  const { accessToken } = useAuth();
  const [classLevel, setClassLevel] = useState(8);
  const [students, setStudents] = useState<Student[]>([]);
  const [targetUserId, setTargetUserId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [startTime, setStartTime] = useState("17:00");
  const [endTime, setEndTime] = useState("18:00");
  const [testTarget, setTestTarget] = useState("2");
  const [questionTarget, setQuestionTarget] = useState("40");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!accessToken) return;
    apiFetch<Student[]>(`/kullanicilar/ogrenciler?classLevel=${classLevel}`, { token: accessToken })
      .then((r) => setStudents(r.data ?? []));
  }, [accessToken, classLevel]);

  async function sendProgram() {
    if (!accessToken || title.trim().length < 3) {
      setMessage("Program başlığı en az 3 karakter olmalı.");
      return;
    }
    setSaving(true);
    setMessage("");
    try {
      await apiFetch("/odevler", {
        method: "POST",
        token: accessToken,
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim() || undefined,
          classLevel,
          dueDate: new Date(`${date}T12:00:00`).toISOString(),
          startTime,
          endTime,
          testTarget: Number(testTarget),
          questionTarget: Number(questionTarget),
          ...(targetUserId ? { targetUserId } : {}),
        }),
      });
      setMessage("Program kaydedildi ve öğrenciye bildirim gönderildi.");
      setTitle("");
      setDescription("");
      setTargetUserId("");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Program gönderilemedi.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <CurriculumShell title="Ders Çalışma Programı Oluştur">
      <p className="text-sm text-lab-inkMuted dark:text-lab-paper/60">
        Öğrenciye özel veya seçtiğin sınıfın tamamına tarihli ve saatli çalışma görevi gönder.
      </p>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
        <section className="rounded-2xl border border-lab-paperLine bg-white p-5 dark:border-white/10 dark:bg-lab-inkSoft">
          <h2 className="font-display text-lg font-semibold">Yeni çalışma oturumu</h2>
          <label className="mt-4 block text-sm font-medium">Sınıf</label>
          <select value={classLevel} onChange={(e) => { setClassLevel(Number(e.target.value)); setTargetUserId(""); }} className="mt-1 w-full rounded-lg border border-lab-paperLine bg-transparent p-3 text-sm dark:border-white/10">
            {[5,6,7,8,9,10,11,12].map((n) => <option key={n} value={n}>{n}. Sınıf</option>)}
          </select>
          <label className="mt-4 block text-sm font-medium">Atanacak kişi</label>
          <select value={targetUserId} onChange={(e) => setTargetUserId(e.target.value)} className="mt-1 w-full rounded-lg border border-lab-paperLine bg-transparent p-3 text-sm dark:border-white/10">
            <option value="">Sınıfın tamamı</option>
            {students.map((s) => <option key={s.id} value={s.id}>{s.firstName} {s.lastName} · {s.email}</option>)}
          </select>
          <label className="mt-4 block text-sm font-medium">Ders / çalışma başlığı</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Örn. DNA ve Genetik Kod tekrarı" className="mt-1 w-full rounded-lg border border-lab-paperLine bg-transparent p-3 text-sm dark:border-white/10" />
          <label className="mt-4 block text-sm font-medium">Açıklama ve yapılacaklar</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} placeholder="Konu özeti oku, testleri çöz, yanlışlarını kontrol et..." className="mt-1 w-full rounded-lg border border-lab-paperLine bg-transparent p-3 text-sm dark:border-white/10" />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <label className="text-sm font-medium">Tarih<input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 w-full rounded-lg border border-lab-paperLine bg-transparent p-3 dark:border-white/10" /></label>
            <label className="text-sm font-medium">Başlangıç<input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="mt-1 w-full rounded-lg border border-lab-paperLine bg-transparent p-3 dark:border-white/10" /></label>
            <label className="text-sm font-medium">Bitiş<input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="mt-1 w-full rounded-lg border border-lab-paperLine bg-transparent p-3 dark:border-white/10" /></label>
            <label className="text-sm font-medium">Test sayısı<input type="number" min="0" max="50" value={testTarget} onChange={(e) => setTestTarget(e.target.value)} className="mt-1 w-full rounded-lg border border-lab-paperLine bg-transparent p-3 dark:border-white/10" /></label>
            <label className="text-sm font-medium">Soru hedefi<input type="number" min="0" max="500" value={questionTarget} onChange={(e) => setQuestionTarget(e.target.value)} className="mt-1 w-full rounded-lg border border-lab-paperLine bg-transparent p-3 dark:border-white/10" /></label>
          </div>
          <button disabled={saving} onClick={sendProgram} className="mt-5 w-full rounded-full bg-beaker px-5 py-3 text-sm font-semibold text-white hover:bg-beaker-dark disabled:opacity-50">
            {saving ? "Gönderiliyor..." : "Programı Kaydet ve Gönder"}
          </button>
          {message && <p role="status" className="mt-3 text-sm font-medium">{message}</p>}
        </section>
        <aside className="rounded-2xl border border-beaker/20 bg-beaker/5 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-beaker-dark dark:text-beaker-light">Öğrenciye görünecek</p>
          <h3 className="mt-3 font-display text-xl font-bold">{title || "Çalışma başlığı"}</h3>
          <p className="mt-2 whitespace-pre-wrap text-sm text-lab-inkMuted dark:text-lab-paper/60">{description || "Açıklama burada görünecek."}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-white p-3 dark:bg-lab-inkSoft"><span className="text-xs text-lab-inkMuted">Tarih</span><p className="mt-1 font-semibold">{new Date(date + "T12:00:00").toLocaleDateString("tr-TR")}</p></div>
            <div className="rounded-xl bg-white p-3 dark:bg-lab-inkSoft"><span className="text-xs text-lab-inkMuted">Saat</span><p className="mt-1 font-semibold">{startTime} – {endTime}</p></div>
            <div className="rounded-xl bg-white p-3 dark:bg-lab-inkSoft"><span className="text-xs text-lab-inkMuted">Test</span><p className="mt-1 font-semibold">{testTarget}</p></div>
            <div className="rounded-xl bg-white p-3 dark:bg-lab-inkSoft"><span className="text-xs text-lab-inkMuted">Soru</span><p className="mt-1 font-semibold">{questionTarget}</p></div>
          </div>
          <p className="mt-4 text-xs text-lab-inkMuted">Öğrenci, programı kendi panelindeki “Öğretmenimin Programı” bölümünde görecek.</p>
        </aside>
      </div>
    </CurriculumShell>
  );
}
