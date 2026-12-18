"use client";

import { useCallback, useEffect, useState } from "react";
import { RequireRole } from "@/components/auth/RequireRole";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card } from "@/components/ui/Card";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";

const NAV_ITEMS = [
  { href: "/ogrenci", label: "Genel Bakış", icon: "🏠" },
  { href: "/ogrenci/analiz", label: "Gelişim Analizim", icon: "📈" },
  { href: "/ogrenci/takvim", label: "Çalışma Takvimim", icon: "🗓️" },
  { href: "/ogrenci/odevlerim", label: "Ödevlerim", icon: "📚" },
  { href: "/ogrenci/favorilerim", label: "Favorilerim", icon: "⭐" },
  { href: "/ogrenci/yanlislarim", label: "Yanlışlarım", icon: "📌" },
  { href: "/ogrenci/istatistiklerim", label: "İstatistiklerim", icon: "📊" },
  { href: "/ogrenci/laboratuvar-gecmisim", label: "Laboratuvar Geçmişim", icon: "🧪" },
  { href: "/ogrenci/veli-istekleri", label: "Veli Bağlantılarım", icon: "👪" },
  { href: "/liderlik-tablosu", label: "Liderlik Tablosu", icon: "🏆" },
];

interface ParentLink {
  id: string;
  status: "PENDING" | "APPROVED";
  parentName: string;
  parentEmail: string;
  createdAt: string;
}

export default function ParentLinksPage() {
  return (
    <RequireRole roles={["STUDENT"]}>
      <ParentLinksContent />
    </RequireRole>
  );
}

function ParentLinksContent() {
  const { accessToken } = useAuth();
  const [links, setLinks] = useState<ParentLink[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!accessToken) return;
    try {
      const res = await apiFetch<ParentLink[]>("/veli-baglantilarim", { token: accessToken });
      setLinks(res.data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Liste yüklenemedi.");
    } finally {
      setIsLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    load();
  }, [load]);

  async function act(id: string, action: "approve" | "remove") {
    if (!accessToken) return;
    setError(null);
    try {
      if (action === "approve") {
        await apiFetch(`/veli-baglantilarim/${id}/onayla`, { method: "POST", token: accessToken });
      } else {
        await apiFetch(`/veli-baglantilarim/${id}`, { method: "DELETE", token: accessToken });
      }
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "İşlem yapılamadı.");
    }
  }

  const pending = links.filter((l) => l.status === "PENDING");
  const approved = links.filter((l) => l.status === "APPROVED");

  return (
    <DashboardShell title="Öğrenci Paneli" navItems={NAV_ITEMS}>
      <h1 className="font-display text-2xl font-bold">👪 Veli Bağlantılarım</h1>
      <p className="mt-1 text-sm text-lab-inkMuted dark:text-lab-paper/60">
        Onayladığın veliler gelişim raporunu, çalışma sürelerini ve deneme sonuçlarını görebilir.
      </p>
      {error && <p className="mt-3 text-sm text-reaction-dark">{error}</p>}

      {isLoading ? (
        <p className="mt-6 text-sm text-lab-inkMuted">Yükleniyor...</p>
      ) : (
        <>
          <h2 className="mt-6 font-display text-lg font-semibold">Onay Bekleyen İstekler</h2>
          {pending.length === 0 ? (
            <p className="mt-2 text-sm text-lab-inkMuted dark:text-lab-paper/60">Bekleyen istek yok.</p>
          ) : (
            <div className="mt-3 space-y-3">
              {pending.map((l) => (
                <Card key={l.id}>
                  <p className="font-semibold">{l.parentName}</p>
                  <p className="text-xs text-lab-inkMuted dark:text-lab-paper/60">{l.parentEmail}</p>
                  <p className="mt-2 text-sm">Bu kişiyi tanıyorsan ve velin ise onayla.</p>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => act(l.id, "approve")}
                      className="rounded-full bg-beaker px-5 py-2 text-sm font-semibold text-white hover:bg-beaker-dark"
                    >
                      Onayla
                    </button>
                    <button
                      onClick={() => act(l.id, "remove")}
                      className="rounded-full border border-lab-paperLine px-5 py-2 text-sm font-semibold dark:border-white/10"
                    >
                      Reddet
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          )}

          <h2 className="mt-8 font-display text-lg font-semibold">Bağlı Velilerim</h2>
          {approved.length === 0 ? (
            <p className="mt-2 text-sm text-lab-inkMuted dark:text-lab-paper/60">Henüz bağlı velin yok.</p>
          ) : (
            <div className="mt-3 space-y-3">
              {approved.map((l) => (
                <Card key={l.id} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{l.parentName}</p>
                    <p className="text-xs text-lab-inkMuted dark:text-lab-paper/60">{l.parentEmail}</p>
                  </div>
                  <button
                    onClick={() => act(l.id, "remove")}
                    className="rounded-full border border-lab-paperLine px-4 py-1.5 text-xs font-semibold dark:border-white/10"
                  >
                    Bağlantıyı Kaldır
                  </button>
                </Card>
              ))}
            </div>
          )}
        </>
      )}
    </DashboardShell>
  );
}
