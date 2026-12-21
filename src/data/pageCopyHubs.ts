/** Service, hub, gap and trade-in-borough pages. Copy lives in src/content/pages/<url>.json. */
import type { PageCopy } from "./pageCopy";
import { hubs } from "../content/pages";

export type HubPage = PageCopy & { hub?: boolean; parent?: { name: string; href: string } };

export const hubPages = hubs as unknown as Record<string, HubPage>;
