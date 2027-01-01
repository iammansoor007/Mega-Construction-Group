// Picks the related cards shown at the bottom of a service detail page (sibling services, projects, guides).
// Runs on the server (called from page.tsx) so the client bundle does not carry the blog and project data.
//
// Rules, so sibling pages do not end up repeating the same cards:
// - Sibling services come from a hand-ranked list per page. Within a category no two pages open with the
//   same card, end with the same card, or show the same two cards back to back.
// - Projects are only shown where the project record names the service (serviceSlug or servicesUsed),
//   at most one per page, never the same project on two pages of one category.
// - Guides are scored by the blog post's own relatedServices links plus a few topic words per page.
//   Sibling pages never share a guide, a guide is used on at most MAX_PAGES_PER_GUIDE pages, and any two
//   pages share at most one card (project or guide) in total.

import { servicesData, type SubCategory } from "@/data/servicesData";
import { getAllBlogPosts, type BlogPost } from "@/data/blogsData";
import { getAllProjects, type CaseStudyData } from "@/data/projectsData";
import { hubPages } from "@/data/pageCopyHubs";
import { galleryEntry } from "@/data/serviceGallery";
import { pageImages } from "@/data/pageImages";

export type RelatedServiceCard = { id: string; title: string; image?: string };
export type RelatedProjectCard = {
  slug: string;
  title: string;
  location: string;
  borough?: string;
  image: string;
  imageAlt: string;
  completed?: string;
};
export type RelatedGuideCard = { slug: string; title: string; readTime: string; image: string; imageAlt: string };
export type ServicePageRelated = {
  services: RelatedServiceCard[];
  projects: RelatedProjectCard[];
  guides: RelatedGuideCard[];
};

const MAX_GUIDES_PER_PAGE = 1;
const MAX_PAGES_PER_GUIDE = 1;
const MAX_PROJECTS_PER_PAGE = 1;
const MAX_PAGES_PER_PROJECT = 1;
const MIN_GUIDE_SCORE = 4;

/** Sibling services per page, in display order. Keys are `${categoryId}/${slug}`. */
const RELATED_SERVICES: Record<string, string[]> = {
  "roofing-services/shingle-roofing": ["roof-installation", "roof-replacement", "roof-inspection"],
  "roofing-services/flat-roofing": ["tpo-roofing", "roof-waterproofing", "roof-leakage-repair"],
  "roofing-services/tpo-roofing": ["roof-replacement", "flat-roofing", "roof-installation"],
  "roofing-services/roof-leakage-repair": ["roof-waterproofing", "roof-inspection", "roof-replacement"],
  "roofing-services/roof-replacement": ["roof-inspection", "tpo-roofing", "shingle-roofing"],
  "roofing-services/roof-installation": ["shingle-roofing", "tpo-roofing", "flat-roofing"],
  "roofing-services/roof-inspection": ["roof-leakage-repair", "roof-replacement", "roof-waterproofing"],
  "roofing-services/roof-waterproofing": ["flat-roofing", "roof-leakage-repair", "tpo-roofing"],

  "masonry-work/brick-replacement": ["chimney-caps-rebuilds", "brick-grinding-pointing", "steps-repair-construction"],
  "masonry-work/brick-grinding-pointing": ["brick-replacement", "chimney-caps-rebuilds", "parapet-wall"],
  "masonry-work/parapet-wall": ["reconstruction-rebuilds", "facade-restoration", "brick-replacement"],
  "masonry-work/facade-restoration": ["lintel-replacement", "brick-grinding-pointing", "fire-escape-painting"],
  "masonry-work/retaining-walls": ["waterproofing", "reconstruction-rebuilds", "patios"],
  "masonry-work/patios": ["steps-repair-construction", "retaining-walls", "waterproofing"],
  "masonry-work/steps-repair-construction": ["patios", "brick-replacement", "retaining-walls"],
  "masonry-work/window-caulking": ["fire-escape-painting", "waterproofing", "lintel-replacement"],
  "masonry-work/lintel-replacement": ["window-caulking", "brick-replacement", "facade-restoration"],
  "masonry-work/fire-escape-painting": ["facade-restoration", "brick-grinding-pointing", "window-caulking"],
  "masonry-work/chimney-caps-rebuilds": ["brick-grinding-pointing", "parapet-wall", "reconstruction-rebuilds"],
  "masonry-work/waterproofing": ["retaining-walls", "window-caulking", "brick-grinding-pointing"],
  "masonry-work/reconstruction-rebuilds": ["parapet-wall", "facade-restoration", "chimney-caps-rebuilds"],

  "concrete-services/sidewalk-repair": ["sidewalk-violation-removal", "sidewalk-replacement", "dot-violation-removal"],
  "concrete-services/sidewalk-replacement": ["sidewalk-repair", "driveway-replacement", "sidewalk-violation-removal"],
  "concrete-services/driveway-replacement": ["backyard-concrete", "sidewalk-replacement", "foundation-work"],
  "concrete-services/sidewalk-violation-removal": ["dot-violation-removal", "sidewalk-repair", "sidewalk-replacement"],
  "concrete-services/dot-violation-removal": ["sidewalk-replacement", "sidewalk-violation-removal", "dob-violation-removal"],
  "concrete-services/dob-violation-removal": ["foundation-work", "dot-violation-removal", "backyard-concrete"],
  "concrete-services/foundation-work": ["dob-violation-removal", "backyard-concrete", "driveway-replacement"],
  "concrete-services/backyard-concrete": ["driveway-replacement", "foundation-work", "sidewalk-repair"],

  "home-renovation/kitchen-renovation": ["bathroom-renovation", "interior-remodeling", "basement-renovation"],
  "home-renovation/bathroom-renovation": ["basement-renovation", "kitchen-renovation", "interior-remodeling"],
  "home-renovation/basement-renovation": ["interior-remodeling", "bathroom-renovation", "kitchen-renovation"],
  "home-renovation/interior-remodeling": ["kitchen-renovation", "basement-renovation", "bathroom-renovation"],

  "stucco/stucco-repair": ["eifs-systems", "color-matching", "californian-stucco"],
  "stucco/traditional-stucco": ["californian-stucco", "color-matching", "stucco-repair"],
  "stucco/color-matching": ["stucco-repair", "californian-stucco", "traditional-stucco"],
  "stucco/californian-stucco": ["color-matching", "traditional-stucco", "eifs-systems"],
  "stucco/eifs-systems": ["traditional-stucco", "stucco-repair", "color-matching"],

  "custom-home-building/design-build": ["project-management", "luxury-finishes", "smart-homes"],
  "custom-home-building/luxury-finishes": ["smart-homes", "design-build", "project-management"],
  "custom-home-building/project-management": ["design-build", "smart-homes", "luxury-finishes"],
  "custom-home-building/smart-homes": ["luxury-finishes", "project-management", "design-build"],

  "emergency-service/rapid-deployment": ["emergency-24-7", "board-up-service", "safety-assessment"],
  "emergency-service/safety-assessment": ["board-up-service", "emergency-24-7", "rapid-deployment"],
  "emergency-service/board-up-service": ["safety-assessment", "rapid-deployment", "emergency-24-7"],
  "emergency-service/emergency-24-7": ["rapid-deployment", "safety-assessment", "board-up-service"],
};

/** Old or alternate service URLs used in blog relatedServices, mapped to the live page they mean. */
const HREF_ALIASES: Record<string, string> = {
  "/services/emergency-service/water-damage-restoration": "/services/emergency-service/rapid-deployment",
};

/** Extra topic words for pages that few guides link to directly. Matched as whole words. */
const TOPIC_TERMS: Record<string, string[]> = {
  "roofing-services/roof-installation": ["roof installation", "new roof", "energy code"],
  "roofing-services/roof-inspection": ["inspection", "leaking"],
  "roofing-services/roof-waterproofing": ["leaking", "waterproofing", "coating"],
  "masonry-work/chimney-caps-rebuilds": ["chimney", "pointing"],
  "masonry-work/steps-repair-construction": ["stoop", "brownstone"],
  "masonry-work/retaining-walls": ["retaining", "patio"],
  "masonry-work/window-caulking": ["caulking", "sealants"],
  "masonry-work/lintel-replacement": ["lintel", "leaking"],
  "masonry-work/reconstruction-rebuilds": ["rebuild", "structural"],
  "concrete-services/dot-violation-removal": ["sidewalk violation", "sidewalk"],
  "concrete-services/driveway-replacement": ["driveway", "concrete"],
  "stucco/traditional-stucco": ["stucco"],
  "stucco/color-matching": ["stucco"],
  "stucco/californian-stucco": ["stucco"],
  "stucco/eifs-systems": ["eifs"],
  "custom-home-building/design-build": ["general contractor"],
  "custom-home-building/luxury-finishes": ["luxury"],
  "custom-home-building/smart-homes": ["smart"],
  "emergency-service/rapid-deployment": ["water damage"],
  "emergency-service/emergency-24-7": ["emergency", "water damage"],
  "emergency-service/safety-assessment": ["safety", "local law 11"],
  "emergency-service/board-up-service": ["board-up", "emergency"],
};

type PageRef = { key: string; categoryId: string; slug: string; order: number };

const pageKey = (categoryId: string, slug: string) => `${categoryId}/${slug}`;
const normalizeHref = (href: string) => {
  const clean = (href || "").split(/[?#]/)[0].replace(/\/+$/, "");
  return HREF_ALIASES[clean] || clean;
};
const hasWord = (text: string, term: string) =>
  new RegExp(`(^|[^a-z0-9])${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^a-z0-9])`).test(text);

function allPages(): PageRef[] {
  const pages: PageRef[] = [];
  for (const service of servicesData) {
    for (const sub of service.subcategories) {
      pages.push({ key: pageKey(service.id, sub.id), categoryId: service.id, slug: sub.id, order: pages.length });
    }
  }
  return pages;
}

function guideScore(page: PageRef, post: BlogPost): number {
  const target = `/services/${page.categoryId}/${page.slug}`;
  let score = 0;
  const index = (post.relatedServices || []).findIndex((s) => normalizeHref(typeof s === "string" ? s : s?.href) === target);
  if (index >= 0) score += [10, 8, 6, 5][index] ?? 4;
  const terms = TOPIC_TERMS[page.key] || [];
  const title = (post.title || "").toLowerCase();
  const keyword = (post.primaryKeyword || "").toLowerCase();
  let termScore = 0;
  for (const term of terms) {
    if (hasWord(title, term)) termScore += 4;
    if (hasWord(keyword, term)) termScore += 3;
  }
  score += Math.min(termScore, 7);
  if (score > 0 && post.categorySlug === page.categoryId) score += 1;
  return score;
}

function projectScore(page: PageRef, project: CaseStudyData): number {
  const target = `/services/${page.categoryId}/${page.slug}`;
  if (project.serviceSlug === page.slug && (!project.serviceCategory || project.serviceCategory === page.categoryId)) return 10;
  if ((project.servicesUsed || []).some((s) => normalizeHref(s.href) === target)) return 6;
  return 0;
}

type Assignment = { projects: Map<string, string[]>; guides: Map<string, string[]> };
let cached: Assignment | null = null;

function assignCards(): Assignment {
  if (cached) return cached;
  const pages = allPages();
  const projects = getAllProjects();
  const posts = getAllBlogPosts();
  const projectsByPage = new Map<string, string[]>(pages.map((p) => [p.key, []]));
  const guidesByPage = new Map<string, string[]>(pages.map((p) => [p.key, []]));
  const pagesByCard = new Map<string, PageRef[]>();
  const categoryOf = new Map(pages.map((p) => [p.key, p.categoryId]));

  const sharedCards = (a: string, b: string) => {
    const mine = new Set([...(projectsByPage.get(a) || []).map((s) => `p:${s}`), ...(guidesByPage.get(a) || []).map((s) => `g:${s}`)]);
    let n = 0;
    for (const s of projectsByPage.get(b) || []) if (mine.has(`p:${s}`)) n++;
    for (const s of guidesByPage.get(b) || []) if (mine.has(`g:${s}`)) n++;
    return n;
  };

  const tryAssign = (page: PageRef, cardId: string, maxPages: number, target: Map<string, string[]>) => {
    const holders = pagesByCard.get(cardId) || [];
    if (holders.length >= maxPages) return false;
    if (holders.some((h) => h.key === page.key || categoryOf.get(h.key) === page.categoryId)) return false;
    if (holders.some((h) => sharedCards(h.key, page.key) >= 1)) return false;
    target.get(page.key)!.push(cardId.slice(2));
    pagesByCard.set(cardId, [...holders, page]);
    return true;
  };

  // Projects first: a project shown on its own service page beats one listed under servicesUsed.
  const projectPairs = pages
    .flatMap((page) => projects.map((project) => ({ page, project, score: projectScore(page, project) })))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.page.order - b.page.order || a.project.slug.localeCompare(b.project.slug));
  for (const { page, project } of projectPairs) {
    if (projectsByPage.get(page.key)!.length >= MAX_PROJECTS_PER_PAGE) continue;
    tryAssign(page, `p:${project.slug}`, MAX_PAGES_PER_PROJECT, projectsByPage);
  }

  // Guides in rounds, so every page gets its best available guide before any page gets a second one.
  const guidePairs = pages
    .flatMap((page) => posts.map((post) => ({ page, post, score: guideScore(page, post) })))
    .filter((x) => x.score >= MIN_GUIDE_SCORE)
    .sort((a, b) => b.score - a.score || a.page.order - b.page.order || a.post.slug.localeCompare(b.post.slug));
  for (let round = 1; round <= MAX_GUIDES_PER_PAGE; round++) {
    for (const { page, post } of guidePairs) {
      if (guidesByPage.get(page.key)!.length >= round) continue;
      tryAssign(page, `g:${post.slug}`, MAX_PAGES_PER_GUIDE, guidesByPage);
    }
  }

  cached = { projects: projectsByPage, guides: guidesByPage };
  return cached;
}

const MAX_RELATED_SERVICES = 6;
const ROTATION_PICKS = 3;
const stripNyc = (s: string) => s.replace(/\s+in NYC\b.*$/i, "").trim();

/** Every service page of a category: legacy subcategories first, then the copy pages under /services/<category>/. */
function categoryPool(categoryId: string): RelatedServiceCard[] {
  const service = servicesData.find((s) => s.id === categoryId);
  const pool: RelatedServiceCard[] = (service?.subcategories || []).map((s: SubCategory) => ({ id: s.id, title: s.title, image: s.image }));
  const seen = new Set(pool.map((p) => p.id));
  const prefix = `/services/${categoryId}/`;
  for (const path of Object.keys(hubPages).sort()) {
    if (!path.startsWith(prefix)) continue;
    const id = path.slice(prefix.length);
    if (!id || id.includes("/") || seen.has(id)) continue;
    seen.add(id);
    const hp = hubPages[path];
    pool.push({ id, title: stripNyc(hp.h1), image: galleryEntry(path)?.hero || pageImages[path]?.src || service?.image });
  }
  return pool;
}

function relatedServices(categoryId: string, slug: string): RelatedServiceCard[] {
  const pool = categoryPool(categoryId);
  if (pool.length < 2) return [];
  const byId = new Map(pool.map((p) => [p.id, p]));
  const index = pool.findIndex((p) => p.id === slug);
  // The next pages after this one, wrapping around: every page in the category is linked from the pages before it,
  // so pages added later are never left with only the hub linking to them.
  const rotated = index >= 0 ? [...pool.slice(index + 1), ...pool.slice(0, index)] : pool.filter((p) => p.id !== slug);
  const picked: RelatedServiceCard[] = [];
  const add = (c?: RelatedServiceCard) => {
    if (c && c.id !== slug && !picked.some((p) => p.id === c.id) && picked.length < MAX_RELATED_SERVICES) picked.push(c);
  };
  (RELATED_SERVICES[pageKey(categoryId, slug)] || []).forEach((id) => add(byId.get(id)));
  rotated.slice(0, ROTATION_PICKS).forEach(add);
  rotated.forEach(add);
  return picked;
}

export function getServicePageRelated(categoryId: string, slug: string): ServicePageRelated {
  const { projects, guides } = assignCards();
  const key = pageKey(categoryId, slug);
  const projectList = getAllProjects();
  const postList = getAllBlogPosts();
  const guideScoreFor = (post: BlogPost) => guideScore({ key, categoryId, slug, order: 0 }, post);

  return {
    services: relatedServices(categoryId, slug),
    projects: (projects.get(key) || [])
      .map((s) => projectList.find((p) => p.slug === s))
      .filter((p): p is CaseStudyData => Boolean(p))
      .map((p) => ({
        slug: p.slug,
        title: p.title,
        location: p.location,
        borough: p.borough,
        image: p.image,
        imageAlt: p.photos?.[0]?.alt || p.title,
        completed: p.completionDate,
      })),
    guides: (guides.get(key) || [])
      .map((s) => postList.find((p) => p.slug === s))
      .filter((p): p is BlogPost => Boolean(p))
      .sort((a, b) => guideScoreFor(b) - guideScoreFor(a))
      .map((p) => ({
        slug: p.slug,
        title: p.title,
        readTime: p.readTime,
        image: p.featuredImage || "/placeholder.svg",
        imageAlt: p.imageAlt || p.title,
      })),
  };
}
