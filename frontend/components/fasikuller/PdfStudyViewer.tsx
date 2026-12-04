"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { KelimeGrubu } from "@/lib/fasikulKelimeler";

declare global {
  interface Window {
    pdfjsLib?: {
      GlobalWorkerOptions: { workerSrc: string };
      getDocument: (source: string) => { promise: Promise<any> };
    };
  }
}

type PageLayer = { page: number; canvas: HTMLCanvasElement };
const COLORS = [
  { label: "Siyah", value: "#172033" },
  { label: "Kırmızı", value: "#e53935" },
  { label: "Mavi", value: "#2563eb" },
  { label: "Yeşil", value: "#159447" },
  { label: "Mor", value: "#9333ea" },
  { label: "Turuncu", value: "#ea580c" },
];

export default function PdfStudyViewer({ url, title, wordGroups = [] }: { url: string; title: string; wordGroups?: KelimeGrubu[] }) {
  const [groupIndex, setGroupIndex] = useState(0);
  const group = wordGroups[groupIndex] ?? wordGroups[0];
  const hostRef = useRef<HTMLDivElement>(null);
  const bankRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<PageLayer[]>([]);
  const historyRef = useRef<Map<number, ImageData[]>>(new Map());
  const activePageRef = useRef<number | null>(null);
  const lastPageRef = useRef<number | null>(null);
  const [color, setColor] = useState("#2563eb");
  const [tool, setTool] = useState<"pen" | "eraser">("pen");
  const [lineWidth, setLineWidth] = useState(3);
  const toolRef = useRef(tool);
  const colorRef = useRef(color);
  const widthRef = useRef(lineWidth);
  toolRef.current = tool;
  colorRef.current = color;
  widthRef.current = lineWidth;
  const [status, setStatus] = useState("PDF hazırlanıyor…");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let script: HTMLScriptElement | null = null;

    const renderPdf = async () => {
      try {
        if (!window.pdfjsLib) {
          script = document.querySelector<HTMLScriptElement>('script[data-pdfjs="true"]');
          if (!script) {
            script = document.createElement("script");
            script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
            script.async = true;
            script.dataset.pdfjs = "true";
            document.head.appendChild(script);
          }
          await new Promise<void>((resolve, reject) => {
            if (window.pdfjsLib) return resolve();
            script!.addEventListener("load", () => resolve(), { once: true });
            script!.addEventListener("error", () => reject(new Error("PDF görüntüleyici yüklenemedi.")), { once: true });
          });
        }
        if (cancelled || !window.pdfjsLib || !hostRef.current) return;
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        const pdf = await window.pdfjsLib.getDocument(url).promise;
        if (cancelled || !hostRef.current) return;
        hostRef.current.innerHTML = "";
        layersRef.current = [];
        const width = Math.min(hostRef.current.clientWidth || 900, 900);

        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
          if (cancelled) return;
          const page = await pdf.getPage(pageNumber);
          const baseViewport = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: width / baseViewport.width });
          const wrapper = document.createElement("div");
          wrapper.className = "relative mx-auto mb-5 w-full overflow-hidden rounded-lg bg-white shadow-md";
          wrapper.style.maxWidth = `${viewport.width}px`;
          wrapper.style.aspectRatio = `${viewport.width} / ${viewport.height}`;
          wrapper.style.containerType = "inline-size";
          wrapper.dataset.page = String(pageNumber);
          wrapper.style.scrollMarginTop = "80px";

          const pdfCanvas = document.createElement("canvas");
          pdfCanvas.className = "block h-full w-full";
          pdfCanvas.width = Math.floor(viewport.width);
          pdfCanvas.height = Math.floor(viewport.height);
          const overlay = document.createElement("canvas");
          overlay.className = "absolute inset-0 h-full w-full touch-none";
          overlay.width = pdfCanvas.width;
          overlay.height = pdfCanvas.height;
          overlay.style.cursor = "crosshair";
          wrapper.appendChild(pdfCanvas);
          wrapper.appendChild(overlay);
          hostRef.current.appendChild(wrapper);
          await page.render({ canvasContext: pdfCanvas.getContext("2d"), viewport }).promise;
          layersRef.current.push({ page: pageNumber, canvas: overlay });
          historyRef.current.set(pageNumber, []);

          overlay.addEventListener("pointerdown", (event) => {
            const context = overlay.getContext("2d");
            if (!context) return;
            const rect = overlay.getBoundingClientRect();
            const x = (event.clientX - rect.left) * (overlay.width / rect.width);
            const y = (event.clientY - rect.top) * (overlay.height / rect.height);
            const history = historyRef.current.get(pageNumber) ?? [];
            history.push(context.getImageData(0, 0, overlay.width, overlay.height));
            if (history.length > 30) history.shift();
            historyRef.current.set(pageNumber, history);
            activePageRef.current = pageNumber;
            lastPageRef.current = pageNumber;
            overlay.setPointerCapture(event.pointerId);
            context.beginPath();
            context.moveTo(x, y);
            context.lineCap = "round";
            context.lineJoin = "round";
            context.lineWidth = toolRef.current === "eraser" ? 22 : widthRef.current;
            context.globalCompositeOperation = toolRef.current === "eraser" ? "destination-out" : "source-over";
            context.strokeStyle = colorRef.current;
            context.lineTo(x + 0.1, y + 0.1);
            context.stroke();
          });
          overlay.addEventListener("pointermove", (event) => {
            if (activePageRef.current !== pageNumber) return;
            const context = overlay.getContext("2d");
            if (!context) return;
            const rect = overlay.getBoundingClientRect();
            context.lineTo((event.clientX - rect.left) * (overlay.width / rect.width), (event.clientY - rect.top) * (overlay.height / rect.height));
            context.stroke();
          });
          const stop = () => { activePageRef.current = null; };
          overlay.addEventListener("pointerup", stop);
          overlay.addEventListener("pointercancel", stop);
          overlay.addEventListener("lostpointercapture", stop);
        }
        if (!cancelled) {
          setReady(true);
          setStatus(`${pdf.numPages} sayfa hazır. Sayfanın üzerine yazabilirsin.`);
        }
      } catch (error) {
        if (!cancelled) setStatus(error instanceof Error ? error.message : "PDF açılırken bir sorun oluştu.");
      }
    };

    setReady(false);
    setStatus("PDF hazırlanıyor…");
    renderPdf();
    return () => { cancelled = true; };
  }, [url]);

  const undo = () => {
    const page = lastPageRef.current;
    const layer = layersRef.current.find((item) => item.page === page);
    if (!layer) return;
    const history = historyRef.current.get(layer.page) ?? [];
    const previous = history.pop();
    if (previous) layer.canvas.getContext("2d")?.putImageData(previous, 0, 0);
  };

  // Kelimeyi (yeni ya da sayfaya bırakılmış) parmakla/fareyle sürükler.
  const startDrag = (word: string, event: PointerEvent, existing?: HTMLElement) => {
    event.preventDefault();
    const ghost = document.createElement("div");
    ghost.textContent = word;
    ghost.className = "pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg bg-beaker px-3 py-1.5 text-sm font-bold text-white shadow-lg";
    document.body.appendChild(ghost);
    if (existing) existing.style.opacity = "0.3";
    let x = event.clientX;
    let y = event.clientY;
    let frame = 0;
    const place = () => { ghost.style.left = `${x}px`; ghost.style.top = `${y - 12}px`; };
    // Ekranın alt/üst kenarına yaklaşınca sayfa kendiliğinden kayar.
    const scroll = () => {
      const bottom = bankRef.current?.getBoundingClientRect().top ?? window.innerHeight;
      if (y < bottom) leftBank = true;
      if (leftBank && y > bottom - 50 && y < bottom) window.scrollBy({ top: 9, behavior: "instant" as ScrollBehavior });
      else if (leftBank && y < 90) window.scrollBy({ top: -9, behavior: "instant" as ScrollBehavior });
      frame = requestAnimationFrame(scroll);
    };
    let moved = false;
    let leftBank = false;
    const move = (e: PointerEvent) => {
      if (e.pointerId !== event.pointerId) return;
      x = e.clientX;
      y = e.clientY;
      if (!moved && Math.hypot(x - event.clientX, y - event.clientY) > 8) { moved = true; frame = requestAnimationFrame(scroll); }
      place();
    };
    const end = (e: PointerEvent) => {
      if (e.pointerId !== event.pointerId) return;
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      ghost.remove();
      if (existing) existing.style.opacity = "1";
      if (e.type === "pointercancel" || !moved) return;
      // Kelime, parmağın hemen üstünde görünen etiketin olduğu yere bırakılır.
      const dropY = e.clientY - 24;
      const target = document.elementFromPoint(e.clientX, dropY)?.closest<HTMLElement>("[data-page]");
      if (!target || !hostRef.current?.contains(target)) { existing?.remove(); return; }
      const rect = target.getBoundingClientRect();
      const label = existing ?? createLabel(word);
      label.style.left = `${((e.clientX - rect.left) / rect.width) * 100}%`;
      label.style.top = `${((dropY - rect.top) / rect.height) * 100}%`;
      target.appendChild(label);
    };
    place();
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  };

  const createLabel = (word: string) => {
    const label = document.createElement("div");
    label.textContent = word;
    label.dataset.word = "true";
    label.className = "absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none select-none whitespace-nowrap rounded bg-yellow-100/90 px-1 font-bold leading-tight text-blue-700 ring-1 ring-blue-300";
    label.style.fontSize = "2.2cqw";
    label.addEventListener("pointerdown", (e) => startDrag(word, e, label));
    return label;
  };

  const goToPage = (index: number) => {
    setGroupIndex(index);
    hostRef.current?.querySelector(`[data-page="${wordGroups[index].sayfa}"]`)?.scrollIntoView({ behavior: "smooth" });
  };

  const clearAll = () => {
    if (!window.confirm("Bu PDF üzerindeki bütün çizimleri ve kelimeleri silmek istiyor musun?")) return;
    hostRef.current?.querySelectorAll("[data-word]").forEach((el) => el.remove());
    layersRef.current.forEach(({ page, canvas }) => {
      canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
      historyRef.current.set(page, []);
    });
  };

  return (
    <section className={`${group ? "mb-44 " : ""}rounded-2xl border border-lab-paperLine bg-white p-3 shadow-sm dark:border-white/10 dark:bg-lab-inkSoft sm:p-5`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold">{title}</h2>
          <p className="text-xs text-lab-inkMuted dark:text-lab-paper/60">Dijital çalışma alanı</p>
        </div>
        <a href={url} download className="rounded-full border border-beaker px-3 py-2 text-sm font-semibold text-beaker-dark dark:text-beaker-light">PDF indir</a>
      </div>

      <div className={`${group ? "" : "sticky top-2 "}z-20 mb-4 rounded-xl border border-lab-paperLine bg-white/95 p-3 shadow-md backdrop-blur dark:border-white/10 dark:bg-lab-inkSoft/95`}>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setTool("pen")} aria-pressed={tool === "pen"} className={`rounded-lg px-3 py-2 text-sm font-semibold ${tool === "pen" ? "bg-beaker text-white" : "border border-lab-paperLine dark:border-white/15"}`}>✏️ Kalem</button>
          <button type="button" onClick={() => setTool("eraser")} aria-pressed={tool === "eraser"} className={`rounded-lg px-3 py-2 text-sm font-semibold ${tool === "eraser" ? "bg-beaker text-white" : "border border-lab-paperLine dark:border-white/15"}`}>🧽 Silgi</button>
          <button type="button" onClick={undo} disabled={!ready} className="rounded-lg border border-lab-paperLine px-3 py-2 text-sm font-semibold disabled:opacity-40 dark:border-white/15">↶ Geri al</button>
          <button type="button" onClick={clearAll} disabled={!ready} className="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-600 disabled:opacity-40">Temizle</button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold">Renk:</span>
          {COLORS.map((item) => (
            <button key={item.value} type="button" title={item.label} aria-label={item.label} aria-pressed={color === item.value} onClick={() => { setColor(item.value); setTool("pen"); }} className={`h-7 w-7 rounded-full border-2 ${color === item.value ? "scale-110 border-beaker ring-2 ring-beaker/30" : "border-white shadow"}`} style={{ backgroundColor: item.value }} />
          ))}
          <label className="ml-auto flex items-center gap-2 text-xs">
            Kalem kalınlığı
            <input type="range" min="1" max="10" value={lineWidth} onChange={(event) => setLineWidth(Number(event.target.value))} className="w-20" />
          </label>
        </div>
      </div>

      <p role="status" className="mb-3 text-sm text-lab-inkMuted dark:text-lab-paper/60">{status}</p>
      <div ref={hostRef} className="space-y-4" />
      <p className="mt-3 text-xs text-lab-inkMuted dark:text-lab-paper/60">Not: Çizimler bu oturumdaki çalışma alanında tutulur. Sayfayı yenilersen çizimler silinir; önemli çalışmalarını PDF olarak indirip saklayabilirsin.</p>
        {group && (
          <div ref={bankRef} className="fixed inset-x-0 bottom-0 z-40 border-t border-lab-paperLine bg-white/95 p-2 shadow-[0_-4px_16px_rgba(0,0,0,0.12)] backdrop-blur dark:border-white/10 dark:bg-lab-inkSoft/95">
          <div className="mx-auto max-w-5xl">
            <div className="flex gap-1.5 overflow-x-auto">
              {wordGroups.map((g, i) => (
                <button key={g.baslik} type="button" disabled={!ready} onClick={() => goToPage(i)} aria-pressed={g === group} className={`rounded-full px-3 py-1 text-xs font-semibold disabled:opacity-40 ${g === group ? "bg-beaker text-white" : "border border-lab-paperLine dark:border-white/15"}`}>{g.baslik}</button>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {group.kelimeler.map((word) => (
                <button key={word} type="button" disabled={!ready} onPointerDown={(e: ReactPointerEvent) => startDrag(word, e.nativeEvent)} className="cursor-grab touch-none select-none rounded-lg border border-blue-300 bg-yellow-100 px-2 py-1 text-xs sm:text-sm font-bold text-blue-700 disabled:opacity-40">{word}</button>
              ))}
            </div>
            <p className="mt-1 text-[11px] text-lab-inkMuted dark:text-lab-paper/60">Kelimeyi boşluğa sürükle. Silmek için buraya geri bırak.</p>
          </div>
          </div>
        )}
    </section>
  );
}
