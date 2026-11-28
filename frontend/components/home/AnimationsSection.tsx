import Link from "next/link";
import styles from "./AnimationsSection.module.css";

const covers = [
  { grade: "5", count: 9, image: "/animasyonlar/kapak/5-sinif.jpg", title: "5. Sınıf Animasyonları" },
  { grade: "6", count: 8, image: "/animasyonlar/kapak/6-sinif.jpg", title: "6. Sınıf Animasyonları" },
  { grade: "7", count: 9, image: "/animasyonlar/kapak/7-sinif.jpg", title: "7. Sınıf Animasyonları" },
  { grade: "8", count: 5, image: "/animasyonlar/kapak/8-sinif.jpg", title: "8. Sınıf Animasyonları" },
];

export default function AnimationsSection() {
  return (
    <section id="animasyonlar" className={styles.section} aria-labelledby="animations-title">
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <span className={styles.eyebrow}>KEŞFET · DENE · ÖĞREN</span>
            <h2 id="animations-title" className={styles.title}>Sınıf Animasyonları</h2>
          </div>
          <Link href="/animasyonlar" className={styles.allLink}>Tüm animasyonlar <span aria-hidden="true">→</span></Link>
        </header>
        <div className={styles.grid}>
          {covers.map((c) => (
            <Link key={c.grade} href={`/animasyonlar/${c.grade}`} className={styles.card}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.image} alt="" width={600} height={1066} loading="lazy" decoding="async" />
              <span className={styles.cardCopy}>
                <strong>{c.title}</strong>
                <small>{c.count} animasyon · İncele →</small>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
