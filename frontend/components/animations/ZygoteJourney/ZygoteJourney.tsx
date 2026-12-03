"use client";

import { useState } from "react";
import styles from "./ZygoteJourney.module.css";

const stages = [
  { title: "Döllenme", time: "Başlangıç", detail: "Sperm ve yumurta hücresinin birleşerek yeni bir hücre oluşturmasıdır.", kind: "fertilization", image: "dollenme", fact: "Döllenme, sperm ve yumurta hücrelerinin birleşmesidir." },
  { title: "Zigot", time: "İlk hücre", detail: "Döllenme sonucu oluşan ilk hücredir.", kind: "single", image: "zigot-tek-hucre", fact: "Zigot, yeni canlının ilk hücresidir." },
  { title: "Embriyo", time: "İlk 8 hafta", detail: "Zigotun çok sayıda bölünme geçirerek gelişmesiyle oluşur. (İlk 8 hafta)", kind: "embryo", image: "embriyo", fact: "Embriyo, büyüme ve gelişme sürecinin bir aşamasıdır." },
  { title: "Fetüs", time: "9. hafta–doğum", detail: "Embriyonun gelişimini tamamlayarak organlarının belirginleştiği evredir. (9. hafta–doğum)", kind: "fetus", image: "fetus", fact: "Fetüs dönemi doğuma kadar devam eder." },
  { title: "Bebek", time: "Doğum", detail: "Gelişimini tamamlayarak doğumla dünyaya gelen bireydir.", kind: "baby", image: "bebek", fact: "Büyüme ve gelişme doğumdan sonra da sürer." },
];

export default function ZygoteJourney() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <section className={styles.shell} aria-label="Zigottan bebeğe gelişim animasyonu">
      <div className={styles.intro}>
        <span className={styles.kicker}>İNSANDA ÜREME, BÜYÜME VE GELİŞME</span>
        <h2>Zigottan Bebeğe</h2>
        <p>Kitaptaki sıralamayı takip ederek döllenmeden doğuma kadar gelişim aşamalarını incele.</p>
      </div>

      <div className={styles.timeline} aria-label="Gelişim basamakları">
        {stages.map((item, index) => (
          <button key={item.title} type="button" onClick={() => setActive(index)} className={index === active ? styles.activeStep : styles.step} aria-current={index === active ? "step" : undefined}>
            <span className={styles.stepNumber}>{index + 1}</span>
            <span>{item.title}</span>
          </button>
        ))}
      </div>

      <div className={styles.stageCard}>
        <div className={styles.visualPanel}>
          <div className={styles.visualTop}><span>GELİŞİM MODELİ</span><strong>{stage.time}</strong></div>
          <div className={styles.visual} key={stage.kind + active}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/animasyonlar/zigottan-bebege/${stage.image}.jpg`}
              alt={`${stage.title} aşaması`}
              style={{ maxWidth: "100%", maxHeight: 215, width: "auto", height: "auto", borderRadius: 20, background: stage.image === "zigot-tek" ? "#02235e" : "#fff" }}
            />
          </div>
          <p className={styles.visualCaption}>Şematik gösterimdir; gerçek boyut ve şekilleri temsil etmez.</p>
        </div>
        <div className={styles.explanation}>
          <span className={styles.counter}>AŞAMA {active + 1} / {stages.length}</span>
          <h3>{stage.title}</h3>
          <p>{stage.detail}</p>
          <div className={styles.keyFact}><strong>Unutma</strong><span>{stage.fact}</span></div>
          <div className={styles.controls}>
            <button type="button" onClick={() => setActive(Math.max(0, active - 1))} disabled={active === 0}>← Önceki</button>
            <button type="button" onClick={() => setActive(Math.min(stages.length - 1, active + 1))} disabled={active === stages.length - 1}>Sonraki aşama →</button>
          </div>
        </div>
      </div>
      <div className={styles.progressTrack}><span style={{ width: ((active + 1) / stages.length) * 100 + "%" }} /></div>
      <p className={styles.footerNote}>Sıralama: Döllenme → Zigot → Embriyo → Fetüs → Bebek (doğum).</p>
    </section>
  );
}
