import { prisma } from "../config/db";

/**
 * Haftalık çizelge tablosunu ve çalışma programı alanlarını yoksa ekler.
 * Yalnızca ekleme yapar; hiçbir veriyi silmez veya değiştirmez.
 * (Projede otomatik migration çalışmadığı için ensureParentLinkSchema ile aynı yöntem.)
 */
let ready: Promise<void> | null = null;

export function ensureScheduleSchema(): Promise<void> {
  if (!ready) {
    ready = (async () => {
      await prisma.$executeRawUnsafe(
        `CREATE TABLE IF NOT EXISTS "weekly_schedules" (
          "student_id" TEXT NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
          "week_start" DATE NOT NULL,
          "days" JSONB NOT NULL,
          "updated_at" TIMESTAMPTZ(3) NOT NULL,
          "updated_by" TEXT NOT NULL,
          PRIMARY KEY ("student_id", "week_start")
        );`
      );
    })().catch((err) => {
      ready = null;
      throw err;
    });
  }
  return ready;
}

let assignmentReady: Promise<void> | null = null;

/** database/migrations/20261229213000_teacher_study_planner ile aynı sütunlar. */
export function ensureAssignmentColumns(): Promise<void> {
  if (!assignmentReady) {
    assignmentReady = (async () => {
      await prisma.$executeRawUnsafe(
        `ALTER TABLE "assignments"
          ADD COLUMN IF NOT EXISTS "start_time" TEXT,
          ADD COLUMN IF NOT EXISTS "end_time" TEXT,
          ADD COLUMN IF NOT EXISTS "test_target" INTEGER,
          ADD COLUMN IF NOT EXISTS "question_target" INTEGER,
          ADD COLUMN IF NOT EXISTS "target_user_id" TEXT;`
      );
      await prisma.$executeRawUnsafe(
        `DO $$ BEGIN
          ALTER TABLE "assignments" ADD CONSTRAINT "assignments_target_user_id_fkey"
            FOREIGN KEY ("target_user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
        EXCEPTION WHEN duplicate_object THEN NULL; END $$;`
      );
      await prisma.$executeRawUnsafe(
        `CREATE INDEX IF NOT EXISTS "assignments_target_user_id_idx" ON "assignments"("target_user_id");`
      );
    })().catch((err) => {
      assignmentReady = null;
      throw err;
    });
  }
  return assignmentReady;
}
