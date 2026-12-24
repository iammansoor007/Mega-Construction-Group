"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Same easing SectionHeader uses, so every section enters the same way. */
import { EASE } from "./utils";

/**
 * Fade/slide-in on scroll (once). Content is always rendered on the server;
 * only opacity/transform animate, so all text stays in the HTML.
 */
export function Reveal({
  children,
  delay = 0,
  x = 0,
  y = 24,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  x?: number;
  y?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const Comp = as === "li" ? motion.li : motion.div;
  return (
    <Comp
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      className={className}
    >
      {children}
    </Comp>
  );
}

/** Two-digit step/section number: 1 -> "01". */
