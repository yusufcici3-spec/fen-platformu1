import Link from "next/link";
import HtmlAnimationFrame from "@/components/animations/HtmlAnimationFrame/HtmlAnimationFrame";
import styles from "./page.module.css";

export const metadata = {
  title: "Yeşil Işık Kırmızı Işık 7 | 7. Sınıf Fen Bilimleri",
  description: "7. sınıfın yedi ünitesinden 140 soruluk, iki yarışmacılı yeşil ışık kırmızı ışık fen oyunu.",
};

export default function YesilIsik7Page() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label="Sayfa yolu">
          <Link href="/oyunlar">Oyunlar</Link>
          <span aria-hidden="true">/</span>
          <Link href="/animasyonlar/7">7. Sınıf</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Yeşil Işık Kırmızı Işık 7</span>
        </nav>
        <header className={styles.hero}>
          <span className={styles.eyebrow}>7. SINIF · 7 ÜNİTE · 140 SORU · İKİ YARIŞMACI</span>
          <h1>Yeşil Işık · Kırmızı Işık</h1>
          <p>
            Üniteleri seç, soruları doğru cevapla ve 10 saniyelik hareket turlarında yarış.
            Yeşil ışıkta basılı tutarak ilerle; kırmızı ışıkta dur. Kırmızı ışıkta hareket
            eden yarışmacı başlangıç çizgisine döner. Bitişe ilk ulaşan kazanır.
          </p>
        </header>
        <HtmlAnimationFrame
          src="/animasyonlar/yesil-isik7.html"
          title="Yeşil Işık Kırmızı Işık 7: iki yarışmacılı fen oyunu"
          minHeight={1050}
        />
        <div className={styles.bottomNav}>
          <Link href="/animasyonlar/7">← 7. sınıf animasyonlarına dön</Link>
          <Link href="/oyunlar">Diğer oyunlar →</Link>
        </div>
      </div>
    </main>
  );
}
