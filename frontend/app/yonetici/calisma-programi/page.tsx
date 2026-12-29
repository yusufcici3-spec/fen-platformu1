"use client";

import { useCallback, useEffect, useState } from "react";
import { CurriculumShell } from "@/components/admin/CurriculumShell";
import { WeeklySchedule } from "@/components/schedule/WeeklySchedule";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";

type Student = { id: string; firstName: string; lastName: string; email: string };

function Planner() {
  const { accessToken } = useAuth();
  const [classLevel, setClassLevel] = useState(8);
  const [students, setStudents] = useState<Student[]>([]);
  const [studentId, setStudentId] = useState("");
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const onDirtyChange = useCallback((v: boolean) => setDirty(v), []);

  useEffect(() => {
    if (!accessToken) return;
    let cancelled = false;
    setError("");
    apiFetch<Student[]>(`/kullanicilar/ogrenciler?classLevel=${classLevel}`, { token: accessToken })
      .then((r) => !cancelled && setStudents(r.data ?? []))
      .catch((e) => !cancelled && setError(e instanceof Error ? e.message : "Öğrenciler yüklenemedi."));
    return () => {
      cancelled = true;
    };
  }, [accessToken, classLevel]);

  const mayLeave = () => !dirty || window.confirm("Kaydetmediğin değişiklikler silinecek. Devam edilsin mi?");
  const select = "mt-1 w-full rounded-lg border border-lab-paperLine bg-transparent p-3 text-sm dark:border-white/10";

  return (
    <>
      <p className="text-sm text-lab-inkMuted dark:text-lab-paper/60">Öğrenciyi seç, haftasını doldur. Öğrenci de aynı çizelgeyi kendi panelinden görüp doldurabilir.</p>
      <div className="my-4 grid gap-3 sm:grid-cols-[10rem_1fr]">
        <label className="text-sm font-medium">Sınıf
          <select value={classLevel} className={select} onChange={(e) => { if (!mayLeave()) return; setDirty(false); setStudentId(""); setStudents([]); setClassLevel(Number(e.target.value)); }}>
            {[5, 6, 7, 8, 9].map((n) => <option key={n} value={n}>{n}. Sınıf</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">Öğrenci
          <select value={studentId} className={select} onChange={(e) => { if (!mayLeave()) return; setDirty(false); setStudentId(e.target.value); }}>
            <option value="">Öğrenci seç</option>
            {students.map((s) => <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>)}
          </select>
        </label>
      </div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {studentId && <WeeklySchedule key={studentId} studentId={studentId} onDirtyChange={onDirtyChange} />}
    </>
  );
}

export default function StudyPlannerTeacherPage() {
  return (
    <CurriculumShell title="Haftalık Çalışma Çizelgesi">
      <Planner />
    </CurriculumShell>
  );
}
