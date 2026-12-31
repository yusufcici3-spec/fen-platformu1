import { Router, Request, Response } from "express";
import crypto from "crypto";
import rateLimit from "express-rate-limit";
import { prisma } from "../config/db";
import { catchAsync } from "../utils/catchAsync";
import { sendSuccess, ApiError } from "../utils/apiResponse";
import { requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/role";
import encrypted from "./deneme2.enc";
import sinif5 from "./sinif5.enc";
import sinif6 from "./sinif6.enc";
import sinif7 from "./sinif7.enc";
import sinif8 from "./sinif8.enc";

/**
 * Saatli online deneme: üyeliksiz, yalnızca ad soyad ile katılım.
 * - Herkes için ortak başlangıç ve bitiş (sunucu saati).
 * - Sorular başlamadan, cevaplar ise sınav bitmeden gönderilmez.
 * - Sonuçlar ve sıralama ortak sınav bitiş saatinde açılır.
 */

interface Schedule { id: string; title: string; start: number; end: number; rankingAt: number; }
interface Question { image: string; answer: string; code: string; topic: string; }

const MIN = 60_000;
const MAX_ENTRIES = 500;
const GRACE_MS = 15_000;

function mainSchedule(): Schedule {
  const start = Date.parse(process.env.ONLINE_EXAM_START ?? "2026-12-27T19:00:00+03:00");
  const end = start + 30 * MIN;
  return { id: "deneme-1", title: "8. Sınıf Online Deneme 1", start, end, rankingAt: end };
}

// Prova: her 15 dakikada bir yeniden başlar (10 dk sınav, 1 dk sonra sıralama). Gerçek soru içermez.
function practiceSchedule(cycle: number): Schedule {
  const start = cycle * 15 * MIN;
  const end = start + 10 * MIN;
  return { id: `prova-${cycle}`, title: "Prova Sınavı (deneme amaçlı)", start, end, rankingAt: end + MIN };
}

// Öğretmene özel gerçek sorulu prova: gizli bağlantıyla açılır (depoda yalnızca özeti durur).
// Katıldığın an başlar, 10 dk sürer; asıl sınavın sıralamasına karışmaz. 27 Aralık 18:45'te kapanır.
const REHEARSAL_PREFIX = "gercek-prova-";
const REHEARSAL_HASH = "dfe896c2df652adb4f0f4d7ba099bf94bb12b18bfb813ea7e10f9684571d1ccd";
const REHEARSAL_CLOSES = Date.parse("2026-12-27T18:45:00+03:00");

function rehearsalSchedule(slug: string, entryExamId?: string): Schedule {
  if (hash(slug.slice(REHEARSAL_PREFIX.length)) !== REHEARSAL_HASH || Date.now() >= REHEARSAL_CLOSES) {
    throw new ApiError(404, "Sınav bulunamadı.");
  }
  const start = entryExamId ? Number(entryExamId.slice("gprova-".length)) : Date.now();
  const end = start + 10 * MIN;
  return { id: `gprova-${start}`, title: "Gerçek Sorularla Prova (yalnızca öğretmen)", start, end, rankingAt: end + MIN };
}

// 3 Ocak 2027 Pazar 19.00: her sınıf için ayrı sınav, ayrı sıralama.
const GRADE_EXAMS: Record<string, { title: string; data: string }> = {
  "deneme-5": { title: "5. Sınıf Online Deneme", data: sinif5 },
  "deneme-6": { title: "6. Sınıf Online Deneme", data: sinif6 },
  "deneme-7": { title: "7. Sınıf Online Deneme", data: sinif7 },
  "deneme-8": { title: "8. Sınıf Online Deneme 2", data: sinif8 },
};
const GRADE_START = Date.parse("2027-01-03T19:00:00+03:00");

function gradeSchedule(slug: string): Schedule {
  const end = GRADE_START + 30 * MIN;
  return { id: `2027-01-03-${slug}`, title: GRADE_EXAMS[slug].title, start: GRADE_START, end, rankingAt: end };
}

function scheduleFor(slug: string, entryExamId?: string): Schedule {
  if (Object.prototype.hasOwnProperty.call(GRADE_EXAMS, slug)) return gradeSchedule(slug);
  if (slug.startsWith(REHEARSAL_PREFIX)) return rehearsalSchedule(slug, entryExamId);
  if (slug === "deneme-1") return mainSchedule();
  if (slug === "prova") {
    const own = entryExamId?.startsWith("prova-") ? Number(entryExamId.slice(6)) : NaN;
    if (Number.isFinite(own)) return practiceSchedule(own);
    const current = practiceSchedule(Math.floor(Date.now() / (15 * MIN)));
    // Bu turun sınavı bittiyse yeni katılan bir sonraki turu bekler.
    return Date.now() < current.end ? current : practiceSchedule(Math.floor(Date.now() / (15 * MIN)) + 1);
  }
  throw new ApiError(404, "Sınav bulunamadı.");
}

const practiceImage = (n: number, text: string) =>
  "data:image/svg+xml;base64," +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 220"><rect width="600" height="220" fill="#fff"/><g font-family="sans-serif" font-size="24" fill="#111"><text x="24" y="50">Prova ${n}: ${text}</text><text x="40" y="100">A) 1</text><text x="40" y="132">B) 2</text><text x="40" y="164">C) 3</text><text x="40" y="196">D) 4</text></g></svg>`
  ).toString("base64");

const PRACTICE: Question[] = [
  { image: practiceImage(1, "1 + 1 kaçtır?"), answer: "B", code: "-", topic: "Prova konusu 1" },
  { image: practiceImage(2, "2 + 2 kaçtır?"), answer: "D", code: "-", topic: "Prova konusu 1" },
  { image: practiceImage(3, "4 - 1 kaçtır?"), answer: "C", code: "-", topic: "Prova konusu 2" },
];

function decrypt(data: string, envName: string): Question[] {
  const key = Buffer.from((process.env[envName] ?? "").trim(), "hex");
  if (key.length !== 32) throw new ApiError(503, "Sınav içeriği henüz hazır değil.");
  const raw = Buffer.from(data, "base64");
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, raw.subarray(0, 12));
  decipher.setAuthTag(raw.subarray(12, 28));
  const text = Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8");
  return (JSON.parse(text) as { questions: Question[] }).questions;
}

const cache = new Map<string, Question[]>();
function questionsFor(slug: string): Question[] {
  if (slug === "prova") return PRACTICE;
  const isGrade = Object.prototype.hasOwnProperty.call(GRADE_EXAMS, slug);
  const id = isGrade ? slug : "deneme-1";
  let list = cache.get(id);
  if (!list) {
    list = isGrade ? decrypt(GRADE_EXAMS[slug].data, "ONLINE_EXAM_KEY3") : decrypt(encrypted, "ONLINE_EXAM_KEY2");
    cache.set(id, list);
  }
  return list;
}

// Sorular sınavdan önce açılabiliyor mu? İçerik göndermez, yalnızca evet/hayır.
function isReady(slug: string): boolean {
  try {
    return questionsFor(slug).length > 0;
  } catch {
    return false;
  }
}

let ready: Promise<void> | null = null;
function ensureTable(): Promise<void> {
  if (!ready) {
    ready = (async () => {
      await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "online_exam_entries" (
        "id" TEXT PRIMARY KEY,
        "exam_id" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "name_key" TEXT NOT NULL,
        "token_hash" TEXT NOT NULL UNIQUE,
        "answers" JSONB NOT NULL DEFAULT '{}'::jsonb,
        "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
      )`);
      await prisma.$executeRawUnsafe(
        `CREATE UNIQUE INDEX IF NOT EXISTS "online_exam_entries_exam_name" ON "online_exam_entries" ("exam_id", "name_key")`
      );
      await prisma.$executeRawUnsafe(
        `ALTER TABLE "online_exam_entries" ADD COLUMN IF NOT EXISTS "finished_at" TIMESTAMP(3)`
      );
    })().catch((err) => {
      ready = null;
      throw err;
    });
  }
  return ready;
}

interface Entry { id: string; exam_id: string; name: string; name_key: string; answers: Record<string, string>; finished_at?: Date | string | null; }

const hash = (token: string) => crypto.createHash("sha256").update(token).digest("hex");

async function findEntry(req: Request, slug: string): Promise<Entry | null> {
  const token = req.header("x-exam-token");
  if (!token) return null;
  const rows = await prisma.$queryRawUnsafe<Entry[]>(
    `SELECT "id","exam_id","name","name_key","answers","finished_at" FROM "online_exam_entries" WHERE "token_hash" = $1`,
    hash(token)
  );
  const entry = rows[0];
  if (!entry) return null;
  const matches = slug === "prova" ? entry.exam_id.startsWith("prova-")
    : slug.startsWith(REHEARSAL_PREFIX) ? entry.exam_id.startsWith("gprova-")
    : Object.prototype.hasOwnProperty.call(GRADE_EXAMS, slug) ? entry.exam_id === gradeSchedule(slug).id
    : entry.exam_id === slug;
  return matches ? entry : null;
}

function score(answers: Record<string, string>, questions: Question[]) {
  let correct = 0;
  let wrong = 0;
  questions.forEach((q, i) => {
    const a = answers[String(i)];
    if (!a) return;
    if (a === q.answer) correct++;
    else wrong++;
  });
  // LGS hesabı: 3 yanlış 1 doğruyu götürür.
  const net = Math.round((correct - wrong / 3) * 100) / 100;
  return { correct, wrong, blank: questions.length - correct - wrong, net };
}

async function ranked(examId: string, questions: Question[]) {
  const rows = await prisma.$queryRawUnsafe<Entry[]>(
    `SELECT "id","name","answers","finished_at" FROM "online_exam_entries" WHERE "exam_id" = $1 AND "finished_at" IS NOT NULL`,
    examId
  );
  const list = rows
    .map((r) => ({ id: r.id, name: r.name, ...score(r.answers, questions) }))
    .sort((a, b) => b.net - a.net || b.correct - a.correct || a.name.localeCompare(b.name, "tr"));
  let rank = 0;
  return list.map((row, i) => {
    const prev = list[i - 1];
    if (!prev || prev.net !== row.net || prev.correct !== row.correct) rank = i + 1;
    return { ...row, rank };
  });
}

// Genel listede soyadı kısaltılır: "Ayşe Kaya 1" -> "Ayşe K. 1"
function shortName(name: string): string {
  const words = name.split(" ");
  const suffix = /^\d+$/.test(words[words.length - 1]) ? ` ${words.pop()}` : "";
  const last = words.pop() as string;
  return `${words.join(" ")} ${last.charAt(0).toLocaleUpperCase("tr")}.${suffix}`;
}

const router = Router();

// Aynı okul/yurt ağındaki öğrenciler tek IP paylaşabildiği için sınır yüksek tutulur.
router.use(rateLimit({ windowMs: 15 * MIN, max: 30000, standardHeaders: true, legacyHeaders: false }));
router.use((_req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  ensureTable().then(() => next(), next);
});

/** Öğretmen görünümü: paylaşılabilsin diye soyadları kısaltılmış tüm sonuçlar. */
router.get(
  "/:slug/yonetici",
  requireAuth,
  requireRole("ADMIN", "TEACHER"),
  catchAsync(async (req: Request, res: Response) => {
    const schedule = scheduleFor(req.params.slug);
    if (Date.now() >= schedule.end) {
      await prisma.$executeRawUnsafe(
        `UPDATE "online_exam_entries" SET "finished_at" = COALESCE("finished_at", CURRENT_TIMESTAMP) WHERE "exam_id" = $1`,
        schedule.id
      );
    }
    const list = (await ranked(schedule.id, questionsFor(req.params.slug))).map((r) => ({ ...r, name: shortName(r.name) }));
    return sendSuccess(res, { title: schedule.title, list });
  })
);

/** Sınavın durumu; öğrencinin aşamasına göre soru, sonuç ve sıralama döner. */
router.get(
  "/:slug",
  catchAsync(async (req: Request, res: Response) => {
    const { slug } = req.params;
    const entry = await findEntry(req, slug);
    const schedule = scheduleFor(slug, entry?.exam_id);
    const now = Date.now();
    const data: Record<string, unknown> = { ...schedule, now, ready: isReady(slug) };

    if (entry) {
      data.name = entry.name;
      // Sınavın resmi bitişinde henüz erken bitirmemiş tüm katılımcılar otomatik tamamlanır.
      if (now >= schedule.end) {
        await prisma.$executeRawUnsafe(
          `UPDATE "online_exam_entries" SET "finished_at" = COALESCE("finished_at", CURRENT_TIMESTAMP) WHERE "exam_id" = $1`,
          schedule.id
        );
        entry.finished_at = entry.finished_at ?? new Date(schedule.end);
      }
      data.finished = Boolean(entry.finished_at);
      if (now >= schedule.start && now < schedule.end && !entry.finished_at) {
        data.questions = questionsFor(slug).map((q) => q.image);
        data.answers = entry.answers;
      }
      // Erken bitirenler de dahil sonuçlar yalnızca ortak açıklanma saatinde gösterilir.
      if (now >= schedule.rankingAt && entry.finished_at) {
        const questions = questionsFor(slug);
        const topics = new Map<string, { code: string; topic: string; correct: number; total: number }>();
        questions.forEach((q, i) => {
          const t = topics.get(q.topic) ?? { code: q.code, topic: q.topic, correct: 0, total: 0 };
          t.total++;
          if (entry.answers[String(i)] === q.answer) t.correct++;
          topics.set(q.topic, t);
        });
        data.result = {
          ...score(entry.answers, questions),
          questions: questions.map((q, i) => ({
            image: q.image, answer: q.answer, given: entry.answers[String(i)] ?? null, topic: q.topic, code: q.code,
          })),
          topics: [...topics.values()],
        };
        const list = await ranked(schedule.id, questions);
        data.ranking = {
          total: list.length,
          myRank: list.find((r) => r.id === entry.id)?.rank,
          list: list.map((r) => ({
            rank: r.rank, name: shortName(r.name), correct: r.correct, wrong: r.wrong, net: r.net, me: r.id === entry.id,
          })),
        };
      }
    }
    return sendSuccess(res, data);
  })
);

/** Ad soyad ile katılım. İsim kullanılıyorsa sonuna numara eklenmiş öneri döner. */
router.post(
  "/:slug/katil",
  catchAsync(async (req: Request, res: Response) => {
    const { slug } = req.params;
    const schedule = scheduleFor(slug);
    if (Date.now() >= schedule.end) throw new ApiError(400, "Sınav süresi doldu, yeni katılım alınmıyor.");

    const name = String(req.body?.name ?? "")
      .replace(/\s+/g, " ")
      .trim()
      .split(" ")
      .map((w) => w.charAt(0).toLocaleUpperCase("tr") + w.slice(1).toLocaleLowerCase("tr"))
      .join(" ");
    if (name.length > 45 || !/^\p{L}{2,}( \p{L}+)+( \d{1,3})?$/u.test(name)) {
      throw new ApiError(400, "Adını ve soyadını yaz (yalnızca harf).");
    }

    const rows = await prisma.$queryRawUnsafe<{ name_key: string }[]>(
      `SELECT "name_key" FROM "online_exam_entries" WHERE "exam_id" = $1`,
      schedule.id
    );
    if (rows.length >= MAX_ENTRIES) throw new ApiError(400, "Katılımcı sınırına ulaşıldı.");
    const taken = new Set(rows.map((r) => r.name_key));
    const key = (n: string) => n.toLocaleLowerCase("tr");
    const suggest = () => {
      const base = name.replace(/ \d+$/, "");
      let n = 1;
      while (taken.has(key(`${base} ${n}`))) n++;
      return `${base} ${n}`;
    };
    if (taken.has(key(name))) return sendSuccess(res, { taken: true, suggestion: suggest() });

    const token = crypto.randomBytes(24).toString("hex");
    const inserted = await prisma.$executeRawUnsafe(
      `INSERT INTO "online_exam_entries" ("id","exam_id","name","name_key","token_hash")
       VALUES ($1,$2,$3,$4,$5) ON CONFLICT ("exam_id","name_key") DO NOTHING`,
      crypto.randomUUID(), schedule.id, name, key(name), hash(token)
    );
    if (!inserted) {
      taken.add(key(name));
      return sendSuccess(res, { taken: true, suggestion: suggest() });
    }
    return sendSuccess(res, { taken: false, token, name }, "Katılım alındı.", 201);
  })
);

/** Öğrenci sınavı erken bitirir; cevapları kilitlenir, sonuçlar ortak açıklanma saatinde görünür. */
router.post(
  "/:slug/bitir",
  catchAsync(async (req: Request, res: Response) => {
    const { slug } = req.params;
    const entry = await findEntry(req, slug);
    if (!entry) throw new ApiError(401, "Katılım bulunamadı.");
    const schedule = scheduleFor(slug, entry.exam_id);
    const now = Date.now();
    if (now < schedule.start || now >= schedule.end) throw new ApiError(400, "Sınav bitirme süresi dışında.");
    await prisma.$executeRawUnsafe(
      `UPDATE "online_exam_entries" SET "finished_at" = COALESCE("finished_at", CURRENT_TIMESTAMP) WHERE "id" = $1`,
      entry.id
    );
    return sendSuccess(res, { finished: true, resultsAt: schedule.rankingAt }, "Sınav tamamlandı. Sonuçlar açıklanma saatinde gösterilecek.");
  })
);

/** Tek bir sorunun cevabını kaydeder (boş gönderilirse siler). */
router.post(
  "/:slug/cevap",
  catchAsync(async (req: Request, res: Response) => {
    const { slug } = req.params;
    const entry = await findEntry(req, slug);
    if (!entry) throw new ApiError(401, "Katılım bulunamadı.");
    const schedule = scheduleFor(slug, entry.exam_id);
    const now = Date.now();
    if (entry.finished_at) throw new ApiError(400, "Sınavı bitirdin; cevapların kilitlendi.");
    if (now < schedule.start || now > schedule.end + GRACE_MS) throw new ApiError(400, "Sınav süresi dışında.");

    const index = Number(req.body?.index);
    const choice = String(req.body?.choice ?? "");
    const count = questionsFor(slug).length;
    if (!Number.isInteger(index) || index < 0 || index >= count || !/^[ABCD]?$/.test(choice)) {
      throw new ApiError(400, "Geçersiz cevap.");
    }
    // Tek sorguda güncellenir; art arda gelen cevaplar birbirini ezmez.
    if (choice) {
      await prisma.$executeRawUnsafe(
        `UPDATE "online_exam_entries" SET "answers" = "answers" || jsonb_build_object($2::text, $3::text) WHERE "id" = $1`,
        entry.id, String(index), choice
      );
    } else {
      await prisma.$executeRawUnsafe(
        `UPDATE "online_exam_entries" SET "answers" = "answers" - $2::text WHERE "id" = $1`,
        entry.id, String(index)
      );
    }
    return sendSuccess(res, { saved: true });
  })
);

export default router;
