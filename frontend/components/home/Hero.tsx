import Link from "next/link";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>5 · 6 · 7 · 8 · 9. SINIFLAR İÇİN</span>
          <h1>Fen bilimlerini<br /><span>keşfet, öğren, uygula.</span></h1>
          <p>Konu anlatımları, etkileşimli animasyonlar, yeni nesil sorular ve LGS hazırlık içerikleri tek platformda.</p>
          <div className={styles.actions}>
            <Link href="/konular" className={styles.primary}>Hemen Keşfet <span aria-hidden="true">→</span></Link>
            <Link href="/denemeler" className={styles.secondary}>♜ LGS Denemesi</Link>
          </div>
          <div className={styles.features}>
            <span>◉ Etkileşimli animasyonlar</span>
            <span>◇ Yeni nesil sorular</span>
            <span>▥ LGS hazırlık</span>
          </div>
        </div>
        <div className={styles.art} aria-hidden="true">
          <span className={styles.orbitOne} />
          <span className={styles.orbitTwo} />
          <span className={styles.dna}>🧬</span>
          <span className={styles.microscope}>🔬</span>
          <span className={styles.atom}>⚛️</span>
          <span className={styles.globe}>🌍</span>
          <span className={styles.flask}>🧪</span>
        </div>
      </div>
    </section>
  );
}
