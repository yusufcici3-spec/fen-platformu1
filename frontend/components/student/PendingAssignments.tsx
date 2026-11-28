"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { icerikAyir } from "@/lib/odevIcerik";
import { Assignment } from "@/types/analysis";

/** Öğrenci panelinin en üstünde bekleyen ödevleri gösterir. */
export function PendingAssignments() {
  const { accessToken } = useAuth();
  const [items, setItems] = useState<Assignment[]>([]);

  useEffect(() => {
    if (!accessToken) return;
    apiFetch<Assignment[]>("/odevler/sinifim", { token: accessToken })
      .then((res) => setItems((res.data ?? []).filter((a) => !a.isCompleted)))
      .catch(() => {});
  }, [accessToken]);

  if (items.length === 0) return null;

  return (
    <div className="mt-6 rounded-card border-2 border-reaction/50 bg-reaction/10 p-5">
      <h2 className="font-display text-lg font-semibold">📚 Bekleyen Ödevlerin ({items.length})</h2>
      <ul className="mt-3 space-y-3">
        {items.map((a) => {
          const { link } = icerikAyir(a.description);
          return (
            <li key={a.id} className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-semibold">{a.title}</p>
                <p className="text-xs">Son teslim: {new Date(a.dueDate).toLocaleDateString("tr-TR")}</p>
              </div>
              <Link href={link?.href ?? "/ogrenci/odevlerim"} className="rounded-full bg-beaker px-5 py-2.5 text-sm font-bold text-white">
                {link ? "▶ Ödeve Başla" : "Ödevi Gör"}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
