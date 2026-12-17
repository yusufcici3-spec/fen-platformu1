import type { Etkinlik } from "@/content/etkinlikler-7-unite-3";
import a from "@/content/etkinlikler-genel/a.json";
import b from "@/content/etkinlikler-genel/b.json";
import c from "@/content/etkinlikler-genel/c.json";
import d from "@/content/etkinlikler-genel/d.json";
import e from "@/content/etkinlikler-genel/e.json";
import f from "@/content/etkinlikler-genel/f.json";
import g from "@/content/etkinlikler-genel/g.json";

// Anahtar: "<sınıf>/<konu-slug>" (ör. "5/isik-ve-golge")
export const GENEL_ETKINLIKLER: Record<string, Etkinlik> = {
  ...(a as unknown as Record<string, Etkinlik>),
  ...(b as unknown as Record<string, Etkinlik>),
  ...(c as unknown as Record<string, Etkinlik>),
  ...(d as unknown as Record<string, Etkinlik>),
  ...(e as unknown as Record<string, Etkinlik>),
  ...(f as unknown as Record<string, Etkinlik>),
  ...(g as unknown as Record<string, Etkinlik>),
};
