import type { Metadata } from "next";

// Arama sayfası Google sonuçlarında ana sayfanın yerine çıkmasın.
export const metadata: Metadata = {
  title: "Arama",
  robots: { index: false, follow: true },
};

export default function AramaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
