  "use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { useAuth } from "@/context/AuthContext";

const MAIN_LINKS = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/konular", label: "Konular" },
  { href: "/denemeler", label: "Denemeler" },
  { href: "/#animasyonlar", label: "Animasyonlar" },
  { href: "/oyunlar", label: "Oyunlar" },
  { href: "/fasikuller", label: "Fasiküller" },
];

const MORE_LINKS = [
  { href: "/sinif/5", label: "5. Sınıf" },
  { href: "/sinif/6", label: "6. Sınıf" },
  { href: "/sinif/7", label: "7. Sınıf" },
  { href: "/sinif/8", label: "8. Sınıf" },
  { href: "/sinif/9", label: "9. Sınıf" },
  { href: "/konu-tarama", label: "Konu Tarama" },
  { href: "/yazililar", label: "Yazılılar" },
  { href: "/videolar", label: "Videolar" },
  { href: "/blog", label: "Blog" },
  { href: "/iletisim", label: "İletişim" },
];

const NAV_LINKS = [...MAIN_LINKS, ...MORE_LINKS, { href: "/arama", label: "🔍 Ara" }];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/90 backdrop-blur dark:border-white/10 dark:bg-lab-ink/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-display text-xs font-bold tracking-tight sm:text-base lg:text-lg">
          <img
            src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663906411114/UjgJIopRxhqNxAZu.png"
            alt="Fen ve Bilim Kulübü logosu"
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-beaker/30"
          />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="whitespace-nowrap text-xs sm:text-base lg:text-lg">
              Fen ve Bilim <span className="text-blue-600 dark:text-sky-400">Kulübü</span>
            </span>
            <span className="whitespace-nowrap text-[9px] font-medium tracking-wide text-lab-inkMuted dark:text-lab-paper/55 sm:text-[10px]">
              Yusuf Cici
            </span>
          </span>
        </Link>

        <nav className="hidden items-center xl:flex">
          {MAIN_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-bold transition-colors ${
                pathname === link.href ? "bg-blue-600 text-white shadow-md shadow-blue-600/30" : "text-blue-950 hover:bg-blue-50 dark:text-sky-100 dark:hover:bg-white/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <details key={pathname} className="relative">
            <summary className="cursor-pointer list-none whitespace-nowrap rounded-full px-3 py-2 text-sm font-bold text-blue-950 hover:bg-blue-50 dark:text-sky-100 dark:hover:bg-white/5">Diğer ▾</summary>
            <div className="absolute right-0 mt-2 w-44 rounded-2xl border border-blue-100 bg-white p-2 shadow-xl dark:border-white/10 dark:bg-lab-inkSoft">
              {MORE_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50 dark:hover:bg-white/5">
                  {link.label}
                </Link>
              ))}
            </div>
          </details>
          <Link href="/arama" aria-label="Ara" className="ml-1 grid h-10 w-10 place-items-center rounded-full border border-blue-100 bg-white dark:border-white/10 dark:bg-white/5">🔍</Link>
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <ThemeToggle />
          {user && <NotificationBell />}
          {user ? (
            <UserMenu userName={user.firstName} role={user.role} onLogout={logout} />
          ) : (
            <>
              <Link
                href="/giris"
                className="whitespace-nowrap rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-600/30 hover:bg-blue-700"
              >
                Giriş Yap
              </Link>
              <Link
                href="/kayit"
                className="whitespace-nowrap rounded-full border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-700 dark:text-sky-300"
              >
                Kayıt Ol
              </Link>
            </>
          )}
        </div>

        <button
          aria-label="Menüyü aç/kapat"
          className="grid h-10 w-10 place-items-center rounded-full border border-lab-paperLine dark:border-white/10 xl:hidden"
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className="text-xl">{isOpen ? "✕" : "☰"}</span>
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-lab-paperLine/70 px-4 pb-4 pt-2 dark:border-white/10 xl:hidden">
          <nav className="grid max-h-[65vh] grid-cols-2 gap-1 overflow-y-auto">
            {user && (
              <Link
                href={user.role === "ADMIN" ? "/yonetici" : user.role === "TEACHER" ? "/ogretmen" : user.role === "PARENT" ? "/veli" : "/ogrenci"}
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-blue-600/10 px-3 py-2 text-sm font-bold text-blue-700 dark:text-sky-300"
              >
                {user.role === "STUDENT" ? "🎓 Öğrenci Paneli" : user.role === "TEACHER" ? "📚 Öğretmen Paneli" : user.role === "PARENT" ? "👪 Veli Paneli" : "⚙️ Yönetici Paneli"}
              </Link>
            )}
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-lab-inkMuted hover:bg-lab-paperLine/60 dark:text-lab-paper/80 dark:hover:bg-white/5"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex items-center justify-between border-t border-lab-paperLine/70 pt-3 dark:border-white/10">
            <ThemeToggle />
            {user ? (
              <button onClick={logout} className="text-sm font-semibold text-reaction-dark">
                Çıkış Yap
              </button>
            ) : (
              <div className="flex gap-2">
                <Link href="/giris" className="text-sm font-semibold text-lab-inkMuted dark:text-lab-paper/80">
                  Giriş
                </Link>
                <Link href="/kayit" className="rounded-full bg-beaker px-3 py-1.5 text-sm font-semibold text-white">
                  Kayıt Ol
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

function UserMenu({ userName, role, onLogout }: { userName: string; role: string; onLogout: () => void }) {
  const panelHref =
    role === "ADMIN" ? "/yonetici" : role === "TEACHER" ? "/ogretmen" : role === "PARENT" ? "/veli" : "/ogrenci";
  return (
    <div className="flex items-center gap-2">
      <Link
        href={panelHref}
        className="rounded-full bg-lab-paperLine/60 px-4 py-2 text-sm font-semibold text-lab-ink dark:bg-white/10 dark:text-lab-paper"
      >
        {userName} · Panelim
      </Link>
      <button
        onClick={onLogout}
        className="rounded-full px-3 py-2 text-sm font-semibold text-reaction-dark hover:bg-reaction/10"
      >
        Çıkış
      </button>
    </div>
  );
}
      
