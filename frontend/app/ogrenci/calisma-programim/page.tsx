"use client";

import { RequireRole } from "@/components/auth/RequireRole";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { WeeklySchedule } from "@/components/schedule/WeeklySchedule";

const NAV = [
  { href: "/ogrenci", label: "Genel Bakış", icon: "🏠" },
  { href: "/ogrenci/analiz", label: "Gelişim Analizim", icon: "📈" },
  { href: "/ogrenci/takvim", label: "Çalışma Takvimim", icon: "🗓️" },
  { href: "/ogrenci/calisma-programim", label: "Haftalık Çizelgem", icon: "📅" },
  { href: "/ogrenci/odevlerim", label: "Ödevlerim", icon: "📚" },
  { href: "/ogrenci/favorilerim", label: "Favorilerim", icon: "⭐" },
  { href: "/ogrenci/yanlislarim", label: "Yanlışlarım", icon: "📌" },
  { href: "/ogrenci/istatistiklerim", label: "İstatistiklerim", icon: "📊" },
];

export default function StudentStudyPlannerPage() {
  return (
    <RequireRole roles={["STUDENT"]}>
      <DashboardShell title="Öğrenci Paneli" navItems={NAV}>
        <h1 className="font-display text-2xl font-bold">📅 Haftalık Çalışma Çizelgem</h1>
        <p className="mb-4 mt-1 text-sm text-lab-inkMuted dark:text-lab-paper/60">Haftanı planla, bitirdikçe işaretle ve kaydet.</p>
        <WeeklySchedule />
      </DashboardShell>
    </RequireRole>
  );
}
