import { sitemapGroups, xml } from "@/lib/sitemapGroups";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(sitemapGroups()).map((t) => ({ type: `${t}.xml` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const group = sitemapGroups()[type.replace(/\.xml$/, "")];
  if (!group) return new Response("Not found", { status: 404 });
  const esc = (s: string) => s.replace(/&/g, "&amp;");
  const urls = group
    .map((e) => `  <url><loc>${esc(e.url)}</loc>${e.lastModified ? `<lastmod>${e.lastModified}</lastmod>` : ""}</url>`)
    .join("\n");
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`);
}
