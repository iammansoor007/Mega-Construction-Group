import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type ContentLink = { text: string; href: string };

/** Internal links as red brand pills (replaces blue underlined links). */
export function ContentLinks({ links, light = false, className = "" }: { links: ContentLink[]; light?: boolean; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-bold transition-all duration-300 min-h-[40px] ${
              light
                ? "border-white/20 bg-white/5 text-white hover:bg-red-600 hover:border-red-600"
                : "border-red-100 bg-red-50 text-red-700 hover:bg-red-600 hover:border-red-600 hover:text-white hover:shadow-md"
            }`}
          >
            <span>{l.text}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Inline text link in brand red, for links that sit inside a sentence. */
export const inlineLinkCls = "font-semibold text-red-600 underline decoration-red-200 decoration-2 underline-offset-4 hover:text-red-700 hover:decoration-red-600 transition-colors";

export default ContentLinks;
