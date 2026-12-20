import { business } from "@/config/business";

/** Shared author block, same shape as existing posts. */
export const blogAuthor = {
  name: business.name,
  role: "Licensed NYC General Contractor",
  license: business.dcwpLicense
    ? `NYC DCWP License #${business.dcwpLicense}`
    : `NYC DOB ${business.licenseLines[0]?.number ?? ""}`.trim(),
  avatar: "https://images.unsplash.com/photo-1541888946425-d81bb1930060?q=60&w=150&auto=format&fit=crop",
};

/** Inline link in the same style the existing posts use inside paragraphs. */
export const a = (href: string, text: string) =>
  `<a href="${href}" class="text-red-400 hover:text-red-300 font-semibold underline underline-offset-2">${text}</a>`;

/** Calendar batch publish date. */
export const CAL_DATE = "2026-12-20";
export const CAL_DATE_FMT = "December 20, 2026";
