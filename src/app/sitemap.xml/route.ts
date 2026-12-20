import { sitemapGroups, xml, BASE_URL } from "@/lib/sitemapGroups";

export const dynamic = "force-static";

/** Sitemap index: one child sitemap per page type. */
export function GET() {
  const items = Object.keys(sitemapGroups())
    .map((t) => `  <sitemap><loc>${BASE_URL}/sitemaps/${t}.xml</loc></sitemap>`)
    .join("\n");
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>`);
}
