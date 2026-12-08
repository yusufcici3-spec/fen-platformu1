import Link from "next/link";
import HtmlAnimationFrame from "@/components/animations/HtmlAnimationFrame/HtmlAnimationFrame";
import styles from "./page.module.css";

export const metadata = {
  title: "Fen Arenası | Fen Bilimleri Mücadele Oyunu",
  description: "5, 6, 7 ve 8. sınıflar için bilim temalı iki kişilik veya bilgisayara karşı mücadele oyunu.",
};

export default function FenArenasiPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label="Sayfa yolu">
          <Link href="/#animasyonlar">Animasyonlar</Link><span aria-hidden="true">/</span>
          <Link href="/oyunlar">Oyunlar</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Fen Arenası</span>
        </nav>
        <header className={styles.hero}>
          <span className={styles.eyebrow}>5–8. SINIF · 1&apos;E 1 MÜCADELE · BİLİM ARENASI</span>
          <h1>Fen Arenası</h1>
          <p>Bilgini enerjiye dönüştür, taktik kartlarını doğru zamanda kullan ve rakibinin enerji kalkanını aş. Bilgisayara karşı veya iki kişilik düelloda arena şampiyonluğunu kazan.</p>
        </header>
        <HtmlAnimationFrame src="/animasyonlar/fen-arenasi.html" title="Fen Arenası bilim temalı bilgi mücadele oyunu" minHeight={1100} />
        <div className={styles.bottomNav}>
          <Link href="/oyunlar">← Tüm oyunlara dön</Link>
          <Link href="/animasyonlar/7">7. sınıf animasyonları →</Link>
        </div>
      </div>
    </main>
  );
}
