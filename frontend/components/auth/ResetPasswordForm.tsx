"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, FormEvent } from "react";
import { apiFetch } from "@/lib/api";

export function ResetPasswordForm() {
  const token = useSearchParams().get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (password !== confirm) return setError("Şifreler aynı değil.");
    setIsSubmitting(true);
    try {
      await apiFetch<null>("/auth/sifre-sifirla", {
        method: "POST",
        body: JSON.stringify({ token, newPassword: password }),
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Şifre değiştirilemedi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!token) {
    return (
      <p className="text-center text-sm text-reaction-dark">
        Geçersiz bağlantı. <Link href="/sifremi-unuttum" className="font-semibold text-beaker hover:underline">Yeniden bağlantı iste</Link>
      </p>
    );
  }

  if (done) {
    return (
      <div className="space-y-4 text-center">
        <div className="rounded-lg border border-leaf/40 bg-leaf/10 px-4 py-3 text-sm text-leaf">
          Şifren değiştirildi. Yeni şifrenle giriş yapabilirsin.
        </div>
        <Link href="/giris" className="inline-block rounded-full bg-beaker px-6 py-3 text-sm font-semibold text-white hover:bg-beaker-dark">
          Giriş Yap
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-lg border border-reaction/40 bg-reaction/10 px-4 py-3 text-sm text-reaction-dark">{error}</div>
      )}
      <div>
        <label className="text-sm font-medium" htmlFor="password">Yeni şifre</label>
        <input
          id="password"
          type={show ? "text" : "password"}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 w-full rounded-lg border border-lab-paperLine bg-transparent px-3 py-2 text-sm outline-none focus:border-beaker dark:border-white/10"
        />
      </div>
      <div>
        <label className="text-sm font-medium" htmlFor="confirm">Yeni şifre (tekrar)</label>
        <input
          id="confirm"
          type={show ? "text" : "password"}
          required
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          className="mt-1 w-full rounded-lg border border-lab-paperLine bg-transparent px-3 py-2 text-sm outline-none focus:border-beaker dark:border-white/10"
        />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> Şifreyi göster
      </label>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-beaker px-6 py-3 text-sm font-semibold text-white shadow-md shadow-beaker/30 transition hover:bg-beaker-dark disabled:opacity-60"
      >
        {isSubmitting ? "Kaydediliyor..." : "Şifreyi Değiştir"}
      </button>
    </form>
  );
}
