import nodemailer from "nodemailer";
import { env } from "../config/env";

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

/** Şifre sıfırlama bağlantısını e-posta ile gönderir. SMTP ayarı yoksa hata fırlatır. */
export async function sendPasswordResetMail(to: string, firstName: string, resetUrl: string, expiresMin: number) {
  if (!env.mail.user || !env.mail.pass) {
    throw new Error("SMTP_USER / SMTP_PASS ayarlanmamış; e-posta gönderilemedi.");
  }

  const transporter = nodemailer.createTransport({
    host: env.mail.host,
    port: env.mail.port,
    secure: env.mail.port === 465,
    auth: { user: env.mail.user, pass: env.mail.pass },
  });

  const name = escapeHtml(firstName);
  await transporter.sendMail({
    from: env.mail.from || env.mail.user,
    to,
    subject: "Şifre sıfırlama - Fen ve Bilim Kulübü",
    text: `Merhaba ${firstName},\n\nŞifreni sıfırlamak için bu bağlantıyı aç (${expiresMin} dakika geçerli):\n${resetUrl}\n\nBu isteği sen yapmadıysan bu e-postayı yok sayabilirsin.`,
    html: `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto">
      <h2>Şifre sıfırlama</h2>
      <p>Merhaba ${name},</p>
      <p>Şifreni sıfırlamak için aşağıdaki butona dokun. Bağlantı ${expiresMin} dakika geçerli.</p>
      <p><a href="${resetUrl}" style="display:inline-block;background:#0EA5A0;color:#fff;padding:12px 24px;border-radius:24px;text-decoration:none;font-weight:bold">Yeni şifre belirle</a></p>
      <p style="color:#666;font-size:13px">Bu isteği sen yapmadıysan bu e-postayı yok sayabilirsin.</p>
    </div>`,
  });
}
