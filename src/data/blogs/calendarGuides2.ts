import { BlogPost } from "../blogsData";
import { blogAuthor, a, CAL_DATE, CAL_DATE_FMT } from "./_shared";

const EDIT_DATE = "2026-12-23";
const EDIT_DATE_FMT = "December 23, 2026";
const base = { publishDate: CAL_DATE, editDate: EDIT_DATE, formattedDate: CAL_DATE_FMT, formattedEditDate: EDIT_DATE_FMT, author: blogAuthor };
const toc = (ids: [string, string][]) => [...ids.map(([id, t], i) => ({ id, title: `${i + 1}. ${t}` })), { id: "faqs", title: `${ids.length + 1}. Frequently Asked Questions` }];

// Week 44
export const roofRepairVsReplacePost: BlogPost = {
  ...base, category: "Roofing", categorySlug: "roofing-services",
  slug: "roof-repair-vs-replacement",
  title: "Roof Repair or Replacement? How to Decide in NYC",
  seoTitle: "Roof Repair or Replacement? How to Decide in NYC",
  metaDescription: "Should you repair or replace your NYC roof? Age, leak pattern, wet insulation, number of layers and code rules: a plain guide to making the call.",
  readTime: "8 min read", primaryKeyword: "roof repair or replace",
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
  tableOfContents: toc([["signs-repair", "When a Repair Makes Sense"], ["signs-replace", "When Replacement Makes Sense"], ["flat-roofs", "Flat Roofs: Check the Insulation"], ["code", "Layers and Permits"], ["repair-math", "Is It Cheaper to Repair or Replace Over Time?"], ["building-types", "Brownstones, Walk-Ups and Detached Homes"], ["inspection-checklist", "What a Roof Inspection Should Include"], ["winter", "Repair or Replace in an NYC Winter?"], ["deciding", "Making the Call"]]),
  contentSections: [
    { id: "signs-repair", title: "When a Repair Makes Sense", paragraphs: ["Leaks traced to one area, such as flashing at a parapet, a chimney, a skylight curb or a drain, are usually repairable. So are isolated blisters, open seams and a few missing or broken shingles on a roof that is otherwise sound.", `Most NYC roof leaks come from flashing, not the field of the roof. See ${a("/services/roofing-services/roof-flashing-repair", "roof flashing repair")}.`] },
    { id: "signs-replace", title: "When Replacement Makes Sense", paragraphs: ["Leaks in several places, widespread cracking, shrinkage or granule loss, a sagging or soft deck, and repeated repairs in the last few years all point toward replacement. At that point, more patches usually cost more over time than a new roof."] },
    { id: "flat-roofs", title: "Flat Roofs: Check the Insulation", paragraphs: ["On flat roofs, water often spreads under the membrane and soaks the insulation. A roof can look fine and still be wet underneath. Core cuts or moisture testing show whether the insulation is dry; wet insulation does not dry out and should be replaced."] },
    { id: "code", title: "Layers and Permits", paragraphs: [`Building code limits how many roof coverings can be installed over each other, so a roof that already has layers may need a full tear-off. Replacement work can require a DOB permit, especially if the deck or structure is involved. See ${a("/blog/renovation-permits-nyc-dob", "renovation permits in NYC")}.`] },
    { id: "repair-math", title: "Is It Cheaper to Repair or Replace a Roof Over Time?", paragraphs: [
      "The honest way to weigh roof repair or replace options is to look at what you will spend over the next several years, not on the next invoice. A flashing repair at one parapet on an otherwise healthy roof is money well spent. A third patch in two years on a roof with open seams and blisters is usually money spent on a system that is already failing, and every new leak can damage plaster, insulation and wiring on the top floor before anyone sees a stain.",
      "Pull together whatever records you have of past repairs and where each leak showed up. A cluster of repairs in one corner points to a local detail problem, such as a drain that was never flashed right or base flashing that sits too low on a wall. Repairs scattered across the whole roof point to a membrane that has reached the end of its life. The table below compares the three usual paths.",
    ], table: { headers: ["", "Spot repair", "Recover (overlay)", "Full tear-off"], rows: [
      ["Best fit", "One defined leak source on a sound roof", "One existing layer, dry insulation, solid deck", "Multiple layers, wet insulation or deck damage"],
      ["What gets inspected", "Only the repair area", "Little; the old roof stays in place", "The whole deck is exposed and checked"],
      ["Disruption", "Short, often one visit", "Moderate", "Highest; the roof is open while work is under way"],
      ["Permit", "Usually not for small repairs", "Check current DOB rules", "Often required; confirm before work starts"],
      ["Main risk", "Missing a second leak source", "Trapping moisture under the new roof", "Weather exposure during the job"],
    ] } },
    { id: "building-types", title: "Roof Repair vs Replacement on Brownstones, Walk-Ups and Detached Homes", paragraphs: [
      "Brownstones and rowhouses in Brooklyn and Harlem usually have low-slope roofs hidden behind a parapet or cornice, with a stair bulkhead or roof hatch and often a skylight over the stairs. Leaks there tend to start at the party walls shared with neighbors and at the skylight curb. Because the roof is small, a full replacement is a contained job, and many owners choose it once the membrane is old rather than chase leaks one at a time.",
      "Pre-war walk-ups in the Bronx, Upper Manhattan and Queens have larger flat roofs with several drains, a bulkhead, vent stacks and leftover supports from old equipment. Ponding around slow drains and leaks at abandoned penetrations are common. These roofs can often be repaired section by section if core cuts show the insulation is still dry.",
      `Detached and semi-detached houses on Staten Island and in eastern Queens often have pitched asphalt shingle roofs. Curled or cupped shingles, bald patches where granules have washed into the gutters, and nail pops are age signs. A few wind-lifted shingles can be replaced; curling across a whole slope usually means that slope is due. See ${a("/services/roofing-services/shingle-roofing", "shingle roofing")}.`,
    ] },
    { id: "inspection-checklist", title: "What Should a Roof Inspection Include Before You Decide?", paragraphs: [
      "Before you agree to either option, the roofer's assessment should go further than a walk across the surface. Ask for these items in writing:",
    ], listItems: [
      "Photos of each leak source or defect, with its location marked on a simple roof sketch",
      "The roof system type (modified bitumen, EPDM, TPO, built-up or asphalt shingle) and the number of existing layers",
      "Core cut or moisture scan results showing whether the insulation is wet, and where",
      "Condition of flashing at parapets, bulkheads, chimneys, skylights and drains",
      "Condition of parapet copings and mortar joints above the roof line, since water entering the wall can look like a roof leak",
      "Deck condition: soft spots, sagging, rot, or rust on a steel deck",
      "A clear recommendation (repair, recover or tear-off) and the reasoning behind it",
      "Whether a DOB permit is expected for the recommended work",
    ] },
    { id: "winter", title: "Can You Repair or Replace a Roof in an NYC Winter?", paragraphs: [
      "Emergency repairs happen year-round, but many roofing materials have minimum installation temperatures. Adhesives, sealants and some membranes will not bond properly in the cold, and torch-applied modified bitumen should not go down on a wet or frozen deck. Snow and ice also hide drains and seams, so a winter inspection can miss things.",
      `A sensible winter plan is often a temporary repair to stop the water, then a proper assessment and, if needed, replacement once the weather allows. If a leak shows up in January, get it made watertight first. See ${a("/services/roofing-services/emergency-roof-repair", "emergency roof repair")}.`,
    ] },
    { id: "deciding", title: "Making the Call", paragraphs: [`Ask the roofer to show photos of the problem areas and explain why they recommend repair or replacement. A good contractor will tell you when a repair is enough. For flat-roof systems, compare ${a("/blog/tpo-vs-epdm-vs-torch-down", "TPO, EPDM and torch-down")}.`] },
  ],
  faqs: [
    { question: "How long does a roof last in NYC?", answer: "It varies by system, installation and maintenance; ask your roofer about your specific roof." },
    { question: "Can I just recover over the old roof?", answer: "Sometimes, if there is only one existing layer and the insulation is dry. Code limits layers." },
    { question: "Will insurance pay for a new roof?", answer: "Insurance usually covers sudden damage, not wear and age. Check your policy." },
    { question: "How do I know if my roof needs to be replaced or just repaired?", answer: "Look at where it leaks and how often. One leak at a flashing, drain or seam on an otherwise sound roof is a repair. Leaks in several places, wet insulation found by core cuts, a soft deck, or repeated repairs in recent years point to replacement. Ask for photos and core results before you decide." },
    { question: "Does a roof replacement in NYC need a DOB permit?", answer: "It can. Replacement that involves the deck, the structure or certain scopes of work generally needs a DOB permit, while small repairs usually do not. Rules change, so ask the roofer which filing your job needs and confirm with DOB before work begins. A roofer who works in NYC regularly should be able to tell you." },
    { question: "Is it worth repairing an old roof before selling?", answer: "Often yes, if the problem is a defined leak. A buyer's inspector will look for stains on top-floor ceilings, ponding water and patched areas. A documented repair with photos is easier to explain than an active leak. If the roof is clearly worn out, expect the buyer to raise it in negotiation either way." },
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
  readTime: "8 min read", primaryKeyword: "why is my flat roof leaking",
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
  tableOfContents: toc([["flashing", "Parapet and Wall Flashing"], ["drains", "Drains and Ponding"], ["seams", "Seams, Blisters and Splits"], ["penetrations", "Penetrations and Equipment"], ["find-leak", "How to Find Where a Flat Roof Is Leaking"], ["leak-patterns", "What the Timing of the Leak Tells You"], ["weather", "Why NYC Weather Opens Up Flat Roofs"], ["roof-types", "Leak Points by Roof Type"], ["prevent", "Flat Roof Leak Prevention Checklist"], ["not-roof", "When It Is Not the Roof"]]),
  contentSections: [
    { id: "flashing", title: "Parapet and Wall Flashing", paragraphs: [`Where the roof turns up a parapet or a neighbor's wall, the flashing has to be sealed at the top and covered by counter-flashing or coping. Failed flashing and open mortar joints above it are the most common sources. See ${a("/services/masonry-work/parapet-wall", "parapet wall repair")}.`] },
    { id: "drains", title: "Drains and Ponding", paragraphs: ["Leaves and debris block drains and scuppers, so water sits on the roof and finds any weakness. Drains that are not properly clamped and flashed leak right at the drain body. Standing water days after rain is a warning sign."] },
    { id: "seams", title: "Seams, Blisters and Splits", paragraphs: ["Membrane seams open with age and movement; blisters form where moisture or air is trapped; splits appear where the membrane is stressed over joints in the deck."] },
    { id: "penetrations", title: "Penetrations and Equipment", paragraphs: ["Vent pipes, HVAC curbs, skylights, hatches, antenna mounts and railings all pierce the roof. Each needs its own flashing, and each is a common leak point, especially after other trades work on the roof."] },
    { id: "find-leak", title: "How Do You Find Where a Flat Roof Is Leaking?", paragraphs: [
      "Start inside. Note exactly where the stain or drip appears, how big it is, and when it happens: every rain, only in heavy storms, only with wind from one direction, or only when snow melts. That pattern narrows the cause more than anything else. A leak that appears only in wind-driven rain often points to a wall, coping or window above the roof line rather than the roof surface itself.",
      "On the roof, a roofer works outward from the area above the stain, checking flashing, seams, drains and penetrations in that zone first. Water runs along the deck, between layers and beside joists, so the entry point can be several feet away and sometimes on the far side of a beam. Controlled water testing, where one area at a time is wetted while someone watches inside, helps when the source is not obvious. On larger roofs, infrared or moisture-meter scans can map wet insulation.",
    ] },
    { id: "leak-patterns", title: "Flat Roof Leaking After Rain: What the Timing Tells You", paragraphs: [
      "If your flat roof is leaking after rain but not every time, match the pattern to the likely cause before anyone starts cutting into the roof:",
    ], table: { headers: ["Leak pattern", "Likely causes to check first"], rows: [
      ["Every rain, even light", "Open seam, split or hole in the membrane; failed flashing near the stain"],
      ["Only heavy or long storms", "Clogged drain or scupper, water rising above a low flashing, overflowing gutter"],
      ["Only with wind from one side", "Coping joints, wall cracks, window heads or cap flashing on that side"],
      ["After snow or ice melt", "Ice at drains, meltwater backing under flashing, freeze-thaw cracks"],
      ["Days after the rain stops", "Wet insulation slowly releasing water, or a long travel path under the membrane"],
      ["Started after other work on the roof", "New penetration, or membrane damaged by equipment or foot traffic"],
    ] } },
    { id: "weather", title: "Why NYC Weather Opens Up Flat Roofs", paragraphs: [
      "New York roofs go through many freeze-thaw cycles each winter. Water that gets into a hairline crack in a coping joint or a membrane seam freezes, expands and widens the crack. In summer, sun heats dark roofs and the membrane expands and shrinks every day. Older asphalt-based roofs dry out and crack under that cycle, and seams on single-ply roofs loosen where the adhesive has aged. Snow piled against parapets holds water at the flashing for days and finds any weakness at the top edge.",
      "Rooftop materials also age at different rates. The membrane may be fine while the sealant at the top of the flashing has hardened and pulled away from the wall. That is why many leaks are fixed by renewing a termination bar and sealant, or resetting counter-flashing, rather than replacing roofing.",
    ] },
    { id: "roof-types", title: "Leak Points by Roof Type: Modified Bitumen, EPDM and TPO", paragraphs: [
      "Modified bitumen (torch-down) roofs, common on NYC rowhouses and walk-ups, tend to leak at lap seams that were not fully heated, at blisters, and where the cap sheet has lost its granules and cracked. EPDM rubber roofs usually leak at seams and at corners and pipe boots where the rubber was stretched. TPO roofs have heat-welded seams that hold well when done right; when they leak, it is often at a poorly welded seam or a field-cut detail around a curb.",
      `Knowing your system tells you whether a repair uses compatible materials. Tar or roof cement smeared on EPDM or TPO does not bond well and makes the next proper repair harder. Compare ${a("/services/roofing-services/torch-down-roofing", "torch-down")}, ${a("/services/roofing-services/epdm-roofing", "EPDM")} and ${a("/services/roofing-services/tpo-roofing", "TPO roofing")}.`,
    ] },
    { id: "prevent", title: "How to Prevent Flat Roof Leaks: A Simple Checklist", paragraphs: [
      `Most flat roof leaks start small. A check in late fall and again in spring catches the common causes before water reaches the ceiling. If you would rather have a roofer do it, book a ${a("/services/roofing-services/roof-inspection", "roof inspection")}.`,
    ], listItems: [
      "Clear drains, scuppers and gutters, and check again after big storms",
      "Look for standing water two days after rain and note where it sits",
      "Keep drain strainers in place so debris does not go down the leader",
      "Walk the parapet flashing for open sealant, loose termination bars and cracked coping joints",
      "Ask HVAC, cable and solar installers to have their penetrations flashed by a roofer",
      "Keep foot traffic on walkway pads or one defined path, and keep sharp tools off the membrane",
      "Photograph the roof each year so changes are easy to spot",
    ] },
    { id: "not-roof", title: "When It Is Not the Roof", paragraphs: [`Top-floor leaks can also come from parapet walls, window heads, chimneys or plumbing. If repairs to the roof do not stop it, look at the walls. Read ${a("/blog/why-is-my-wall-leaking", "why is my wall leaking")}.`] },
  ],
  faqs: [
    { question: "Why does my roof only leak in heavy rain?", answer: "Often a drain backs up or water rises above a low flashing during heavy rain." },
    { question: "Can I fix a flat roof leak with roof cement?", answer: "As a temporary measure. A lasting fix repairs the flashing, seam or drain properly." },
    { question: "How do roofers find the leak?", answer: "By inspecting likely points near the stain, sometimes water testing or moisture scans." },
    { question: "Why is my flat roof leaking when there is no visible damage?", answer: "Because water often enters far from the stain. A small gap in flashing, an open seam under ponding water, or a cracked coping joint can let water in without any obvious damage on the surface. The water then runs along the deck. A roofer should check flashing, seams and drains near the stain and uphill from it." },
    { question: "Is ponding water on a flat roof normal?", answer: "A shallow film that dries within a day or two is common on older roofs. Water that stays longer points to clogged drains, a sagging deck or poor slope toward the drains. Ponding speeds up aging of the membrane and adds weight to the structure, so it is worth fixing with drain work, tapered insulation or crickets." },
    { question: "Should I repair or replace a leaking flat roof?", answer: "If the leak traces to one flashing, drain or seam and the insulation is dry, repair it. If core cuts show wet insulation across large areas, or the roof leaks in many places, replacement is usually the better use of money. Ask for photos and moisture results before deciding." },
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
  readTime: "7 min read", primaryKeyword: "repair or rebuild parapet",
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
  tableOfContents: toc([["repair", "When Repair Is Enough"], ["rebuild", "When to Rebuild"], ["signs", "Repair or Rebuild: Reading the Signs"], ["why-fail", "Why NYC Parapets Fail"], ["building-types", "Brownstones, Rowhouses and Walk-Ups"], ["waiting", "Is It Safe to Wait?"], ["rules", "NYC Parapet Rules"], ["process", "What a Rebuild Involves"], ["questions", "Questions to Ask Your Contractor"]]),
  contentSections: [
    { id: "repair", title: "When Repair Is Enough", paragraphs: [`If the wall is plumb and solid, repointing open joints, replacing loose bricks, resetting or replacing copings and renewing the roof-side flashing usually solves the problem. See ${a("/services/masonry-work/brick-grinding-pointing", "brick pointing")}.`] },
    { id: "rebuild", title: "When to Rebuild", paragraphs: ["Leaning or bowing walls, cracks running through the wall, bricks that move by hand, and rusted steel or failed ties inside the wall usually mean the parapet should be taken down and rebuilt, sometimes with new anchors or reinforcement designed by an engineer."] },
    { id: "signs", title: "How Do You Tell If a Parapet Needs Repair or Rebuild?", paragraphs: [
      "The quickest way to sort a parapet repair or rebuild decision is to separate surface problems from movement problems. Surface problems, such as worn joints and a few damaged bricks, sit in a wall that is still standing straight. Movement problems mean the wall itself has shifted. Here is what common conditions usually point to:",
    ], table: { headers: ["What you see", "Usually means", "Typical direction"], rows: [
      ["Open or sandy mortar joints, wall still plumb", "Weathered pointing", "Repoint"],
      ["Loose, rocking or cracked coping stones", "Failed setting bed or anchors; water entering from the top", "Reset or replace copings with flashing underneath"],
      ["White efflorescence on the roof side", "Water moving through the wall", "Find the entry: copings, joints or flashing"],
      ["Spalled or crumbling face brick in spots", "Freeze-thaw damage to saturated brick", "Replace individual bricks, then repoint"],
      ["Horizontal crack along a mortar line with a lean", "Wall rotating; ties or anchors failed", "Engineer review; rebuild likely"],
      ["Bulge or bow in the face", "Brick layers (wythes) separating", "Rebuild in most cases"],
      ["Rust stains or cracked brick around steel", "Embedded steel corroding and expanding", "Open up, treat or replace steel, rebuild locally"],
    ] } },
    { id: "why-fail", title: "Why NYC Parapets Fail: Water, Freeze-Thaw and Two Exposed Faces", paragraphs: [
      "A parapet is the most exposed masonry on a building. Rain hits it from both sides and from the top, and it gets no heat from the building in winter. Water that soaks in through open joints or a cracked coping freezes, expands and pushes brick and mortar apart. Over many winters that cycle loosens the top courses first, which is why damage usually starts at the coping and works downward.",
      "Roofing work causes parapet trouble too. When a roof is replaced with thicker insulation, the base flashing can end up too low on the wall, or it gets sealed into mortar joints that later open. On older buildings, hard Portland cement mortar from past repairs can be stiffer than the original brick, so the brick cracks or spalls instead of the joint. A mason should match the mortar to the brick, often a softer type N or type O mix, or a lime mortar for older work.",
    ] },
    { id: "building-types", title: "Parapet Repair on Brownstones, Rowhouses and Pre-War Walk-Ups", paragraphs: [
      "Rowhouse and brownstone parapets in neighborhoods such as Park Slope, Bed-Stuy and Harlem are often low walls shared with or butted against the house next door, so repairs may need coordination across a property line. If flashing runs onto the neighbor's roof, talk to them before work starts.",
      "Pre-war walk-ups in the Bronx and Upper Manhattan tend to have taller street parapets, sometimes with decorative brick or terra cotta, and those walls sit directly over the sidewalk. Movement there is a public safety question, not just a leak. If the building is in a landmarked historic district, Landmarks Preservation Commission approval may be needed for visible changes, including the coping material.",
    ] },
    { id: "waiting", title: "Is It Safe to Wait on Parapet Repair?", paragraphs: [
      "Repair on a parapet that is still sound is a small job, but waiting changes the job. Open joints let water into the wall, saturated brick spalls in the next freeze, and loose copings slide and can fall. A parapet that only needed pointing can turn into a partial rebuild after a few winters.",
      `If you find bricks on the roof, mortar chips on the sidewalk, or a coping that moves underfoot, get it inspected promptly. If it faces the street, ask whether the sidewalk below needs protection right away. A DOB inspector who sees an unsafe parapet can issue a violation. See ${a("/blog/parapet-wall-repair-nyc-guide", "the parapet wall repair guide")}.`,
    ] },
    { id: "rules", title: "NYC Parapet Rules", paragraphs: [`NYC requires owners of many buildings with parapets facing a street or public way to have them observed periodically and repaired when unsafe. Taller buildings are also covered by FISP. See ${a("/blog/local-law-11-nyc-fisp-guide", "Local Law 11")}. Check the current DOB rule for your building.`] },
    { id: "process", title: "What a Rebuild Involves", paragraphs: ["Sidewalk protection where needed, careful demolition, new masonry with proper flashing and through-wall drainage, new copings, and reconnecting the roof flashing. Some rebuilds need a DOB permit."] },
    { id: "questions", title: "What to Ask Your Contractor After a Parapet Inspection", paragraphs: [
      "Whether the recommendation is repointing or a full rebuild, these questions tell you if the contractor actually looked at the wall:",
    ], listItems: [
      "Is the wall plumb, and how was that checked?",
      "Are there cracks running through the full thickness of the wall?",
      "What condition are the copings in, and will new ones get flashing or a membrane underneath?",
      "What mortar type will be used, and why does it suit this brick?",
      "Will the roof-side base flashing be replaced and properly terminated?",
      "Is a sidewalk shed or other overhead protection needed during the work?",
      "Does the scope need a DOB permit or an engineer's drawings?",
      "If rebuilding, will the new wall include through-wall flashing and weep holes?",
    ] },
  ],
  faqs: [
    { question: "Can a leaning parapet be braced?", answer: "Temporary bracing can make it safe until a rebuild; it is not a permanent fix." },
    { question: "Does parapet work need a permit?", answer: "Pointing usually does not; rebuilds and sidewalk protection often do." },
    { question: "How tall should a parapet be?", answer: "Code sets minimum heights for some roofs; an architect or engineer can confirm for yours." },
    { question: "How long does parapet repointing last?", answer: "It depends on the mortar, the exposure and whether water still gets in from the top. Pointing under a sound, flashed coping lasts far longer than pointing under cracked copings, because the joints are not soaked from above. Fix the copings and flashing at the same time as the pointing for the longest-lasting result." },
    { question: "What is a parapet observation in NYC?", answer: "It is a periodic visual check of parapets facing a street or public way, required by DOB rules for many buildings. The observation records the parapet's condition, and unsafe conditions must be repaired and the public protected. Check the current DOB rule for which buildings are covered, who may do the observation, and how records are kept." },
    { question: "Can I replace stone copings with metal coping?", answer: "Often, yes. Metal coping caps are lighter and shed water well when the joints are lapped and sealed properly. On landmarked buildings or highly visible street parapets, appearance matters and approval may be needed. Either way, the top of the wall needs a membrane or flashing under the coping." },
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
  readTime: "7 min read", primaryKeyword: "city sidewalk repair vs private contractor",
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
  tableOfContents: toc([["how-it-works", "How the City Process Works"], ["city-repair", "If You Let the City Fix It"], ["private", "Hiring Your Own Contractor"], ["private-steps", "How a Private Repair Works, Step by Step"], ["defects", "What Defects DOT Flags"], ["compare", "Side-by-Side"], ["who-hires", "Which Owners Usually Hire Their Own"], ["winter", "Sidewalk Repair in Winter"], ["choosing", "How to Choose"]]),
  contentSections: [
    { id: "how-it-works", title: "How the City Process Works", paragraphs: [`A DOT sidewalk violation carries no fine, but it is filed with the County Clerk and gives the owner 75 days to repair. If the owner does not, the City may do the work and bill the owner, and a bill left unpaid for 90 days can become a lien on the property. See ${a("/blog/nyc-sidewalk-violation-guide", "the NYC sidewalk violation guide")}. Check DOT's current process.`] },
    { id: "city-repair", title: "What Happens If You Let the City Fix Your Sidewalk?", paragraphs: [
      "If the repair window passes, the sidewalk can be placed into the City's repair program. DOT or its contractor replaces the flags it decides are defective and bills the owner afterward. You do not choose the crew, the day or the extent of the work, and you have limited say over timing. Owners who depend on parking, deliveries, a stoop or a basement entrance often find that lack of control is the bigger issue, not the price.",
      "Some owners prefer the City route because it is one less thing to manage. That can be reasonable if you are not selling, the defects are minor and you will pay the bill promptly. Watch the mail, though: an unpaid City sidewalk bill can become a lien on the property.",
    ] },
    { id: "private", title: "Hiring Your Own Contractor", paragraphs: ["A private contractor works under a DOT permit, and you choose when the work happens, what is replaced, and who does it. You get a written price before work starts."] },
    { id: "private-steps", title: "How Does Private Sidewalk Violation Repair Work in NYC?", paragraphs: [
      "Hiring a private contractor for a sidewalk violation usually follows the sequence below. DOT's current procedure controls the details, so confirm each step with the contractor before signing.",
    ], listItems: [
      "Pull the violation and inspection record so you know which flags and defects were cited",
      "Get a written estimate listing the flags, curb sections and any driveway apron to be replaced",
      "The contractor obtains a DOT sidewalk permit before breaking concrete",
      "Old concrete comes out, the base is compacted, and forms are set to the correct line and pitch",
      "New concrete is placed, finished and scored to match the flag pattern, then cured and protected",
      "The contractor provides the paperwork you need to request dismissal of the violation from DOT",
    ] },
    { id: "defects", title: "What Sidewalk Defects Does DOT Flag?", paragraphs: [
      "DOT inspectors look for trip hazards and failed concrete: flags raised or sunk relative to the next flag, wide cracks, broken or missing pieces, sections that have settled over voids, and poor patchwork. Hardware such as cellar doors, vault covers and curb cuts that sit out of level can be cited too.",
      "The violation usually identifies the specific defects, and that is what you should ask a contractor to price. Replacing the whole frontage is your choice, not a requirement, unless the cited flags cover it. On corner lots, the frontage can run along two streets, so check both sides on the notice before you collect estimates.",
    ] },
    { id: "compare", title: "Side-by-Side", paragraphs: [], table: { headers: ["", "City repair", "Your contractor"], rows: [["Timing", "City schedule", "Your schedule"], ["Price known upfront", "No", "Yes, written estimate"], ["Scope", "City decides", "You agree the scope"], ["Paperwork", "Bill sent to owner", "Permit and documentation from contractor"], ["If unpaid", "Bill can become a lien", "Handled under your contract terms"], ["Matching existing work", "City standard finish", "You can discuss finish, scoring and curb details"]] } },
    { id: "who-hires", title: "Which NYC Owners Usually Hire Their Own Sidewalk Contractor?", paragraphs: [
      "Owners preparing to sell or refinance usually hire their own contractor, because an open sidewalk violation appears in title searches and the buyer's attorney will ask about it. Landlords of walk-ups and mixed-use buildings often do the same so the work can be scheduled around tenants and storefront hours.",
      `On tree-lined blocks in Queens, Brooklyn and Staten Island, street-tree roots are a frequent cause of lifted flags. If a City tree is involved, sort out the tree question before you replace concrete, because it can change what work is allowed and who pays. See ${a("/blog/sidewalk-repair-bronx-who-pays", "who pays for sidewalk repair")}.`,
      "Attached homes in places like Ridgewood, Bay Ridge and Throgs Neck often share one continuous sidewalk with the neighbors. When several houses on a block get notices around the same time, it can make sense to use one contractor for the run, so the new flags meet at even heights and the joints line up at property lines. Each owner still needs the work on their own frontage documented for their own violation.",
    ] },
    { id: "winter", title: "Can a Sidewalk Be Replaced in Winter?", paragraphs: [
      "Concrete has to be protected from freezing while it cures. Pouring in cold weather is possible with insulated blankets, heated enclosures and an adjusted mix, but many contractors avoid pouring when temperatures are near freezing. If your deadline falls in winter, talk to your contractor early and ask DOT what options exist; do not just let the date pass.",
      "Road salt also attacks young concrete. A sidewalk poured late in the season should be kept free of deicers for its first winter; use sand for traction instead.",
    ] },
    { id: "choosing", title: "How to Choose", paragraphs: [`If you are selling, refinancing or want the work done on your terms, hiring your own contractor is usually better. If root damage from a City tree is involved, read ${a("/blog/tree-root-sidewalk-damage-nyc", "tree roots and sidewalks")} first.`] },
  ],
  faqs: [
    { question: "Is the City repair cheaper?", answer: "Not necessarily; compare a written contractor estimate with what DOT says it will bill." },
    { question: "Does a private repair clear the violation?", answer: "Work done correctly under permit can be used to dismiss it; follow DOT's process." },
    { question: "Who is responsible for sidewalk repair in NYC?", answer: "In most cases, the owner of the adjacent property. NYC law places the duty to maintain the sidewalk in front of a property on its owner, and owners can face liability for injuries caused by defects. Some owner-occupied one- to three-family homes are treated differently for injury liability, so check current law and your insurance." },
    { question: "How long do I have to fix a DOT sidewalk violation?", answer: "The notice generally gives 75 days from filing to make the repair. After that, the City may schedule the work itself and bill you. Read your notice for the exact dates and check DOT's current process, since procedures can change. Start collecting estimates early, especially if the deadline falls in cold weather." },
    { question: "Do I need a permit to repair my own sidewalk in NYC?", answer: "Yes. Sidewalk repair and replacement generally require a DOT sidewalk permit, and DOT sets insurance and other requirements for whoever holds it. Most owners hire a contractor who pulls the permit as part of the job. Work done without a permit may not count toward dismissing the violation." },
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
  readTime: "7 min read", primaryKeyword: "what is a dob violation in nyc",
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
  tableOfContents: toc([["dob", "What a DOB Violation Is"], ["oath", "What an OATH (ECB) Summons Is"], ["compare", "Side-by-Side"], ["classes", "What the Violation Classes Mean"], ["hearing", "What Happens at an OATH Hearing"], ["records", "Reading Violations on the DOB Record"], ["ignoring", "What Happens If You Ignore One"], ["closing", "How Each Gets Closed"], ["checklist", "Checklist: Closing a Violation"]]),
  contentSections: [
    { id: "dob", title: "What a DOB Violation Is", paragraphs: ["DOB issues violations when an inspector finds a condition that does not comply with code or zoning. It is recorded against the property and stays open until the condition is corrected and DOB accepts the correction."] },
    { id: "oath", title: "What an OATH (ECB) Summons Is", paragraphs: ["Many DOB enforcement actions are issued as summonses heard by OATH, the Office of Administrative Trials and Hearings, which absorbed the Environmental Control Board. These carry a hearing date and potential civil penalties, and often a cure date."] },
    { id: "compare", title: "Side-by-Side", paragraphs: [], table: { headers: ["", "DOB violation", "OATH (ECB) summons"], rows: [["Hearing", "No", "Yes, at OATH"], ["Penalty", "Usually none on its own", "Civil penalty possible"], ["Closed by", "Correction accepted by DOB", "Correction certified plus penalty resolved"], ["Shows on record as", "DOB violation number", "ECB violation number, with hearing and penalty status"], ["Main risk if ignored", "Stays open on title and lender searches", "Default penalty, possible judgment, still open on record"]] } },
    { id: "classes", title: "What Do the Classes on an ECB Violation Mean?", paragraphs: [
      "DOB summonses heard at OATH are graded by seriousness: Class 1 is immediately hazardous, Class 2 is major and Class 3 is lesser. The class affects the penalty range and how quickly the condition has to be fixed. Class 1 conditions, such as an unsafe facade or work without a required permit that creates a hazard, generally need immediate correction.",
      "Some violations are curable, meaning that if you correct the condition and certify it by the cure date printed on the summons, you may avoid the hearing and the penalty. Not every violation offers that option. Read the summons for the class, the cited condition, the hearing date and whether a cure date is listed, then plan the work around the earliest date.",
    ] },
    { id: "hearing", title: "What Happens at an OATH Hearing for a DOB Summons?", paragraphs: [
      "The case is heard by an OATH hearing officer, and many hearings can be handled online, by phone or by mail rather than in person. The respondent, usually the owner or their representative, can admit the violation, contest it, or show that the condition has been corrected.",
      "Missing the hearing without having cured the violation can lead to a default decision with a higher penalty than you would likely have faced by showing up. Bring dated photos, invoices, permits and a written statement of the work from the contractor. Owners who want to contest a summons often use an expediter or attorney who handles OATH matters.",
    ] },
    { id: "records", title: "How to Read DOB and ECB Violations on the Property Record", paragraphs: [
      "Search the property by address or BIN in DOB's online systems. DOB violations and ECB violations are listed separately, each with its own number, issue date and status. An ECB violation carries two statuses that matter: whether the condition has been certified corrected and whether the penalty is paid or still due. One can be resolved while the other is still open.",
      "After any correction or payment, check the record again rather than assuming it updated. Title companies and buyers' attorneys read the same screens, so what shows there is what counts at a closing.",
    ] },
    { id: "ignoring", title: "What Happens If You Ignore a DOB or ECB Violation?", paragraphs: [
      `Open violations do not expire. They show up in title searches and lender reviews and can hold up a sale or refinance. Unpaid OATH penalties can be docketed as judgments against the owner, and outstanding violations or penalties can delay some DOB filings and sign-offs. Meanwhile the underlying condition, whether a cracked facade, unpermitted work or an unsafe parapet, keeps getting worse. See ${a("/blog/selling-with-open-violations-nyc", "selling with open violations")}.`,
      "Problems also tend to multiply. A facade or parapet condition left alone can draw a new summons on a later inspection, and failing to certify correction of an earlier violation can bring its own penalty. Fixing the condition once, under a permit where needed and with documentation kept from day one, costs less than answering the same problem at several hearings.",
    ] },
    { id: "closing", title: "How Each Gets Closed", paragraphs: [`Both require fixing the condition and documenting it. ${a("/blog/certificate-of-correction-dob-now", "Paid the fine but it is still open?")} explains why. For the steps, see ${a("/blog/how-to-remove-a-dob-violation", "how to remove a DOB violation")}, and to find what is open, ${a("/blog/nyc-violation-lookup", "how to look up violations")}.`] },
    { id: "checklist", title: "Checklist: How to Close a DOB or OATH Violation", paragraphs: [
      "Whether it is a plain DOB violation or an OATH summons, the path to a clean record follows the same order:",
    ], listItems: [
      "Look up every open DOB and ECB violation on the property and write down the numbers",
      "Read each summons for the class, the cited condition, the hearing date and any cure date",
      "Have a licensed contractor correct the condition, under a permit if the work needs one",
      "Keep dated before-and-after photos, invoices and any permit sign-offs",
      "File the certificate of correction through DOB NOW: Safety with the supporting documents",
      "Respond to the OATH hearing, or confirm the cure was accepted before the hearing date",
      "Pay or resolve any penalty that was imposed",
      "Re-check the property record until both the violation and the penalty show as resolved",
    ] },
  ],
  faqs: [
    { question: "Does an ECB violation stay on the property?", answer: "It stays open until the condition is certified corrected and any penalty is resolved." },
    { question: "Can I skip the OATH hearing?", answer: "Certifying correction by the cure date can avoid the hearing for curable violations. Check the summons." },
    { question: "What is the difference between a DOB violation and an ECB violation?", answer: "A DOB violation is a notice recorded against the property that a condition does not comply; it has no hearing or fine on its own. An ECB violation, now heard at OATH, is a summons with a hearing and a possible civil penalty. Both stay open until the condition is corrected and the correction is accepted." },
    { question: "How long does it take to clear a DOB violation?", answer: "It depends on the repair and on DOB's review. Some conditions can be fixed quickly, but the certificate of correction still has to be filed and accepted, and work that needs a permit must be signed off first. Start early if a sale, refinance or hearing date is coming up." },
    { question: "Can a contractor remove an ECB violation for me?", answer: "A contractor can correct the condition and supply the photos and documents needed for the certificate of correction. Representing you at the OATH hearing is a separate job, usually handled by the owner, an expediter or an attorney. Ask who will file the paperwork and who will handle the hearing before you hire anyone." },
  ],
  relatedServices: [
    { title: "ECB / OATH Violations", href: "/services/violations/ecb-oath-violations", badge: "Compliance" },
    { title: "DOB Violation Removal", href: "/services/concrete-services/dob-violation-removal", badge: "Compliance" },
    { title: "Violations Hub", href: "/services/violations", badge: "Hub" },
  ],
};
