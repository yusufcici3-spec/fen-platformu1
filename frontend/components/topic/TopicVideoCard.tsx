import Link from "next/link";
import { videos } from "@/content/videos";

/** Videolar sayfasındaki (content/videos.ts) bir videoyu konu içeriğinin içinde oynatır. */
export function TopicVideoCard({ videoId, note }: { videoId: string; note?: string }) {
  const v = videos.find((x) => x.id === videoId);
  if (!v) return null;
  return (
    <article className="overflow-hidden rounded-2xl border border-beaker/30 bg-beaker/5 shadow-sm">
      <div className="p-4 pb-3 sm:p-5 sm:pb-3">
        <p className="text-xs font-bold uppercase tracking-wider text-beaker-dark dark:text-beaker-light">🎬 Konu anlatım videosu</p>
        <h2 className="mt-1 text-lg font-bold">{v.title}</h2>
        {note && <p className="mt-1 text-sm text-lab-inkMuted dark:text-lab-paper/70">{note}</p>}
      </div>
      <div className="aspect-video bg-black">
        <video className="h-full w-full" controls preload="none" poster={v.poster} playsInline>
          <source src={v.src} type="video/mp4" />
          Tarayıcın video oynatmayı desteklemiyor.
        </video>
      </div>
      <div className="p-3 text-right text-sm sm:px-5">
        <Link href="/videolar" className="font-semibold text-beaker-dark hover:underline dark:text-beaker-light">Tüm videoları gör →</Link>
      </div>
    </article>
  );
}
