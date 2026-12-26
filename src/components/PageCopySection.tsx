import Link from "next/link";
import { Phone, ShieldCheck, ArrowRight } from "lucide-react";
import { business } from "@/config/business";
import { pageImages } from "@/data/pageImages";
import type { PageCopy } from "@/data/pageCopy";
import { ContentHero, type Crumb } from "@/components/content/ContentHero";
import { ContentBlocks, SECTION_BADGES } from "@/components/content/ContentBlocks";
import { ContentSection } from "@/components/content/ContentSection";
import { ContentFAQ } from "@/components/content/ContentFAQ";
import { ContentRelated } from "@/components/content/ContentRelated";
import { Reveal } from "@/components/content/motion";
import { HeroCredentials } from "@/components/content/HeroCredentials";

/** License line for the trust bar. DCWP is preferred (DCWP requires it in home-improvement advertising). */
export function licenseDisplay(): string | null {
  if (business.dcwpLicense) return `DCWP Home Improvement License #${business.dcwpLicense}`;
  return business.licenseLines[0]?.number ?? null;
}

/** Call / estimate buttons in the site's button style, plus the license line. `light` = on a dark background. */
export function TrustBar({ estimateHref = "/contact", light = false }: { estimateHref?: string; light?: boolean }) {
  const license = licenseDisplay();
  return (
    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
      <a
        href={`tel:${business.phoneE164}`}
        className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 font-bold text-xs uppercase tracking-widest rounded-2xl transition-all duration-300 min-h-[44px] ${
          light
            ? "bg-white/10 hover:bg-white/20 text-white border border-white/20"
            : "bg-gray-900 hover:bg-gray-800 text-white shadow-lg"
        }`}
      >
        <Phone className="h-4 w-4" aria-hidden /> Call {business.phone}
      </a>
      <Link
        href={estimateHref}
        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded-2xl shadow-lg hover:shadow-red-600/30 transition-all duration-300 min-h-[44px]"
      >
        Request a written estimate <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
      {license && (
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider border ${
            light ? "bg-white/5 border-white/15 text-white/80" : "bg-gray-50 border-gray-200 text-gray-700"
          }`}
        >
          <ShieldCheck className={`h-4 w-4 ${light ? "text-green-400" : "text-emerald-600"}`} aria-hidden /> {license}
        </span>
      )}
      <HeroCredentials light={light} licenses={business.dcwpLicense ? "gc" : "none"} />
    </div>
  );
}

const formatChecked = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/**
 * Renders strategy page copy in the site's style: hero (when `showHeader`), long-form blocks as
 * alternating bands with icon cards / numbered steps / tables / pill links, FAQ accordion and related cards.
 * `showHeader` renders the H1 + intro hero; set false when the host page already has its own H1.
 * All copy is server-rendered (FAQ answers use <details>, so they are in the HTML while collapsed).
 */
export default function PageCopySection({
  copy,
  showHeader = false,
  estimateHref,
  crumbs,
}: {
  copy: PageCopy;
  showHeader?: boolean;
  estimateHref?: string;
  /** Breadcrumb trail for the hero (Home ... current page). Defaults to Home > page. */
  crumbs?: Crumb[];
}) {
  const intro = (
    <>
      {copy.shortAnswer && <strong className={showHeader ? "text-white" : "text-gray-900"}>Short answer. </strong>}
      {copy.intro}
    </>
  );
  const trail = crumbs ?? [{ name: "Home", href: "/" }, { name: copy.h1, href: copy.path }];
  const parentName = trail.length > 2 ? trail[trail.length - 2].name : business.name;

  return (
    <article className="text-left">
      {showHeader ? (
        <ContentHero
          title={copy.h1}
          crumbs={trail}
          eyebrow={parentName}
          image={pageImages[copy.path]}
          meta={copy.lastChecked ? <p>Last checked against NYC agency pages: {formatChecked(copy.lastChecked)}</p> : undefined}
          intro={<p>{intro}</p>}
          actions={<TrustBar estimateHref={estimateHref} light />}
        />
      ) : (
        <ContentSection tone="white">
          <Reveal className="max-w-4xl">
            <div className="pl-5 sm:pl-6 border-l-4 border-red-600 space-y-6">
              <p className="text-lg sm:text-xl text-gray-800 leading-relaxed">{intro}</p>
              <TrustBar estimateHref={estimateHref} />
            </div>
          </Reveal>
        </ContentSection>
      )}

      <ContentBlocks blocks={copy.blocks} order="structured-first" startIndex={showHeader ? 0 : 1} badges={SECTION_BADGES} />

      {copy.faqs.length > 0 && <ContentFAQ faqs={copy.faqs} title="FAQs" estimateHref={estimateHref} />}

      {copy.related.length > 0 && <ContentRelated links={copy.related} title="Related" ariaLabel="Related pages" tone="gray" />}
    </article>
  );
}
