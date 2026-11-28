import Link from "next/link";

export function SectionTitle({ icon, title, href, linkText, id }: { icon: string; title: string; href?: string; linkText?: string; id?: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 id={id} className="flex items-center gap-3 font-display text-2xl font-extrabold text-blue-950 dark:text-white sm:text-3xl">
        <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-xl shadow-md">{icon}</span>
        {title}
      </h2>
      {href && (
        <Link href={href} className="rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50 dark:border-white/15 dark:bg-white/5 dark:text-sky-300">
          {linkText} →
        </Link>
      )}
    </div>
  );
}
