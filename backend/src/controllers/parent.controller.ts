import { Request, Response } from "express";
import { prisma } from "../config/db";
import { catchAsync } from "../utils/catchAsync";
import { sendSuccess, ApiError } from "../utils/apiResponse";
import { buildAnalysisReport } from "../services/analysis.service";
import { createNotification } from "../utils/notification";

/** [Veli] Kendi hesabına bağlı çocuk hesaplarını listeler. */
export const listMyChildren = catchAsync(async (req: Request, res: Response) => {
  const links = await prisma.parentChild.findMany({
    where: { parentId: req.user!.id, status: "APPROVED" },
    include: { child: { select: { id: true, firstName: true, lastName: true, classLevel: true, points: true, currentStreak: true } } },
  });
  return sendSuccess(res, links.map((l) => l.child), "Çocuklar listelendi.");
});

/** [Veli] Onay bekleyen (öğrenci henüz onaylamamış) bağlantı isteklerini listeler. */
export const listPendingRequests = catchAsync(async (req: Request, res: Response) => {
  const links = await prisma.parentChild.findMany({
    where: { parentId: req.user!.id, status: "PENDING" },
    include: { child: { select: { firstName: true, lastName: true } } },
    orderBy: { createdAt: "desc" },
  });
  return sendSuccess(
    res,
    links.map((l) => ({ id: l.id, childName: `${l.child.firstName} ${l.child.lastName}`, createdAt: l.createdAt })),
    "Bekleyen istekler listelendi."
  );
});

/** [Veli] Bekleyen bir bağlantı isteğini geri çeker. */
export const cancelPendingRequest = catchAsync(async (req: Request, res: Response) => {
  await prisma.parentChild.deleteMany({
    where: { id: req.params.linkId, parentId: req.user!.id, status: "PENDING" },
  });
  return sendSuccess(res, null, "İstek iptal edildi.");
});

/**
 * [Veli] Çocuğun e-posta adresiyle öğrenciye bağlantı isteği gönderir.
 * Çocuğun verisi, öğrenci isteği onaylayana kadar veliye açılmaz.
 * Bir e-postanın kayıtlı olup olmadığı sızmasın diye yanıt her durumda aynıdır.
 */
export const linkChild = catchAsync(async (req: Request, res: Response) => {
  const { childEmail } = req.body;
  const genericMessage =
    "İstek gönderildi. E-posta bir öğrenci hesabına aitse öğrenci onayladığında çocuğunuz listede görünecek.";

  const child = await prisma.user.findUnique({ where: { email: childEmail }, include: { role: true } });
  if (!child || child.role.name !== "STUDENT") {
    return sendSuccess(res, { status: "PENDING" }, genericMessage, 202);
  }

  const existing = await prisma.parentChild.findUnique({
    where: { parentId_childId: { parentId: req.user!.id, childId: child.id } },
  });
  if (existing) {
    return sendSuccess(res, { status: existing.status }, genericMessage, 202);
  }

  await prisma.parentChild.create({
    data: { parentId: req.user!.id, childId: child.id, status: "PENDING" },
  });

  await createNotification({
    userId: child.id,
    type: "ANNOUNCEMENT",
    title: "👪 Veli bağlantı isteği",
    message: `${req.user!.firstName} ${req.user!.lastName} seni veli olarak bağlamak istiyor. Onaylarsan gelişim raporunu görebilir.`,
    relatedUrl: "/ogrenci/veli-istekleri",
  });

  return sendSuccess(res, { status: "PENDING" }, genericMessage, 202);
});

/**
 * [Veli] Bağlı bir çocuğun gelişim raporunu, çalışma sürelerini, deneme
 * sonuçlarını ve öğretmen notlarını getirir. Yalnızca kendi bağlı
 * çocukları için erişime izin verilir.
 */
export const getChildReport = catchAsync(async (req: Request, res: Response) => {
  const link = await prisma.parentChild.findUnique({
    where: { parentId_childId: { parentId: req.user!.id, childId: req.params.childId } },
  });
  if (!link || link.status !== "APPROVED") throw new ApiError(403, "Bu öğrenciye erişim yetkiniz yok.");

  const [child, report, examResults, teacherNotes] = await Promise.all([
    prisma.user.findUnique({
      where: { id: req.params.childId },
      select: { id: true, firstName: true, lastName: true, classLevel: true, points: true, currentStreak: true },
    }),
    buildAnalysisReport(req.params.childId),
    prisma.studentExamResult.findMany({
      where: { userId: req.params.childId, finishedAt: { not: null } },
      include: { exam: { select: { title: true, type: true } } },
      orderBy: { finishedAt: "desc" },
      take: 10,
    }),
    prisma.teacherNote.findMany({
      where: { studentId: req.params.childId },
      include: { teacher: { select: { firstName: true, lastName: true } } },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return sendSuccess(res, { child, report, examResults, teacherNotes }, "Çocuk gelişim raporu.");
});
