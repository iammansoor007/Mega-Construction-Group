import type { Metadata } from "next";
import { pageImages } from "@/data/pageImages";
import { hubPages } from "@/data/pageCopyHubs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageCopySection from "@/components/PageCopySection";
import { ContentRelated } from "@/components/content/ContentRelated";
import { ContentCTA } from "@/components/content/ContentCTA";
import { business } from "@/config/business";
import type { PageCopy } from "@/data/pageCopy";

const BASE_URL = "https://www.megacontractingnyc.com";

export function copyMetadata(copy: PageCopy, type: "website" | "article" = "website"): Metadata {
  const url = `${BASE_URL}${copy.path}`;
  const img = pageImages[copy.path];
  const images = img ? [{ url: `${BASE_URL}${encodeURI(img.src)}`, width: 1200, height: 630, alt: img.alt }] : undefined;
  return {
    title: { absolute: copy.seoTitle },
    description: copy.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: copy.seoTitle, description: copy.metaDescription, url, siteName: business.name, locale: "en_US", type, ...(images ? { images } : {}) },
    ...(images ? { twitter: { card: "summary_large_image", title: copy.seoTitle, description: copy.metaDescription, images: images.map((i) => i.url) } } : {}),
  };
}

/** Standalone site-styled page (Navbar, image hero with breadcrumbs + H1, content bands, FAQ, related, CTA, Footer) for strategy pages that have no legacy template. */
export default function CopyPage({ copy, crumbs, kind }: { copy: PageCopy; crumbs: { name: string; href: string }[]; kind: "service" | "guide" }) {
  const url = `${BASE_URL}${copy.path}`;
  const trail = [{ name: "Home", href: "/" }, ...crumbs, { name: copy.h1, href: copy.path }];
  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${BASE_URL}${c.href === "/" ? "" : c.href}` })),
    },
    kind === "guide"
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: copy.h1,
          description: copy.metaDescription,
          url,
          ...(copy.lastChecked ? { dateModified: copy.lastChecked } : {}),
          author: { "@type": "Organization", name: business.name, url: BASE_URL },
          publisher: { "@type": "Organization", name: business.name, url: BASE_URL },
        }
      : {
          "@context": "https://schema.org",
          "@type": "Service",
          name: copy.h1,
          description: copy.metaDescription,
          url,
          provider: { "@type": "GeneralContractor", name: business.name, telephone: business.phoneE164, url: BASE_URL },
          areaServed: business.boroughs.map((b) => ({ "@type": "AdministrativeArea", name: b })),
        },
  ];

  const children = Object.values(hubPages).filter((p) => p.parent?.href === copy.path && !("borough" in p));

  return (
    <main className="min-h-screen bg-white selection:bg-red-600 selection:text-white font-body overflow-x-hidden relative">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <Navbar />
      {/* Hero (H1, breadcrumbs, pageImages hero), content bands, FAQ and related cards */}
      <PageCopySection copy={copy} showHeader crumbs={trail} />
      {children.length > 0 && (
        <ContentRelated
          links={children.map((c) => ({ text: c.h1.replace(/ in NYC$/, ""), href: c.path }))}
          title={`All ${copy.h1.replace(/ in NYC$/, "").toLowerCase()} services`}
          ariaLabel="All services"
          tone="dark"
        />
      )}
      <ContentCTA />
      <Footer />
    </main>
  );
}
