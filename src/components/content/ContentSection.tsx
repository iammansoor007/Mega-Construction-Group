import type { ReactNode } from "react";

export type ContentTone = "white" | "gray" | "dark";

/** Full-width band with the site's section rhythm (white / gray-50 / dark) and a max-w-7xl container. */
export function ContentSection({
  children,
  tone = "white",
  className = "",
  id,
  as = "section",
  ariaLabel,
}: {
  children: ReactNode;
  tone?: ContentTone;
  className?: string;
  id?: string;
  as?: "section" | "div" | "nav";
  ariaLabel?: string;
}) {
  const Tag = as;
  const toneCls =
    tone === "dark"
      ? "bg-gray-950 text-white"
      : tone === "gray"
        ? "bg-gray-50/70 border-t border-gray-100"
        : "bg-white border-t border-gray-100";
  return (
    <Tag id={id} aria-label={ariaLabel} className={`relative overflow-hidden py-12 md:py-16 ${toneCls} ${className}`}>
      {tone === "dark" && (
        <>
          <div aria-hidden className="pointer-events-none absolute -top-24 right-[10%] h-[320px] w-[320px] rounded-full bg-red-600/20 blur-[120px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 left-[5%] h-[260px] w-[260px] rounded-full bg-red-900/20 blur-[110px]" />
        </>
      )}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </Tag>
  );
}

export default ContentSection;
