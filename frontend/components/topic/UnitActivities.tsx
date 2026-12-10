"use client";

import { useState } from "react";
import { TopicActivities } from "@/components/topic/TopicActivities";
import type { Etkinlik } from "@/content/etkinlikler-7-unite-3";
import data from "@/content/etkinlikler-8.json";

type KonuEtkinlik = Etkinlik & { slug: string; title: string };
const ETKINLIKLER_8 = data as unknown as Record<string, KonuEtkinlik[]>;

/** 8. sınıf konu etkinlikleri. topicSlug verilirse yalnızca o konu, verilmezse ünitedeki konular seçilerek gösterilir. */
export function UnitActivities({ unitSlug, topicSlug }: { unitSlug: string; topicSlug?: string }) {
  const all = ETKINLIKLER_8[unitSlug] ?? [];
  const topics = topicSlug ? all.filter((t) => t.slug === topicSlug) : all;
  const [selected, setSelected] = useState(0);
  const topic = topics[selected] ?? topics[0];
  if (!topic) return null;
  return <section className="mt-8">
    <h2 className="font-display text-2xl font-bold">🎯 Konu Etkinlikleri</h2>
    <p className="mb-4 mt-1 text-sm">Boşluk doldurma, doğru-yanlış ve eşleştirme{topics.length > 1 ? " — önce konunu seç." : "."}</p>
    {topics.length > 1 && <div className="mb-5 flex flex-wrap gap-2">{topics.map((t, i) => <button type="button" key={t.slug} aria-pressed={i === selected} onClick={() => setSelected(i)} className={`rounded-full border-2 border-beaker px-4 py-2 text-sm font-bold ${i === selected ? "bg-beaker text-white" : "text-beaker-dark"}`}>{t.title}</button>)}</div>}
    <TopicActivities key={topic.slug} data={topic} title={topic.title} />
  </section>;
}
