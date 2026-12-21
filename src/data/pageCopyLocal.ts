/** Trade-in-borough and neighborhood pages. Copy lives in src/content/pages/<url>.json. */
import type { PageCopy } from "./pageCopy";
import { local, neighborhoods } from "../content/pages";

export type LocalPage = PageCopy & { parent: { name: string; href: string }; borough: string };

export const localPages = local as unknown as Record<string, LocalPage>;
export const neighborhoodPages = neighborhoods as unknown as Record<string, LocalPage>;
