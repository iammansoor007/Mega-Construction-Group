/**
 * Page copy types and the batch 1 pages.
 * The copy itself lives in src/content/pages/, one JSON file per page, at the page's URL path
 * (e.g. /services/stucco/stucco-repair -> src/content/pages/services/stucco/stucco-repair.json).
 * Edit those JSON files to change a page.
 */
import { batch1 } from "../content/pages";

export interface CopyBlock {
  h2: string;
  paragraphs?: string[];
  list?: { label?: string; text: string }[];
  steps?: { label?: string; text: string }[];
  table?: { headers: string[]; rows: string[][] };
  links?: { text: string; href: string }[];
}

export interface PageCopy {
  path: string;
  seoTitle: string; // <= 60 chars
  metaDescription: string;
  h1: string;
  primaryKeyword: string;
  intro: string;
  shortAnswer?: boolean; // render intro as "Short answer" (guides)
  lastChecked?: string; // ISO date the regulatory facts were last checked
  lastUpdated?: string; // ISO date the copy was last changed; used as the sitemap lastmod
  blocks: CopyBlock[];
  faqs: { question: string; answer: string }[];
  related: { text: string; href: string }[];
  checkBeforePublishing: string[];
}

export const pageCopy = batch1 as unknown as Record<string, PageCopy>;

export const getPageCopy = (path: string): PageCopy | undefined => pageCopy[path];
