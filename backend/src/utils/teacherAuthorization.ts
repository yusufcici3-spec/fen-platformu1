import { prisma } from "../config/db";
import { ApiError } from "./apiResponse";

/**
 * Öğretmen erişimi sınıf seviyesinden tahmin edilmez; yönetici tarafından
 * oluşturulmuş açık öğretmen-öğrenci bağı aranır.
 */
export async function ensureTeacherCanAccessStudent(teacherId: string, studentId: string) {
  const assignment = await prisma.teacherStudent.findUnique({
    where: { teacherId_studentId: { teacherId, studentId } },
    select: { id: true },
  });
  if (!assignment) throw new ApiError(403, "Bu öğrenciye erişim yetkiniz yok.");
}

export async function getTeacherAssignedStudentIds(teacherId: string, classLevel?: number) {
  const links = await prisma.teacherStudent.findMany({
    where: {
      teacherId,
      ...(classLevel ? { student: { classLevel, role: { name: "STUDENT" } } } : {}),
    },
    select: { studentId: true },
  });
  return links.map((link) => link.studentId);
}
