"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "./utils";

/**
 * SectionHeader look (red accent-line badge, bold heading, red tri-bar underline,
 * fade-up on scroll) for plain-text headings. The heading text is rendered as-is;
 * the last word is only tinted red, so the words in the HTML never change.
 */
export function ContentHeading({
  title,
  badge,
  description,
  center = false,
  light = false,
  as = "h2",
  size = "md",
  accentLastWord = true,
  className = "",
}: {
  title: string;
  badge?: ReactNode;
  description?: ReactNode;
  center?: boolean;
  light?: boolean;
  as?: "h2" | "h3";
  size?: "sm" | "md" | "lg";
  accentLastWord?: boolean;
  className?: string;
}) {
  const Tag = as;
  const words = title.trim().split(" ");
  const last = words.length > 1 && accentLastWord ? words.pop() : null;
  const sizeCls =
    size === "lg"
      ? "text-3xl sm:text-4xl md:text-5xl"
      : size === "sm"
        ? "text-xl sm:text-2xl"
        : "text-2xl sm:text-3xl lg:text-4xl";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: EASE }}
      className={`mb-6 md:mb-8 ${center ? "text-center" : "text-left"} ${className}`}
    >
      {badge != null && (
        <div className={`inline-flex items-center gap-2 mb-4 ${center ? "justify-center" : ""}`}>
          <span className="w-6 h-px bg-red-500 opacity-70" />
          <span className={`text-[11px] font-bold tracking-[0.25em] uppercase ${light ? "text-red-400" : "text-red-600"}`}>
            {badge}
          </span>
          <span className="w-6 h-px bg-red-500 opacity-70" />
        </div>
      )}

      <Tag className={`${sizeCls} font-bold font-heading leading-tight tracking-tight mb-4 ${light ? "text-white" : "text-gray-900"}`}>
        {last ? (
          <>
            {words.join(" ")} <span className={light ? "text-red-500" : "text-red-600"}>{last}</span>
          </>
        ) : (
          title
        )}
      </Tag>

      <div className={`flex gap-1.5 ${description ? "mb-5" : ""} ${center ? "justify-center" : ""}`} aria-hidden>
        <span className="w-10 h-1 bg-red-600 rounded-sm" />
        <span className="w-5 h-1 bg-red-400 rounded-sm" />
        <span className="w-2.5 h-1 bg-red-300 rounded-sm" />
      </div>

      {description && (
        <div className={`text-base md:text-lg leading-relaxed max-w-2xl ${center ? "mx-auto" : ""} ${light ? "text-white/75" : "text-gray-500"}`}>
          {description}
        </div>
      )}
    </motion.div>
  );
}

export default ContentHeading;
