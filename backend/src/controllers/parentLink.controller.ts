import { Request, Response } from "express";
import { prisma } from "../config/db";
import { catchAsync } from "../utils/catchAsync";
import { sendSuccess, ApiError } from "../utils/apiResponse";

/** [Öğrenci] Kendisine gelen veli bağlantı isteklerini ve onaylı velilerini listeler. */
export const listMyParentLinks = catchAsync(async (req: Request, res: Response) => {
  const links = await prisma.parentChild.findMany({
    where: { childId: req.user!.id },
    include: { parent: { select: { firstName: true, lastName: true, email: true } } },
    orderBy: { createdAt: "desc" },
  });
  return sendSuccess(
    res,
    links.map((l) => ({
      id: l.id,
      status: l.status,
      createdAt: l.createdAt,
      parentName: `${l.parent.firstName} ${l.parent.lastName}`,
      parentEmail: l.parent.email,
    })),
    "Veli bağlantıları listelendi."
  );
});

/** [Öğrenci] Bekleyen bir veli isteğini onaylar. */
export const approveParentLink = catchAsync(async (req: Request, res: Response) => {
  const result = await prisma.parentChild.updateMany({
    where: { id: req.params.linkId, childId: req.user!.id, status: "PENDING" },
    data: { status: "APPROVED" },
  });
  if (result.count === 0) throw new ApiError(404, "Bekleyen istek bulunamadı.");
  return sendSuccess(res, null, "Veli bağlantısı onaylandı.");
});

/** [Öğrenci] Bir isteği reddeder ya da onaylı veli bağlantısını kaldırır. */
export const removeParentLink = catchAsync(async (req: Request, res: Response) => {
  const result = await prisma.parentChild.deleteMany({
    where: { id: req.params.linkId, childId: req.user!.id },
  });
  if (result.count === 0) throw new ApiError(404, "Bağlantı bulunamadı.");
  return sendSuccess(res, null, "Veli bağlantısı kaldırıldı.");
});
