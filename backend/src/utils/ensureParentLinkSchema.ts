import { NextFunction, Request, Response } from "express";
import { prisma } from "../config/db";

/**
 * Veli onay sistemi için gereken "status" alanını (parent_child_links) yoksa ekler.
 * Yalnızca ekleme yapar, hiçbir veriyi silmez veya değiştirmez; zaten varsa hiçbir şey yapmaz.
 * Mevcut bağlantılar APPROVED olarak kalır. Başarılı olunca bir daha çalışmaz.
 *
 * NOT: Veritabanı `prisma db push` ile güncellenirse bu dosya kaldırılabilir.
 */
let ready: Promise<void> | null = null;

export function ensureParentLinkSchema(): Promise<void> {
  if (!ready) {
    ready = (async () => {
      await prisma.$executeRawUnsafe(
        `DO $$ BEGIN CREATE TYPE "ParentLinkStatus" AS ENUM ('PENDING', 'APPROVED'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`
      );
      await prisma.$executeRawUnsafe(
        `ALTER TABLE "parent_child_links" ADD COLUMN IF NOT EXISTS "status" "ParentLinkStatus" NOT NULL DEFAULT 'APPROVED';`
      );
    })().catch((err) => {
      ready = null; // başarısızsa sonraki istekte tekrar dene
      throw err;
    });
  }
  return ready;
}

export function ensureParentLinkSchemaMiddleware(_req: Request, _res: Response, next: NextFunction) {
  ensureParentLinkSchema().then(() => next(), next);
}
