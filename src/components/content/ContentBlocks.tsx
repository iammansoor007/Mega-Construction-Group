"use client";

import {
  CheckCircle2, ClipboardCheck, Hammer, HardHat, ShieldCheck, Building2, Wrench, Ruler,
  type LucideIcon,
} from "lucide-react";
import { ContentHeading } from "./ContentHeading";
import { ContentSection, type ContentTone } from "./ContentSection";
import { ContentLinks } from "./ContentLinks";
import { Reveal } from "./motion";
import { pad2 } from "./utils";

/** Word badges for long-form sections, matching SectionHeader badges elsewhere ("Portfolio", "Our Proven Process"). */
export const SECTION_BADGES = ["Overview", "The Work", "What to Expect", "Good to Know", "Details", "Planning"];

export type ContentItem = { label?: string; text: string };

/** One long-form block. Compatible with PageCopy `CopyBlock` and services.json / hubsContent.json `sections`. */
export type ContentBlock = {
  h2: string;
  paragraphs?: string[];
  list?: ContentItem[];
  steps?: ContentItem[];
  table?: { headers: string[]; rows: string[][] };
  links?: { text: string; href: string }[];
};

const ICONS: LucideIcon[] = [CheckCircle2, ShieldCheck, ClipboardCheck, Hammer, HardHat, Building2, Wrench, Ruler];

/** Tone for the n-th band: white / gray alternating, with a dark band every `darkEvery` sections (0 = never). */
export function toneFor(index: number, darkEvery = 5): ContentTone {
  if (darkEvery > 0 && (index + 1) % darkEvery === 0) return "dark";
  return index % 2 === 0 ? "white" : "gray";
}

function Paragraphs({ items, dark, lead = true }: { items: string[]; dark: boolean; lead?: boolean }) {
  return (
    <div className="space-y-5">
      {items.map((p, k) => (
        <Reveal key={k} delay={Math.min(k, 4) * 0.05} y={16}>
          <p
            className={
              k === 0 && lead
                ? `text-base sm:text-lg leading-relaxed ${dark ? "text-gray-200" : "text-gray-800"}`
                : `text-sm sm:text-base leading-relaxed ${dark ? "text-gray-400" : "text-gray-600"}`
            }
          >
            {p}
          </p>
        </Reveal>
      ))}
    </div>
  );
}

export function ContentList({ items, dark = false }: { items: ContentItem[]; dark?: boolean }) {
  const n = items.length;
  // Long cards (whole paragraphs) read better two to a row.
  const long = items.reduce((a, i) => a + i.text.length, 0) / Math.max(n, 1) > 260;
  const cols = n === 1 ? "" : n === 2 || n === 4 || long ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <ul className={`grid grid-cols-1 gap-4 sm:gap-5 ${cols}`}>
      {items.map((item, k) => {
        const Icon = ICONS[k % ICONS.length];
        return (
          <Reveal as="li" key={k} delay={k * 0.06} y={20}>
            <div
              className={`group h-full p-6 rounded-2xl border transition-all duration-300 flex flex-col gap-4 text-left ${
                dark
                  ? "border-white/10 bg-white/[0.04] hover:border-red-500/50 hover:bg-white/[0.07]"
                  : "border-gray-200 bg-white hover:border-red-500/40 hover:shadow-xl hover:bg-gradient-to-br hover:from-white hover:to-red-50/20"
              }`}
            >
              <div
                aria-hidden
                className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center border transition-all duration-300 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600 ${
                  dark ? "bg-red-600/15 border-red-500/30 text-red-400" : "bg-red-50 border-red-100 text-red-600"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <p className={`text-sm sm:text-base leading-relaxed ${dark ? "text-gray-300" : "text-gray-600"}`}>
                {item.label && (
                  <strong className={`block mb-1.5 text-base sm:text-lg font-bold tracking-tight transition-colors group-hover:text-red-600 ${dark ? "text-white group-hover:text-red-400" : "text-gray-900"}`}>
                    {item.label}{" "}
                  </strong>
                )}
                {item.text}
              </p>
              <div aria-hidden className="mt-auto w-8 h-[2px] bg-red-600/30 group-hover:w-16 group-hover:bg-red-600 transition-all duration-300" />
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}

export function ContentSteps({ items, dark = false }: { items: ContentItem[]; dark?: boolean }) {
  const n = items.length;
  const cols = n === 2 || n === 4 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <ol className={`grid grid-cols-1 gap-5 sm:gap-6 ${cols}`}>
      {items.map((item, k) => {
        const num = pad2(k + 1);
        return (
          <Reveal as="li" key={k} delay={k * 0.08} y={16}>
            <div
              className={`group relative h-full p-6 md:p-8 rounded-2xl border overflow-hidden transition-all duration-300 flex flex-col justify-between text-left ${
                dark
                  ? "border-white/10 bg-white/[0.04] hover:border-red-500/50"
                  : "border-gray-200 bg-white hover:border-red-500/40 hover:shadow-xl hover:bg-gradient-to-br hover:from-white hover:to-red-50/20"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between" aria-hidden>
                  <span className={`text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${dark ? "text-red-300 bg-red-600/15 border-red-500/30" : "text-red-600 bg-red-50 border-red-100"}`}>
                    Step {num}
                  </span>
                  <span className={`text-4xl font-black select-none transition-colors ${dark ? "text-white/10 group-hover:text-red-500/40" : "text-gray-100 group-hover:text-red-100"}`}>
                    {num}
                  </span>
                </div>
                <p className={`text-sm sm:text-base leading-relaxed ${dark ? "text-gray-300" : "text-gray-600"}`}>
                  {item.label && (
                    <strong className={`block mb-2 text-base sm:text-lg font-bold tracking-tight leading-snug transition-colors ${dark ? "text-white group-hover:text-red-400" : "text-gray-900 group-hover:text-red-600"}`}>
                      {item.label}{" "}
                    </strong>
                  )}
                  {item.text}
                </p>
              </div>
              <div aria-hidden className="w-10 h-[3px] bg-red-600 rounded-full group-hover:w-full transition-all duration-500 mt-6" />
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}

export function ContentTable({ table, dark = false }: { table: NonNullable<ContentBlock["table"]>; dark?: boolean }) {
  return (
    <Reveal y={20}>
      <div className={`overflow-x-auto rounded-2xl border shadow-sm ${dark ? "border-white/10" : "border-gray-200 bg-white"}`}>
        <table className="w-full min-w-[520px] text-sm text-left">
          <thead>
            <tr className={dark ? "bg-red-600 text-white" : "bg-gray-900 text-white"}>
              {table.headers.map((h, k) => (
                <th key={k} scope="col" className="px-5 py-4 text-xs font-bold uppercase tracking-wider first:border-l-4 first:border-red-600">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r, k) => (
              <tr
                key={k}
                className={`border-t transition-colors ${
                  dark
                    ? `border-white/10 ${k % 2 ? "bg-white/[0.03]" : ""} hover:bg-white/[0.06]`
                    : `border-gray-100 ${k % 2 ? "bg-gray-50/70" : "bg-white"} hover:bg-red-50/40`
                }`}
              >
                {r.map((c, j) => (
                  <td
                    key={j}
                    className={`px-5 py-4 align-top leading-relaxed ${
                      j === 0 ? `font-semibold ${dark ? "text-white" : "text-gray-900"}` : dark ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}

/** One block as a full-width band. Paragraph-only blocks use a split layout (sticky heading left); structured blocks go wide. */
export function ContentBlockSection({
  block,
  index = 0,
  tone = "white",
  order = "paragraphs-first",
  numbered = true,
  badgeText,
}: {
  block: ContentBlock;
  index?: number;
  tone?: ContentTone;
  order?: "paragraphs-first" | "structured-first";
  numbered?: boolean;
  /** Word badge (like SectionHeader's); replaces the 01/02 number when set. */
  badgeText?: string;
}) {
  const dark = tone === "dark";
  const structured = !!(block.list?.length || block.steps?.length || block.table);
  const badge = badgeText ? badgeText : numbered ? <span aria-hidden>{pad2(index + 1)}</span> : undefined;

  const paragraphs = block.paragraphs?.length ? (
    <div className="max-w-3xl">
      <Paragraphs items={block.paragraphs} dark={dark} lead={!structured || order === "paragraphs-first"} />
    </div>
  ) : null;
  const structuredEls = (
    <>
      {block.list && block.list.length > 0 && <ContentList items={block.list} dark={dark} />}
      {block.steps && block.steps.length > 0 && <ContentSteps items={block.steps} dark={dark} />}
      {block.table && <ContentTable table={block.table} dark={dark} />}
    </>
  );
  const links = block.links?.length ? (
    <Reveal y={12}>
      <ContentLinks links={block.links} light={dark} />
    </Reveal>
  ) : null;

  if (!structured) {
    return (
      <ContentSection tone={tone}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <ContentHeading title={block.h2} badge={badge} light={dark} className="lg:mb-0" />
          </div>
          <div className="lg:col-span-7 space-y-8">
            {paragraphs}
            {links}
          </div>
        </div>
      </ContentSection>
    );
  }

  return (
    <ContentSection tone={tone}>
      <div className="max-w-4xl">
        <ContentHeading title={block.h2} badge={badge} light={dark} />
      </div>
      <div className="space-y-8">
        {order === "paragraphs-first" ? (
          <>
            {paragraphs}
            {structuredEls}
          </>
        ) : (
          <>
            {structuredEls}
            {paragraphs}
          </>
        )}
        {links}
      </div>
    </ContentSection>
  );
}

/**
 * Renders an array of long-form blocks in the site's style. Pass `{h2, paragraphs?, list?, steps?, table?, links?}[]` straight in.
 * Every word is rendered on the server; animations only touch opacity/transform.
 */
export function ContentBlocks({
  blocks,
  order = "paragraphs-first",
  startIndex = 0,
  darkEvery = 5,
  numbered = true,
  badges,
}: {
  blocks: ContentBlock[];
  /** Word badges by position (cycled); used instead of numbers when given. */
  badges?: string[];
  /** Where paragraphs sit relative to list/steps/table inside a block (keeps each source's reading order). */
  order?: "paragraphs-first" | "structured-first";
  /** Offset for the white/gray/dark alternation, so blocks can continue the rhythm of surrounding sections. */
  startIndex?: number;
  darkEvery?: number;
  numbered?: boolean;
}) {
  return (
    <>
      {blocks.map((b, i) => (
        <ContentBlockSection
          key={`${i}-${b.h2}`}
          block={b}
          index={i}
          tone={toneFor(i + startIndex, darkEvery)}
          order={order}
          numbered={numbered}
          badgeText={badges?.length ? badges[i % badges.length] : undefined}
        />
      ))}
    </>
  );
}

export default ContentBlocks;
