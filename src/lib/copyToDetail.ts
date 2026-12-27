/**
 * Puts a strategy page (src/content/pages/services/<category>/<slug>.json) into the shape the
 * legacy service template (DetailClient) reads, so new and old service pages share one layout.
 * Text is moved, never rewritten: every block keeps its own words, only its position changes.
 *
 *  - intro            -> intro band paragraph (next to the image)
 *  - first steps block -> "How we work" step cards
 *  - first list of 3+ items (labeled first) -> the icon card grid ("Why clients trust us" slot)
 *  - other blocks     -> up to 4 long-form sections; the first block of each group gives the H2,
 *                        the following blocks become labeled cards inside that section
 *  - links blocks + related links -> pill links of the section they sat in
 *  - faqs             -> FAQ accordion
 */
import { servicesData, type Service, type SubCategory } from "@/data/servicesData";
import { hubPages, type HubPage } from "@/data/pageCopyHubs";
import { pageImages } from "@/data/pageImages";
import { business } from "@/config/business";
import type { CopyBlock, PageCopy } from "@/data/pageCopy";

export type DetailSectionData = {
  h2: string;
  paragraphs?: string[];
  list?: { label?: string; text: string }[];
  table?: { headers: string[]; rows: string[][] };
  links?: { text: string; href: string }[];
};

export type DetailData = {
  service: Service;
  subCategory: SubCategory & { sections?: DetailSectionData[] };
  seo: { h1: string };
  processHeading?: string;
  processDescription?: string;
  benefitsHeading?: string;
  benefitsDescription?: string;
};

const MAX_SECTIONS = 4;
const CARD_ICONS = ["ShieldCheck", "ClipboardCheck", "Hammer", "HardHat", "Building2", "Wrench", "Ruler", "CheckCircle2"];

const stripNyc = (s: string) => s.replace(/\s+in NYC\b.*$/i, "").trim();
const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** "Secure the building: board-up and roof protection." -> title + description; otherwise the whole line is the title. */
function splitStep(item: { label?: string; text: string }) {
  if (item.label) return { title: item.label, description: item.text };
  const m = item.text.match(/^([^:]{3,70}):\s+(.+)$/);
  if (m) return { title: m[1], description: m[2].charAt(0).toUpperCase() + m[2].slice(1) };
  return { title: item.text, description: "" };
}

/** A whole block as one card: its H2 becomes the card label, its words the card text. */
function blockAsCard(b: CopyBlock): { label?: string; text: string } {
  const parts: string[] = [...(b.paragraphs || [])];
  const items = b.list || b.steps || [];
  if (items.length) parts.push(items.map((i) => (i.label ? `${i.label}: ${i.text}` : i.text)).join(" "));
  return { label: b.h2, text: parts.join(" ") };
}

function categoryFor(categoryId: string, page: HubPage): Service {
  const legacy = servicesData.find((s) => s.id === categoryId);
  if (legacy) return legacy;
  const hubPath = `/services/${categoryId}`;
  const hub = hubPages[hubPath];
  const title = hub ? stripNyc(hub.h1) : page.parent?.name || categoryId;
  return {
    id: categoryId,
    title,
    tag: title,
    description: hub?.metaDescription || "",
    image: pageImages[hubPath]?.src || "/assets/megaroofingreal.jpeg",
    subcategories: [],
  };
}

/** Blocks not used elsewhere, in order, grouped into up to MAX_SECTIONS sections (see header comment). */
function groupIntoSections(
  blocks: CopyBlock[],
  used: Set<number>,
  related: { text: string; href: string }[],
  strayLinks: { text: string; href: string }[],
): DetailSectionData[] {
  const rest = blocks.map((b, i) => ({ b, i })).filter(({ i }) => !used.has(i));
  const content = rest.filter(({ b }) => !(b.links && !b.paragraphs && !b.list && !b.steps && !b.table));
  const groups = Math.min(MAX_SECTIONS, content.length);
  const size = groups > 0 ? Math.ceil(content.length / groups) : 0;
  const sections: DetailSectionData[] = [];
  const sectionOfBlock = new Map<number, number>();

  for (let g = 0; g * size < content.length; g++) {
    const chunk = content.slice(g * size, (g + 1) * size);
    // The section heading comes from the first block that has paragraphs, so every card below it is a labeled block.
    const headAt = Math.max(0, chunk.findIndex((c) => c.b.paragraphs?.length));
    const head = chunk[headAt];
    const others = chunk.filter((_, k) => k !== headAt);
    const section: DetailSectionData = { h2: head.b.h2 };
    if (head.b.paragraphs?.length) section.paragraphs = [...head.b.paragraphs];
    const headItems = head.b.list || head.b.steps;
    const hasCards = others.some((o) => o.b.paragraphs?.length || o.b.list?.length || o.b.steps?.length);
    const list: { label?: string; text: string }[] = [];
    if (headItems?.length) {
      // Next to labeled cards, the heading block's own short items read as one paragraph (same words) so card styles don't mix.
      if (hasCards) section.paragraphs = [...(section.paragraphs || []), headItems.map((i) => (i.label ? `${i.label}: ${i.text}` : i.text)).join(" ")];
      else list.push(...headItems);
    }
    if (head.b.table) section.table = head.b.table;
    const links: { text: string; href: string }[] = [...(head.b.links || [])];
    for (const o of others) {
      if (o.b.table && !section.table) section.table = o.b.table;
      if (o.b.paragraphs?.length || o.b.list?.length || o.b.steps?.length) list.push(blockAsCard(o.b));
      links.push(...(o.b.links || []));
    }
    if (list.length) section.list = list;
    if (links.length) section.links = links;
    chunk.forEach(({ i }) => sectionOfBlock.set(i, sections.length));
    sections.push(section);
  }

  // Links-only blocks join the section just before them (or the first one); related links join the last.
  const addLinks = (idx: number, links: { text: string; href: string }[]) => {
    if (!sections.length || !links.length) return;
    const s = sections[Math.max(0, Math.min(idx, sections.length - 1))];
    const seen = new Set((s.links || []).map((l) => l.href));
    s.links = [...(s.links || []), ...links.filter((l) => !seen.has(l.href) && seen.add(l.href))];
  };
  for (const { b, i } of rest) {
    if (sectionOfBlock.has(i)) continue;
    let prev = 0;
    for (let k = i - 1; k >= 0; k--) if (sectionOfBlock.has(k)) { prev = sectionOfBlock.get(k)!; break; }
    addLinks(prev, b.links || []);
  }
  addLinks(sections.length - 1, strayLinks);
  // Related links go last; drop ones already shown elsewhere on the page.
  const shown = new Set(sections.flatMap((s) => (s.links || []).map((l) => l.href)));
  addLinks(sections.length - 1, related.filter((l) => !shown.has(l.href)));

  return sections;
}

export function copyToDetail(categoryId: string, slug: string, page: HubPage): DetailData {
  const service = categoryFor(categoryId, page);
  const legacySub = service.subcategories.find((s) => s.id === slug);
  const blocks = page.blocks.slice();
  const used = new Set<number>();

  // Steps -> process cards
  const processIdx = blocks.findIndex((b) => b.steps && b.steps.length >= 2 && !b.table);
  if (processIdx >= 0) used.add(processIdx);
  const processBlock = processIdx >= 0 ? blocks[processIdx] : undefined;

  // List -> icon cards: prefer a fully labeled list, else a list of short lines
  let benefitsIdx = blocks.findIndex((b, i) => !used.has(i) && b.list && b.list.length >= 3 && b.list.every((x) => x.label) && !b.table);
  if (benefitsIdx < 0)
    benefitsIdx = blocks.findIndex((b, i) => !used.has(i) && b.list && b.list.length >= 3 && b.list.every((x) => x.text.length <= 110) && !b.table);
  if (benefitsIdx >= 0) used.add(benefitsIdx);
  const benefitsBlock = benefitsIdx >= 0 ? blocks[benefitsIdx] : undefined;

  // Links found on the process / cards blocks still need a home
  const strayLinks = [...(processBlock?.links || []), ...(benefitsBlock?.links || [])];

  const sections = groupIntoSections(blocks, used, page.related || [], strayLinks);

  const title = stripNyc(page.h1);
  const image = pageImages[page.path]?.src || legacySub?.image || service.image || "/assets/megaroofingreal.jpeg";

  const subCategory: DetailData["subCategory"] = {
    id: slug,
    title,
    image,
    description: page.metaDescription,
    longDescription: `<p>${escapeHtml(page.intro)}</p>`,
    heroHighlight: page.metaDescription,
    features: [],
    galleryImages: legacySub?.galleryImages,
    process: processBlock?.steps?.map(splitStep),
    benefits: benefitsBlock?.list?.map((x, k) => {
      const s = x.label ? { title: x.label, description: x.text } : splitStep(x);
      return { ...s, icon: CARD_ICONS[k % CARD_ICONS.length] };
    }),
    faqs: page.faqs?.length ? page.faqs : undefined,
    boroughsServed: [...business.boroughs],
    sections,
  };

  return {
    service,
    subCategory,
    seo: { h1: page.h1 },
    processHeading: processBlock?.h2,
    processDescription: processBlock?.paragraphs?.join(" "),
    benefitsHeading: benefitsBlock?.h2,
    benefitsDescription: benefitsBlock?.paragraphs?.join(" "),
  };
}

const formatChecked = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/**
 * A legacy page (services.json) that also has strategy copy (batch 1): the copy goes into the
 * legacy template's slots instead of a second page stacked underneath. Legacy process, cards and
 * images stay; copy blocks become the long-form sections; both FAQ lists are kept.
 */
export function mergeCopyIntoLegacy(service: Service, sub: SubCategory & { sections?: DetailSectionData[] }, copy: PageCopy, h1: string): DetailData {
  // Legacy sections and copy blocks together, grouped into the same 4-section pattern.
  const sections = groupIntoSections([...((sub.sections || []) as CopyBlock[]), ...copy.blocks], new Set(), copy.related || [], []);
  const questions = new Set((sub.faqs || []).map((q) => q.question.trim().toLowerCase()));
  const faqs = [...(sub.faqs || []), ...(copy.faqs || []).filter((q) => !questions.has(q.question.trim().toLowerCase()))];
  const checked = copy.lastChecked ? `<p class="text-xs text-gray-500">Last checked against NYC agency pages: ${formatChecked(copy.lastChecked)}</p>` : "";
  return {
    service,
    subCategory: {
      ...sub,
      longDescription: `${sub.longDescription}<p>${escapeHtml(copy.intro)}</p>${checked}`,
      faqs: faqs.length ? faqs : undefined,
      sections,
    },
    seo: { h1 },
  };
}

/** A legacy page whose services.json `sections` grew past MAX_SECTIONS: same grouping, same words. */
export function regroupLegacy(service: Service, sub: SubCategory & { sections?: DetailSectionData[] }, h1: string): DetailData | undefined {
  if (!sub.sections || sub.sections.length <= MAX_SECTIONS) return undefined;
  return { service, subCategory: { ...sub, sections: groupIntoSections(sub.sections as CopyBlock[], new Set(), [], []) }, seo: { h1 } };
}
