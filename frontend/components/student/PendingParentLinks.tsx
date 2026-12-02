"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";

interface ParentRequest {
  parentId: string;
  parent: { id: string; firstName: string; lastName: string; email: string };
}

export function PendingParentLinks() {
  const { accessToken } = useAuth();
  const [requests, setRequests] = useState<ParentRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [busyParentId, setBusyParentId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!accessToken) return;
    setLoading(true);
    try {
      const response = await apiFetch<ParentRequest[]>("/kullanicilar/veli-baglantilari/bekleyen");
      setRequests(response.data ?? []);
    } catch {
      setError("Veli bağlantı istekleri yüklenemedi.");
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    void load();
  }, [load]);

  async function approve(parentId: string) {
    setBusyParentId(parentId);
    setError(null);
    try {
      await apiFetch("/kullanicilar/veli-baglantilari/" + parentId + "/onayla", { method: "POST" });
      setRequests((current) => current.filter((request) => request.parentId !== parentId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "İstek onaylanamadı.");
    } finally {
      setBusyParentId(null);
    }
  }

  if (!loading && requests.length === 0 && !error) return null;

  return (
    <section className="mt-6 rounded-card border border-beaker/30 bg-beaker/5 p-5">
      <h2 className="font-display text-lg font-semibold">👪 Veli bağlantı istekleri</h2>
      <p className="mt-1 text-sm text-lab-inkMuted dark:text-lab-paper/60">
        Gelişim bilgilerini paylaşmadan önce velinin bağlantı isteğini onaylamalısın.
      </p>
      {loading && <p className="mt-3 text-sm">İstekler yükleniyor…</p>}
      {error && <p role="alert" className="mt-3 text-sm text-reaction-dark">{error}</p>}
      <div className="mt-3 space-y-3">
        {requests.map((request) => (
          <div key={request.parentId} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-lab-paperLine bg-white p-3 dark:border-white/10 dark:bg-lab-inkSoft">
            <div>
              <p className="font-semibold">{request.parent.firstName} {request.parent.lastName}</p>
              <p className="text-sm text-lab-inkMuted dark:text-lab-paper/60">{request.parent.email}</p>
            </div>
            <button
              type="button"
              disabled={busyParentId !== null}
              onClick={() => void approve(request.parentId)}
              className="rounded-full bg-beaker px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {busyParentId === request.parentId ? "Onaylanıyor…" : "Bağlantıyı onayla"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
