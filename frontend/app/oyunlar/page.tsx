import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { apiFetch } from "@/lib/api";
import { Game } from "@/types/games";

export const metadata = { title: "Oyunlar" };

const TYPE_LABELS: Record<string, string> = {
  QUIZ: "Fen Bilgisi Yarışması",
  MATCHING: "Kavram Eşleştirme",
  MEMORY: "Hafıza Kartları",
  WORD_SEARCH: "Kelime Avı",
  HANGMAN: "Adam Asmaca",
  DRAG_DROP: "Sürükle-Bırak",
  TRUE_FALSE_MARATHON: "Doğru-Yanlış Maratonu",
  WHEEL_OF_FORTUNE: "Çarkıfelek",
  SCIENCE_ADVENTURE: "Bilim Macerası",
  BADGE_HUNT: "Rozet Avı",
};

const TYPE_ICONS: Record<string, string> = {
  QUIZ: "❓",
  MATCHING: "🔗",
  MEMORY: "🃏",
  WORD_SEARCH: "🔤",
  HANGMAN: "🎯",
  DRAG_DROP: "🖐️",
  TRUE_FALSE_MARATHON: "⚡",
  WHEEL_OF_FORTUNE: "🎡",
  SCIENCE_ADVENTURE: "🚀",
  BADGE_HUNT: "🏅",
};

// Veritabanına bağlı olmayan, doğrudan sayfa olarak yayınlanan oyunlar.
const STATIC_GAMES = [
  {
    href: "/animasyonlar/5/milyoner",
    icon: "🏆",
    label: "5. Sınıf · Bilgi Yarışması",
    title: "MilyonerFen 5",
    description:
      "5. sınıf Fen Bilimleri konularından 15 soruluk bilgi yarışması. Yarı yarıya, seyirciye sor ve telefon jokerlerini kullanarak 1.000.000 ₺ hedefine ulaş.",
  },
  {
    href: "/animasyonlar/6/milyoner",
    icon: "🏆",
    label: "6. Sınıf · Bilgi Yarışması",
    title: "MilyonerFen 6",
    description:
      "6. sınıf Fen Bilimleri konularından 15 soruluk bilgi yarışması. Jokerlerini akıllıca kullan, güvenli basamakları geç ve milyonere ulaş.",
  },
  {
    href: "/animasyonlar/7/milyoner",
    icon: "🏆",
    label: "7. Sınıf · Bilgi Yarışması",
    title: "MilyonerFen 7",
    description:
      "7. sınıf Fen Bilimleri konularından 15 soruluk bilgi yarışması. Soruları cevapla, jokerlerini kullan ve 1.000.000 ₺ için yarış.",
  },
  {
    href: "/animasyonlar/8/milyoner",
    icon: "🏆",
    label: "8. Sınıf · Ünite Seçmeli",
    title: "MilyonerFen 8",
    description:
      "8. sınıfın tüm ünitelerinden seçim yaparak 15 soruluk yarışmaya katıl. Her ünitedeki soru havuzundan yararlan ve jokerlerini kullan.",
  },
  {
    href: "/animasyonlar/fen-arenasi",
    icon: "⚛️",
    label: "5–8. Sınıf · Düello",
    title: "Fen Arenası",
    description:
      "Bilgisayara karşı veya iki kişilik bilim düellosu. Doğru cevaplarla rakibin enerji kalkanını düşür; kalkan, ipucu ve çift enerji taktiklerini kullanarak şampiyon ol.",
  },
  {
    href: "/animasyonlar/5/fen-yarisi5",
    icon: "🏎️",
    label: "5. Sınıf · İki Kişilik",
    title: "Fen Yarışı 5",
    description:
      "Araba yarışı: soruyu doğru bilen 5 saniye araba sürer, yoldaki ödülleri toplar; 10 ödülü ilk toplayan kazanır. Gökyüzündeki Komşularımız ve Biz ile Kuvveti Tanıyalım üniteleri.",
  },
  {
    href: "/animasyonlar/5/fen-kosusu5",
    icon: "🏃",
    label: "5. Sınıf · İki Kişilik",
    title: "Fen Koşusu 5",
    description:
      "Koşu yarışı: soruyu doğru bilen 4 saniye koşar, finişe ilk ulaşan kazanır. Gökyüzündeki Komşularımız ve Biz ile Kuvveti Tanıyalım üniteleri.",
  },
  {
    href: "/animasyonlar/6/fen-futbolu6",
    icon: "⚽",
    label: "6. Sınıf · İki Kişilik",
    title: "Fen Futbolu 6",
    description:
      "Penaltı düellosu: soruyu doğru bilen kaleciye şut çeker, ilk 3 golü atan kazanır. Güneş Sistemi ve Tutulmalar ile Kuvvet ve Hareket üniteleri.",
  },
  {
    href: "/animasyonlar/7/fen-futbolu",
    icon: "⚽",
    label: "7. Sınıf · İki Kişilik",
    title: "Fen Futbolu 7",
    description:
      "Penaltı düellosu: soruyu doğru bilen kaleciye şut çeker, ilk 3 golü atan kazanır. Uzay Araştırmaları ile Kuvvet, İş ve Enerji üniteleri.",
  },
  {
    href: "/animasyonlar/7/passafenola7",
    icon: "🎯",
    label: "7. Sınıf · Passaparola",
    title: "Passafenola 7",
    description:
      "Uzay Araştırmaları ile Kuvvet, İş ve Enerji ünitelerinden 21 harflik passaparola. Soruyu oku, cevabı yaz, süre bitmeden harfleri tamamla.",
  },
  {
    href: "/oyunlar/harf-yarismasi",
    icon: "🔤",
    label: "8. Sınıf · 6 Dakika",
    title: "Harfini Aç, Fen’i Bil!",
    description: "8. sınıf fen bilimleri kazanımlarından 10 soruluk harf açma yarışması. Harf almadan bilirsen daha çok puan kazan; en yüksek puana ulaş!",
  },
  {
    href: "/animasyonlar/8/passafenola",
    icon: "🎯",
    label: "8. Sınıf · Passaparola",
    title: "Passafenola",
    description:
      "Mevsimler ve İklim ile DNA ve Genetik Kod ünitelerinden 21 harflik passaparola. Soruyu oku, cevabı yaz, süre bitmeden harfleri tamamla.",
  },
  {
    href: "/animasyonlar/7/yesil-isik",
    icon: "🚦",
    label: "7. Sınıf · İki Kişilik",
    title: "Yeşil Işık · Kırmızı Işık 7",
    description:
      "7 üniteden seçim yap, her ünitedeki 20 soruyla yarış. Doğru cevapla 10 saniyelik hareket turu kazan; yeşil ışıkta ilerle, kırmızı ışıkta dur. Bitişe ilk ulaşan kazanır.",
  },
];

export default async function GamesPage() {
  let games: Game[] = [];
  try {
    const res = await apiFetch<Game[]>("/oyunlar");
    games = res.data ?? [];
  } catch {
    games = [];
  }

  return (
    <>
      <PageHeader
        eyebrow="Oyunlar"
        title="Eğitsel Oyunlar"
        description="Eğlenerek öğrenmek için fen bilimleri temalı oyunları keşfet. Her oyunda seviye, süre, puan ve rozet kazanma sistemi var."
      />
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STATIC_GAMES.map((game) => (
            <Link
              key={game.href}
              href={game.href}
              className="group rounded-card border border-lab-paperLine bg-white p-5 transition hover:-translate-y-1 hover:border-beaker hover:shadow-md dark:border-white/10 dark:bg-lab-inkSoft"
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">{game.icon}</span>
                <span className="font-mono text-xs font-semibold text-beaker-dark dark:text-beaker-light">{game.label}</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold">{game.title}</h3>
              <p className="mt-2 text-sm text-lab-inkMuted dark:text-lab-paper/60">{game.description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-beaker">
                Oyna
                <span className="transition group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
          {games.map((game) => (
            <Link
              key={game.id}
              href={`/oyunlar/${game.slug}`}
              className="group rounded-card border border-lab-paperLine bg-white p-5 transition hover:-translate-y-1 hover:border-beaker hover:shadow-md dark:border-white/10 dark:bg-lab-inkSoft"
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">{game.slug === "bilim-basamaklari" || game.slug === "fen-bilim-basamaklari" ? "🔬" : TYPE_ICONS[game.type]}</span>
                <span className="font-mono text-xs font-semibold text-beaker-dark dark:text-beaker-light">
                  {game.slug === "bilim-basamaklari" || game.slug === "fen-bilim-basamaklari" ? "Bilim Basamakları" : TYPE_LABELS[game.type]}
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold">{game.title}</h3>
              {game.description && (
                <p className="mt-2 text-sm text-lab-inkMuted dark:text-lab-paper/60">{game.description}</p>
              )}
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-beaker">
                Oyna
                <span className="transition group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
