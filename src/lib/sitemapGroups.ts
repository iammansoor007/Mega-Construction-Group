import { servicesSeoMap } from "@/data/servicesSeoData";
import { getAllBlogPosts, clampDate } from "@/data/blogsData";
import { locationsData } from "@/data/locationsData";
import { hubPages } from "@/data/pageCopyHubs";
import { audiencePages } from "@/data/pageCopyAudience";
import { localPages, neighborhoodPages } from "@/data/pageCopyLocal";
import { pageCopy } from "@/data/pageCopy";

export const BASE_URL = "https://www.megacontractingnyc.com";

type Entry = { url: string; lastModified?: string };

/**
 * Sitemap split by page type (SEO strategy: read Search Console indexing batch by batch).
 * Excludes redirected slugs, thin aliases, /sitemap, /privacy, /terms. No changefreq/priority.
 * lastmod comes only from a real date: lastUpdated in the page JSON (src/content/pages) or the blog post date.
 */
export function sitemapGroups(): Record<string, Entry[]> {
  const copyDate = (path: string) => (hubPages[path] ?? audiencePages[path] ?? neighborhoodPages[path] ?? pageCopy[path])?.lastUpdated;
  const u = (path: string): Entry => {
    const d = copyDate(path);
    return { url: `${BASE_URL}${path === "/" ? "" : path}`, ...(d ? { lastModified: d } : {}) };
  };
  return {
    core: ["/", "/about", "/services", "/contact", "/faq", "/licenses", "/blog", "/projects", "/locations"].map(u),
    services: Object.keys(servicesSeoMap).map(u),
    hubs: ["/brownstone-restoration", ...Object.keys(hubPages).filter((p) => !(p in localPages))].map(u),
    local: [...Object.keys(localPages), ...Object.keys(neighborhoodPages)].map(u),
    audience: Object.keys(audiencePages).map(u),
    locations: Object.keys(locationsData).map((b) => u(`/locations/${b}`)),
    blog: getAllBlogPosts().map((p) => {
      const d = p.editDate || p.publishDate;
      return { ...u(`/blog/${p.slug}`), ...(d ? { lastModified: clampDate(d) } : {}) };
    }),
  };
}

export const xml = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
