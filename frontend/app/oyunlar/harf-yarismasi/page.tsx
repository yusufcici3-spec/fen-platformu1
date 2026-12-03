"use client";

import { useEffect, useMemo, useState } from "react";

type Question = { answer: string; clue: string; unit: string };

const UNITS = [
  "Mevsimler ve İklim",
  "DNA ve Genetik Kod",
  "Basınç",
  "Madde ve Endüstri",
  "Basit Makineler",
  "Besin Zinciri ve Enerji Akışı",
  "Elektrik Yükleri ve Elektrik Enerjisi",
];

const QUESTION_BANK: Question[] = [
  // Mevsimler ve İklim
  { answer: "İKLİM", unit: "Mevsimler ve İklim", clue: "Bir bölgede uzun yıllar boyunca gözlenen ortalama hava koşullarına ne ad verilir?" },
  { answer: "EKSEN", unit: "Mevsimler ve İklim", clue: "Dünya'nın kendi çevresinde döndüğü varsayılan hayalî çizgiye ne denir?" },
  { answer: "YÖRÜNGE", unit: "Mevsimler ve İklim", clue: "Dünya'nın Güneş çevresinde dolanırken izlediği yola ne ad verilir?" },
  { answer: "EĞİKLİK", unit: "Mevsimler ve İklim", clue: "Dünya'nın dönme ekseninin yörünge düzlemine göre sahip olduğu özellik nedir?" },
  { answer: "HAVA", unit: "Mevsimler ve İklim", clue: "Bir yerde kısa süre içinde etkili olan atmosfer olaylarının genel adı nedir?" },
  { answer: "SICAKLIK", unit: "Mevsimler ve İklim", clue: "Havanın ne kadar sıcak veya soğuk olduğunu belirten ölçülebilir özellik nedir?" },
  { answer: "YAĞIŞ", unit: "Mevsimler ve İklim", clue: "Atmosferdeki su buharının yağmur, kar veya dolu olarak yeryüzüne düşmesine ne denir?" },
  { answer: "RÜZGAR", unit: "Mevsimler ve İklim", clue: "Havanın yüksek basınç alanından alçak basınç alanına doğru yatay hareketine ne denir?" },
  { answer: "METEOROLOJİ", unit: "Mevsimler ve İklim", clue: "Atmosferde gerçekleşen hava olaylarını inceleyen bilim dalı nedir?" },
  { answer: "KLİMATOLOJİ", unit: "Mevsimler ve İklim", clue: "İklimi ve iklim çeşitlerini inceleyen bilim dalı nedir?" },
  { answer: "MEVSİM", unit: "Mevsimler ve İklim", clue: "Dünya'nın eksen eğikliği ve Güneş çevresindeki dolanması sonucunda oluşan dönemlerden her biri nedir?" },
  { answer: "DOLANMA", unit: "Mevsimler ve İklim", clue: "Dünya'nın Güneş çevresinde yaptığı harekete ne ad verilir?" },

  // DNA ve Genetik Kod
  { answer: "GENOM", unit: "DNA ve Genetik Kod", clue: "Bir canlının sahip olduğu genetik materyalin tamamına ne denir?" },
  { answer: "GENLER", unit: "DNA ve Genetik Kod", clue: "DNA üzerinde kalıtsal özellikleri belirleyen görev birimlerine ne ad verilir?" },
  { answer: "KALITIM", unit: "DNA ve Genetik Kod", clue: "Canlıların özelliklerinin nesilden nesile aktarılmasına ne denir?" },
  { answer: "MUTASYON", unit: "DNA ve Genetik Kod", clue: "DNA'nın nükleotid diziliminde meydana gelen kalıcı değişime ne ad verilir?" },
  { answer: "ÇEKİRDEK", unit: "DNA ve Genetik Kod", clue: "Ökaryot hücrelerde DNA'nın büyük bölümünün bulunduğu yönetim merkezi nedir?" },
  { answer: "NÜKLEOTİT", unit: "DNA ve Genetik Kod", clue: "DNA'nın yapı birimine ne ad verilir?" },
  { answer: "ADENİN", unit: "DNA ve Genetik Kod", clue: "DNA'da timin ile eşleşen organik baz hangisidir?" },
  { answer: "GUANİN", unit: "DNA ve Genetik Kod", clue: "DNA'da sitozin ile eşleşen organik baz hangisidir?" },
  { answer: "KROMOZOM", unit: "DNA ve Genetik Kod", clue: "DNA'nın proteinlerle birlikte paketlenmiş hâline ne ad verilir?" },
  { answer: "MODİFİKASYON", unit: "DNA ve Genetik Kod", clue: "Çevre etkisiyle oluşan ve kalıtsal olmayan özellik değişimine ne denir?" },
  { answer: "MELEZLEME", unit: "DNA ve Genetik Kod", clue: "Farklı özellikteki canlıların istenen özellikleri bir araya getirmek amacıyla çaprazlanmasına ne denir?" },
  { answer: "BİYOTEKNOLOJİ", unit: "DNA ve Genetik Kod", clue: "Canlılardan veya biyolojik süreçlerden yararlanarak ürün ve yöntem geliştiren uygulama alanı nedir?" },

  // Basınç
  { answer: "BASINÇ", unit: "Basınç", clue: "Birim yüzeye dik olarak etki eden kuvvetin büyüklüğüne ne denir?" },
  { answer: "KUVVET", unit: "Basınç", clue: "Katı basıncını etkileyen, cismin yüzeye dik uyguladığı etki nedir?" },
  { answer: "YOĞUNLUK", unit: "Basınç", clue: "Sıvı basıncının bağlı olduğu, birim hacimdeki madde miktarını ifade eden özellik nedir?" },
  { answer: "ATMOSFER", unit: "Basınç", clue: "Dünya'yı çevreleyen gaz tabakasına ne ad verilir?" },
  { answer: "BAROMETRE", unit: "Basınç", clue: "Açık hava basıncını ölçmek için kullanılan aracın adı nedir?" },
  { answer: "PASCAL", unit: "Basınç", clue: "Basınç birimi olarak kullanılan ve Pa ile gösterilen birim hangi bilim insanının soyadını taşır?" },
  { answer: "SIVI", unit: "Basınç", clue: "Derinlik arttıkça basıncı artan akışkan madde hâli hangisidir?" },
  { answer: "GAZ", unit: "Basınç", clue: "Bulunduğu kabın her tarafına basınç uygulayan akışkan madde hâli hangisidir?" },
  { answer: "DERİNLİK", unit: "Basınç", clue: "Sıvı basıncını artıran, sıvı yüzeyinden aşağı doğru olan uzaklık nedir?" },
  { answer: "YÜZEY", unit: "Basınç", clue: "Katı basıncının hesaplanmasında kuvvetin etki ettiği alanın adı nedir?" },
  { answer: "TORRİCELLİ", unit: "Basınç", clue: "Açık hava basıncını cıvalı düzenekle açıklayan bilim insanının soyadı nedir?" },
  { answer: "BAROMETRE", unit: "Basınç", clue: "Hava basıncındaki değişimleri ölçen ölçüm aracına ne denir?" },

  // Madde ve Endüstri
  { answer: "ATOM", unit: "Madde ve Endüstri", clue: "Elementlerin kimyasal özelliklerini taşıyan en küçük yapı birimi nedir?" },
  { answer: "ELEMENT", unit: "Madde ve Endüstri", clue: "Aynı tür atomlardan oluşan saf maddelere ne ad verilir?" },
  { answer: "BİLEŞİK", unit: "Madde ve Endüstri", clue: "Farklı tür atomların belirli oranlarda kimyasal bağlarla birleşmesiyle oluşan saf madde nedir?" },
  { answer: "KİMYASAL", unit: "Madde ve Endüstri", clue: "Maddenin iç yapısının değiştiği tepkime türünü tanımlayan sözcük nedir?" },
  { answer: "MOLEKÜL", unit: "Madde ve Endüstri", clue: "İki veya daha fazla atomun kimyasal bağlarla bir araya gelmesiyle oluşan tanecik nedir?" },
  { answer: "ASİT", unit: "Madde ve Endüstri", clue: "Mavi turnusol kâğıdını kırmızıya dönüştüren madde türü nedir?" },
  { answer: "BAZ", unit: "Madde ve Endüstri", clue: "Kırmızı turnusol kâğıdını maviye dönüştüren madde türü nedir?" },
  { answer: "PHMETRE", unit: "Madde ve Endüstri", clue: "Bir çözeltinin pH değerini ölçen cihazın adı nedir?" },
  { answer: "NÖTRALLEŞME", unit: "Madde ve Endüstri", clue: "Asit ve bazın tepkimeye girerek tuz ve su oluşturduğu tepkimeye ne denir?" },
  { answer: "KARBON", unit: "Madde ve Endüstri", clue: "Canlıların yapısında bulunan ve organik bileşiklerin temel elementlerinden biri olan element nedir?" },
  { answer: "GERİDÖNÜŞÜM", unit: "Madde ve Endüstri", clue: "Atıkların yeniden ham madde veya ürün olarak değerlendirilmesi işlemine ne denir?" },
  { answer: "ALÜMİNYUM", unit: "Madde ve Endüstri", clue: "İçecek kutularının üretiminde sıkça kullanılan hafif metal hangisidir?" },

  // Basit Makineler
  { answer: "KALDIRAÇ", unit: "Basit Makineler", clue: "Destek noktası çevresinde dönebilen basit makine nedir?" },
  { answer: "MAKARA", unit: "Basit Makineler", clue: "Yükleri daha kolay kaldırmak için çevresinden ip geçirilen basit makine nedir?" },
  { answer: "RAMPALAR", unit: "Basit Makineler", clue: "Yükleri daha az kuvvetle yüksekliğe çıkarmayı sağlayan eğik düzlem örnekleri nelerdir?" },
  { answer: "DİŞLİÇARK", unit: "Basit Makineler", clue: "Hareketi ve kuvveti dişleri aracılığıyla aktaran basit makine elemanı nedir?" },
  { answer: "ÇIKRIK", unit: "Basit Makineler", clue: "Aynı eksen etrafında dönen silindir ve koldan oluşan basit makine nedir?" },
  { answer: "KASNAK", unit: "Basit Makineler", clue: "Kayış yardımıyla dönme hareketini aktaran tekerlek biçimli düzenek elemanı nedir?" },
  { answer: "VİDA", unit: "Basit Makineler", clue: "Silindirik bir çubuk üzerine sarılmış eğik düzlemden oluşan basit makine nedir?" },
  { answer: "KAMA", unit: "Basit Makineler", clue: "Kesme veya parçalama işlerinde kullanılan, iki eğik düzlemden oluşan basit makine nedir?" },
  { answer: "MAKAS", unit: "Basit Makineler", clue: "Kaldıraç prensibiyle çalışan ve kesme işinde kullanılan araç nedir?" },
  { answer: "CIMBIZ", unit: "Basit Makineler", clue: "Birinci tür kaldıraç gibi çalışan, küçük cisimleri tutmaya yarayan araç nedir?" },
  { answer: "PENSE", unit: "Basit Makineler", clue: "Kaldıraç prensibiyle çalışan, sıkma ve tutma amacıyla kullanılan el aleti nedir?" },
  { answer: "PALET", unit: "Basit Makineler", clue: "Ağır yüklerin taşınmasında kullanılan ve tekerlekli sistemlerle hareket ettirilebilen platform nedir?" },

  // Besin Zinciri ve Enerji Akışı
  { answer: "ENERJİ", unit: "Besin Zinciri ve Enerji Akışı", clue: "Bir cismin iş yapabilme yeteneğine ne ad verilir?" },
  { answer: "ÜRETİCİ", unit: "Besin Zinciri ve Enerji Akışı", clue: "Kendi besinini üretebilen canlıların besin zincirindeki adı nedir?" },
  { answer: "BİYOKÜTLE", unit: "Besin Zinciri ve Enerji Akışı", clue: "Bir ekosistemdeki canlıların toplam organik madde miktarına ne denir?" },
  { answer: "FOTOSENTEZ", unit: "Besin Zinciri ve Enerji Akışı", clue: "Üretici canlıların ışık enerjisini kullanarak besin üretmesi olayına ne ad verilir?" },
  { answer: "TÜKETİCİ", unit: "Besin Zinciri ve Enerji Akışı", clue: "Besinini başka canlıları yiyerek elde eden canlıların genel adı nedir?" },
  { answer: "AYRIŞTIRICI", unit: "Besin Zinciri ve Enerji Akışı", clue: "Ölü canlı kalıntılarını ve atıkları parçalayarak madde döngüsüne katılmasını sağlayan canlı nedir?" },
  { answer: "EKOSİSTEM", unit: "Besin Zinciri ve Enerji Akışı", clue: "Canlılar ile cansız çevrelerinin karşılıklı etkileşim oluşturduğu sistem nedir?" },
  { answer: "BESİNZİNCİRİ", unit: "Besin Zinciri ve Enerji Akışı", clue: "Canlılar arasındaki beslenme ilişkisini ve enerji aktarım sırasını gösteren yapı nedir?" },
  { answer: "OTÇUL", unit: "Besin Zinciri ve Enerji Akışı", clue: "Besin olarak bitkileri tüketen canlılara ne ad verilir?" },
  { answer: "ETÇİL", unit: "Besin Zinciri ve Enerji Akışı", clue: "Besin olarak diğer hayvanları tüketen canlılara ne ad verilir?" },
  { answer: "HEPÇİL", unit: "Besin Zinciri ve Enerji Akışı", clue: "Hem bitkisel hem hayvansal besinlerle beslenen canlıların beslenme biçimi nedir?" },
  { answer: "KARBONDİOKSİT", unit: "Besin Zinciri ve Enerji Akışı", clue: "Fotosentez sırasında bitkilerin havadan aldığı gazın adı nedir?" },

  // Elektrik Yükleri ve Elektrik Enerjisi
  { answer: "İYON", unit: "Elektrik Yükleri ve Elektrik Enerjisi", clue: "Elektron alıp vererek elektrik yükü kazanmış atom veya atom grubuna ne denir?" },
  { answer: "AKIM", unit: "Elektrik Yükleri ve Elektrik Enerjisi", clue: "Elektrik yüklerinin iletken içindeki düzenli hareketine ne denir?" },
  { answer: "DEVRE", unit: "Elektrik Yükleri ve Elektrik Enerjisi", clue: "Elektrik akımının dolaşabildiği kapalı iletken yolun adı nedir?" },
  { answer: "AMPERMETRE", unit: "Elektrik Yükleri ve Elektrik Enerjisi", clue: "Elektrik devresinden geçen akım şiddetini ölçen araç nedir?" },
  { answer: "VOLT", unit: "Elektrik Yükleri ve Elektrik Enerjisi", clue: "Elektriksel gerilimin birimi nedir?" },
  { answer: "DİRENÇ", unit: "Elektrik Yükleri ve Elektrik Enerjisi", clue: "Elektrik akımına karşı gösterilen zorluğa ne ad verilir?" },
  { answer: "İLETKEN", unit: "Elektrik Yükleri ve Elektrik Enerjisi", clue: "Elektrik akımını kolayca ileten maddelerin genel adı nedir?" },
  { answer: "YALITKAN", unit: "Elektrik Yükleri ve Elektrik Enerjisi", clue: "Elektrik akımını kolay iletmeyen maddelerin genel adı nedir?" },
  { answer: "JENERATÖR", unit: "Elektrik Yükleri ve Elektrik Enerjisi", clue: "Hareket enerjisini elektrik enerjisine dönüştüren araç nedir?" },
  { answer: "SANTRAL", unit: "Elektrik Yükleri ve Elektrik Enerjisi", clue: "Elektrik enerjisinin üretildiği tesislere genel olarak ne ad verilir?" },
  { answer: "AMPER", unit: "Elektrik Yükleri ve Elektrik Enerjisi", clue: "Elektrik akım şiddetinin SI birimi nedir?" },
  { answer: "ELEKTRİKLENME", unit: "Elektrik Yükleri ve Elektrik Enerjisi", clue: "Cisimlerin elektron alıp vermesi veya yüklerin ayrılması sonucunda yük kazanmasına ne denir?" },
];

const TARGET_LENGTHS = [4, 4, 5, 5, 6, 6, 7, 8, 9, 10];

const normalize = (value: string) =>
  value.trim().toLocaleUpperCase("tr-TR").replace(/İ/g, "İ").replace(/İ/g, "İ").replace(/ı/g, "I").replace(/\s+/g, "");

type ScoreEntry = { name: string; score: number; date: string };

export default function HarflerleFenYarismasi() {
  const [name, setName] = useState("");
  const [selectedUnits, setSelectedUnits] = useState<string[]>(UNITS.slice(0, 3));
  const [questions, setQuestions] = useState<Question[]>([]);
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(360);
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [board, setBoard] = useState<ScoreEntry[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("fen-harf-yarismasi-skorlar");
      if (raw) setBoard(JSON.parse(raw));
    } catch {
      setBoard([]);
    }
  }, []);

  useEffect(() => {
    if (!started || finished) return;
    const timer = window.setInterval(() => {
      setTimeLeft((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setFinished(true);
          setStarted(false);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, finished]);

  const question = questions[index];
  const points = question ? normalize(question.answer).length * 100 : 0;
  const currentPrize = Math.max(0, points - revealed.length * 100);
  const displayBoard = useMemo(() => [...board].sort((a, b) => b.score - a.score).slice(0, 10), [board]);
  const clock = `${Math.floor(timeLeft / 60).toString().padStart(2, "0")}:${(timeLeft % 60).toString().padStart(2, "0")}`;

  const saveResult = () => {
    if (saved || !name.trim()) return;
    const next = [...board, { name: name.trim().slice(0, 24), score, date: new Date().toLocaleDateString("tr-TR") }]
      .sort((a, b) => b.score - a.score)
      .slice(0, 30);
    setBoard(next);
    try { localStorage.setItem("fen-harf-yarismasi-skorlar", JSON.stringify(next)); } catch {}
    setSaved(true);
  };

  const finishGame = () => {
    setFinished(true);
    setStarted(false);
  };

  useEffect(() => {
    if (finished && !saved && name.trim()) saveResult();
    // saveResult is intentionally triggered once when the game ends.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished, saved]);

  const nextQuestion = (earned: number, message: string) => {
    setScore((value) => value + earned);
    setFeedback(message);
    setAnswer("");
    setRevealed([]);
    if (index === questions.length - 1) {
      setTimeout(() => finishGame(), 650);
    } else {
      setTimeout(() => {
        setIndex((value) => value + 1);
        setFeedback("");
      }, 650);
    }
  };

  const submitAnswer = () => {
    if (!answer.trim() || feedback) return;
    if (normalize(answer) === normalize(question.answer)) {
      nextQuestion(currentPrize, `Doğru! +${currentPrize} puan`);
    } else {
      setFeedback("Bu cevap doğru değil. Yeniden deneyebilir veya harf alabilirsin.");
    }
  };

  const revealLetter = () => {
    if (feedback || revealed.length >= question.answer.length) return;
    const hidden = question.answer.split("").map((_, i) => i).filter((i) => !revealed.includes(i));
    const chosen = hidden[Math.floor(Math.random() * hidden.length)];
    setRevealed((old) => [...old, chosen]);
  };

  const giveUp = () => {
    if (feedback) return;
    nextQuestion(-points, `Cevap: ${question.answer} · ${points} puan`);
  };

  const startGame = () => {
    if (!name.trim()) return;
    if (selectedUnits.length < 3) return;
    const available = QUESTION_BANK.filter((item) => selectedUnits.includes(item.unit) && normalize(item.answer).length >= 4 && normalize(item.answer).length <= 10);
    const chosen: Question[] = [];
    for (const length of [...new Set(TARGET_LENGTHS)]) {
      const needed = TARGET_LENGTHS.filter((value) => value === length).length;
      const candidates = available.filter((item) => normalize(item.answer).length === length && !chosen.includes(item));
      for (const item of candidates.sort(() => Math.random() - 0.5).slice(0, needed)) chosen.push(item);
    }
    if (chosen.length !== 10) {
      const fallback = available.filter((item) => !chosen.includes(item)).sort(() => Math.random() - 0.5);
      chosen.push(...fallback.slice(0, 10 - chosen.length));
    }
    if (chosen.length < 10) return;
    setQuestions(chosen.sort(() => Math.random() - 0.5));
    setScore(0);
    setIndex(0);
    setRevealed([]);
    setAnswer("");
    setTimeLeft(360);
    setFinished(false);
    setFeedback("");
    setSaved(false);
    setStarted(true);
  };

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.25em] text-teal-700">8. Sınıf · Fen Bilimleri</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Harfini Aç, Fen’i Bil!</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">84 soruluk geniş havuzdan seçilen 10 soruyu 6 dakikada tamamla; her oyunda farklı sorularla karşılaş.</p>
        </div>
        <a href="/oyunlar" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">← Oyunlara dön</a>
      </div>

      {!started && !finished && (
        <section className="rounded-3xl border border-white bg-white/90 p-6 shadow-xl shadow-sky-100 sm:p-9">
          <div className="mb-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-sky-50 p-4"><div className="text-2xl">⏱️</div><b className="mt-2 block text-slate-900">6 dakika</b><span className="text-xs text-slate-500">Toplam yarışma süresi</span></div>
            <div className="rounded-2xl bg-emerald-50 p-4"><div className="text-2xl">🔟</div><b className="mt-2 block text-slate-900">10 soru</b><span className="text-xs text-slate-500">4–10 harfli cevaplar</span></div>
            <div className="rounded-2xl bg-amber-50 p-4"><div className="text-2xl">🏆</div><b className="mt-2 block text-slate-900">En yüksek puan</b><span className="text-xs text-slate-500">Yarışmanın kazananı</span></div>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">Önce ünitelerini seç</h2>
          <p className="mt-1 text-sm text-slate-500">Yarışmada soru gelmesini istediğin en az 3 üniteyi işaretle.</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {UNITS.map((unit) => {
              const checked = selectedUnits.includes(unit);
              return <label key={unit} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm font-semibold transition ${checked ? "border-teal-500 bg-teal-50 text-teal-900" : "border-slate-200 bg-white text-slate-700 hover:border-teal-300"}`}>
                <input type="checkbox" checked={checked} onChange={() => setSelectedUnits((current) => checked ? current.filter((item) => item !== unit) : [...current, unit])} className="h-4 w-4 accent-teal-700" />
                {unit}
              </label>;
            })}
          </div>
          <p className="mt-2 text-xs font-semibold text-slate-500">{selectedUnits.length} ünite seçildi {selectedUnits.length < 3 && "· En az 3 ünite seçmelisin."}</p>
          <h2 className="mt-6 text-xl font-extrabold text-slate-900">Yarışmacı bilgisi</h2>
          <label className="mt-4 block text-sm font-semibold text-slate-700" htmlFor="player-name">Adın</label>
          <input id="player-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={24} placeholder="Adını yaz..." className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100" />
          <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            <b className="text-slate-800">Puanlama:</b> Her sorunun başlangıç puanı cevap harfi sayısı × 100’dür. Her açılan harf 100 puan düşürür. Yanlış cevapta puan gitmez; soruyu pas geçersen o sorunun tam puanı eksi yazılır.
          </div>
          <button onClick={startGame} disabled={!name.trim() || selectedUnits.length < 3} className="mt-6 w-full rounded-xl bg-teal-700 px-5 py-4 font-bold text-white shadow-lg shadow-teal-200 transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40">Yarışmayı Başlat 🚀</button>
        </section>
      )}

      {started && question && (
        <section className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white p-3 text-center shadow-sm"><span className="block text-xs font-semibold text-slate-500">SÜRE</span><strong className={`mt-1 block text-2xl font-black tabular-nums ${timeLeft <= 60 ? "text-red-600" : "text-slate-900"}`}>{clock}</strong></div>
            <div className="rounded-2xl bg-white p-3 text-center shadow-sm"><span className="block text-xs font-semibold text-slate-500">TOPLAM PUAN</span><strong className="mt-1 block text-2xl font-black tabular-nums text-teal-700">{score}</strong></div>
            <div className="rounded-2xl bg-white p-3 text-center shadow-sm"><span className="block text-xs font-semibold text-slate-500">SORU</span><strong className="mt-1 block text-2xl font-black text-slate-900">{index + 1}<span className="text-base text-slate-400">/10</span></strong></div>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-teal-600 transition-all" style={{ width: `${((index + 1) / 10) * 100}%` }} /></div>
          <div className="rounded-3xl border border-white bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-800 p-5 text-white shadow-xl sm:p-8">
            <div className="flex items-center justify-between gap-3"><span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold tracking-wide text-teal-200">{question.unit}</span><span className="text-sm font-semibold text-amber-300">Soru değeri: {points} puan</span></div>
            <div className="my-8 flex flex-wrap justify-center gap-1.5 sm:gap-2" aria-label="Cevap harf kutuları">
              {question.answer.split("").map((letter, i) => (
                <div key={i} className="flex h-11 w-9 items-center justify-center rounded-lg border-b-4 border-amber-400 bg-white text-xl font-black text-slate-900 shadow-md sm:h-14 sm:w-12 sm:text-2xl">
                  {revealed.includes(i) ? letter : ""}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-300"><span>{question.answer.length} harf</span><span>•</span><span>Her açılan harf −100 puan</span><span>•</span><span className="font-bold text-amber-300">Şu an: {currentPrize} puan</span></div>
          </div>
          <div className="rounded-3xl border border-white bg-white p-5 shadow-lg sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-teal-700">SORU {index + 1}</p>
            <h2 className="mt-3 text-xl font-bold leading-relaxed text-slate-900 sm:text-2xl">{question.clue}</h2>
            <form onSubmit={(e) => { e.preventDefault(); submitAnswer(); }} className="mt-5 flex flex-col gap-3 sm:flex-row">
              <input value={answer} onChange={(e) => setAnswer(e.target.value)} disabled={!!feedback} autoComplete="off" placeholder="Cevabını buraya yaz..." className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-base font-semibold uppercase outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-100 disabled:bg-slate-100" />
              <button type="submit" disabled={!answer.trim() || !!feedback} className="rounded-xl bg-teal-700 px-6 py-3 font-bold text-white hover:bg-teal-800 disabled:opacity-40">Cevapla</button>
            </form>
            {feedback && <div className={`mt-4 rounded-xl p-3 text-sm font-bold ${feedback.startsWith("Doğru") ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}>{feedback}{!feedback.startsWith("Doğru") && <button onClick={() => setFeedback("")} className="ml-3 underline">Tekrar dene</button>}</div>}
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={revealLetter} disabled={revealed.length >= question.answer.length || !!feedback} className="flex-1 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-bold text-indigo-800 hover:bg-indigo-100 disabled:opacity-40">🔎 Bir harf aç (−100)</button>
              <button onClick={giveUp} disabled={!!feedback} className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-40">Bilemedim (−{points})</button>
            </div>
          </div>
          <p className="text-center text-xs text-slate-500">Yarışmacı: <b>{name}</b> · Puanlar 10 sorunun sonunda toplanır.</p>
        </section>
      )}

      {finished && (
        <section className="rounded-3xl border border-white bg-white p-6 text-center shadow-xl sm:p-10">
          <div className="text-5xl">🏆</div>
          <p className="mt-3 text-xs font-bold uppercase tracking-[.25em] text-teal-700">Yarışma tamamlandı</p>
          <h2 className="mt-2 text-3xl font-black text-slate-900">{name}</h2>
          <p className="mt-2 text-slate-600">Toplam puanın</p>
          <p className="my-3 text-6xl font-black tabular-nums text-teal-700">{score}</p>
          <p className="text-sm text-slate-500">{timeLeft === 0 ? "Süre doldu." : "10 soruluk tur sona erdi."} Skor bu cihazdaki yarışma tablosuna kaydedildi.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button onClick={() => { setStarted(false); setFinished(false); setName(""); setScore(0); setIndex(0); setTimeLeft(360); setFeedback(""); }} className="rounded-xl bg-teal-700 px-5 py-3 font-bold text-white hover:bg-teal-800">Yeni yarışmacı</button>
            <button onClick={startGame} className="rounded-xl border border-slate-200 px-5 py-3 font-bold text-slate-700 hover:bg-slate-50">Aynı isimle tekrar oyna</button>
          </div>
        </section>
      )}

      <section className="mt-8 rounded-3xl border border-white bg-white/85 p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between gap-3"><h2 className="text-lg font-extrabold text-slate-900">🏅 Yarışma sıralaması</h2><span className="text-xs text-slate-500">Bu cihazda kayıtlı</span></div>
        {displayBoard.length ? <ol className="mt-4 space-y-2">{displayBoard.map((entry, i) => <li key={`${entry.name}-${entry.date}-${i}`} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"><span className="font-semibold text-slate-700">{i + 1}. {entry.name}</span><span className="font-black tabular-nums text-teal-700">{entry.score} puan</span></li>)}</ol> : <p className="mt-3 text-sm text-slate-500">Henüz tamamlanan yarışma yok. İlk sıraya adını yazdır!</p>}
      </section>
      <p className="mt-6 text-center text-xs text-slate-400">Fen ve Bilim Kulübü · 8. Sınıf Fen Bilimleri</p>
    </main>
  );
}
