import type { MetadataRoute } from "next";

const BASE = "https://fenvebilimkulubu.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/konular", "/denemeler", "/konu-tarama", "/animasyonlar", "/oyunlar",
    "/fasikuller", "/yazililar", "/videolar", "/sinif/5", "/sinif/6", "/sinif/7",
    "/sinif/8", "/sinif/9", "/blog", "/hakkimizda", "/iletisim",
  ];
  return paths.map((path) => ({ url: `${BASE}${path}`, priority: path === "/" ? 1 : 0.7 }));
}
