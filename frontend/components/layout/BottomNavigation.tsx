"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./BottomNavigation.module.css";

const links = [
  { href: "/", label: "Ana Sayfa", icon: "⌂" },
  { href: "/konu-tarama", label: "Konu Tarama\nTestleri", icon: "◎" },
  { href: "/animasyonlar", label: "Animasyonlar", icon: "▷" },
  { href: "/oyunlar", label: "Oyunlar", icon: "♧" },
  { href: "/fasikuller", label: "Fasiküller", icon: "▤" },
];

export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Alt gezinme">
      {links.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`${styles.link} ${active ? styles.active : ""}`}
          >
            <span className={styles.icon} aria-hidden="true">{item.icon}</span>
            <span>{item.label.split("\\n").map((part, index) => <span key={index}>{index > 0 && <br />}{part}</span>)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
