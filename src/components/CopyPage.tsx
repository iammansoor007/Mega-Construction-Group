import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageCopySection from "@/components/PageCopySection";
import { business } from "@/config/business";
import type { PageCopy } from "@/data/pageCopy";

const BASE_URL = "https://www.megacontractingnyc.com";

export function copyMetadata(copy: PageCopy, type: "website" | "article" = "website"): Metadata {
  const url = `${BASE_URL}${copy.path}`;
  return {
    title: { absolute: copy.seoTitle },
    description: copy.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: copy.seoTitle, description: copy.metaDescription, url, siteName: business.name, locale: "en_US", type },
  };
}

/** Standalone page (Navbar, breadcrumbs, H1, copy, Footer) for strategy pages that have no legacy template. */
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

  return (
    <main className="min-h-screen bg-white">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <Navbar />
      <div className="pt-32">
        <nav aria-label="Breadcrumb" className="max-w-3xl mx-auto px-4 sm:px-6 text-sm text-gray-500">
          <ol className="flex flex-wrap gap-1">
            {trail.map((c, i) => (
              <li key={c.href} className="flex gap-1">
                {i > 0 && <span aria-hidden>/</span>}
                {i < trail.length - 1 ? <Link href={c.href} className="hover:underline">{c.name}</Link> : <span className="text-gray-800">{c.name}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <PageCopySection copy={copy} showHeader />
      </div>
      <Footer />
    </main>
  );
}
