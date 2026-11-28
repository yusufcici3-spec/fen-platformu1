"use client";

import { useEffect, useState } from "react";
import { dailyFacts } from "@/content/daily";
import { todayIndex } from "./dailyPick";
import styles from "./DailyCards.module.css";

export function DailyFact() {
  const [i, setI] = useState(0);
  useEffect(() => setI(todayIndex(dailyFacts.length)), []);
  const f = dailyFacts[i];

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <span className={styles.factIcon}>i</span>
        <div>
          <span className={styles.eyebrow}>HER GÜN YENİ BİR KEŞİF</span>
          <h2 className={styles.title}>Günün Bilgisi</h2>
        </div>
        <span className={styles.meta}>{f.kind}</span>
      </div>
      <p className={styles.factText}>{f.text}</p>
      {f.by && <p className={styles.author}>— {f.by}</p>}
    </article>
  );
}
