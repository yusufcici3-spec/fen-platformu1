'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import styles from './page.module.css';
import SpecimenView, { UM_PER_UNIT, ZOOM_SCALE, type SpecimenId } from './SpecimenView';

const MicroscopeScene = dynamic(() => import('./MicroscopeScene'), {
  ssr: false,
  loading: () => <div className={styles.sceneLoading}>Mikroskop hazırlanıyor…</div>,
});

type Sample = { id: SpecimenId; name: string; emoji: string; title: string; description: string; hint: string; color: string; shape?: { label: string; text: string; round: boolean } };
const samples: Sample[] = [
  { id: 'onion', name: 'Soğan zarı', emoji: '🧅', title: 'Soğan zarı hücreleri', description: 'Soğan zarının gerçek mikroskop görüntüsünü incele. Uzun, tuğla dizisi gibi sıralanmış hücreleri ve belirgin hücre duvarlarını gözlemle.', hint: 'Soğan zarı hücreleri bitki hücresidir. Belirgin hücre duvarları hücrelere köşeli ve düzenli bir görünüm verir.', color: '#d9b4f2', shape: { label: 'KÖŞELİ', text: 'Hücre duvarı olduğu için hücreler köşeli görünür.', round: false } },
  { id: 'rose', name: 'Gül yaprağı', emoji: '🌹', title: 'Gül yaprağı hücreleri', description: 'Gül taç yaprağının üst derisi: pembe-kırmızı pigmentle dolu, birbirine bitişik, köşeli (çokgen) bitki hücreleri.', hint: 'Hücre duvarları bitki hücrelerinin sınırlarını belirginleştirir. Gül yaprağındaki hücreler de köşeli/poligonal görünebilir.', color: '#e9a0b8', shape: { label: 'KÖŞELİ', text: 'Bitki hücresinde hücre duvarı vardır, hücreler köşeli görünür.', round: false } },
  { id: 'cheek', name: 'Yanak hücresi', emoji: '🔬', title: 'Yanak epitel hücreleri', description: 'Metilen mavisiyle boyanmış, yuvarlak hayvan hücreleri. Her hücrenin ortasında koyu mavi bir çekirdek var.', hint: 'Hayvan hücrelerinde hücre duvarı bulunmaz. Bu nedenle hücre sınırları bitki hücrelerindeki gibi köşeli ve düzenli değildir.', color: '#9bc9ef', shape: { label: 'YUVARLAK', text: 'Hücre duvarı olmadığı için hücreler yuvarlak görünür.', round: true } },
  { id: 'pond', name: 'Gölet suyu', emoji: '💧', title: 'Gölet suyundaki canlılar', description: 'Hareket eden mikroskobik canlılar: terliksi hayvan (paramesyum), öglena, amip, volvoks, yosun ipliği ve diyatomlar.', hint: 'Gölet suyunda farklı mikroskobik canlılar bulunabilir. Ekrandaki canlılar öğretim amaçlı temsili çizimlerdir.', color: '#78d5d1' },
  { id: 'mold', name: 'Küflü ekmek', emoji: '🍞', title: 'Ekmek küfü', description: 'İnce, dallanan iplikler (hifler) ve uçlarında koyu renkli, yuvarlak spor keseleri görüyorsun.', hint: 'Küf mantarları hif adı verilen ipliksi yapılardan oluşur. Gerçek küflü ekmeği koklama veya çıplak elle tutma.', color: '#a7c76a' },
  { id: 'salt', name: 'Tuz kristalleri', emoji: '🧂', title: 'Tuz kristalleri', description: 'Küp şeklinde, düz yüzeyli ve keskin köşeli şeffaf kristaller. İç içe görünen kare, küpün arka yüzüdür.', hint: 'Kristallerin şekli, maddenin taneciklerinin düzenli dizilişinden gelir. Tuz kristali bir canlı değildir, hücresi yoktur.', color: '#b9d7ef' },
];

export default function MikroskopAnimasyonuPage() {
  const [sampleId, setSampleId] = useState('onion');
  const [zoom, setZoom] = useState(2);
  const [focus, setFocus] = useState(55);
  const [light, setLight] = useState(65);
  const [running, setRunning] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [looking, setLooking] = useState(false);
  const [arrived, setArrived] = useState(false);
  const stepBack = () => { setArrived(false); setLooking(false); };
  const sample = samples.find((s) => s.id === sampleId) ?? samples[0];
  const scale = (() => {
    const um = UM_PER_UNIT[sample.id];
    const z = ZOOM_SCALE[zoom - 1] ?? 1;
    const bar = [10, 20, 50, 100, 200, 500, 1000].filter((b) => (b / um) * z / 10 <= 26).pop() ?? 10;
    return { um: bar, pct: (bar / um) * z / 10 };
  })();
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/animasyonlar/5" className={styles.back}>← 5. Sınıf animasyonları</Link>
        <div className={styles.eyebrow}>5. SINIF • ETKİLEŞİMLİ FEN LABORATUVARI</div>
        <h1>🔬 Mikroskop Masası</h1>
        <p>Preparatını seç, büyütmeyi ve ışığı ayarla, mikroskopla keşfe çık!</p>
      </header>

      <section className={styles.layout}>
        <aside className={styles.panel}>
          <h2>1. Preparat seç</h2>
          <p className={styles.muted}>İncelemek istediğin örneğe dokun.</p>
          <div className={styles.samples}>
            {samples.map((s) => (
              <button key={s.id} type="button" onClick={() => setSampleId(s.id)} className={`${styles.sampleButton} ${sampleId === s.id ? styles.selected : ''}`} aria-pressed={sampleId === s.id}>
                <span className={styles.sampleEmoji}>{s.emoji}</span><span>{s.name}</span><span className={styles.sampleArrow}>{sampleId === s.id ? '✓' : '›'}</span>
              </button>
            ))}
          </div>
          <div className={styles.note}><strong>Güvenli gözlem</strong><br />Bu ekranda örneklerin temsili modellerini inceliyorsun. Gerçek küf veya gölet suyu örneklerini öğretmen gözetimi olmadan toplama ya da inceleme.</div>
        </aside>

        <section className={styles.scopePanel} aria-label="Mikroskop görüntüsü ve kontrolleri">
          <div className={styles.scopeTop}><div><span className={styles.liveDot} /> CANLI GÖRÜNTÜ MODELİ</div><button className={styles.smallButton} onClick={() => { setZoom(2); setFocus(55); setLight(65); setRunning(true); }}>↺ Sıfırla</button></div>
          <div className={styles.stage3d}>
            <MicroscopeScene sampleColor={sample.color} looking={looking} onPick={() => setLooking(true)} onArrived={() => setArrived(true)} />
            {!looking && (
              <div className={styles.sceneHint}>
                <span>🖱️ Sürükleyerek döndür · mikroskopa dokun, okülerden bak</span>
                <button type="button" className={styles.primary} onClick={() => setLooking(true)}>👁 Okülerden bak</button>
              </div>
            )}
            {looking && !arrived && <div className={styles.sceneHint}><span>Okülere yaklaşılıyor…</span></div>}
            <div className={`${styles.eyeOverlay} ${arrived ? styles.eyeOn : ''}`} aria-hidden={!arrived}>
              <div className={styles.eyeWrap}>
          <div className={styles.microscopeView}  style={{ ['--sample-color' as string]: sample.color, ['--light' as string]: `${light}%`, ['--focus' as string]: `${(100-focus)/18}px` }}>
            {sampleId === 'onion'
              ? <div className={`${styles.specimen} ${styles.onion}`} style={{ transform: `scale(${0.78 + zoom * 0.25})`, filter: `blur(${Math.max(0, Math.abs(focus - 55) / 14)}px)` }} />
              : <SpecimenView id={sample.id} zoom={zoom} focus={focus} light={light} running={running} />}
            <div className={styles.viewVignette} />
            {showLabels && <div className={styles.viewLabel}>{sample.title}<small>{zoom * 100}× model büyütme</small></div>}
            {sampleId !== 'onion' && <div className={styles.dragHint}>✋ Sürükle: preparatı kaydır</div>}
            {sampleId !== 'onion' && <div className={styles.scaleMark}><i style={{ width: `${scale.pct}%` }} />{scale.um} µm</div>}
          </div>
              </div>
              <button type="button" className={styles.backButton} onClick={stepBack}>← Masaya dön</button>
            </div>
          </div>
          <div className={styles.controlGrid}>
            <label className={styles.control}><span><b>🔎 Büyütme</b><strong>{zoom * 100}×</strong></span><input aria-label="Büyütme" type="range" min="1" max="4" step="1" value={zoom} onChange={(e) => setZoom(Number(e.target.value))} /><span className={styles.rangeEnds}><small>100×</small><small>400×</small></span></label>
            <label className={styles.control}><span><b>☀️ Işık</b><strong>%{light}</strong></span><input aria-label="Işık şiddeti" type="range" min="10" max="100" value={light} onChange={(e) => setLight(Number(e.target.value))} /><span className={styles.rangeEnds}><small>Az</small><small>Çok</small></span></label>
            <label className={styles.control}><span><b>🎯 Odak</b><strong>{focus < 40 ? 'Yakın' : focus > 70 ? 'Uzak' : 'Netlik'}</strong></span><input aria-label="Odak ayarı" type="range" min="10" max="100" value={focus} onChange={(e) => setFocus(Number(e.target.value))} /><span className={styles.rangeEnds}><small>Odakla</small><small>Netleştir</small></span></label>
          </div>
          <div className={styles.actions}><button type="button" className={styles.primary} onClick={() => setRunning(!running)}>{running ? 'Ⅱ Hareketi durdur' : '▶ Hareketi başlat'}</button><button type="button" className={styles.secondary} onClick={() => setShowLabels(!showLabels)}>{showLabels ? 'Etiketleri gizle' : 'Etiketleri göster'}</button></div>
          <p className={styles.disclaimer}>Soğan zarı görüntüsü gerçek mikroskop fotoğrafıdır; diğer örnekler gerçek mikroskop görüntülerine benzetilmiş bilgisayar çizimleridir.</p>
        </section>

        <aside className={styles.infoPanel}>
          <div className={styles.infoIcon}>{sample.emoji}</div><div className={styles.eyebrow}>SEÇİLİ PREPARAT</div><h2>{sample.title}</h2><p>{sample.description}</p>
          {sample.shape && <div className={`${styles.shapeTag} ${sample.shape.round ? styles.shapeRound : styles.shapeAngular}`}><b>{sample.shape.round ? '⚪' : '⬛'} {sample.shape.label}</b><span>{sample.shape.text}</span></div>}
          <div className={styles.discovery}><strong>🔍 Neye dikkat etmelisin?</strong><p>{sample.hint}</p></div>
          <div className={styles.miniQuiz}><strong>🧠 Kendini dene</strong><p>{sampleId === 'onion' || sampleId === 'rose' ? 'Bitki hücrelerinin köşeli görünmesini sağlayan yapı nedir?' : sampleId === 'cheek' ? 'Hayvan hücresinde hücre duvarı var mıdır?' : sampleId === 'salt' ? 'Tuz kristallerinin belirgin geometrik şekli neyi gösterir?' : sampleId === 'pond' ? 'Gölet suyunda mikroskobik canlılar bulunabilir mi?' : 'Küf mantar mıdır, bitki midir?'}</p><details><summary>Cevabı gör</summary><p>{sampleId === 'onion' || sampleId === 'rose' ? 'Hücre duvarları hücreye belirgin sınırlar ve köşeli bir görünüm kazandırır.' : sampleId === 'cheek' ? 'Hayır. Hayvan hücrelerinde hücre duvarı bulunmaz.' : sampleId === 'salt' ? 'Taneciklerin düzenli bir yapı oluşturduğunu.' : sampleId === 'pond' ? 'Evet, gölet suyunda mikroskobik canlılar bulunabilir.' : 'Küf, mantarlar grubundadır.'}</p></details></div>
        </aside>
      </section>
      <footer className={styles.footer}>Fen Platformu • 5. sınıf fen bilimleri • Kendi mikroskop gözleminizden alınan fotoğraf.</footer>
    </main>
  );
}
