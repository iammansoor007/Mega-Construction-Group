import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContentHeading } from "./ContentHeading";
import { ContentSection, type ContentTone } from "./ContentSection";
import { Reveal } from "./motion";

/** Related pages / child services as a card grid, wrapped in a labelled <nav>. */
export function ContentRelated({
  links,
  title = "Related",
  badge,
  ariaLabel = "Related pages",
  tone = "gray",
  headingSize = "md",
}: {
  links: { text: string; href: string }[];
  title?: string;
  badge?: string;
  ariaLabel?: string;
  tone?: ContentTone;
  headingSize?: "sm" | "md" | "lg";
}) {
  if (!links.length) return null;
  const dark = tone === "dark";
  return (
    <ContentSection tone={tone} as="nav" ariaLabel={ariaLabel}>
      <ContentHeading title={title} badge={badge} light={dark} size={headingSize} />
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {links.map((l, i) => (
          <Reveal as="li" key={l.href} delay={Math.min(i, 8) * 0.04} y={16}>
            <Link
              href={l.href}
              className={`group h-full flex items-center justify-between gap-4 p-5 rounded-2xl border transition-all duration-300 min-h-[72px] ${
                dark
                  ? "border-white/10 bg-white/[0.04] text-white hover:border-red-500 hover:bg-red-600"
                  : "border-gray-200 bg-white text-gray-900 hover:border-red-500/40 hover:shadow-lg"
              }`}
            >
              <span className="flex items-center gap-3">
                <span aria-hidden className="w-1.5 h-8 rounded-full bg-red-600/20 group-hover:bg-red-600 transition-colors" />
                <span className={`text-sm sm:text-base font-bold tracking-tight leading-snug transition-colors ${dark ? "" : "group-hover:text-red-600"}`}>
                  {l.text}
                </span>
              </span>
              <span
                aria-hidden
                className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 ${
                  dark
                    ? "border-white/20 text-white"
                    : "border-gray-200 bg-gray-50 text-gray-500 group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white"
                }`}
              >
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </ContentSection>
  );
}

export default ContentRelated;
