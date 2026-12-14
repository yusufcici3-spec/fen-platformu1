"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

const classes = [5, 6, 7, 8] as const;

const fifthGradeActivities = [
  { title: "Hayvan Hücresi ve Organelleri", image: "/etkinlik-sayfalari/5/hayvan-hucresi.png" },
  { title: "İskelet Sistemi", image: "/etkinlik-sayfalari/5/iskelet-sistemi.png" },
  { title: "Bitki Hücresi ve Organelleri", image: "/etkinlik-sayfalari/5/bitki-hucresi.png" },
];

const sixthGradeActivities = [
  { title: "Çiçeğin Kısımları", image: "/etkinlik-sayfalari/6/cicegin-kisimlari.svg" },
];

const eighthGradeActivities = [
  { title: "Periyodik Cetvel", image: "/etkinlik-sayfalari/8/periyodik-cetvel.png" },
];

const seventhGradeActivities = [
  { title: "Solunum Sistemi", image: "/etkinlik-sayfalari/7/solunum-sistemi.png" },
  { title: "Dolaşım Sistemi", image: "/etkinlik-sayfalari/7/dolasim-sistemi.png" },
  { title: "Boşaltım Sistemi", image: "/etkinlik-sayfalari/7/bosaltim-sistemi.png" },
  { title: "Sindirim Sistemi", image: "/etkinlik-sayfalari/7/sindirim-sistemi.png" },
];

type Activity = { title: string; image: string };
type DrawMode = "pen" | "eraser";

function WorksheetViewer({ activity, onClose }: { activity: Activity; onClose: () => void }) {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const [mode, setMode] = useState<DrawMode>("pen");
  const [penColor, setPenColor] = useState("#e11d48");
  const [hasMarks, setHasMarks] = useState(false);

  useEffect(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!image || !canvas) return;

    const sizeCanvas = () => {
      if (!image.naturalWidth || !image.naturalHeight) return;
      const oldCanvas = document.createElement("canvas");
      oldCanvas.width = canvas.width;
      oldCanvas.height = canvas.height;
      oldCanvas.getContext("2d")?.drawImage(canvas, 0, 0);
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d");
      if (context && oldCanvas.width && oldCanvas.height) {
        context.drawImage(oldCanvas, 0, 0, canvas.width, canvas.height);
      }
    };

    if (image.complete) sizeCanvas();
    image.addEventListener("load", sizeCanvas);
    return () => image.removeEventListener("load", sizeCanvas);
  }, [activity.image]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const getPoint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const startDrawing = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    const point = getPoint(event);
    context.beginPath();
    context.moveTo(point.x, point.y);
    context.lineCap = "round";
    context.lineJoin = "round";
    context.strokeStyle = penColor;
    context.globalCompositeOperation = mode === "eraser" ? "destination-out" : "source-over";
    const rect = canvas.getBoundingClientRect();
    context.lineWidth = Math.max(3, (canvas.width / rect.width) * (mode === "eraser" ? 22 : 3.5));
    drawingRef.current = true;
  };

  const draw = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    event.preventDefault();
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const point = getPoint(event);
    context.lineTo(point.x, point.y);
    context.stroke();
    setHasMarks(true);
  };

  const stopDrawing = () => {
    drawingRef.current = false;
  };

  const clearMarks = () => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    setHasMarks(false);
  };

  const downloadMarked = () => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!image || !canvas) return;
    const output = document.createElement("canvas");
    output.width = image.naturalWidth;
    output.height = image.naturalHeight;
    const context = output.getContext("2d");
    if (!context) return;
    context.drawImage(image, 0, 0);
    context.drawImage(canvas, 0, 0);
    const link = document.createElement("a");
    link.download = activity.title.toLocaleLowerCase("tr").replaceAll(" ", "-") + "-isaretli.png";
    link.href = output.toDataURL("image/png");
    link.click();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-black/95"
      role="dialog"
      aria-modal="true"
      aria-label={activity.title}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="absolute inset-x-0 top-0 z-10 flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/15 bg-slate-950/90 px-2 py-2 text-white backdrop-blur sm:px-4">
        <div className="min-w-0">
          <h2 className="truncate text-sm font-bold sm:text-base">{activity.title}</h2>
          <p className="text-xs text-slate-300">Tam ekran çalışma kâğıdı · Parmağınla veya fareyle işaretle</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setMode("pen")} aria-pressed={mode === "pen"} className={`rounded-lg px-3 py-2 text-sm font-bold ${mode === "pen" ? "bg-rose-600 text-white" : "bg-slate-700 text-white"}`}>✎ Kalem</button>
          <label className={`flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-bold ${mode === "pen" ? "bg-slate-700" : "bg-slate-800 opacity-70"}`}>
            Renk <input aria-label="Kalem rengi seç" type="color" value={penColor} onChange={(event) => { setPenColor(event.target.value); setMode("pen"); }} className="h-7 w-8 cursor-pointer rounded border-0 bg-transparent p-0" />
          </label>
          <button type="button" onClick={() => setMode("eraser")} aria-pressed={mode === "eraser"} className={`rounded-lg px-3 py-2 text-sm font-bold ${mode === "eraser" ? "bg-rose-600 text-white" : "bg-slate-700 text-white"}`}>Silgi</button>
          <button type="button" onClick={clearMarks} className="rounded-lg bg-slate-700 px-3 py-2 text-sm font-bold text-white">Temizle</button>
          <button type="button" onClick={downloadMarked} className="rounded-lg bg-teal-600 px-3 py-2 text-sm font-bold text-white">Kaydet</button>
          <button type="button" onClick={onClose} aria-label="Kapat" className="rounded-lg bg-white/15 px-3 py-2 text-lg font-bold text-white">✕</button>
        </div>
      </div>
      <div className="flex h-full min-h-0 flex-1 items-center justify-center overflow-hidden px-0 pb-0 pt-14 sm:pt-16">
        <div className="relative flex h-full w-full items-center justify-center">
          <img
            ref={imageRef}
            src={activity.image}
            alt={activity.title}
            draggable={false}
            className="block h-full max-h-full w-auto max-w-full select-none object-contain"
            onLoad={() => {
              const image = imageRef.current;
              const canvas = canvasRef.current;
              if (image && canvas && (canvas.width !== image.naturalWidth || canvas.height !== image.naturalHeight)) {
                canvas.width = image.naturalWidth;
                canvas.height = image.naturalHeight;
              }
            }}
          />
          <canvas
            ref={canvasRef}
            aria-label="Görsel üzerinde kalemle işaretleme alanı"
            className="absolute inset-0 h-full w-full touch-none"
            onPointerDown={startDrawing}
            onPointerMove={draw}
            onPointerUp={stopDrawing}
            onPointerCancel={stopDrawing}
            onLostPointerCapture={stopDrawing}
          />
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 z-10 bg-slate-950/80 px-3 py-1.5 text-center text-xs text-slate-300 backdrop-blur">
        {mode === "pen" ? "Kalem açık: görselin üzerine çizim yapabilirsin." : "Silgi açık: kaldırmak istediğin çizgilerin üzerinden geç."}
        {hasMarks ? " İşaretlerini Kaydet düğmesiyle indirebilirsin." : ""}
      </div>
    </div>
  );
}

function ActivityGrid({ activities }: { activities: Activity[] }) {
  const [activeActivity, setActiveActivity] = useState<Activity | null>(null);

  const closeViewer = useCallback(() => setActiveActivity(null), []);

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {activities.map((activity) => (
          <article key={activity.image} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setActiveActivity(activity)}
              aria-label={activity.title + " görselini büyüt ve işaretle"}
              className="group block w-full cursor-zoom-in bg-white p-2"
            >
              <img src={activity.image} alt={activity.title + " çalışma kâğıdı"} loading="lazy" className="aspect-[9/16] w-full object-contain transition group-hover:scale-[1.01]" />
              <span className="mt-2 block text-sm font-semibold text-teal-700 dark:text-teal-300">⤢ Büyüt ve kalemle işaretle</span>
            </button>
            <div className="p-4 pt-1">
              <h3 className="font-bold text-slate-900 dark:text-white">{activity.title}</h3>
            </div>
          </article>
        ))}
      </div>
      {activeActivity && <WorksheetViewer activity={activeActivity} onClose={closeViewer} />}
    </>
  );
}

export default function EtkinlikSayfalariPage() {
  const [selectedClass, setSelectedClass] = useState<number>(7);

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-50 to-white px-4 py-8 dark:from-slate-950 dark:to-slate-900 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-600">Fen ve Bilim Kulübü</p>
          <h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">Etkinlik Sayfaları</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Görsele dokunarak büyütebilir, kalemle işaretleyebilir ve işaretli hâlini kaydedebilirsin.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {classes.map((grade) => (
            <button
              key={grade}
              type="button"
              onClick={() => setSelectedClass(grade)}
              aria-pressed={selectedClass === grade}
              className={`rounded-2xl border-2 px-4 py-5 text-left shadow-sm transition hover:-translate-y-0.5 ${selectedClass === grade ? "border-teal-600 bg-teal-600 text-white" : "border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"}`}
            >
              <span className="block text-2xl font-black">{grade}. Sınıf</span>
              <span className={`mt-1 block text-sm ${selectedClass === grade ? "text-teal-50" : "text-slate-500 dark:text-slate-300"}`}>
                {grade === 5 ? "3 etkinlik sayfası" : grade === 6 ? "1 etkinlik sayfası" : grade === 7 ? "4 etkinlik sayfası" : grade === 8 ? "1 etkinlik sayfası" : "Etkinlikler"}
              </span>
            </button>
          ))}
        </div>

        {selectedClass === 5 ? (
          <section className="mt-8" aria-labelledby="grade-five-title">
            <h2 id="grade-five-title" className="mb-4 text-2xl font-extrabold text-slate-900 dark:text-white">5. Sınıf Etkinlikleri</h2>
            <ActivityGrid activities={fifthGradeActivities} />
          </section>
        ) : selectedClass === 6 ? (
          <section className="mt-8" aria-labelledby="grade-six-title">
            <h2 id="grade-six-title" className="mb-4 text-2xl font-extrabold text-slate-900 dark:text-white">6. Sınıf Etkinlikleri</h2>
            <ActivityGrid activities={sixthGradeActivities} />
          </section>
        ) : selectedClass === 7 ? (
          <section className="mt-8" aria-labelledby="grade-seven-title">
            <h2 id="grade-seven-title" className="mb-4 text-2xl font-extrabold text-slate-900 dark:text-white">7. Sınıf Etkinlikleri</h2>
            <ActivityGrid activities={seventhGradeActivities} />
          </section>
        ) : selectedClass === 8 ? (
          <section className="mt-8" aria-labelledby="grade-eight-title">
            <h2 id="grade-eight-title" className="mb-4 text-2xl font-extrabold text-slate-900 dark:text-white">8. Sınıf Etkinlikleri</h2>
            <ActivityGrid activities={eighthGradeActivities} />
          </section>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white/80 p-8 text-center dark:border-slate-700 dark:bg-slate-800/70">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">{selectedClass}. Sınıf</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Bu sınıfın etkinlik sayfaları yakında eklenecek.</p>
          </div>
        )}

        <div className="mt-8">
          <Link href="/" className="font-semibold text-teal-700 hover:underline dark:text-teal-300">← Ana sayfaya dön</Link>
        </div>
      </div>
    </main>
  );
}
