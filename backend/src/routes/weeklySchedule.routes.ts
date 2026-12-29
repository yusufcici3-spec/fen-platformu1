import { Request, Router } from "express";
import { z } from "zod";
import { prisma } from "../config/db";
import { requireAuth } from "../middleware/auth";
import { ApiError, sendSuccess } from "../utils/apiResponse";
import { catchAsync } from "../utils/catchAsync";
import { ensureScheduleSchema } from "../utils/ensureScheduleSchema";

const count = z.number().int().min(0).max(999).nullable();
const rowSchema = z.object({
  time: z.string().max(20),
  subject: z.string().max(120),
  target: count,
  solved: count,
  done: z.boolean(),
});
const bodySchema = z.object({
  days: z.array(z.array(rowSchema).max(12)).length(7),
  version: z.string().datetime().nullable(),
});

type Row = { days: unknown; updated_at: Date };

/** Hafta, pazartesi gününün tarihiyle (YYYY-MM-DD) belirtilir. */
function weekOf(req: Request): string {
  const week = String(req.query.hafta ?? "");
  const date = new Date(`${week}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(week) || Number.isNaN(date.getTime()) || date.getUTCDay() !== 1) {
    throw new ApiError(400, "Geçersiz hafta.");
  }
  return week;
}

/** Öğrenci yalnızca kendi çizelgesine; yönetici/öğretmen seçtiği öğrencininkine erişir. */
async function studentOf(req: Request): Promise<string> {
  const user = req.user!;
  if (user.role === "STUDENT") return user.id;
  if (user.role !== "ADMIN" && user.role !== "TEACHER") throw new ApiError(403, "Bu işlem için yetkiniz yok.");
  const id = String(req.query.ogrenciId ?? "");
  const student = id ? await prisma.user.findUnique({ where: { id }, include: { role: true } }) : null;
  if (!student || student.role.name !== "STUDENT") throw new ApiError(404, "Öğrenci bulunamadı.");
  return student.id;
}

const router = Router();
router.use(requireAuth);

router.get(
  "/",
  catchAsync(async (req, res) => {
    const week = weekOf(req);
    const studentId = await studentOf(req);
    await ensureScheduleSchema();
    const rows = await prisma.$queryRaw<Row[]>`
      SELECT "days", "updated_at" FROM "weekly_schedules"
      WHERE "student_id" = ${studentId} AND "week_start" = ${week}::date`;
    return sendSuccess(res, {
      days: rows[0]?.days ?? null,
      version: rows[0]?.updated_at.toISOString() ?? null,
    });
  })
);

router.put(
  "/",
  catchAsync(async (req, res) => {
    const week = weekOf(req);
    const studentId = await studentOf(req);
    const parsed = bodySchema.safeParse(req.body);
    if (!parsed.success) throw new ApiError(400, "Çizelgedeki bilgiler geçersiz.");
    const days = JSON.stringify(parsed.data.days);
    const { version } = parsed.data;
    const now = new Date();
    await ensureScheduleSchema();
    // version eşleşmiyorsa başka biri arada kaydetmiştir; üzerine yazılmaz.
    const saved = version
      ? await prisma.$queryRaw<Row[]>`
          UPDATE "weekly_schedules"
          SET "days" = ${days}::jsonb, "updated_at" = ${now}, "updated_by" = ${req.user!.id}
          WHERE "student_id" = ${studentId} AND "week_start" = ${week}::date
            AND "updated_at" = ${new Date(version)}
          RETURNING "days", "updated_at"`
      : await prisma.$queryRaw<Row[]>`
          INSERT INTO "weekly_schedules" ("student_id", "week_start", "days", "updated_at", "updated_by")
          VALUES (${studentId}, ${week}::date, ${days}::jsonb, ${now}, ${req.user!.id})
          ON CONFLICT ("student_id", "week_start") DO NOTHING
          RETURNING "days", "updated_at"`;
    if (!saved[0]) {
      throw new ApiError(409, "Bu çizelge az önce başka biri tarafından değiştirildi. Sayfayı yenileyip tekrar dene.");
    }
    return sendSuccess(res, { version: saved[0].updated_at.toISOString() }, "Çizelge kaydedildi.");
  })
);

export default router;
