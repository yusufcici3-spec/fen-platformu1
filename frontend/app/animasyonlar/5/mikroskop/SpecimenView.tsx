'use client';

/**
 * Mikroskop görüntüsü (okülerden bakınca görülen daire).
 * Her preparat canvas üzerinde gerçek mikroskop fotoğraflarına benzeyecek şekilde
 * (boyanmış hücreler, hücre duvarı, çekirdek, ince doku, ışık/odak etkisi) çizilir.
 * Kullanıcı preparatı sürükleyerek kaydırabilir; gölet suyundaki canlılar hareket eder.
 */

import { useEffect, useRef } from 'react';

export type SpecimenId = 'mold' | 'pond' | 'onion' | 'rose' | 'cheek' | 'leaf' | 'salt';

export const ZOOM_SCALE = [1, 1.8, 3, 4.8];
/** 1 çizim birimi yaklaşık kaç mikrometre (ölçek çubuğu için) */
export const UM_PER_UNIT: Record<SpecimenId, number> = {
  mold: 1.5, pond: 1.3, onion: 1.8, rose: 0.5, cheek: 0.7, leaf: 0.7, salt: 2.5,
};

const WORLD = 2400;
const TAU = Math.PI * 2;
type Pt = [number, number];
type V = { cx: number; cy: number; half: number; t: number };
type Ctx = CanvasRenderingContext2D;

const rngFrom = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const vis = (v: V, x: number, y: number, r: number) => Math.abs(x - v.cx) < v.half + r && Math.abs(y - v.cy) < v.half + r;
const wrap = (n: number) => ((n % WORLD) + WORLD) % WORLD;

/* ------------------------------------------------------------------ */
/*  Voronoi (köşeli bitki hücreleri)                                    */
/* ------------------------------------------------------------------ */
type VCell = { poly: Pt[]; x: number; y: number; v: number; seed: number; ang: number; stoma: boolean };

function clipHalf(poly: Pt[], nx: number, ny: number, c: number): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const da = nx * a[0] + ny * a[1] - c;
    const db = nx * b[0] + ny * b[1] - c;
    if (da <= 0) out.push(a);
    if ((da < 0 && db > 0) || (da > 0 && db < 0)) {
      const t = da / (da - db);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}

function voronoi(d: number, jit: number, rnd: () => number, stomaRate: number): VCell[] {
  const n = Math.ceil(WORLD / d) + 2;
  const sites: Pt[] = [];
  for (let gx = 0; gx < n; gx++) {
    for (let gy = 0; gy < n; gy++) {
      sites.push([(gx - 1) * d + d / 2 + (rnd() - 0.5) * 2 * jit * d, (gy - 1) * d + d / 2 + (rnd() - 0.5) * 2 * jit * d]);
    }
  }
  const cells: VCell[] = [];
  for (let gx = 1; gx < n - 1; gx++) {
    for (let gy = 1; gy < n - 1; gy++) {
      const s = sites[gx * n + gy];
      let poly: Pt[] = [[s[0] - d * 2.5, s[1] - d * 2.5], [s[0] + d * 2.5, s[1] - d * 2.5], [s[0] + d * 2.5, s[1] + d * 2.5], [s[0] - d * 2.5, s[1] + d * 2.5]];
      for (let ox = -2; ox <= 2; ox++) {
        for (let oy = -2; oy <= 2; oy++) {
          if (!ox && !oy) continue;
          const nx = gx + ox, ny = gy + oy;
          if (nx < 0 || ny < 0 || nx >= n || ny >= n) continue;
          const o = sites[nx * n + ny];
          poly = clipHalf(poly, 2 * (o[0] - s[0]), 2 * (o[1] - s[1]), o[0] * o[0] + o[1] * o[1] - s[0] * s[0] - s[1] * s[1]);
        }
      }
      if (poly.length >= 3) cells.push({ poly, x: s[0], y: s[1], v: rnd() * 2 - 1, seed: Math.floor(rnd() * 1e6), ang: rnd() * Math.PI, stoma: rnd() < stomaRate });
    }
  }
  return cells;
}

function polyPath(ctx: Ctx, poly: Pt[], cx = 0, cy = 0, k = 1) {
  ctx.beginPath();
  for (let i = 0; i < poly.length; i++) {
    const x = cx + (poly[i][0] - cx) * k;
    const y = cy + (poly[i][1] - cy) * k;
    if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
  }
  ctx.closePath();
}

/* ------------------------------------------------------------------ */
/*  Yanak epitel hücreleri (yuvarlak, hayvan hücresi)                   */
/* ------------------------------------------------------------------ */
type CheekCell = { x: number; y: number; r: number; w: number[]; p: number[]; nx: number; ny: number; nr: number; seed: number; fold: number; gran: Pt[] };
type CheekData = { cells: CheekCell[]; debris: number[][] };

function buildCheek(): CheekData {
  const rnd = rngFrom(404);
  const cells: CheekCell[] = [];
  const d = 104;
  for (let gx = 0; gx * d < WORLD + d; gx++) {
    for (let gy = 0; gy * d < WORLD + d; gy++) {
      const r = 46 + rnd() * 12;
      const gran: Pt[] = [];
      for (let i = 0; i < 34; i++) {
        const a = rnd() * TAU, rr = Math.sqrt(rnd()) * r * 0.88;
        gran.push([Math.cos(a) * rr, Math.sin(a) * rr]);
      }
      cells.push({
        x: gx * d + (rnd() - 0.5) * 38 + (gy % 2) * 18, y: gy * d + (rnd() - 0.5) * 38,
        r, w: [0.03 + rnd() * 0.03, 0.025 + rnd() * 0.03, 0.012 + rnd() * 0.02], p: [rnd() * TAU, rnd() * TAU, rnd() * TAU],
        nx: (rnd() - 0.5) * 12, ny: (rnd() - 0.5) * 12, nr: 14 + rnd() * 4, seed: Math.floor(rnd() * 1e6), fold: rnd() < 0.28 ? rnd() * TAU : -1, gran,
      });
    }
  }
  for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
  const debris: number[][] = [];
  for (let i = 0; i < 160; i++) debris.push([rnd() * WORLD, rnd() * WORLD, 2 + rnd() * 4, rnd() * TAU]);
  return { cells, debris };
}

function drawCheek(ctx: Ctx, d: CheekData, v: V) {
  ctx.fillStyle = 'rgba(90,100,150,.32)';
  for (const b of d.debris) {
    if (!vis(v, b[0], b[1], 10)) continue;
    ctx.beginPath(); ctx.ellipse(b[0], b[1], b[2], b[2] * 0.45, b[3], 0, TAU); ctx.fill();
  }
  ctx.lineJoin = 'round';
  for (const c of d.cells) {
    if (!vis(v, c.x, c.y, c.r * 1.3)) continue;
    const rad = (th: number) => c.r * (1 + c.w[0] * Math.sin(2 * th + c.p[0]) + c.w[1] * Math.sin(3 * th + c.p[1]) + c.w[2] * Math.sin(5 * th + c.p[2]));
    const outline = (k: number) => {
      ctx.beginPath();
      for (let i = 0; i <= 56; i++) {
        const th = (i / 56) * TAU;
        const r = rad(th) * k;
        const px = c.x + Math.cos(th) * r, py = c.y + Math.sin(th) * r;
        if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
      }
      ctx.closePath();
    };
    // sitoplazma
    const g = ctx.createRadialGradient(c.x, c.y, c.r * 0.1, c.x, c.y, c.r);
    g.addColorStop(0, 'rgba(205,213,240,.30)');
    g.addColorStop(0.8, 'rgba(160,172,222,.40)');
    g.addColorStop(1, 'rgba(120,135,205,.52)');
    outline(1); ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = 2.4; ctx.strokeStyle = 'rgba(75,85,165,.72)'; ctx.stroke();
    outline(0.955); ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.stroke();
    // kıvrım
    if (c.fold >= 0) {
      ctx.beginPath(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(70,80,160,.45)';
      const a = c.fold;
      ctx.moveTo(c.x + Math.cos(a) * c.r * 0.9, c.y + Math.sin(a) * c.r * 0.9);
      ctx.quadraticCurveTo(c.x + Math.cos(a + 1.2) * c.r * 0.2, c.y + Math.sin(a + 1.2) * c.r * 0.2, c.x + Math.cos(a + 2.5) * c.r * 0.75, c.y + Math.sin(a + 2.5) * c.r * 0.75);
      ctx.stroke();
    }
    // granüller
    ctx.fillStyle = 'rgba(85,95,170,.34)';
    for (const q of c.gran) { ctx.beginPath(); ctx.arc(c.x + q[0], c.y + q[1], 1.1, 0, TAU); ctx.fill(); }
    // çekirdek
    const nx = c.x + c.nx, ny = c.y + c.ny;
    const ng = ctx.createRadialGradient(nx - 3, ny - 3, 1, nx, ny, c.nr);
    ng.addColorStop(0, 'rgba(100,85,175,.88)'); ng.addColorStop(1, 'rgba(52,42,125,.97)');
    ctx.beginPath(); ctx.arc(nx, ny, c.nr, 0, TAU); ctx.fillStyle = ng; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(35,25,90,.9)'; ctx.stroke();
    const rr = rngFrom(c.seed);
    ctx.fillStyle = 'rgba(28,18,78,.75)';
    for (let i = 0; i < 14; i++) {
      const a = rr() * TAU, q = Math.sqrt(rr()) * c.nr * 0.85;
      ctx.beginPath(); ctx.arc(nx + Math.cos(a) * q, ny + Math.sin(a) * q, 1.2 + rr() * 1.5, 0, TAU); ctx.fill();
    }
    ctx.beginPath(); ctx.arc(nx + (rr() - 0.5) * 6, ny + (rr() - 0.5) * 6, 3.6, 0, TAU); ctx.fillStyle = 'rgba(20,10,65,.95)'; ctx.fill();
  }
}

/* ------------------------------------------------------------------ */
/*  Soğan zarı (köşeli, tuğla gibi dizilmiş bitki hücreleri)            */
/* ------------------------------------------------------------------ */
type OnionCell = { x0: number; x1: number; y0: number; y1: number; r: number; k: number; nx: number; ny: number; seed: number };
function buildOnion(): OnionCell[] {
  const rnd = rngFrom(77);
  const cells: OnionCell[] = [];
  let y = -30;
  for (let r = 0; y < WORLD + 80; r++) {
    const h = 56 + rnd() * 14;
    let x = -rnd() * 160;
    for (let k = 0; x < WORLD + 200; k++) {
      const w = 120 + rnd() * 70;
      cells.push({ x0: x, x1: x + w, y0: y, y1: y + h, r, k, nx: (rnd() < 0.5 ? -1 : 1) * (0.18 + rnd() * 0.2), ny: (rnd() - 0.5) * 0.4, seed: Math.floor(rnd() * 1e6) });
      x += w;
    }
    y += h;
  }
  return cells;
}
const onionY = (x: number, row: number) => Math.sin(x * 0.021 + row * 1.7) * 2.4 + Math.sin(x * 0.057 + row * 3.1) * 1.2;
const onionX = (y: number, id: number) => Math.sin(y * 0.05 + id * 2.3) * 1.8;

function drawOnion(ctx: Ctx, cells: OnionCell[], v: V) {
  ctx.lineJoin = 'round';
  for (const c of cells) {
    const cx = (c.x0 + c.x1) / 2, cy = (c.y0 + c.y1) / 2;
    if (!vis(v, cx, cy, 130)) continue;
    const idL = c.r * 1000 + c.k, idR = c.r * 1000 + c.k + 1;
    const path = () => {
      ctx.beginPath();
      for (let x = c.x0; x <= c.x1; x += 10) { const yy = c.y0 + onionY(x, c.r); if (x === c.x0) ctx.moveTo(x + onionX(yy, idL), yy); else ctx.lineTo(x, yy); }
      for (let y = c.y0; y <= c.y1; y += 10) ctx.lineTo(c.x1 + onionX(y, idR), y + onionY(c.x1, c.r + 1) * (y - c.y0) / (c.y1 - c.y0));
      for (let x = c.x1; x >= c.x0; x -= 10) ctx.lineTo(x, c.y1 + onionY(x, c.r + 1));
      for (let y = c.y1; y >= c.y0; y -= 10) ctx.lineTo(c.x0 + onionX(y, idL), y);
      ctx.closePath();
    };
    const g = ctx.createLinearGradient(0, c.y0, 0, c.y1);
    g.addColorStop(0, 'rgba(250,222,140,.50)'); g.addColorStop(0.5, 'rgba(255,240,185,.42)'); g.addColorStop(1, 'rgba(244,208,120,.52)');
    path(); ctx.fillStyle = g; ctx.fill();
    // büyük koful (açık merkez)
    const w = c.x1 - c.x0, h = c.y1 - c.y0;
    ctx.beginPath(); ctx.ellipse(cx - c.nx * w * 0.25, cy, w * 0.36, h * 0.3, 0, 0, TAU);
    ctx.fillStyle = 'rgba(255,251,230,.55)'; ctx.fill();
    // sitoplazma iplikleri
    const nx = cx + c.nx * w, ny = cy + c.ny * h;
    ctx.strokeStyle = 'rgba(205,150,60,.30)'; ctx.lineWidth = 1.4;
    const rr = rngFrom(c.seed);
    for (let i = 0; i < 5; i++) {
      const a = rr() * TAU;
      ctx.beginPath(); ctx.moveTo(nx, ny);
      ctx.quadraticCurveTo(nx + Math.cos(a) * 30, ny + Math.sin(a) * 18, cx + Math.cos(a) * w * 0.4, cy + Math.sin(a) * h * 0.4); ctx.stroke();
    }
    // hücre duvarı (kalın, çift çizgili)
    path(); ctx.lineWidth = 4.4; ctx.strokeStyle = 'rgba(150,98,28,.88)'; ctx.stroke();
    path(); ctx.lineWidth = 1.3; ctx.strokeStyle = 'rgba(255,238,185,.65)'; ctx.stroke();
    // çekirdek
    const ng = ctx.createRadialGradient(nx - 3, ny - 3, 1, nx, ny, 15);
    ng.addColorStop(0, 'rgba(225,150,55,.95)'); ng.addColorStop(1, 'rgba(170,98,28,.95)');
    ctx.beginPath(); ctx.ellipse(nx, ny, 15, 11.5, 0, 0, TAU); ctx.fillStyle = ng; ctx.fill();
    ctx.lineWidth = 1.8; ctx.strokeStyle = 'rgba(105,58,14,.9)'; ctx.stroke();
    ctx.fillStyle = 'rgba(110,60,15,.7)';
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(nx + (rr() - 0.5) * 20, ny + (rr() - 0.5) * 14, 1.2 + rr(), 0, TAU); ctx.fill(); }
    ctx.beginPath(); ctx.arc(nx + 2, ny - 1, 3.6, 0, TAU); ctx.fillStyle = 'rgba(85,42,8,.95)'; ctx.fill();
  }
}

/* ------------------------------------------------------------------ */
/*  Gül yaprağı (çokgen, pigmentli bitki hücreleri)                     */
/* ------------------------------------------------------------------ */
function drawRose(ctx: Ctx, cells: VCell[], v: V) {
  ctx.lineJoin = 'round';
  for (const c of cells) {
    if (!vis(v, c.x, c.y, 60)) continue;
    const hue = 342 + c.v * 6, l1 = 72 + c.v * 5, l2 = 46 + c.v * 6;
    const g = ctx.createRadialGradient(c.x - 4, c.y - 5, 2, c.x, c.y, 44);
    g.addColorStop(0, `hsla(${hue},85%,${l1}%,.92)`);
    g.addColorStop(0.55, `hsla(${hue},80%,${(l1 + l2) / 2}%,.92)`);
    g.addColorStop(1, `hsla(${hue + 3},78%,${l2}%,.95)`);
    polyPath(ctx, c.poly); ctx.fillStyle = g; ctx.fill();
    // kutikula çizgileri
    const rr = rngFrom(c.seed);
    ctx.strokeStyle = 'rgba(255,225,238,.26)'; ctx.lineWidth = 0.9;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU + rr() * 0.4, r0 = 5 + rr() * 5, r1 = 20 + rr() * 10;
      ctx.beginPath(); ctx.moveTo(c.x + Math.cos(a) * r0, c.y + Math.sin(a) * r0); ctx.lineTo(c.x + Math.cos(a) * r1, c.y + Math.sin(a) * r1); ctx.stroke();
    }
    // papilla parlaması
    const hg = ctx.createRadialGradient(c.x - 5, c.y - 6, 0, c.x - 5, c.y - 6, 11);
    hg.addColorStop(0, 'rgba(255,255,255,.42)'); hg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(c.x - 5, c.y - 6, 11, 0, TAU); ctx.fill();
    // hücre duvarı
    polyPath(ctx, c.poly); ctx.lineWidth = 2.6; ctx.strokeStyle = 'rgba(115,12,55,.6)'; ctx.stroke();
    polyPath(ctx, c.poly, c.x, c.y, 0.93); ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,205,225,.38)'; ctx.stroke();
  }
}

/* ------------------------------------------------------------------ */
/*  Yaprak yüzeyi (köşeli epidermis hücreleri + stoma)                  */
/* ------------------------------------------------------------------ */
function drawLeaf(ctx: Ctx, cells: VCell[], v: V) {
  ctx.lineJoin = 'round';
  for (const c of cells) {
    if (!vis(v, c.x, c.y, 70)) continue;
    const g = ctx.createRadialGradient(c.x, c.y, 4, c.x, c.y, 58);
    g.addColorStop(0, `rgba(${215 + c.v * 8},236,${200 + c.v * 8},.42)`); g.addColorStop(1, 'rgba(176,208,160,.5)');
    polyPath(ctx, c.poly); ctx.fillStyle = g; ctx.fill();
    polyPath(ctx, c.poly); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(52,92,44,.82)'; ctx.stroke();
    polyPath(ctx, c.poly, c.x, c.y, 0.94); ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(240,252,225,.55)'; ctx.stroke();
    if (!c.stoma) {
      ctx.beginPath(); ctx.arc(c.x + c.v * 14, c.y + c.v * 8, 5.5, 0, TAU); ctx.fillStyle = 'rgba(120,150,110,.35)'; ctx.fill();
    }
  }
  for (const c of cells) {
    if (!c.stoma || !vis(v, c.x, c.y, 60)) continue;
    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.ang);
    ctx.beginPath(); ctx.ellipse(0, 0, 33, 21, 0, 0, TAU);
    ctx.fillStyle = 'rgba(125,205,92,.92)'; ctx.fill();
    ctx.lineWidth = 2.8; ctx.strokeStyle = 'rgba(30,90,32,.95)'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 25, 5.4, 0, 0, TAU);
    ctx.lineWidth = 3.4; ctx.strokeStyle = 'rgba(20,70,25,.85)'; ctx.stroke();
    ctx.fillStyle = 'rgba(236,246,226,.96)'; ctx.fill();
    const rr = rngFrom(c.seed);
    ctx.fillStyle = 'rgba(28,122,36,.92)';
    for (let i = 0; i < 18; i++) {
      const sx = (rr() - 0.5) * 48, side = i % 2 ? 1 : -1;
      const yy = side * (9 + rr() * 6) * Math.sqrt(Math.max(0.15, 1 - (sx / 33) ** 2));
      ctx.beginPath(); ctx.arc(sx, yy, 2.5 + rr() * 1.3, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
}

/* ------------------------------------------------------------------ */
/*  Ekmek küfü (hif, sporangiyum)                                       */
/* ------------------------------------------------------------------ */
type Hypha = { pts: Pt[]; w: number; septa: boolean; x0: number; y0: number; x1: number; y1: number };
type Spor = { x: number; y: number; r: number; seed: number };
type MoldData = { hyphae: Hypha[]; spor: Spor[]; spores: number[][] };

function buildMold(): MoldData {
  const rnd = rngFrom(11);
  const hyphae: Hypha[] = [];
  const spor: Spor[] = [];
  const spores: number[][] = [];
  const grow = (x: number, y: number, ang: number, len: number, w: number, depth: number, septa: boolean) => {
    const pts: Pt[] = [[x, y]];
    let a = ang, px = x, py = y;
    const step = 16, n = Math.floor(len / step), ph = rnd() * 10;
    for (let i = 0; i < n; i++) {
      a += Math.sin(i * 0.21 + ph) * 0.05 + (rnd() - 0.5) * 0.12;
      px += Math.cos(a) * step; py += Math.sin(a) * step;
      pts.push([px, py]);
      if (depth < 3 && i > 3 && rnd() < 0.09) grow(px, py, a + (rnd() < 0.5 ? -1 : 1) * (0.6 + rnd() * 0.6), len * (0.35 + rnd() * 0.3), w * 0.78, depth + 1, septa);
    }
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of pts) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
    hyphae.push({ pts, w, septa, x0: x0 - 20, y0: y0 - 20, x1: x1 + 20, y1: y1 + 20 });
    if (depth >= 1 && rnd() < 0.1) {
      const r = 34 + rnd() * 18;
      spor.push({ x: px + Math.cos(a) * r * 0.9, y: py + Math.sin(a) * r * 0.9, r, seed: Math.floor(rnd() * 1e6) });
      for (let i = 0; i < 6; i++) spores.push([px + (rnd() - 0.5) * 220, py + (rnd() - 0.5) * 220, 3 + rnd() * 2.5]);
    }
  };
  for (let i = 0; i < 22; i++) grow(rnd() * WORLD, rnd() * WORLD, rnd() * TAU, 900 + rnd() * 700, 11 + rnd() * 4, 0, rnd() < 0.5);
  for (let i = 0; i < 110; i++) spores.push([rnd() * WORLD, rnd() * WORLD, 3 + rnd() * 2.5]);
  return { hyphae, spor, spores };
}

function drawMold(ctx: Ctx, d: MoldData, v: V) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const x0 = v.cx - v.half, x1 = v.cx + v.half, y0 = v.cy - v.half, y1 = v.cy + v.half;
  // serbest sporlar
  for (const s of d.spores) {
    if (!vis(v, s[0], s[1], 10)) continue;
    ctx.beginPath(); ctx.arc(s[0], s[1], s[2], 0, TAU);
    ctx.fillStyle = 'rgba(95,110,150,.5)'; ctx.fill();
    ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(50,66,110,.75)'; ctx.stroke();
  }
  const seen = d.hyphae.filter((h) => h.x1 > x0 && h.x0 < x1 && h.y1 > y0 && h.y0 < y1);
  const trace = (h: Hypha) => { ctx.beginPath(); h.pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); };
  for (const h of seen) { trace(h); ctx.lineWidth = h.w + 4; ctx.strokeStyle = 'rgba(48,72,125,.78)'; ctx.stroke(); }
  for (const h of seen) { trace(h); ctx.lineWidth = h.w; ctx.strokeStyle = 'rgba(190,208,238,.92)'; ctx.stroke(); }
  for (const h of seen) { trace(h); ctx.lineWidth = Math.max(1.2, h.w * 0.28); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke(); }
  // enine duvarlar (septa)
  ctx.lineWidth = 1.8; ctx.strokeStyle = 'rgba(48,72,125,.7)';
  for (const h of seen) {
    if (!h.septa) continue;
    for (let i = 4; i < h.pts.length - 1; i += 4) {
      const p = h.pts[i], q = h.pts[i + 1];
      const a = Math.atan2(q[1] - p[1], q[0] - p[0]) + Math.PI / 2, hw = h.w / 2 + 1;
      ctx.beginPath(); ctx.moveTo(p[0] - Math.cos(a) * hw, p[1] - Math.sin(a) * hw); ctx.lineTo(p[0] + Math.cos(a) * hw, p[1] + Math.sin(a) * hw); ctx.stroke();
    }
  }
  // sporangiyumlar
  for (const s of d.spor) {
    if (!vis(v, s.x, s.y, s.r + 6)) continue;
    const g = ctx.createRadialGradient(s.x - s.r * 0.3, s.y - s.r * 0.3, s.r * 0.1, s.x, s.y, s.r);
    g.addColorStop(0, 'rgba(125,112,96,.97)'); g.addColorStop(0.6, 'rgba(62,56,54,.98)'); g.addColorStop(1, 'rgba(24,22,25,1)');
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = 2.8; ctx.strokeStyle = 'rgba(14,14,18,.95)'; ctx.stroke();
    const rr = rngFrom(s.seed);
    ctx.save(); ctx.beginPath(); ctx.arc(s.x, s.y, s.r - 2, 0, TAU); ctx.clip();
    ctx.fillStyle = 'rgba(195,184,160,.34)';
    for (let i = 0; i < 70; i++) { const a = rr() * TAU, q = Math.sqrt(rr()) * s.r; ctx.beginPath(); ctx.arc(s.x + Math.cos(a) * q, s.y + Math.sin(a) * q, 2.4, 0, TAU); ctx.fill(); }
    ctx.restore();
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 0.78, Math.PI * 1.1, Math.PI * 1.55); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke();
  }
}

/* ------------------------------------------------------------------ */
/*  Tuz kristalleri (küp şeklinde, köşeli)                              */
/* ------------------------------------------------------------------ */
type Crystal = { x: number; y: number; hw: number; hh: number; rot: number; hopper: boolean };
function buildSalt(): Crystal[] {
  const rnd = rngFrom(909);
  const list: Crystal[] = [];
  for (let i = 0; i < 70; i++) {
    const hw = 36 + rnd() * 52;
    list.push({ x: rnd() * WORLD, y: rnd() * WORLD, hw, hh: hw * (0.7 + rnd() * 0.3), rot: (rnd() < 0.7 ? (rnd() - 0.5) * 0.7 : Math.PI / 4 + (rnd() - 0.5) * 0.3), hopper: rnd() < 0.3 });
  }
  for (let i = 0; i < 160; i++) {
    const hw = 6 + rnd() * 16;
    list.push({ x: rnd() * WORLD, y: rnd() * WORLD, hw, hh: hw * (0.6 + rnd() * 0.4), rot: rnd() * Math.PI, hopper: false });
  }
  return list.sort((a, b) => b.hw - a.hw);
}

function drawSalt(ctx: Ctx, list: Crystal[], v: V) {
  ctx.lineJoin = 'miter';
  for (const c of list) {
    if (!vis(v, c.x, c.y, c.hw * 1.6)) continue;
    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot);
    const { hw, hh } = c;
    const rect = (dx: number, dy: number, k: number) => { ctx.beginPath(); ctx.rect(dx - hw * k, dy - hh * k, hw * 2 * k, hh * 2 * k); };
    const g = ctx.createLinearGradient(-hw, -hh, hw, hh);
    g.addColorStop(0, 'rgba(255,255,255,.78)'); g.addColorStop(1, 'rgba(182,202,222,.5)');
    rect(0, 0, 1); ctx.fillStyle = g; ctx.fill();
    if (hw > 22) {
      const dx = hw * 0.22, dy = -hh * 0.22;
      rect(dx, dy, 0.78); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fill();
      ctx.lineWidth = 1.8; ctx.strokeStyle = 'rgba(78,100,128,.55)'; ctx.stroke();
      ctx.beginPath();
      const k = 0.78;
      ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as Pt[]).forEach(([sx, sy]) => { ctx.moveTo(sx * hw, sy * hh); ctx.lineTo(dx + sx * hw * k, dy + sy * hh * k); });
      ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(78,100,128,.5)'; ctx.stroke();
      if (c.hopper) {
        [0.55, 0.32].forEach((k2) => { rect(0, 0, k2); ctx.fillStyle = 'rgba(208,224,238,.35)'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(70,90,118,.5)'; ctx.stroke(); });
      }
    }
    // renk saçılması (kırılma kenarları)
    ctx.save(); ctx.translate(-1.8, 0); rect(0, 0, 1); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,170,255,.30)'; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(1.8, 0); rect(0, 0, 1); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,150,0,.30)'; ctx.stroke(); ctx.restore();
    rect(0, 0, 1); ctx.lineWidth = Math.max(2, Math.min(3.6, hw * 0.07)); ctx.strokeStyle = 'rgba(42,60,84,.92)'; ctx.stroke();
    // parlama
    ctx.beginPath(); ctx.moveTo(-hw + 5, hh - 6); ctx.lineTo(-hw + 5, -hh + 5); ctx.lineTo(hw - 8, -hh + 5);
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke();
    ctx.restore();
  }
}

/* ------------------------------------------------------------------ */
/*  Gölet suyu (hareketli canlılar)                                     */
/* ------------------------------------------------------------------ */
type OrgKind = 'para' | 'eug' | 'diat' | 'amoeba' | 'volvox';
type Org = { k: OrgKind; x: number; y: number; a: number; sp: number; ph: number };
type Strand = { x: number; y: number; a: number; n: number; ph: number };
type Dot = { x: number; y: number; r: number; brown: boolean; ph: number };
type PondData = { orgs: Org[]; strands: Strand[]; dots: Dot[] };

function buildPond(): PondData {
  const rnd = rngFrom(31);
  const orgs: Org[] = [];
  const add = (k: OrgKind, n: number, sp: number) => { for (let i = 0; i < n; i++) orgs.push({ k, x: WORLD / 2 + (rnd() - 0.5) * 1100, y: WORLD / 2 + (rnd() - 0.5) * 1100, a: rnd() * TAU, sp: sp * (0.7 + rnd() * 0.6), ph: rnd() * 100 }); };
  add('para', 10, 80); add('eug', 11, 38); add('diat', 9, 10); add('amoeba', 4, 5); add('volvox', 4, 12);
  const strands: Strand[] = [];
  for (let i = 0; i < 3; i++) strands.push({ x: WORLD / 2 + (rnd() - 0.5) * 900, y: WORLD / 2 + (rnd() - 0.5) * 900, a: rnd() * TAU, n: 13, ph: rnd() * 6 });
  const dots: Dot[] = [];
  for (let i = 0; i < 320; i++) dots.push({ x: WORLD / 2 + (rnd() - 0.5) * 1600, y: WORLD / 2 + (rnd() - 0.5) * 1600, r: 2 + rnd() * 5, brown: rnd() < 0.4, ph: rnd() * 10 });
  return { orgs, strands, dots };
}

function updatePond(d: PondData, dt: number, t: number) {
  for (const o of d.orgs) {
    o.a += Math.sin(t * 0.7 + o.ph) * (o.k === 'para' ? 0.6 : 0.35) * dt;
    o.x = wrap(o.x + Math.cos(o.a) * o.sp * dt);
    o.y = wrap(o.y + Math.sin(o.a) * o.sp * dt);
  }
}

function drawParamecium(ctx: Ctx, o: Org, t: number) {
  const L = 150, Wd = 46;
  ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.a + Math.sin(t * 1.3 + o.ph) * 0.06);
  const pt = (th: number): Pt => [Math.cos(th) * L / 2, Math.sin(th) * (Wd / 2) * (0.78 - 0.22 * Math.cos(th))];
  // sil
  ctx.strokeStyle = 'rgba(95,110,135,.55)'; ctx.lineWidth = 1.1;
  for (let i = 0; i < 72; i++) {
    const th = (i / 72) * TAU; const p = pt(th);
    const nx = Math.cos(th), ny = Math.sin(th) * 0.9; const l = 8 + Math.sin(t * 24 + i * 0.7) * 2.4;
    ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + nx * l, p[1] + ny * l - 1.5); ctx.stroke();
  }
  ctx.beginPath();
  for (let i = 0; i <= 64; i++) { const p = pt((i / 64) * TAU); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
  ctx.closePath();
  const g = ctx.createRadialGradient(-10, -4, 4, 0, 0, L / 2);
  g.addColorStop(0, 'rgba(226,230,238,.62)'); g.addColorStop(1, 'rgba(160,172,196,.6)');
  ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 2.2; ctx.strokeStyle = 'rgba(82,96,126,.85)'; ctx.stroke();
  // ağız oluğu
  ctx.beginPath(); ctx.moveTo(L * 0.36, -Wd * 0.05); ctx.quadraticCurveTo(L * 0.05, Wd * 0.2, -L * 0.04, Wd * 0.05);
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(70,82,108,.6)'; ctx.stroke();
  // çekirdek
  ctx.beginPath(); ctx.ellipse(-4, 0, 17, 10, 0, 0, TAU); ctx.fillStyle = 'rgba(128,116,158,.55)'; ctx.fill();
  ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(88,74,128,.7)'; ctx.stroke();
  ctx.beginPath(); ctx.arc(8, 4, 2.6, 0, TAU); ctx.fillStyle = 'rgba(80,62,120,.85)'; ctx.fill();
  // kontraktil koful
  [-1, 1].forEach((s, idx) => {
    const r = 4.5 + 3.5 * Math.abs(Math.sin(t * 0.9 + idx * 1.7 + o.ph));
    const px = s * L * 0.3, py = -Wd * 0.02;
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; ctx.beginPath(); ctx.moveTo(px + Math.cos(a) * r, py + Math.sin(a) * r); ctx.lineTo(px + Math.cos(a) * (r + 7), py + Math.sin(a) * (r + 7)); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fillStyle = 'rgba(244,250,255,.92)'; ctx.fill(); ctx.strokeStyle = 'rgba(80,100,130,.7)'; ctx.stroke();
  });
  // besin kofulları
  const rr = rngFrom(Math.floor(o.ph * 1000));
  for (let i = 0; i < 7; i++) {
    const px = (rr() - 0.5) * L * 0.6, py = (rr() - 0.5) * Wd * 0.5;
    ctx.beginPath(); ctx.arc(px, py, 4 + rr() * 2, 0, TAU); ctx.fillStyle = 'rgba(78,112,68,.55)'; ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(60,80,60,.6)'; ctx.stroke();
  }
  ctx.restore();
}

function drawEuglena(ctx: Ctx, o: Org, t: number) {
  const L = 92, Wd = 22;
  ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.a);
  const bend = (u: number) => Math.sin(t * 1.6 + o.ph + u * 4) * 3.2;
  // kamçı
  ctx.beginPath();
  for (let s = 0; s <= 64; s += 4) { const px = L / 2 + s, py = Math.sin(s * 0.26 - t * 14 + o.ph) * 6 * (s / 64); if (s) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
  ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(70,95,70,.85)'; ctx.lineCap = 'round'; ctx.stroke();
  // gövde
  const top: Pt[] = [], bot: Pt[] = [];
  for (let i = 0; i <= 28; i++) {
    const u = i / 28, x = -L / 2 + u * L;
    const hwid = (Wd / 2) * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.93 + 0.05)), 0.62) * (u < 0.35 ? 0.85 + u * 0.4 : 1);
    top.push([x, -hwid + bend(u)]); bot.push([x, hwid + bend(u)]);
  }
  ctx.beginPath(); top.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); for (let i = bot.length - 1; i >= 0; i--) ctx.lineTo(bot[i][0], bot[i][1]); ctx.closePath();
  const g = ctx.createLinearGradient(0, -Wd / 2, 0, Wd / 2);
  g.addColorStop(0, 'rgba(150,210,100,.82)'); g.addColorStop(0.5, 'rgba(110,185,75,.85)'); g.addColorStop(1, 'rgba(74,150,56,.9)');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 1.8; ctx.strokeStyle = 'rgba(40,100,40,.9)'; ctx.stroke();
  // kloroplastlar
  const rr = rngFrom(Math.floor(o.ph * 977));
  ctx.fillStyle = 'rgba(32,128,36,.78)';
  for (let i = 0; i < 12; i++) { const u = 0.15 + rr() * 0.75; ctx.beginPath(); ctx.ellipse(-L / 2 + u * L, (rr() - 0.5) * Wd * 0.5 + bend(u), 4.4, 2.8, rr() * 3, 0, TAU); ctx.fill(); }
  // çekirdek ve göz lekesi
  ctx.beginPath(); ctx.arc(-6, bend(0.45), 6, 0, TAU); ctx.fillStyle = 'rgba(70,108,64,.6)'; ctx.fill();
  ctx.beginPath(); ctx.arc(L / 2 - 14, -2 + bend(0.9), 2.8, 0, TAU); ctx.fillStyle = 'rgba(224,38,28,.98)'; ctx.fill();
  ctx.restore();
}

function drawDiatom(ctx: Ctx, o: Org) {
  const L = 72, Wd = 20;
  ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.a);
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const th = (i / 40) * TAU, s = Math.sin(th);
    const px = Math.cos(th) * L / 2, py = Math.sign(s) * Math.pow(Math.abs(s), 0.85) * Wd / 2;
    if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fillStyle = 'rgba(218,172,74,.7)'; ctx.fill();
  ctx.lineWidth = 1.8; ctx.strokeStyle = 'rgba(132,88,22,.9)'; ctx.stroke();
  ctx.fillStyle = 'rgba(176,124,32,.45)';
  ctx.beginPath(); ctx.ellipse(-11, 0, 9, 5.5, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(11, 0, 9, 5.5, 0, 0, TAU); ctx.fill();
  ctx.lineWidth = 0.9; ctx.strokeStyle = 'rgba(120,80,20,.55)';
  for (let i = -15; i <= 15; i += 2) {
    const x = (i / 16) * (L / 2 - 4), h = (Wd / 2) * 0.88 * Math.sqrt(Math.max(0, 1 - (x / (L / 2)) ** 2));
    ctx.beginPath(); ctx.moveTo(x, -h); ctx.lineTo(x, -1.5); ctx.moveTo(x, 1.5); ctx.lineTo(x, h); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(-L / 2 + 4, 0); ctx.lineTo(L / 2 - 4, 0); ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(110,70,16,.75)'; ctx.stroke();
  ctx.restore();
}

function drawAmoeba(ctx: Ctx, o: Org, t: number) {
  const R = 46;
  ctx.save(); ctx.translate(o.x, o.y);
  const dir = o.ph + t * 0.25;
  const rad = (th: number) => R * (1 + 0.16 * Math.sin(3 * th + t * 0.6 + o.ph) + 0.1 * Math.sin(5 * th - t * 0.9 + o.ph * 2) + 0.05 * Math.sin(7 * th + t * 1.3)) + 0.55 * R * Math.exp(-Math.pow(Math.atan2(Math.sin(th - dir), Math.cos(th - dir)), 2) / 0.12);
  ctx.beginPath();
  for (let i = 0; i <= 90; i++) { const th = (i / 90) * TAU, r = rad(th); const px = Math.cos(th) * r, py = Math.sin(th) * r; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
  ctx.closePath();
  const g = ctx.createRadialGradient(-6, -6, 4, 0, 0, R * 1.3);
  g.addColorStop(0, 'rgba(230,234,226,.6)'); g.addColorStop(1, 'rgba(168,180,166,.55)');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(98,112,98,.75)'; ctx.stroke();
  const rr = rngFrom(Math.floor(o.ph * 313));
  ctx.fillStyle = 'rgba(108,120,108,.5)';
  for (let i = 0; i < 40; i++) { const a = rr() * TAU, q = Math.sqrt(rr()) * R * 0.8; ctx.beginPath(); ctx.arc(Math.cos(a + t * 0.05) * q, Math.sin(a + t * 0.05) * q, 1.2 + rr() * 1.4, 0, TAU); ctx.fill(); }
  ctx.beginPath(); ctx.arc(-4, 2, 11, 0, TAU); ctx.fillStyle = 'rgba(150,150,175,.55)'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(100,100,130,.75)'; ctx.stroke();
  ctx.beginPath(); ctx.arc(-3, 3, 3.2, 0, TAU); ctx.fillStyle = 'rgba(80,80,120,.85)'; ctx.fill();
  ctx.beginPath(); ctx.arc(19, -12, 7 + 3 * Math.abs(Math.sin(t * 0.7 + o.ph)), 0, TAU); ctx.fillStyle = 'rgba(246,251,255,.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(100,120,140,.65)'; ctx.stroke();
  ctx.restore();
}

function drawVolvox(ctx: Ctx, o: Org, t: number) {
  const R = 62;
  ctx.save(); ctx.translate(o.x, o.y);
  const g = ctx.createRadialGradient(-12, -12, 6, 0, 0, R);
  g.addColorStop(0, 'rgba(210,240,180,.35)'); g.addColorStop(1, 'rgba(130,200,100,.5)');
  ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(52,122,52,.75)'; ctx.stroke();
  const rot = t * 0.5 + o.ph;
  const N = 90, ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, rr = Math.sqrt(1 - y * y), th = ga * i + rot;
    const x = Math.cos(th) * rr, z = Math.sin(th) * rr;
    if (z < -0.1) continue;
    ctx.beginPath(); ctx.arc(x * R * 0.94, y * R * 0.94, 2.1 + z * 1.2, 0, TAU); ctx.fillStyle = 'rgba(34,134,48,.92)'; ctx.fill();
  }
  [[-18, -10, 15], [16, 14, 13], [8, -24, 11]].forEach(([dx, dy, r], i) => {
    const a = rot * 0.4 + i * 2;
    ctx.beginPath(); ctx.arc(dx + Math.cos(a) * 4, dy + Math.sin(a) * 4, r, 0, TAU); ctx.fillStyle = 'rgba(86,176,72,.5)'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(40,120,44,.8)'; ctx.stroke();
  });
  ctx.restore();
}

function drawSpirogyra(ctx: Ctx, s: Strand, v: V) {
  const cw = 80, ch = 36;
  ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.a + Math.sin(v.t * 0.1 + s.ph) * 0.03);
  for (let i = 0; i < s.n; i++) {
    const x0 = i * cw;
    ctx.beginPath(); ctx.rect(x0, -ch / 2, cw, ch);
    ctx.fillStyle = 'rgba(205,232,198,.35)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(66,126,64,.7)'; ctx.stroke();
    for (let r = 0; r < 2; r++) {
      ctx.beginPath();
      for (let k = 0; k <= 40; k++) { const x = x0 + 4 + (k / 40) * (cw - 8), y = Math.sin((k / 40) * TAU * 2.4 + r * Math.PI + i) * (ch / 2 - 6); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(48,150,52,.88)'; ctx.stroke();
      ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(170,236,130,.8)'; ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(x0 + cw / 2, 0, 5.5, 0, TAU); ctx.fillStyle = 'rgba(90,110,96,.65)'; ctx.fill();
  }
  ctx.restore();
}

function drawPond(ctx: Ctx, d: PondData, v: V) {
  for (const p of d.dots) {
    if (!vis(v, p.x, p.y, 12)) continue;
    const ox = Math.sin(v.t * 0.8 + p.ph) * 3, oy = Math.cos(v.t * 0.7 + p.ph * 1.3) * 3;
    ctx.beginPath(); ctx.arc(p.x + ox, p.y + oy, p.r, 0, TAU);
    ctx.fillStyle = p.brown ? 'rgba(110,86,52,.55)' : 'rgba(72,152,66,.62)'; ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = p.brown ? 'rgba(70,52,28,.6)' : 'rgba(40,100,40,.7)'; ctx.stroke();
  }
  for (const s of d.strands) drawSpirogyra(ctx, s, v);
  for (const o of d.orgs) {
    if (!vis(v, o.x, o.y, 140)) continue;
    if (o.k === 'para') drawParamecium(ctx, o, v.t);
    else if (o.k === 'eug') drawEuglena(ctx, o, v.t);
    else if (o.k === 'diat') drawDiatom(ctx, o);
    else if (o.k === 'amoeba') drawAmoeba(ctx, o, v.t);
    else drawVolvox(ctx, o, v.t);
  }
}

/* ------------------------------------------------------------------ */
/*  Ortak                                                               */
/* ------------------------------------------------------------------ */
const BG: Record<SpecimenId, [string, string]> = {
  mold: ['#f1f4f2', '#d6dfdb'],
  pond: ['#eaf2e4', '#c9dcc4'],
  onion: ['#fbf4d8', '#ecdba0'],
  rose: ['#f8dfe7', '#e5a6bb'],
  cheek: ['#f4f6f8', '#dde3ec'],
  leaf: ['#eef4e6', '#cfe0c2'],
  salt: ['#e8eef2', '#cbd7de'],
};

let grain: CanvasPattern | null = null;
function getGrain(ctx: Ctx) {
  if (grain) return grain;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const img = g.createImageData(128, 128);
  const rnd = rngFrom(5);
  for (let i = 0; i < img.data.length; i += 4) { const n = 150 + rnd() * 105; img.data[i] = img.data[i + 1] = img.data[i + 2] = n; img.data[i + 3] = 255; }
  g.putImageData(img, 0, 0);
  grain = ctx.createPattern(c, 'repeat');
  return grain;
}
const SPECKS = (() => { const r = rngFrom(66); return Array.from({ length: 9 }, () => [r(), r(), 1.5 + r() * 4, 0.06 + r() * 0.1]); })();

const dataCache = new Map<SpecimenId, unknown>();
function getData(id: SpecimenId): unknown {
  if (dataCache.has(id)) return dataCache.get(id);
  let d: unknown;
  if (id === 'cheek') d = buildCheek();
  else if (id === 'onion') d = buildOnion();
  else if (id === 'rose') d = voronoi(68, 0.3, rngFrom(8), 0);
  else if (id === 'leaf') d = voronoi(92, 0.32, rngFrom(21), 0.1);
  else if (id === 'mold') d = buildMold();
  else if (id === 'salt') d = buildSalt();
  else d = buildPond();
  dataCache.set(id, d);
  return d;
}

function render(ctx: Ctx, id: SpecimenId, data: unknown, size: number, cx: number, cy: number, zoomScale: number, t: number) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const bg = BG[id];
  const g = ctx.createRadialGradient(size / 2, size / 2, size * 0.1, size / 2, size / 2, size * 0.72);
  g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  const k = (zoomScale * size) / 1000;
  ctx.setTransform(k, 0, 0, k, size / 2 - cx * k, size / 2 - cy * k);
  const v: V = { cx, cy, half: 500 / zoomScale + 20, t };
  ctx.lineCap = 'butt';
  if (id === 'cheek') drawCheek(ctx, data as CheekData, v);
  else if (id === 'onion') drawOnion(ctx, data as OnionCell[], v);
  else if (id === 'rose') drawRose(ctx, data as VCell[], v);
  else if (id === 'leaf') drawLeaf(ctx, data as VCell[], v);
  else if (id === 'mold') drawMold(ctx, data as MoldData, v);
  else if (id === 'salt') drawSalt(ctx, data as Crystal[], v);
  else drawPond(ctx, data as PondData, v);
  // ekran uzayı: toz, tane, ışık düşüşü
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const s of SPECKS) { ctx.beginPath(); ctx.arc(s[0] * size, s[1] * size, s[2], 0, TAU); ctx.fillStyle = `rgba(30,30,30,${s[3]})`; ctx.fill(); }
  const pat = getGrain(ctx);
  if (pat) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.09; ctx.fillStyle = pat; ctx.fillRect(0, 0, size, size); ctx.restore(); }
}

type Props = { id: SpecimenId; zoom: number; focus: number; light: number; running: boolean };

export default function SpecimenView({ id, zoom, focus, light, running }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const live = useRef({ zoom, running, cx: WORLD / 2, cy: WORLD / 2, dirty: true });
  live.current.zoom = zoom;
  live.current.running = running;

  useEffect(() => { live.current.dirty = true; }, [zoom, running]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const st = live.current;
    st.cx = WORLD / 2; st.cy = WORLD / 2; st.dirty = true;
    const data = getData(id);
    let raf = 0, last = performance.now(), simT = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const animated = id === 'pond' && st.running;
      if (animated) { simT += dt; updatePond(data as PondData, dt, simT); }
      if (animated || st.dirty) {
        st.dirty = false;
        render(ctx, id, data, canvas.width, st.cx, st.cy, ZOOM_SCALE[Math.min(3, Math.max(0, st.zoom - 1))], simT);
      }
    };
    raf = requestAnimationFrame(frame);

    // preparatı sürükleyerek kaydır
    let drag: { x: number; y: number } | null = null;
    const down = (e: PointerEvent) => { drag = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const rect = canvas.getBoundingClientRect();
      const s = ZOOM_SCALE[Math.min(3, Math.max(0, st.zoom - 1))];
      const u = 1000 / rect.width / s;
      const lim = WORLD / 2 - 500 / s - 40;
      st.cx = Math.max(WORLD / 2 - lim, Math.min(WORLD / 2 + lim, st.cx - (e.clientX - drag.x) * u));
      st.cy = Math.max(WORLD / 2 - lim, Math.min(WORLD / 2 + lim, st.cy - (e.clientY - drag.y) * u));
      drag = { x: e.clientX, y: e.clientY };
      st.dirty = true;
    };
    const up = () => { drag = null; canvas.style.cursor = 'grab'; };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
    };
  }, [id]);

  const blur = Math.max(0, (Math.abs(focus - 55) - 4) / 8);
  const bright = 0.25 + (light / 100) * 1.15;
  return (
    <canvas
      ref={ref}
      width={800}
      height={800}
      role="img"
      aria-label="Mikroskop görüntüsü"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', cursor: 'grab', touchAction: 'none', filter: `blur(${blur}px) brightness(${bright}) contrast(${0.9 + light / 600})`, transition: 'filter .15s' }}
    />
  );
}
