/** Audience pages and /free-estimate. Copy lives in src/content/pages/<url>.json. */
import type { PageCopy } from "./pageCopy";
import { audience } from "../content/pages";

export const audiencePages = audience as unknown as Record<string, PageCopy>;
