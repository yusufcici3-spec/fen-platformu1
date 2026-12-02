"use client";

import { useEffect, useRef, useState } from "react";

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

export default function PdfStudyViewer({ url, title }: { url: string; title: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<PageLayer[]>([]);
  const historyRef = useRef<Map<number, ImageData[]>>(new Map());
  const activeRef = useRef<{ page: number; x: number; y: number } | null>(null);\n  const lastPageRef = useRef<number | null>(null);\n  const toolRef = useRef<"pen" | "eraser">(tool);\n  const colorRef = useRef(color);\n  const widthRef = useRef(lineWidth);\n  toolRef.current = tool;\n  colorRef.current = color;\n  widthRef.current = lineWidth;
  const [color, setColor] = useState("#2563eb");
  const [tool, setTool] = useState<"pen" | "eraser">("pen");
  const [lineWidth, setLineWidth] = useState(3);
  const lastPageRef = useRef<number | null>(null);
  const toolRef = useRef<"pen" | "eraser">(tool);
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
            const point = { x: (event.clientX - rect.left) * (overlay.width / rect.width), y: (event.clientY - rect.top) * (overlay.height / rect.height) };
            const history = historyRef.current.get(pageNumber) ?? [];
            history.push(context.getImageData(0, 0, overlay.width, overlay.height));
            if (history.length > 30) history.shift();
            historyRef.current.set(pageNumber, history);
            activeRef.current = { page: pageNumber, ...point };
            lastPageRef.current = pageNumber;
            overlay.setPointerCapture(event.pointerId);
            context.beginPath();
            context.moveTo(point.x, point.y);
            context.lineCap = "round";
            context.lineJoin = "round";
            context.lineWidth = toolRef.current === "eraser" ? 22 : widthRef.current;
            context.globalCompositeOperation = toolRef.current === "eraser" ? "destination-out" : "source-over";
            context.strokeStyle = colorRef.current;
            context.lineTo(point.x + 0.1, point.y + 0.1);
            context.stroke();
          });
          overlay.addEventListener("pointermove", (event) => {
            if (!activeRef.current || activeRef.current.page !== pageNumber) return;
            const context = overlay.getContext("2d");
            if (!context) return;
            const rect = overlay.getBoundingClientRect();
            context.lineTo((event.clientX - rect.left) * (overlay.width / rect.width), (event.clientY - rect.top) * (overlay.height / rect.height));
            context.stroke();
          });
          const stop = () => { activeRef.current = null; };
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

  const getPosition = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (event.currentTarget.width / rect.width),
      y: (event.clientY - rect.top) * (event.currentTarget.height / rect.height),
    };
  };

  const startDrawing = (event: React.PointerEvent<HTMLCanvasElement>, page: number) => {
    if (!ready) return;
    const canvas = event.currentTarget;
    const context = canvas.getContext("2d");
    if (!context) return;
    const point = getPosition(event);
    const history = historyRef.current.get(page) ?? [];
    history.push(context.getImageData(0, 0, canvas.width, canvas.height));
    if (history.length > 30) history.shift();
    historyRef.current.set(page, history);
    activeRef.current = { page, ...point };
    canvas.setPointerCapture(event.pointerId);
    context.beginPath();
    context.moveTo(point.x, point.y);
    context.lineCap = "round";
    context.lineJoin = "round";
    context.lineWidth = tool === "eraser" ? 22 : lineWidth;
    context.globalCompositeOperation = tool === "eraser" ? "destination-out" : "source-over";
    context.strokeStyle = color;
    context.lineTo(point.x + 0.1, point.y + 0.1);
    context.stroke();
  };

  const draw = (event: React.PointerEvent<HTMLCanvasElement>, page: number) => {
    if (!activeRef.current || activeRef.current.page !== page) return;
    const context = event.currentTarget.getContext("2d");
    if (!context) return;
    const point = getPosition(event);
    context.lineTo(point.x, point.y);
    context.stroke();
  };

  const stopDrawing = () => {
    activeRef.current = null;
  };

  const undo = () => {
    const layer = layersRef.current[layersRef.current.length - 1];
    if (!layer) return;
    const history = historyRef.current.get(layer.page) ?? [];
    const previous = history.pop();
    if (!previous) return;
    layer.canvas.getContext("2d")?.putImageData(previous, 0, 0);
  };

  const clearAll = () => {
    if (!window.confirm("Bu PDF üzerindeki bütün çizimleri silmek istiyor musun?")) return;
    layersRef.current.forEach(({ page, canvas }) => {
      canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
      historyRef.current.set(page, []);
    });
  };

  return (
    <section className="rounded-2xl border border-lab-paperLine bg-white p-3 shadow-sm dark:border-white/10 dark:bg-lab-inkSoft sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold">{title}</h2>
          <p className="text-xs text-lab-inkMuted dark:text-lab-paper/60">Dijital çalışma alanı</p>
        </div>
        <a href={url} download className="rounded-full border border-beaker px-3 py-2 text-sm font-semibold text-beaker-dark dark:text-beaker-light">PDF indir</a>
      </div>

      <div className="sticky top-2 z-20 mb-4 rounded-xl border border-lab-paperLine bg-white/95 p-3 shadow-md backdrop-blur dark:border-white/10 dark:bg-lab-inkSoft/95">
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
    </section>
  );
}
