ALTER TABLE "assignments"
  ADD COLUMN "start_time" TEXT,
  ADD COLUMN "end_time" TEXT,
  ADD COLUMN "test_target" INTEGER,
  ADD COLUMN "question_target" INTEGER,
  ADD COLUMN "target_user_id" TEXT;
ALTER TABLE "assignments"
  ADD CONSTRAINT "assignments_target_user_id_fkey"
  FOREIGN KEY ("target_user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
CREATE INDEX "assignments_target_user_id_idx" ON "assignments"("target_user_id");
