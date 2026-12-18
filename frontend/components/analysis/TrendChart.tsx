"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { ChartPoint } from "@/types/analysis";

/** "2026-W51" gibi ISO hafta anahtarını o haftanın pazartesi tarihine çevirir. */
function isoWeekStart(key: string): Date | null {
  const m = /^(\d{4})-W(\d{2})$/.exec(key);
  if (!m) return null;
  const year = Number(m[1]);
  const week = Number(m[2]);
  // 4 Ocak her zaman ilk ISO haftasındadır.
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const jan4Day = jan4.getUTCDay() || 7;
  const monday = new Date(jan4);
  monday.setUTCDate(jan4.getUTCDate() - (jan4Day - 1) + (week - 1) * 7);
  return monday;
}

function shortDate(d: Date): string {
  return d.toLocaleDateString("tr-TR", { day: "numeric", month: "short", timeZone: "UTC" });
}

function weekLabel(key: string): { short: string; long: string } {
  const start = isoWeekStart(key);
  if (!start) return { short: key, long: key };
  const end = new Date(start);
  end.setUTCDate(start.getUTCDate() + 6);
  return { short: shortDate(start), long: `${shortDate(start)} – ${shortDate(end)}` };
}

function monthLabel(key: string): string {
  const m = /^(\d{4})-(\d{2})$/.exec(key);
  if (!m) return key;
  return new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, 1)).toLocaleDateString("tr-TR", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function TrendChart({ data, dataKeyLabel, color = "#0EA5A0" }: { data: ChartPoint[]; dataKeyLabel: string; color?: string }) {
  const formatted = data.map((d) => {
    if (d.date) {
      const label = new Date(d.date).toLocaleDateString("tr-TR", { day: "2-digit", month: "2-digit" });
      return { label, tooltipLabel: label, count: d.count };
    }
    if (d.week) {
      const w = weekLabel(d.week);
      return { label: w.short, tooltipLabel: w.long, count: d.count };
    }
    if (d.month) {
      return { label: monthLabel(d.month).split(" ")[0], tooltipLabel: monthLabel(d.month), count: d.count };
    }
    return { label: "", tooltipLabel: "", count: d.count };
  });

  const isEmpty = formatted.every((p) => p.count === 0);

  if (isEmpty) {
    return (
      <p className="flex h-[200px] items-center justify-center text-center text-sm text-lab-inkMuted dark:text-lab-paper/60">
        Bu dönemde henüz çalışma kaydı yok.
      </p>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={formatted}>
        <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
        <XAxis dataKey="label" tick={{ fontSize: 10 }} />
        <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
        <Tooltip labelFormatter={(_label, payload) => payload?.[0]?.payload?.tooltipLabel ?? ""} />
        <Line type="monotone" dataKey="count" name={dataKeyLabel} stroke={color} strokeWidth={2} dot={{ r: 3 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
