-- Security hardening: explicit parent approval and teacher/student assignments.
ALTER TABLE "parent_child_links"
  ADD COLUMN "is_verified" BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN "verified_at" TIMESTAMP(3);

CREATE TABLE "teacher_student_links" (
  "id" TEXT NOT NULL,
  "teacher_id" TEXT NOT NULL,
  "student_id" TEXT NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "teacher_student_links_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "teacher_student_links_teacher_id_student_id_key"
  ON "teacher_student_links"("teacher_id", "student_id");
CREATE INDEX "teacher_student_links_student_id_idx"
  ON "teacher_student_links"("student_id");

ALTER TABLE "teacher_student_links"
  ADD CONSTRAINT "teacher_student_links_teacher_id_fkey"
  FOREIGN KEY ("teacher_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT "teacher_student_links_student_id_fkey"
  FOREIGN KEY ("student_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
