import { z } from "zod";

export const assignTeacherStudentSchema = z.object({
  body: z.object({
    teacherId: z.string().uuid(),
    studentId: z.string().uuid(),
  }),
});

export const revokeTeacherStudentSchema = z.object({
  params: z.object({
    teacherId: z.string().uuid(),
    studentId: z.string().uuid(),
  }),
});
