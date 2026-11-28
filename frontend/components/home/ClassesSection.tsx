import Link from "next/link";
import styles from "./ClassesSection.module.css";

const CLASSES = [
  { level: 5, icon: "🌱", accent: "mint", desc: "Temel kavramlar ve keşif" },
  { level: 6, icon: "🧫", accent: "blue", desc: "Canlılar ve çevremiz" },
  { level: 7, icon: "🦴", accent: "lilac", desc: "Sistemler, kuvvet ve enerji" },
  { level: 8, icon: "🧬", accent: "amber", desc: "LGS hazırlık ve fen konuları", tag: "LGS" },
  { level: 9, icon: "⚛️", accent: "rose", desc: "Fizik bilimine giriş" },
];

export function ClassesSection() {
  return (
    <section className={styles.section} aria-labelledby="classes-title">
      <div className={styles.heading}>
        <span aria-hidden="true" className={styles.headingIcon}>▱</span>
        <div>
          <span className={styles.eyebrow}>SINIFINI SEÇ</span>
          <h2 id="classes-title">Sınıf Bazlı Konu İçerikleri</h2>
        </div>
      </div>
      <div className={styles.grid}>
        {CLASSES.map((c) => (
          <Link key={c.level} href={`/sinif/${c.level}`} className={`${styles.card} ${styles[c.accent]}`}>
            <div className={styles.cardTop}>
              <span className={styles.grade}>{c.level}. Sınıf</span>
              {c.tag && <span className={styles.tag}>{c.tag}</span>}
            </div>
            <span className={styles.icon} aria-hidden="true">{c.icon}</span>
            <span className={styles.description}>{c.desc}</span>
            <span className={styles.link}>Konu içeriklerine git <span aria-hidden="true">→</span></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <span className="font-mono text-xs font-semibold uppercase tracking-wide text-beaker-dark dark:text-beaker-light">{eyebrow}</span>
      <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{title}</h2>
    </div>
  );
}
