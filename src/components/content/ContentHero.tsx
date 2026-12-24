"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export type Crumb = { name: string; href: string };

/**
 * Page hero matching the legacy service pages: dark image band with gradient overlay,
 * breadcrumb, eyebrow, H1, intro and actions. The only H1 on the page lives here.
 */
export function ContentHero({
  title,
  crumbs,
  intro,
  eyebrow,
  image,
  meta,
  actions,
}: {
  title: string;
  /** Full trail including Home; the last item is the current page and is not linked. */
  crumbs: Crumb[];
  intro?: ReactNode;
  eyebrow?: string;
  image?: { src: string; alt: string };
  meta?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="relative min-h-[55vh] flex items-center overflow-hidden pt-36 pb-16 md:pb-20 bg-gray-950">
      {image && (
        <div className="absolute inset-0 select-none grayscale opacity-40 z-0">
          <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10 z-0" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-24 h-[380px] w-[380px] rounded-full bg-red-600/20 blur-[130px] z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start space-y-6 max-w-4xl"
        >
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-widest text-white/60 font-bold">
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-2">
                  {i > 0 && <ChevronRight aria-hidden className="w-3 h-3 text-white/40" />}
                  {i < crumbs.length - 1 ? (
                    <Link href={c.href} className="hover:text-red-500 transition-colors">{c.name}</Link>
                  ) : (
                    <span aria-current="page" className="text-red-500">{c.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {eyebrow && (
            <div className="inline-flex items-center gap-2">
              <span className="w-8 h-[2px] bg-red-500" />
              <span className="text-red-500 uppercase tracking-widest text-xs font-bold">{eyebrow}</span>
            </div>
          )}

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tighter uppercase leading-[1.05] font-heading">
            {title}
          </h1>

          {meta && <div className="text-xs sm:text-sm text-white/60 font-semibold">{meta}</div>}

          {intro && <div className="text-base sm:text-lg text-gray-300 leading-relaxed font-normal max-w-3xl">{intro}</div>}

          {actions && <div className="pt-2 w-full">{actions}</div>}
        </motion.div>
      </div>
    </section>
  );
}

export default ContentHero;
