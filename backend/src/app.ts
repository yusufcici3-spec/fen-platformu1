import express, { Application } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import hpp from "hpp";
import path from "path";
// @ts-expect-error - xss-clean için resmi tip tanımı bulunmuyor
import xssClean from "xss-clean";

import { env } from "./config/env";
import routes from "./routes";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";
import { generalLimiter } from "./middleware/rateLimiter";

export function createApp(): Application {
  const app = express();

  // Vercel reverse proxy arkasında istemci IP'sini güvenli biçimde algıla.
  app.set("trust proxy", 1);

  // ---- Güvenlik başlıkları ----
  app.use(helmet());

  // ---- CORS ----
  // Üretim ortamında ana alan adı, www ve eski Vercel alan adı kabul edilir.
  const allowedOrigins = [
    process.env.FRONTEND_URL,
    "https://fenvebilimkulubu.com",
    "https://www.fenvebilimkulubu.com",
    "https://fen-platformu1-lrho.vercel.app",
    "https://fen-platformu1-green.vercel.app",
    "https://fen-platformu1-yusuftekinson.vercel.app",
    "https://fen-platformu1-git-master-yusuftekinson.vercel.app",
  ].filter((origin): origin is string => Boolean(origin));

  const clientUrl = env.isProd ? allowedOrigins : env.clientUrl;

  app.use(
    cors({
      origin: clientUrl,
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "X-CSRF-Token", "X-Requested-With"],
    }),
  );

  // ---- Gövde ayrıştırma ----
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true, limit: "1mb" }));
  app.use(cookieParser());

  // Cookie-authenticated mutations must originate from a trusted frontend.
  // CORS is not itself a CSRF defense.
  const trustedOrigins = new Set(
    (env.isProd ? allowedOrigins : [env.clientUrl, ...allowedOrigins].flat())
      .filter((origin): origin is string => typeof origin === "string" && origin.length > 0),
  );
  app.use((req, res, next) => {
    const isMutation = !["GET", "HEAD", "OPTIONS"].includes(req.method);
    const hasSessionCookie = Boolean(req.cookies?.accessToken || req.cookies?.refreshToken);
    if (isMutation) {
      const origin = req.get("origin");
      if ((origin && !trustedOrigins.has(origin)) || (hasSessionCookie && !origin)) {
        return res.status(403).json({ success: false, message: "İstek kaynağı doğrulanamadı." });
      }
    }
    next();
  });

  // ---- XSS ve HTTP Parameter Pollution koruması ----
  // Rich-text alanları (bodyHtml/content) bilinçli olarak HTML içerir.
  // xss-clean bu alanlardaki <p>, <h1>, <strong> gibi etiketleri kaçışlayıp
  // ekranda düz metin olarak görünmesine neden olur. Bu nedenle yalnızca
  // rich-text içeren isteklerde xss-clean'i atlıyor; bu alanlar yalnızca
  // yetkili öğretmen/yönetici rotalarından kabul edilir.
  const xssMiddleware = xssClean();
  app.use((req, res, next) => {
    const isRichTextRoute =
      req.method !== "GET" &&
      (req.path.startsWith("/api/konu-icerikleri") || req.path.startsWith("/api/konular"));

    // Rich text yalnızca yetkili konu rotalarında kabul edilir; diğer tüm
    // isteklerde genel XSS temizliği çalışmaya devam eder.
    if (isRichTextRoute) return next();
    return xssMiddleware(req, res, next);
  });
  app.use(hpp());

  // ---- İstek loglama ----
  app.use(morgan(env.isProd ? "combined" : "dev"));

  // ---- Genel rate limiting ----
  app.use("/api", generalLimiter);

  // ---- Yüklenen dosyaları statik olarak sun ----
  app.use("/uploads", express.static(path.resolve(__dirname, "../../uploads")));

  // ---- Sağlık kontrolü ----
  app.get("/api/health", (_req, res) => {
    res.json({
      success: true,
      message: "Fen Platformu API çalışıyor.",
      time: new Date().toISOString(),
    });
  });

  // ---- Ana API rotaları ----
  app.use("/api", routes);

  // ---- 404 ve hata yönetimi ----
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
