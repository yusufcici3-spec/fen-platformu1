"use client";

import { useEffect, useState } from "react";
import { dailyQuestions } from "@/content/daily";
import { todayIndex } from "./dailyPick";
import styles from "./DailyCards.module.css";

export function DailyQuestion() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => {
    setI(todayIndex(dailyQuestions.length));
    setPicked(null);
  }, []);
  const d = dailyQuestions[i];
  const done = picked !== null;

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <span className={styles.questionIcon}>?</span>
        <div>
          <span className={styles.eyebrow}>HER GÜN YENİ BİR SORU</span>
          <h2 className={styles.title}>Günün Sorusu</h2>
        </div>
        <span className={styles.meta}>{d.grade}</span>
      </div>
      <p className={styles.prompt}>{d.q}</p>
      <div className={styles.options}>
        {d.options.map((o, k) => {
          const right = done && k === d.answer;
          const wrong = done && k === picked && k !== d.answer;
          return (
            <button key={k} type="button" disabled={done} onClick={() => setPicked(k)}
              className={`${styles.option} ${right ? styles.correct : ""} ${wrong ? styles.wrong : ""}`}>
              <span>{"ABCD"[k]}</span>{o}
            </button>
          );
        })}
      </div>
      {done && (
        <p className={styles.explanation}>
          <strong>{picked === d.answer ? "Doğru! " : `Doğru cevap: ${"ABCD"[d.answer]}. `}</strong>
          {d.explain}
        </p>
      )}
    </article>
  );
}
