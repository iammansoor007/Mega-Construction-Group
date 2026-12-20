import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { pageImages } from "@/data/pageImages";
import { hubPages } from "@/data/pageCopyHubs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageCopySection from "@/components/PageCopySection";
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
        {pageImages[copy.path] && (
          <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-6">
            <Image
              src={pageImages[copy.path].src}
              alt={pageImages[copy.path].alt}
              width={1200}
              height={675}
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="w-full h-auto max-h-[420px] object-cover rounded-lg"
            />
          </div>
        )}
        <PageCopySection copy={copy} showHeader />
        {(() => {
          const children = Object.values(hubPages).filter((p) => p.parent?.href === copy.path && !("borough" in p));
          if (!children.length) return null;
          return (
            <nav aria-label="All services" className="max-w-3xl mx-auto px-4 sm:px-6 pb-12">
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">All {copy.h1.replace(/ in NYC$/, "").toLowerCase()} services</h2>
              <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {children.map((c) => (
                  <li key={c.path}><Link href={c.path} className="text-blue-700 underline underline-offset-2 hover:text-blue-900">{c.h1.replace(/ in NYC$/, "")}</Link></li>
                ))}
              </ul>
            </nav>
          );
        })()}
      </div>
      <Footer />
    </main>
  );
}
