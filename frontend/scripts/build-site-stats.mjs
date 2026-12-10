// Ana sayfa istatistikleri için gerçek içerik sayılarını üretir (konu, soru, oyun).
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (p) => JSON.parse(readFileSync(p, "utf8"));
const jsonFiles = (dir) => readdirSync(join(root, dir)).filter((f) => f.endsWith(".json")).map((f) => join(root, dir, f));

// Bir çoktan seçmeli soru: en az 2 seçenek + doğru cevap alanı olan nesne.
function countQuestions(o) {
  let n = 0;
  if (Array.isArray(o)) {
    for (const v of o) n += countQuestions(v);
  } else if (o && typeof o === "object") {
    const hasAnswer = ["answer", "correctIndex", "correct", "correctAnswer", "correctOption"].some((k) => k in o);
    if (Array.isArray(o.options) && o.options.length >= 2 && hasAnswer) n += 1;
    for (const v of Object.values(o)) n += countQuestions(v);
  }
  return n;
}

let topics = 0;
let questions = 0;
for (const f of jsonFiles("content/maarif")) {
  const d = readJson(f);
  topics += Array.isArray(d.topics) ? d.topics.length : 0;
  questions += countQuestions(d);
}
for (const dir of ["content/konu-sorulari", "content/denemeler"]) {
  for (const f of jsonFiles(dir)) questions += countQuestions(readJson(f));
}

// Oyunlar: "EĞİTİCİ OYUN" animasyonları + /oyunlar sayfasındaki sabit oyunlar (href'e göre tekil).
const games = new Set();
const anim = readFileSync(join(root, "content/animations.ts"), "utf8");
for (const m of anim.matchAll(/href:\s*"([^"]+)"[^\n]*category:\s*"EĞİTİCİ OYUN"/g)) games.add(m[1]);
const page = readFileSync(join(root, "app/oyunlar/page.tsx"), "utf8");
const block = page.match(/const STATIC_GAMES = \[([\s\S]*?)\n\];/);
if (block) for (const m of block[1].matchAll(/href:\s*"([^"]+)"/g)) games.add(m[1]);

const out = { topics, questions, games: games.size };
writeFileSync(join(root, "content/site-stats.generated.json"), JSON.stringify(out, null, 2) + "\n");
console.log("site-stats:", out);
