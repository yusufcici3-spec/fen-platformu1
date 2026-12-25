import Link from "next/link";
import HtmlAnimationFrame from "@/components/animations/HtmlAnimationFrame/HtmlAnimationFrame";
import styles from "./page.module.css";

export const metadata = {
  title: "Passafenola 7 | 7. Sınıf Fen Bilimleri",
  description:
    "7. sınıf Fen Bilimleri'nin 7 ünitesinden seçim yaparak oynayabileceğin passaparola oyunu. Her harf için soruyu oku, cevabı yaz, süre bitmeden harfleri tamamla.",
};

export default function Passafenola7Page() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label="Sayfa yolu">
          <Link href="/#animasyonlar">Animasyonlar</Link>
          <span aria-hidden="true">/</span>
          <Link href="/animasyonlar/7">7. Sınıf</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Passafenola 7</span>
        </nav>

        <header className={styles.hero}>
          <span className={styles.eyebrow}>7. SINIF · 7 ÜNİTE · OYUN</span>
          <h1>Passafenola 7</h1>
          <p>
            Yedi üniteden birini seçerek 30 soruluk passaparola turuna katılabilirsin. Doğru bilirsen harf yeşile, yanlışsa
            kırmızıya döner. Bilmediğini pas geç, süre bitmeden turu tamamla. Oyun sonunda tüm soruların
            cevaplarını ve kısa bilgi notlarını inceleyebilirsin. Toplam soru havuzu 210 özgün sorudan oluşur.
          </p>
        </header>

        <HtmlAnimationFrame
          src="/animasyonlar/passafenola7.html"
          title="Passafenola 7: 7. sınıf fen bilimleri passaparola oyunu"
          minHeight={760}
        />

        <div className={styles.bottomNav}>
          <Link href="/animasyonlar/7">← 7. sınıf animasyonlarına dön</Link>
          <Link href="/oyunlar">Diğer oyunlar →</Link>
        </div>
      </div>
    </main>
  );
}
