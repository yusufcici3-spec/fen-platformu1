"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";

type Row = { time: string; subject: string; target: number | null; solved: number | null; done: boolean };
type Saved = { days: Row[][] | null; version: string | null };

const DAYS = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
const emptyRow = (): Row => ({ time: "", subject: "", target: null, solved: null, done: false });
const emptyWeek = (): Row[][] => DAYS.map(() => [emptyRow()]);
const filled = (r: Row) => Boolean(r.time || r.subject || r.target !== null || r.solved !== null || r.done);
const withBlank = (days: Row[][]) => days.map((d) => (d.length ? d : [emptyRow()]));

// Tarihler yerel saate göre hesaplanır (toISOString gece yarısı civarında bir gün kayar).
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
function monday(d: Date) {
  return addDays(d, -((d.getDay() + 6) % 7));
}
const short = (d: Date) => d.toLocaleDateString("tr-TR", { day: "numeric", month: "long" });

const input =
  "w-full min-w-0 rounded-lg border border-lab-paperLine bg-white px-2 py-2 text-sm outline-none focus:border-beaker dark:border-white/10 dark:bg-lab-inkSoft";

/** Haftalık çalışma çizelgesi. studentId yalnızca yönetici/öğretmen için verilir. */
export function WeeklySchedule({ studentId, onDirtyChange }: { studentId?: string; onDirtyChange?: (dirty: boolean) => void }) {
  const { accessToken } = useAuth();
  const [week, setWeek] = useState(() => monday(new Date()));
  const [days, setDays] = useState<Row[][]>(emptyWeek);
  const [version, setVersion] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const url = useCallback(
    (d: Date) => `/haftalik-cizelge?hafta=${iso(d)}${studentId ? `&ogrenciId=${encodeURIComponent(studentId)}` : ""}`,
    [studentId]
  );

  // Token yenilenince yeniden yüklenip kaydedilmemiş yazılar silinmesin diye yalnızca varlığına bakılır.
  const signedIn = Boolean(accessToken);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!signedIn) return;
    let cancelled = false;
    setStatus("loading");
    setMessage("");
    setDirty(false);
    apiFetch<Saved>(url(week), { token: accessToken })
      .then((r) => {
        if (cancelled) return;
        setDays(r.data?.days ? withBlank(r.data.days) : emptyWeek());
        setVersion(r.data?.version ?? null);
        setStatus("ready");
      })
      .catch((e) => {
        if (cancelled) return;
        setMessage(e instanceof Error ? e.message : "Çizelge yüklenemedi.");
        setStatus("error");
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signedIn, url, week, attempt]);

  useEffect(() => {
    onDirtyChange?.(dirty);
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, onDirtyChange]);

  function edit(next: Row[][]) {
    setDays(next);
    setDirty(true);
    setMessage("");
  }
  const setRow = (day: number, index: number, patch: Partial<Row>) =>
    edit(days.map((d, i) => (i === day ? d.map((r, j) => (j === index ? { ...r, ...patch } : r)) : d)));
  const num = (v: string) => (v === "" ? null : Math.min(999, Math.max(0, Math.floor(Number(v) || 0))));

  function goTo(next: Date) {
    if (dirty && !window.confirm("Kaydetmediğin değişiklikler silinecek. Devam edilsin mi?")) return;
    setStatus("loading");
    setWeek(next);
  }

  async function copyPrevious() {
    if (days.some((d) => d.some(filled)) && !window.confirm("Bu haftadaki yazılanların yerine geçen haftanınki gelecek. Devam edilsin mi?")) return;
    try {
      const r = await apiFetch<Saved>(url(addDays(week, -7)), { token: accessToken });
      if (!r.data?.days) return setMessage("Geçen hafta için kayıtlı çizelge yok.");
      edit(withBlank(r.data.days).map((d) => d.map((row) => ({ ...row, solved: null, done: false }))));
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Geçen hafta alınamadı.");
    }
  }

  async function saveWeek() {
    setSaving(true);
    setMessage("");
    try {
      const r = await apiFetch<{ version: string }>(url(week), {
        method: "PUT",
        token: accessToken,
        body: JSON.stringify({ days: days.map((d) => d.filter(filled)), version }),
      });
      setVersion(r.data?.version ?? null);
      setDirty(false);
      setMessage("✅ Kaydedildi.");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Kaydedilemedi.");
    } finally {
      setSaving(false);
    }
  }

  const rows = days.flat().filter(filled);
  const doneCount = rows.filter((r) => r.done).length;
  const target = rows.reduce((t, r) => t + (r.target ?? 0), 0);
  const solved = rows.reduce((t, r) => t + (r.solved ?? 0), 0);
  const today = iso(new Date());

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <button onClick={() => goTo(addDays(week, -7))} className="rounded-full border border-beaker px-3 py-2 text-sm font-semibold text-beaker-dark" aria-label="Önceki hafta">←</button>
        <p className="text-center text-sm font-semibold">
          {short(week)} – {short(addDays(week, 6))}
        </p>
        <button onClick={() => goTo(addDays(week, 7))} className="rounded-full border border-beaker px-3 py-2 text-sm font-semibold text-beaker-dark" aria-label="Sonraki hafta">→</button>
      </div>

      {status === "loading" && <p className="mt-6 text-sm">Çizelge yükleniyor...</p>}
      {status === "error" && (
        <div className="mt-6 text-sm">
          <p role="alert">{message}</p>
          <button onClick={() => setAttempt((n) => n + 1)} className="mt-2 rounded-full bg-beaker px-4 py-2 font-semibold text-white">Tekrar dene</button>
        </div>
      )}

      {status === "ready" && (
        <>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-xl bg-beaker/10 p-2"><b className="block text-lg">{doneCount}/{rows.length}</b>yapıldı</div>
            <div className="rounded-xl bg-beaker/10 p-2"><b className="block text-lg">{target}</b>hedef soru</div>
            <div className="rounded-xl bg-leaf/10 p-2"><b className="block text-lg">{solved}</b>çözülen</div>
          </div>
          <button onClick={copyPrevious} className="mt-3 text-sm font-semibold text-beaker hover:underline">⧉ Geçen haftayı kopyala</button>

          <div className="mt-3 grid gap-4 lg:grid-cols-2">
            {DAYS.map((name, day) => {
              const date = addDays(week, day);
              const isToday = iso(date) === today;
              return (
                <section key={name} className={`rounded-2xl border p-3 ${isToday ? "border-beaker bg-beaker/5" : "border-lab-paperLine bg-white dark:border-white/10 dark:bg-lab-inkSoft"}`}>
                  <h2 className="flex justify-between font-display font-bold">
                    <span>{name}{isToday && <span className="ml-2 rounded-full bg-beaker px-2 py-0.5 text-xs text-white">Bugün</span>}</span>
                    <span className="text-xs font-normal text-lab-inkMuted">{short(date)}</span>
                  </h2>
                  <div className="mt-2 space-y-3">
                    {days[day].map((row, i) => (
                      <div key={i} className={`rounded-xl border p-2 ${row.done ? "border-leaf bg-leaf/10" : "border-lab-paperLine dark:border-white/10"}`}>
                        <div className="grid grid-cols-[5.5rem_1fr] gap-2">
                          <input className={input} value={row.time} maxLength={20} placeholder="Saat" aria-label={`${name} saat`} onChange={(e) => setRow(day, i, { time: e.target.value })} />
                          <input className={input} value={row.subject} maxLength={120} placeholder="Ders / konu" aria-label={`${name} ders veya konu`} onChange={(e) => setRow(day, i, { subject: e.target.value })} />
                        </div>
                        <div className="mt-2 grid grid-cols-[1fr_1fr_auto_auto] items-center gap-2">
                          <input className={input} type="number" inputMode="numeric" min={0} max={999} value={row.target ?? ""} placeholder="Hedef" aria-label={`${name} hedef soru`} onChange={(e) => setRow(day, i, { target: num(e.target.value) })} />
                          <input className={input} type="number" inputMode="numeric" min={0} max={999} value={row.solved ?? ""} placeholder="Çözülen" aria-label={`${name} çözülen soru`} onChange={(e) => setRow(day, i, { solved: num(e.target.value) })} />
                          <label className="flex items-center gap-1 text-xs font-semibold">
                            <input type="checkbox" className="h-5 w-5 accent-emerald-600" checked={row.done} onChange={(e) => setRow(day, i, { done: e.target.checked })} />
                            Yapıldı
                          </label>
                          <button onClick={() => edit(withBlank(days.map((d, k) => (k === day ? d.filter((_, j) => j !== i) : d))))} className="px-1 text-lg text-lab-inkMuted" aria-label={`${name} satırını sil`}>×</button>
                        </div>
                      </div>
                    ))}
                  </div>
                  {days[day].length < 12 && (
                    <button onClick={() => edit(days.map((d, k) => (k === day ? [...d, emptyRow()] : d)))} className="mt-2 text-sm font-semibold text-beaker hover:underline">+ Satır ekle</button>
                  )}
                </section>
              );
            })}
          </div>

          <div className="sticky bottom-3 z-20 mr-16 mt-4">
            {message && <p role="status" className="mb-2 rounded-xl bg-white p-2 text-center text-sm font-semibold shadow dark:bg-lab-inkSoft">{message}</p>}
            <button onClick={saveWeek} disabled={saving || !dirty} className="w-full rounded-full bg-beaker px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-beaker-dark disabled:opacity-60">
              {saving ? "Kaydediliyor..." : dirty ? "Çizelgeyi Kaydet" : "Değişiklik yok"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
