import { BlogPost } from "../blogsData";
import { blogAuthor, a, CAL_DATE, CAL_DATE_FMT } from "./_shared";

const base = { publishDate: CAL_DATE, editDate: CAL_DATE, formattedDate: CAL_DATE_FMT, formattedEditDate: CAL_DATE_FMT, author: blogAuthor };
const toc = (ids: [string, string][]) => [...ids.map(([id, t], i) => ({ id, title: `${i + 1}. ${t}` })), { id: "faqs", title: `${ids.length + 1}. Frequently Asked Questions` }];

// Week 44
export const roofRepairVsReplacePost: BlogPost = {
  ...base, category: "Roofing", categorySlug: "roofing-services",
  slug: "roof-repair-vs-replacement",
  title: "Roof Repair or Replacement? How to Decide in NYC",
  seoTitle: "Roof Repair or Replacement? How to Decide in NYC",
  metaDescription: "Should you repair or replace your NYC roof? Age, leak pattern, wet insulation, number of layers and code rules: a plain guide to making the call.",
  readTime: "6 min read", primaryKeyword: "roof repair or replace",
  supportingKeywords: ["when to replace a roof", "roof repair vs replacement nyc", "flat roof replace or repair", "roof replacement permit nyc"],
  featuredImage: "/assets/megashingleroof5.jpg", imageAlt: "Shingle roof on an NYC house being assessed for repair or replacement",
  excerpt: "A leak does not automatically mean a new roof. Here is how to tell when a repair will hold and when replacement is the better money.",
  keyTakeaways: [
    { label: "One Leak", text: "A single leak at flashing or a seam is usually a repair." },
    { label: "Wet Insulation", text: "Saturated insulation under a flat roof usually means replacement." },
    { label: "Layers", text: "Code limits how many roof layers can stack up; tear-off may be required." },
    { label: "Get It in Writing", text: "Ask the roofer to explain the recommendation and show photos." },
  ],
  ctaBox: { badge: "Roofing", title: "Not Sure Which You Need?", description: "We inspect the roof and tell you plainly whether a repair will last.", buttonText: "Get a Roof Assessment", buttonHref: "/services/roofing-services/roof-leakage-repair" },
  tableOfContents: toc([["signs-repair", "When a Repair Makes Sense"], ["signs-replace", "When Replacement Makes Sense"], ["flat-roofs", "Flat Roofs: Check the Insulation"], ["code", "Layers and Permits"], ["deciding", "Making the Call"]]),
  contentSections: [
    { id: "signs-repair", title: "When a Repair Makes Sense", paragraphs: ["Leaks traced to one area, such as flashing at a parapet, a chimney, a skylight curb or a drain, are usually repairable. So are isolated blisters, open seams and a few missing or broken shingles on a roof that is otherwise sound.", `Most NYC roof leaks come from flashing, not the field of the roof. See ${a("/services/roofing-services/roof-flashing-repair", "roof flashing repair")}.`] },
    { id: "signs-replace", title: "When Replacement Makes Sense", paragraphs: ["Leaks in several places, widespread cracking, shrinkage or granule loss, a sagging or soft deck, and repeated repairs in the last few years all point toward replacement. At that point, more patches usually cost more over time than a new roof."] },
    { id: "flat-roofs", title: "Flat Roofs: Check the Insulation", paragraphs: ["On flat roofs, water often spreads under the membrane and soaks the insulation. A roof can look fine and still be wet underneath. Core cuts or moisture testing show whether the insulation is dry; wet insulation does not dry out and should be replaced."] },
    { id: "code", title: "Layers and Permits", paragraphs: [`Building code limits how many roof coverings can be installed over each other, so a roof that already has layers may need a full tear-off. Replacement work can require a DOB permit, especially if the deck or structure is involved. See ${a("/blog/renovation-permits-nyc-dob", "renovation permits in NYC")}.`] },
    { id: "deciding", title: "Making the Call", paragraphs: [`Ask the roofer to show photos of the problem areas and explain why they recommend repair or replacement. A good contractor will tell you when a repair is enough. For flat-roof systems, compare ${a("/blog/tpo-vs-epdm-vs-torch-down", "TPO, EPDM and torch-down")}.`] },
  ],
  faqs: [
    { question: "How long does a roof last in NYC?", answer: "It varies by system, installation and maintenance; ask your roofer about your specific roof." },
    { question: "Can I just recover over the old roof?", answer: "Sometimes, if there is only one existing layer and the insulation is dry. Code limits layers." },
    { question: "Will insurance pay for a new roof?", answer: "Insurance usually covers sudden damage, not wear and age. Check your policy." },
  ],
  relatedServices: [
    { title: "Roof Leak Repair", href: "/services/roofing-services/roof-leakage-repair", badge: "Service" },
    { title: "Roof Replacement", href: "/services/roofing-services/roof-replacement", badge: "Service" },
    { title: "Flat Roofing", href: "/services/roofing-services/flat-roofing", badge: "Service" },
  ],
};

// Week 43
export const flatRoofLeakCausesPost: BlogPost = {
  ...base, category: "Roofing", categorySlug: "roofing-services",
  slug: "flat-roof-leak-causes",
  title: "Why Is My Flat Roof Leaking? Common NYC Causes",
  seoTitle: "Why Is My Flat Roof Leaking? Common NYC Causes",
  metaDescription: "Flat roof leaking in NYC? The common causes: parapet flashing, clogged drains, open seams, blisters, penetrations and ponding water, and how each is fixed.",
  readTime: "6 min read", primaryKeyword: "why is my flat roof leaking",
  supportingKeywords: ["flat roof leak", "flat roof leaking after rain", "parapet flashing leak", "roof drain leak nyc"],
  featuredImage: "/assets/roofingexperience.webp", imageAlt: "Flat roof on an NYC building checked for leaks",
  excerpt: "Flat roofs leak at a handful of predictable places. Knowing them helps you describe the problem and judge the fix.",
  keyTakeaways: [
    { label: "Flashing First", text: "Parapet and wall flashing is the most common leak source." },
    { label: "Drains", text: "Clogged or poorly flashed drains cause ponding and leaks." },
    { label: "Water Travels", text: "The stain inside is often far from the hole on the roof." },
    { label: "Fix the Cause", text: "Tar over a symptom rarely lasts." },
  ],
  ctaBox: { badge: "Flat Roofing", title: "Flat Roof Leaking?", description: "We trace the leak to its source and fix the cause.", buttonText: "Book a Leak Inspection", buttonHref: "/services/roofing-services/roof-leakage-repair" },
  tableOfContents: toc([["flashing", "Parapet and Wall Flashing"], ["drains", "Drains and Ponding"], ["seams", "Seams, Blisters and Splits"], ["penetrations", "Penetrations and Equipment"], ["not-roof", "When It Is Not the Roof"]]),
  contentSections: [
    { id: "flashing", title: "Parapet and Wall Flashing", paragraphs: [`Where the roof turns up a parapet or a neighbor's wall, the flashing has to be sealed at the top and covered by counter-flashing or coping. Failed flashing and open mortar joints above it are the most common sources. See ${a("/services/masonry-work/parapet-wall", "parapet wall repair")}.`] },
    { id: "drains", title: "Drains and Ponding", paragraphs: ["Leaves and debris block drains and scuppers, so water sits on the roof and finds any weakness. Drains that are not properly clamped and flashed leak right at the drain body. Standing water days after rain is a warning sign."] },
    { id: "seams", title: "Seams, Blisters and Splits", paragraphs: ["Membrane seams open with age and movement; blisters form where moisture or air is trapped; splits appear where the membrane is stressed over joints in the deck."] },
    { id: "penetrations", title: "Penetrations and Equipment", paragraphs: ["Vent pipes, HVAC curbs, skylights, hatches, antenna mounts and railings all pierce the roof. Each needs its own flashing, and each is a common leak point, especially after other trades work on the roof."] },
    { id: "not-roof", title: "When It Is Not the Roof", paragraphs: [`Top-floor leaks can also come from parapet walls, window heads, chimneys or plumbing. If repairs to the roof do not stop it, look at the walls. Read ${a("/blog/why-is-my-wall-leaking", "why is my wall leaking")}.`] },
  ],
  faqs: [
    { question: "Why does my roof only leak in heavy rain?", answer: "Often a drain backs up or water rises above a low flashing during heavy rain." },
    { question: "Can I fix a flat roof leak with roof cement?", answer: "As a temporary measure. A lasting fix repairs the flashing, seam or drain properly." },
    { question: "How do roofers find the leak?", answer: "By inspecting likely points near the stain, sometimes water testing or moisture scans." },
  ],
  relatedServices: [
    { title: "Roof Leak Repair", href: "/services/roofing-services/roof-leakage-repair", badge: "Service" },
    { title: "Roof Flashing Repair", href: "/services/roofing-services/roof-flashing-repair", badge: "Service" },
    { title: "Flat Roofing", href: "/services/roofing-services/flat-roofing", badge: "Service" },
  ],
};

// Week 46
export const parapetRepairVsRebuildPost: BlogPost = {
  ...base, category: "Masonry", categorySlug: "masonry-work",
  slug: "parapet-repair-vs-rebuild",
  title: "Parapet Wall: Repair or Rebuild? An NYC Owner's Guide",
  seoTitle: "Parapet Wall: Repair or Rebuild? An NYC Owner's Guide",
  metaDescription: "Repoint, re-cope or rebuild? How to tell what your NYC parapet needs, what the parapet observation rules mean, and why leaning parapets are urgent.",
  readTime: "6 min read", primaryKeyword: "repair or rebuild parapet",
  supportingKeywords: ["parapet rebuild nyc", "parapet wall repair", "parapet inspection nyc", "leaning parapet"],
  featuredImage: "/assets/concrete-masonry.jpg", imageAlt: "Masonry parapet wall repair",
  excerpt: "Some parapets need new mortar and copings; others need to come down and be rebuilt. Here is how to tell the difference.",
  keyTakeaways: [
    { label: "Repair", text: "Open joints and loose copings on a plumb, solid wall can be repaired." },
    { label: "Rebuild", text: "Leaning, bulging or cracked-through parapets usually need rebuilding." },
    { label: "Safety", text: "A parapet over a sidewalk that is moving is a public hazard." },
    { label: "Rules", text: "NYC requires periodic observation of many street-facing parapets." },
  ],
  ctaBox: { badge: "Parapets", title: "Worried About Your Parapet?", description: "We inspect it and tell you whether it needs repair or rebuilding.", buttonText: "Book a Parapet Inspection", buttonHref: "/services/violations/parapet-inspection" },
  tableOfContents: toc([["repair", "When Repair Is Enough"], ["rebuild", "When to Rebuild"], ["rules", "NYC Parapet Rules"], ["process", "What a Rebuild Involves"]]),
  contentSections: [
    { id: "repair", title: "When Repair Is Enough", paragraphs: [`If the wall is plumb and solid, repointing open joints, replacing loose bricks, resetting or replacing copings and renewing the roof-side flashing usually solves the problem. See ${a("/services/masonry-work/brick-grinding-pointing", "brick pointing")}.`] },
    { id: "rebuild", title: "When to Rebuild", paragraphs: ["Leaning or bowing walls, cracks running through the wall, bricks that move by hand, and rusted steel or failed ties inside the wall usually mean the parapet should be taken down and rebuilt, sometimes with new anchors or reinforcement designed by an engineer."] },
    { id: "rules", title: "NYC Parapet Rules", paragraphs: [`NYC requires owners of many buildings with parapets facing a street or public way to have them observed periodically and repaired when unsafe. Taller buildings are also covered by FISP. See ${a("/blog/local-law-11-nyc-fisp-guide", "Local Law 11")}. Check the current DOB rule for your building.`] },
    { id: "process", title: "What a Rebuild Involves", paragraphs: ["Sidewalk protection where needed, careful demolition, new masonry with proper flashing and through-wall drainage, new copings, and reconnecting the roof flashing. Some rebuilds need a DOB permit."] },
  ],
  faqs: [
    { question: "Can a leaning parapet be braced?", answer: "Temporary bracing can make it safe until a rebuild; it is not a permanent fix." },
    { question: "Does parapet work need a permit?", answer: "Pointing usually does not; rebuilds and sidewalk protection often do." },
    { question: "How tall should a parapet be?", answer: "Code sets minimum heights for some roofs; an architect or engineer can confirm for yours." },
  ],
  relatedServices: [
    { title: "Parapet Wall Repair", href: "/services/masonry-work/parapet-wall", badge: "Service" },
    { title: "Parapet Inspection", href: "/services/violations/parapet-inspection", badge: "Compliance" },
    { title: "Local Law 11 Repairs", href: "/services/violations/local-law-11", badge: "Compliance" },
  ],
};

// Week 38
export const cityVsPrivateSidewalkPost: BlogPost = {
  ...base, category: "Violations & Compliance", categorySlug: "concrete-services",
  slug: "city-vs-private-sidewalk-repair",
  title: "City Sidewalk Repair vs a Private Contractor in NYC",
  seoTitle: "City Sidewalk Repair vs a Private Contractor in NYC",
  metaDescription: "Got a DOT sidewalk notice? Compare letting the City do the work and billing you with hiring your own contractor: control, timing, cost and paperwork.",
  readTime: "5 min read", primaryKeyword: "city sidewalk repair vs private contractor",
  supportingKeywords: ["nyc dot sidewalk repair bill", "sidewalk violation contractor", "dot sidewalk notice of violation", "who repairs nyc sidewalk"],
  featuredImage: "/assets/megaconcretewalkwayenterance1.jpg", imageAlt: "New concrete sidewalk and walkway in front of an NYC home",
  excerpt: "If you do not fix a violated sidewalk, the City may do it and bill you. Here is how the two options compare.",
  keyTakeaways: [
    { label: "Your Choice", text: "Owners can hire a contractor or wait for the City to repair and bill." },
    { label: "Control", text: "Hiring your own gives you control of timing, scope and quality." },
    { label: "City Bill", text: "If the City does it, the bill can become a lien if unpaid." },
    { label: "Permit", text: "Private contractors need a DOT permit for sidewalk work." },
  ],
  ctaBox: { badge: "Sidewalks", title: "Have a DOT Notice?", description: "We price your flagged sidewalk and handle the permit.", buttonText: "Get a Sidewalk Estimate", buttonHref: "/services/concrete-services/sidewalk-violation-removal" },
  tableOfContents: toc([["how-it-works", "How the City Process Works"], ["private", "Hiring Your Own Contractor"], ["compare", "Side-by-Side"], ["choosing", "How to Choose"]]),
  contentSections: [
    { id: "how-it-works", title: "How the City Process Works", paragraphs: [`A DOT sidewalk violation carries no fine, but it is filed with the County Clerk and gives the owner 75 days to repair. If the owner does not, the City may do the work and bill the owner, and a bill left unpaid for 90 days can become a lien on the property. See ${a("/blog/nyc-sidewalk-violation-guide", "the NYC sidewalk violation guide")}. Check DOT's current process.`] },
    { id: "private", title: "Hiring Your Own Contractor", paragraphs: ["A private contractor works under a DOT permit, and you choose when the work happens, what is replaced, and who does it. You get a written price before work starts."] },
    { id: "compare", title: "Side-by-Side", paragraphs: [], table: { headers: ["", "City repair", "Your contractor"], rows: [["Timing", "City schedule", "Your schedule"], ["Price known upfront", "No", "Yes, written estimate"], ["Scope", "City decides", "You agree the scope"], ["Paperwork", "Bill sent to owner", "Permit and documentation from contractor"]] } },
    { id: "choosing", title: "How to Choose", paragraphs: [`If you are selling, refinancing or want the work done on your terms, hiring your own contractor is usually better. If root damage from a City tree is involved, read ${a("/blog/tree-root-sidewalk-damage-nyc", "tree roots and sidewalks")} first.`] },
  ],
  faqs: [
    { question: "Is the City repair cheaper?", answer: "Not necessarily; compare a written contractor estimate with what DOT says it will bill." },
    { question: "Does a private repair clear the violation?", answer: "Work done correctly under permit can be used to dismiss it; follow DOT's process." },
  ],
  relatedServices: [
    { title: "Sidewalk Violation Removal", href: "/services/concrete-services/sidewalk-violation-removal", badge: "Service" },
    { title: "Sidewalk Replacement", href: "/services/concrete-services/sidewalk-replacement", badge: "Service" },
    { title: "Sidewalk Contractor", href: "/services/sidewalk", badge: "Hub" },
  ],
};

// Week 24
export const dobVsEcbPost: BlogPost = {
  ...base, category: "Violations & Compliance", categorySlug: "concrete-services",
  slug: "dob-vs-ecb-oath-violations",
  title: "DOB Violation vs OATH (ECB) Summons: The Difference",
  seoTitle: "DOB Violation vs OATH (ECB) Summons: The Difference",
  metaDescription: "What is a DOB violation in NYC, and how is it different from an OATH (formerly ECB) summons? Penalties, hearings and how each one gets closed.",
  readTime: "6 min read", primaryKeyword: "what is a dob violation in nyc",
  supportingKeywords: ["dob vs ecb violation", "oath summons nyc", "ecb violation meaning", "how to close dob violation"],
  featuredImage: "/assets/service-detail.jpg", imageAlt: "Building violation paperwork for an NYC property",
  excerpt: "DOB violations and OATH summonses are related but closed differently. Here is how to tell them apart and what to do with each.",
  keyTakeaways: [
    { label: "DOB Violation", text: "A record of a condition that does not comply; it stays open until corrected and dismissed." },
    { label: "OATH Summons", text: "Comes with a hearing and possible penalty; formerly called ECB." },
    { label: "Paying Is Not Closing", text: "A paid penalty does not clear the underlying violation." },
    { label: "Certificate of Correction", text: "Correction is usually certified through DOB NOW: Safety." },
  ],
  ctaBox: { badge: "Violations", title: "Need a Violation Corrected?", description: "We fix the condition and document it for your certificate of correction.", buttonText: "Get Help With Violations", buttonHref: "/services/violations" },
  tableOfContents: toc([["dob", "What a DOB Violation Is"], ["oath", "What an OATH (ECB) Summons Is"], ["compare", "Side-by-Side"], ["closing", "How Each Gets Closed"]]),
  contentSections: [
    { id: "dob", title: "What a DOB Violation Is", paragraphs: ["DOB issues violations when an inspector finds a condition that does not comply with code or zoning. It is recorded against the property and stays open until the condition is corrected and DOB accepts the correction."] },
    { id: "oath", title: "What an OATH (ECB) Summons Is", paragraphs: ["Many DOB enforcement actions are issued as summonses heard by OATH, the Office of Administrative Trials and Hearings, which absorbed the Environmental Control Board. These carry a hearing date and potential civil penalties, and often a cure date."] },
    { id: "compare", title: "Side-by-Side", paragraphs: [], table: { headers: ["", "DOB violation", "OATH (ECB) summons"], rows: [["Hearing", "No", "Yes, at OATH"], ["Penalty", "Usually none on its own", "Civil penalty possible"], ["Closed by", "Correction accepted by DOB", "Correction certified plus penalty resolved"]] } },
    { id: "closing", title: "How Each Gets Closed", paragraphs: [`Both require fixing the condition and documenting it. ${a("/blog/certificate-of-correction-dob-now", "Paid the fine but it is still open?")} explains why. For the steps, see ${a("/blog/how-to-remove-a-dob-violation", "how to remove a DOB violation")}, and to find what is open, ${a("/blog/nyc-violation-lookup", "how to look up violations")}.`] },
  ],
  faqs: [
    { question: "Does an ECB violation stay on the property?", answer: "It stays open until the condition is certified corrected and any penalty is resolved." },
    { question: "Can I skip the OATH hearing?", answer: "Certifying correction by the cure date can avoid the hearing for curable violations. Check the summons." },
  ],
  relatedServices: [
    { title: "ECB / OATH Violations", href: "/services/violations/ecb-oath-violations", badge: "Compliance" },
    { title: "DOB Violation Removal", href: "/services/concrete-services/dob-violation-removal", badge: "Compliance" },
    { title: "Violations Hub", href: "/services/violations", badge: "Hub" },
  ],
};
