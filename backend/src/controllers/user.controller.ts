import { Request, Response } from "express";
import { prisma } from "../config/db";
import { catchAsync } from "../utils/catchAsync";
import { sendSuccess, ApiError } from "../utils/apiResponse";
import { getTeacherAssignedStudentIds } from "../utils/teacherAuthorization";

/** [Yönetici] Tüm kullanıcıları listeler (sayfalanmış, şifre hariç). */
export const listUsers = catchAsync(async (req: Request, res: Response) => {
  const page = Number(req.query.page ?? 1);
  const pageSize = Number(req.query.pageSize ?? 20);

  const [items, total] = await Promise.all([
    prisma.user.findMany({
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        classLevel: true,
        isActive: true,
        createdAt: true,
        role: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.user.count(),
  ]);

  return sendSuccess(res, { items, total, page, pageSize }, "Kullanıcılar listelendi.");
});

/** [Yönetici] Kullanıcıyı aktif/pasif yapar. */
export const toggleUserActive = catchAsync(async (req: Request, res: Response) => {
  const user = await prisma.user.findUnique({ where: { id: req.params.id } });
  if (!user) return sendSuccess(res, null, "Kullanıcı bulunamadı.", 404);

  const updated = await prisma.user.update({
    where: { id: req.params.id },
    data: { isActive: !user.isActive },
  });
  return sendSuccess(res, { id: updated.id, isActive: updated.isActive }, "Kullanıcı durumu güncellendi.");
});

/** [Yönetici/Öğretmen] Öğrenci listesi; öğretmenler yalnızca açıkça atanmış öğrencileri görür. */
export const listStudentsByClass = catchAsync(async (req: Request, res: Response) => {
  const classLevel = Number(req.query.classLevel);
  if (!Number.isInteger(classLevel) || classLevel < 5 || classLevel > 12) {
    throw new ApiError(400, "Geçerli bir sınıf seviyesi girin.");
  }

  const where = req.user!.role === "ADMIN"
    ? { classLevel, role: { name: "STUDENT" as const } }
    : { id: { in: await getTeacherAssignedStudentIds(req.user!.id, classLevel) }, role: { name: "STUDENT" as const } };

  const students = await prisma.user.findMany({
    where,
    select: { id: true, firstName: true, lastName: true, email: true, points: true, currentStreak: true },
    orderBy: { firstName: "asc" },
  });
  return sendSuccess(res, students, "Yetkili olunan öğrenciler listelendi.");
});

/** [Yönetici] Öğretmene belirli bir öğrenci için erişim yetkisi verir. */
export const assignStudentToTeacher = catchAsync(async (req: Request, res: Response) => {
  const { teacherId, studentId } = req.body as { teacherId?: string; studentId?: string };
  if (!teacherId || !studentId) throw new ApiError(400, "Öğretmen ve öğrenci bilgisi gereklidir.");

  const [teacher, student] = await Promise.all([
    prisma.user.findFirst({ where: { id: teacherId, role: { name: "TEACHER" }, isActive: true }, select: { id: true } }),
    prisma.user.findFirst({ where: { id: studentId, role: { name: "STUDENT" }, isActive: true }, select: { id: true } }),
  ]);
  if (!teacher || !student) throw new ApiError(404, "Aktif öğretmen veya öğrenci bulunamadı.");

  const assignment = await prisma.teacherStudent.upsert({
    where: { teacherId_studentId: { teacherId, studentId } },
    update: {},
    create: { teacherId, studentId },
  });
  return sendSuccess(res, assignment, "Öğrenci öğretmene yetkilendirildi.", 201);
});

/** [Yönetici] Öğretmenin öğrenci erişim yetkisini kaldırır. */
export const revokeStudentFromTeacher = catchAsync(async (req: Request, res: Response) => {
  await prisma.teacherStudent.deleteMany({
    where: { teacherId: req.params.teacherId, studentId: req.params.studentId },
  });
  return sendSuccess(res, null, "Öğrenci erişim yetkisi kaldırıldı.");
});
