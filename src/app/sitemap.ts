import { MetadataRoute } from "next";
import { servicesSeoMap } from "@/data/servicesSeoData";
import { getAllBlogPosts, clampDate } from "@/data/blogsData";
import { locationsData } from "@/data/locationsData";
import { hubPages } from "@/data/pageCopyHubs";
import { audiencePages } from "@/data/pageCopyAudience";

const BASE_URL = "https://www.megacontractingnyc.com";

/**
 * Clean canonical sitemap generator (Task 4 audit):
 * - Lists ALL real content pages: homepage, core utility pages (/licenses, /locations, /projects, /blog, /services, /about, /contact, /faq),
 *   all 52 canonical /services/... pages, all published blog posts (guarded against future dates),
 *   all 5 project case studies (/projects/[slug]), and all 5 borough location pages (/locations/[borough]).
 * - Excludes all redirected keyword slugs, thin aliases, /sitemap, /privacy, /terms.
 * - Omits fake build-time lastModified stamps (real dates used only when known, clamped <= 2026-11-02).
 * - Excludes changefreq and priority (ignored by Google).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static utility & index pages (no fake build timestamp)
  const corePages: MetadataRoute.Sitemap = [
    { url: BASE_URL },
    { url: `${BASE_URL}/about` },
    { url: `${BASE_URL}/services` },
    { url: `${BASE_URL}/contact` },
    { url: `${BASE_URL}/faq` },
    { url: `${BASE_URL}/licenses` },
    { url: `${BASE_URL}/blog` },
    { url: `${BASE_URL}/projects` },
    { url: `${BASE_URL}/locations` },
  ];

  // All 52 canonical /services/... pages from Section C (7 hubs + 45 subcategory services)
  const servicePages: MetadataRoute.Sitemap = Object.keys(servicesSeoMap).map((path) => ({
    url: `${BASE_URL}${path}`,
  }));

  // All published blog posts with real publication / update dates
  const blogPages: MetadataRoute.Sitemap = getAllBlogPosts().map((post) => {
    const entry: MetadataRoute.Sitemap[number] = {
      url: `${BASE_URL}/blog/${post.slug}`,
    };
    const dateStr = post.editDate || post.publishDate;
    if (dateStr) {
      entry.lastModified = new Date(clampDate(dateStr));
    }
    return entry;
  });

  // Borough location pages
  const locationPages: MetadataRoute.Sitemap = Object.keys(locationsData).map((borough) => ({
    url: `${BASE_URL}/locations/${borough}`,
  }));

  // SEO strategy batch 1: new trade hub (calendar guides are blog posts)
  const strategyPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/brownstone-restoration` },
    ...Object.keys(hubPages).map((path) => ({ url: `${BASE_URL}${path}` })),
    ...Object.keys(audiencePages).map((path) => ({ url: `${BASE_URL}${path}` })),
  ];

  return [...corePages, ...servicePages, ...strategyPages, ...blogPages, ...locationPages];
}
