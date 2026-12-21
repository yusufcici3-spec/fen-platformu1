'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import styles from './page.module.css';

const MicroscopeScene = dynamic(() => import('./MicroscopeScene'), {
  ssr: false,
  loading: () => <div className={styles.sceneLoading}>Mikroskop hazırlanıyor…</div>,
});

type Sample = { id: string; name: string; emoji: string; title: string; description: string; hint: string; color: string };
const samples: Sample[] = [
  { id: 'onion', name: 'Soğan zarı', emoji: '🧅', title: 'Soğan zarı hücreleri', description: 'Soğan zarının gerçek mikroskop görüntüsünü incele. Uzun, tuğla dizisi gibi sıralanmış hücreleri ve belirgin hücre duvarlarını gözlemle.', hint: 'Soğan zarı hücreleri bitki hücresidir. Belirgin hücre duvarları hücrelere köşeli ve düzenli bir görünüm verir.', color: '#d9b4f2' },
  { id: 'rose', name: 'Gül yaprağı', emoji: '🌹', title: 'Gül yaprağı hücreleri', description: 'Gül taç yaprağının epidermisindeki birbirine bitişik, çokgen biçimli bitki hücrelerini gözlemle.', hint: 'Hücre duvarları bitki hücrelerinin sınırlarını belirginleştirir. Gül yaprağındaki hücreler de köşeli/poligonal görünebilir.', color: '#e9a0b8' },
  { id: 'cheek', name: 'Yanak hücresi', emoji: '🔬', title: 'Yanak epitel hücreleri', description: 'Hayvan hücrelerini temsil eden yassı, yuvarlağa yakın ve düzensiz şekilli hücreleri; ortalarındaki çekirdekleri incele.', hint: 'Hayvan hücrelerinde hücre duvarı bulunmaz. Bu nedenle hücre sınırları bitki hücrelerindeki gibi köşeli ve düzenli değildir.', color: '#9bc9ef' },
  { id: 'pond', name: 'Gölet suyu', emoji: '💧', title: 'Gölet suyundaki canlılar', description: 'Gölet suyunda bulunabilen tek hücreli canlıları ve algleri temsil eden farklı şekilleri gözlemle.', hint: 'Gölet suyunda farklı mikroskobik canlılar bulunabilir. Ekrandaki canlılar öğretim amaçlı temsili çizimlerdir.', color: '#78d5d1' },
  { id: 'mold', name: 'Küflü ekmek', emoji: '🍞', title: 'Ekmek küfü', description: 'Küf mantarlarının ipliksi hiflerini ve uçlarında oluşan spor yapılarını incele.', hint: 'Küf mantarları hif adı verilen ipliksi yapılardan oluşur. Gerçek küflü ekmeği koklama veya çıplak elle tutma.', color: '#a7c76a' },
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
  const shapes = useMemo(() => Array.from({ length: 46 }, (_, i) => ({
    x: (i * 37 + 11) % 94 + 3,
    y: (i * 61 + 17) % 94 + 3,
    size: 3 + ((i * 13) % 8),
    rotate: (i * 29) % 180,
    delay: (i % 9) * -0.7,
  })), [sampleId]);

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
            <div className={`${styles.specimen} ${styles[sampleId]}`} style={{ transform: `scale(${0.78 + zoom * 0.25})`, filter: `blur(${Math.max(0, Math.abs(focus - 55) / 14)}px)` }}>
              {shapes.map((shape, i) => <span key={`${sampleId}-${i}`} className={`${styles.particle} ${running ? styles.moving : ''}`} style={{ left: `${shape.x}%`, top: `${shape.y}%`, width: `${shape.size * (0.65 + zoom * 0.24)}px`, height: `${shape.size * (0.65 + zoom * 0.24)}px`, transform: `rotate(${shape.rotate}deg)`, animationDelay: `${shape.delay}s` }} />)}
              {sampleId === 'onion' && Array.from({ length: 28 }, (_, i) => <span key={`onion-cell-${i}`} className={styles.onionCell} style={{ left: `${(i % 7) * 14 + 2}%`, top: `${Math.floor(i / 7) * 24 + 2}%`, transform: `rotate(${(i % 5) - 2}deg)` }}><i /></span>)}
              {sampleId === 'rose' && Array.from({ length: 18 }, (_, i) => <span key={`rose-cell-${i}`} className={styles.roseCell} style={{ left: `${(i % 6) * 16 + 2}%`, top: `${Math.floor(i / 6) * 30 + 4}%`, transform: `rotate(${(i * 11) % 18 - 9}deg)` }}><i /></span>)}
              {sampleId === 'cheek' && Array.from({ length: 15 }, (_, i) => <span key={`cheek-cell-${i}`} className={styles.cheekCell} style={{ left: `${(i * 29) % 82 + 4}%`, top: `${(i * 43) % 82 + 4}%`, width: `${13 + (i % 4) * 2}%`, height: `${10 + (i % 3) * 3}%`, transform: `rotate(${(i * 17) % 40 - 20}deg)` }}><i /></span>)}
              {sampleId === 'pond' && Array.from({ length: 12 }, (_, i) => <span key={`microbe-${i}`} className={styles.microbe} style={{ left: `${(i * 31) % 84 + 4}%`, top: `${(i * 47) % 84 + 4}%`, transform: `rotate(${i * 31}deg)` }}><i /></span>)}
              {sampleId === 'mold' && Array.from({ length: 7 }, (_, i) => <span key={`mold-${i}`} className={styles.hypha} style={{ left: `${8 + i * 13}%`, top: `${20 + (i % 3) * 22}%`, transform: `rotate(${i * 27}deg)` }}><i /></span>)}
              {sampleId === 'leaf' && Array.from({ length: 7 }, (_, i) => <span key={`stoma-${i}`} className={styles.stoma} style={{ left: `${12 + (i % 3) * 29}%`, top: `${12 + Math.floor(i / 3) * 34}%`, transform: `rotate(${i * 21}deg)` }} />)}

            </div>
            <div className={styles.viewVignette} />
            {showLabels && <div className={styles.viewLabel}>{sample.title}<small>{zoom * 100}× model büyütme</small></div>}
            <div className={styles.scaleMark}>└──── 100 µm (temsili)</div>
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
          <p className={styles.disclaimer}>Soğan zarı görüntüsü gerçek mikroskop fotoğrafıdır; diğer örnekler öğretim amaçlı temsili modellerdir.</p>
        </section>

        <aside className={styles.infoPanel}>
          <div className={styles.infoIcon}>{sample.emoji}</div><div className={styles.eyebrow}>SEÇİLİ PREPARAT</div><h2>{sample.title}</h2><p>{sample.description}</p>
          <div className={styles.discovery}><strong>🔍 Neye dikkat etmelisin?</strong><p>{sample.hint}</p></div>
          <div className={styles.miniQuiz}><strong>🧠 Kendini dene</strong><p>{sampleId === 'onion' || sampleId === 'rose' ? 'Bitki hücrelerinin köşeli görünmesini sağlayan yapı nedir?' : sampleId === 'cheek' ? 'Hayvan hücresinde hücre duvarı var mıdır?' : sampleId === 'pond' ? 'Gölet suyunda mikroskobik canlılar bulunabilir mi?' : 'Küf mantar mıdır, bitki midir?'}</p><details><summary>Cevabı gör</summary><p>{sampleId === 'onion' || sampleId === 'rose' ? 'Hücre duvarları hücreye belirgin sınırlar ve köşeli bir görünüm kazandırır.' : sampleId === 'cheek' ? 'Hayır. Hayvan hücrelerinde hücre duvarı bulunmaz.' : sampleId === 'pond' ? 'Evet, gölet suyunda mikroskobik canlılar bulunabilir.' : 'Küf, mantarlar grubundadır.'}</p></details></div>
        </aside>
      </section>
      <footer className={styles.footer}>Fen Platformu • 5. sınıf fen bilimleri • Soğan zarı fotoğrafı: Logan Rickert, CC BY 2.0 (Wikimedia Commons).</footer>
    </main>
  );
}
