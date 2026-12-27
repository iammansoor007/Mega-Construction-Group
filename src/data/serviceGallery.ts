/**
 * Gallery photos per service page (public/assets/service-photos), keyed by URL path.
 * Public-domain / CC0 photos; sources and licenses are listed in serviceGallery.sources.json.
 * `hero` replaces the page's main photo where it was shared with another page.
 */
import gallery from "./serviceGallery.json";

type Entry = { photos: string[]; hero?: string };
const data = gallery as Record<string, Entry>;

export const galleryEntry = (path: string): Entry | undefined => data[path];

/** Main photo + gallery photos with repeats removed (first three unique). */
export function uniqueGallery(...lists: (string | undefined | null | (string | undefined | null)[])[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const l of lists.flat()) {
    if (!l || seen.has(l)) continue;
    seen.add(l);
    out.push(l);
  }
  return out.slice(0, 3);
}
