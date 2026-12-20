/**
 * Batch 1 page copy from "NYC contractor page copy batch 1.md" (SEO strategy, Nov 2026).
 *
 * Rules applied when transferring the drafts:
 * - [Brand] / [PHONE] come from src/config/business.ts at render time.
 * - [PRICE RANGE], [PROJECT], [REVIEW], [X DAYS] blocks are omitted until the owner supplies real figures.
 * - [CONFIRM] claims about how the company works are rewritten as neutral statements of how the work is done.
 * - Regulatory statements were read from NYC agency pages on 28 Nov 2026. Re-check them before each edit
 *   (see `checkBeforePublishing` on each entry).
 * - Links point only to pages that exist today.
 */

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
  blocks: CopyBlock[];
  faqs: { question: string; answer: string }[];
  related: { text: string; href: string }[];
  checkBeforePublishing: string[];
}

const SIDEWALK = "/services/concrete-services/sidewalk-violation-removal";
const DOB = "/services/concrete-services/dob-violation-removal";
const STUCCO = "/services/stucco/stucco-repair";
const POINTING = "/services/masonry-work/brick-grinding-pointing";
const PATIOS = "/services/masonry-work/patios";
const BROWNSTONE = "/brownstone-restoration";
const GUIDE_SIDEWALK = "/blog/nyc-sidewalk-violation-guide";
const GUIDE_DOB = "/blog/how-to-remove-a-dob-violation";

export const pageCopy: Record<string, PageCopy> = {
  // 1. Sidewalk violation removal
  [SIDEWALK]: {
    path: SIDEWALK,
    seoTitle: "Sidewalk Violation Removal NYC | DOT Permits Handled",
    metaDescription:
      "Got a DOT sidewalk violation? We replace the flagged sidewalk under a DOT permit so the re-inspection can clear it. All five boroughs.",
    h1: "Sidewalk Violation Removal in NYC",
    primaryKeyword: "sidewalk violation removal nyc",
    intro:
      "A DOT sidewalk violation means a City inspector found defects on the sidewalk next to your property, and the repair is yours to make. We replace the marked sections to DOT specifications under a DOT permit so the violation can be cleared on re-inspection. The price moves with how many flags are marked, tree roots and curb work.",
    blocks: [
      {
        h2: "What a sidewalk violation is, and what happens if you wait",
        paragraphs: [
          "In New York City the sidewalk in front of a building is the property owner's job to keep in repair, even though the public walks on it. When a DOT inspector finds broken, uneven or sunken flags, the owner gets a Notice of Violation with an inspection report showing what has to be fixed.",
          "The notice carries no fine. What it starts is a clock. If the repair is not made within 75 days, the City can send its own contractor and bill you, and a bill left unpaid for 90 days becomes a lien on the property. The violation is also filed with the County Clerk, so it stays on the property's record until it is cleared.",
        ],
      },
      {
        h2: "How a violation gets cleared",
        steps: [
          { label: "Read the notice.", text: "Send a photo of the notice and the inspection sheet. We tell you which flags are marked and what the repair involves." },
          { label: "Written estimate.", text: "Priced per flag or per square foot, with curb, tree-root and vault work listed separately." },
          { label: "DOT permit.", text: "The sidewalk permit is taken out before any concrete is broken." },
          { label: "Break out and pour.", text: "The marked flags are removed, the base is prepared and new concrete is poured to DOT specifications." },
          { label: "Dismissal inspection.", text: "Once the concrete has cured, a re-inspection is requested through 311. When DOT confirms the repair, the violation is dismissed." },
        ],
      },
      {
        h2: "NYC sidewalk repair permit",
        paragraphs: ["Sidewalk repair needs a DOT permit. The fee is $70 per 300 linear feet of sidewalk."],
      },
      {
        h2: "Tree roots, vaults and cellar doors",
        paragraphs: [
          "If roots from a City street tree lifted your sidewalk, check before you pay for anything. The City does not issue violations for City-tree damage at one- to three-family homes, and NYC Parks runs a Trees & Sidewalks program that repairs root damage, worst locations first.",
          "Sidewalk vaults and cellar doors are structural, so they are inspected before the job is priced.",
        ],
      },
      {
        h2: "City repair or private contractor?",
        paragraphs: [
          "You can leave the repair to the City and pay its bill. You give up control over when the work happens and what it costs, and DOT's expedited repair program is currently paused. Hiring your own contractor means a written price and a date.",
        ],
        links: [{ text: "Read our NYC sidewalk violation guide", href: GUIDE_SIDEWALK }],
      },
      {
        h2: "What moves the price",
        paragraphs: [
          "The price depends on the number of flags, thicker concrete at driveways, curb replacement, tree-root work and whether a vault sits under the walk. Every estimate is written and itemized.",
        ],
      },
      {
        h2: "Areas served",
        paragraphs: ["Brooklyn, Queens, the Bronx, Manhattan and Staten Island."],
        links: [
          { text: "Brooklyn", href: "/locations/brooklyn" },
          { text: "Queens", href: "/locations/queens" },
          { text: "The Bronx", href: "/locations/bronx" },
          { text: "Manhattan", href: "/locations/manhattan" },
          { text: "Staten Island", href: "/locations/staten-island" },
        ],
      },
    ],
    faqs: [
      { question: "Is there a fine for a sidewalk violation in NYC?", answer: "No. The notice itself carries no fine. The cost comes if nothing is done: the City can make the repair and bill you." },
      { question: "How long do I have to fix a sidewalk violation?", answer: "The City can step in if the repair is not made within 75 days of the notice. Leave time for the estimate, the permit and the pour." },
      { question: "How do I get the violation dismissed?", answer: "The sidewalk is repaired under a DOT permit, a re-inspection is requested through 311, and DOT confirms the repair." },
      { question: "Do you repair sidewalks that have no violation?", answer: "Yes. See our sidewalk repair service." },
    ],
    related: [
      { text: "Sidewalk repair", href: "/services/concrete-services/sidewalk-repair" },
      { text: "Sidewalk replacement", href: "/services/concrete-services/sidewalk-replacement" },
      { text: "DOB violation removal", href: DOB },
      { text: "NYC sidewalk violation guide", href: GUIDE_SIDEWALK },
    ],
    checkBeforePublishing: [
      "Owner responsibility, no fine, 75 days, lien after 90 days, County Clerk filing, expedited program paused, City-tree rule, $70 permit fee: NYC DOT sidewalk page and NYC311 KA-01506.",
      "Pending Int. 195 of 2026 (penalties up to $5,000): if enacted, rewrite the fine FAQ.",
    ],
  },

  // 2. Stucco repair
  [STUCCO]: {
    path: STUCCO,
    seoTitle: "Stucco Repair NYC | Texture and Color Matched",
    metaDescription:
      "Stucco repair in NYC: we find the water source, rebuild the failed stucco in layers and match your texture and color. Written estimate.",
    h1: "Stucco Repair in NYC",
    primaryKeyword: "stucco repair nyc",
    intro:
      "Cracked, bulging or stained stucco is usually a water problem before it is a looks problem. We find where the water is getting in, cut out the failed stucco, rebuild it in layers and match the texture and color of the wall around it. Area, height and access move the price most.",
    blocks: [
      {
        h2: "What stucco repair includes",
        list: [
          { label: "Crack repair:", text: "opening, filling and refinishing cracks so they do not return." },
          { label: "Stucco patching:", text: "cutting out loose or hollow areas and rebuilding them to the surrounding surface." },
          { label: "Section rebuilds:", text: "removing damaged stucco down to the lath or masonry where water has been behind it." },
          { label: "Refinishing:", text: "a new finish coat across a whole wall when patches alone would show." },
        ],
      },
      {
        h2: "Signs you need it",
        paragraphs: ["Cracks wider than a hairline, or cracks that keep coming back. A hollow sound when you tap the wall. Bulges. Dark staining under windows or below the parapet. Pieces on the ground."],
      },
      {
        h2: "Why stucco cracks and stains on NYC rowhouses",
        paragraphs: [
          "Buildings move a little, and stucco does not stretch. But most serious damage starts with water: failed flashing, open joints at window sills, cracked parapet caps. Water gets behind the stucco, rusts the lath and freezes in winter, and the stucco lets go from behind. That is why we look for the source first. A patch over a leak fails again.",
        ],
      },
      {
        h2: "Traditional stucco vs EIFS (Dryvit)",
        paragraphs: [
          "Traditional stucco is cement-based and applied in coats over lath or masonry. EIFS, often called by the brand name Dryvit, is foam insulation board with a thin synthetic finish. They fail in different ways and are repaired in different ways, so the first thing we check is which one you have.",
        ],
        links: [{ text: "EIFS systems", href: "/services/stucco/eifs-systems" }],
      },
      {
        h2: "Color and texture matching",
        paragraphs: [
          "We make a sample panel on your wall before the full repair, so you approve the texture and color in daylight. New stucco next to old never matches perfectly on day one. Where a patch would show, we tell you before we start and price a full-wall finish coat as an option.",
        ],
      },
      {
        h2: "Our process, step by step",
        steps: [
          { text: "Inspect the wall and trace the water source." },
          { text: "Written scope and price, including access and any permits." },
          { text: "Protect windows, the sidewalk and neighboring property." },
          { text: "Remove failed stucco and repair the lath, flashing or masonry behind it." },
          { text: "Rebuild in coats, with curing time between them." },
          { text: "Finish coat matched to the approved sample, then cleanup." },
        ],
      },
      {
        h2: "What moves the price",
        paragraphs: ["The price depends on the area, the height and access (ladder, scaffold or sidewalk shed), how deep the damage goes and whether the source of the water also needs repair."],
      },
    ],
    faqs: [
      { question: "Why is my stucco cracking?", answer: "Hairline cracks come from normal movement and curing. Wider or recurring cracks, bulges and stains usually mean water is getting behind the stucco." },
      { question: "Can you match my existing color and texture?", answer: "We match with a sample panel you approve first. On older walls a full finish coat gives the cleanest result." },
      { question: "Do I need approval for stucco work in a historic district?", answer: "Yes. Exterior work in a historic district needs Landmarks Preservation Commission approval first." },
    ],
    related: [
      { text: "Stucco services", href: "/services/stucco" },
      { text: "Color matching", href: "/services/stucco/color-matching" },
      { text: "Waterproofing", href: "/services/masonry-work/waterproofing" },
      { text: "Parapet wall repair", href: "/services/masonry-work/parapet-wall" },
    ],
    checkBeforePublishing: [
      "Add the company's standard answer on DOB permits for stucco repair as an FAQ.",
      "Landmarks approval: NYC LPC. Technical claims: lead mason to review.",
    ],
  },

  // 3. Brick pointing
  [POINTING]: {
    path: POINTING,
    seoTitle: "Brick Pointing NYC | Mortar Matched to Your Building",
    metaDescription:
      "Brick pointing in NYC with mortar matched to your building's age, color and joint style. Sample joint before the full job. Written estimate.",
    h1: "Brick Pointing in NYC",
    primaryKeyword: "brick pointing nyc",
    intro:
      "When the mortar between your bricks turns sandy, cracks or falls out, water gets into the wall. We grind out the failed mortar and pack in new mortar matched to your building's age, color and joint style. Height and access move the price more than anything else.",
    blocks: [
      {
        h2: "What brick pointing includes",
        paragraphs: ["Cutting out failed mortar to a sound depth, cleaning the joints, repointing, and tooling the joint to match the original. Loose or broken bricks are reset or replaced as part of the same job."],
      },
      {
        h2: "Signs you need it",
        paragraphs: ["Mortar you can scrape out with a key. Open gaps between bricks. Loose bricks at the parapet or chimney. White salt stains on the wall. Damp patches inside after rain."],
      },
      {
        h2: "Tuckpointing in NYC",
        paragraphs: ["In New York the trade calls this work \"pointing\". Tuckpointing is strictly a decorative technique that adds a thin contrasting line to the joint, but most people use the word for ordinary pointing. If you searched for tuckpointing, this is the service you need."],
      },
      {
        h2: "Repointing brick",
        paragraphs: ["Repointing is the same job under another name: old mortar out, new mortar in. What matters is the depth of the cut and the mortar that goes back."],
      },
      {
        h2: "Mortar matching for pre-war brick",
        paragraphs: [
          "Older NYC brick is softer than modern brick and was laid in soft, lime-rich mortar. Repointing it with a hard modern mix can crack the faces of the bricks, because the mortar no longer gives before the brick does. We assess the existing mortar and match its strength, color and joint profile, and we point a sample area for your approval before the full job.",
        ],
      },
      {
        h2: "Access, permits and Landmarks",
        paragraphs: [
          "Low walls are reached from ladders or pipe staging. Taller facades need scaffold and may need a sidewalk shed, which have their own permits. In a historic district the Landmarks Preservation Commission has to approve the work first.",
        ],
        links: [{ text: "Brownstone restoration", href: BROWNSTONE }],
      },
      {
        h2: "Our process, step by step",
        steps: [
          { text: "Inspect the walls, parapets and chimney, with photos." },
          { text: "Written scope and price, including access." },
          { text: "Sample joint for your approval." },
          { text: "Cut out failed mortar and clean the joints." },
          { text: "Repoint and tool the joints; reset or replace damaged brick." },
          { text: "Clean the wall and the site." },
        ],
      },
      {
        h2: "What moves the price",
        paragraphs: ["Height and access, how deep the joints must be cut, how many bricks need replacing and landmark matching."],
        links: [{ text: "Brick pointing cost in NYC", href: "/blog/brick-pointing-cost-nyc" }],
      },
    ],
    faqs: [
      { question: "Repointing vs tuckpointing: what is the difference?", answer: "In everyday use, none. Both mean replacing failed mortar. Strictly, tuckpointing is a decorative finish." },
      { question: "What time of year is best for repointing?", answer: "Mortar should not be placed in freezing conditions, so most pointing is scheduled from spring through fall." },
    ],
    related: [
      { text: "Masonry services", href: "/services/masonry-work" },
      { text: "Brick replacement", href: "/services/masonry-work/brick-replacement" },
      { text: "Facade restoration", href: "/services/masonry-work/facade-restoration" },
      { text: "Chimney repair", href: "/services/masonry-work/chimney-caps-rebuilds" },
    ],
    checkBeforePublishing: [
      "Permit and sidewalk shed requirements: architect/expediter, NYC DOB. Landmarks: NYC LPC.",
      "Add the lifespan and any workmanship warranty the company is willing to state.",
    ],
  },

  // 4. DOB violation removal
  [DOB]: {
    path: DOB,
    seoTitle: "DOB Violation Removal NYC | Repairs and Paperwork",
    metaDescription:
      "DOB violation on your building? We make the repair and document it so the record can be closed. Send us the violation number.",
    h1: "DOB Violation Removal in NYC",
    primaryKeyword: "dob violation removal nyc",
    intro:
      "A Department of Buildings violation stays on your building's record until the condition is corrected and the City has proof. We do the repair work and document it so the record can be closed. Send us the violation number and we will tell you what it needs.",
    blocks: [
      {
        h2: "What we do, and what an expediter, engineer or architect does",
        paragraphs: [
          "A violation is closed by fixing the physical condition and proving it. We are the contractor: we make the repair. Some violations also need drawings, a permit filed by a registered architect or engineer, or a filing representative. We tell you on day one which of these yours needs.",
        ],
      },
      {
        h2: "DOB violation or OATH summons? They close in different ways",
        list: [
          { label: "A DOB violation", text: "is cleared by correcting the condition and giving proof of the correction to the DOB unit that issued it." },
          { label: "An OATH summons", text: "(formerly an ECB violation) has a hearing date and a penalty. Paying the penalty does not close it. The correction also has to be certified to DOB with a Certificate of Correction, which is now filed through DOB NOW: Safety. The older paper forms are no longer accepted." },
        ],
        paragraphs: ["Many summonses carry a cure date. Correct the condition and certify it by that date and you avoid the hearing and the penalty. Use the date printed on your summons."],
      },
      {
        h2: "From notice to closed record",
        steps: [
          { label: "Look up the record", text: "and read what the violation requires." },
          { label: "Plan the correction,", text: "including any permit it needs." },
          { label: "Do the work", text: "and photograph it before, during and after." },
          { label: "Prove it:", text: "proof to the issuing unit, or a Certificate of Correction for a summons." },
          { label: "Confirm", text: "the record shows closed." },
        ],
        links: [{ text: "Step-by-step guide: how to remove a DOB violation", href: GUIDE_DOB }],
      },
      {
        h2: "Work without a permit violations",
        paragraphs: ["The fix is usually to legalize the work: file for the permit it should have had, open up what an inspector needs to see, correct anything not to code, then certify. DOB also charges a separate civil penalty for work without a permit."],
      },
      {
        h2: "Stop work order removal",
        paragraphs: ["A stop work order halts the job until the condition behind it is resolved and DOB lifts the order. Working against an order carries its own civil penalty: $6,000 for a first violation and $12,000 after that. We correct the cited conditions so the order can be lifted."],
      },
      {
        h2: "Vacate order repairs",
        paragraphs: ["We make the repairs DOB requires before a vacate order can be lifted, working with your engineer where the conditions are structural."],
      },
      {
        h2: "Illegal conversion violations",
        paragraphs: ["These are cleared by returning the space to its legal layout or by legalizing it through an architect's filing. We do the construction either way."],
      },
      {
        h2: "What it costs",
        paragraphs: ["There are up to three separate costs: the repair, professional and filing fees, and any City penalty. We price the repair in writing and tell you which of the others apply."],
      },
    ],
    faqs: [
      { question: "I paid the fine. Why is the violation still open?", answer: "For an OATH summons, payment and correction are separate. The record stays open until a Certificate of Correction is accepted." },
      { question: "Do you also handle sidewalk violations?", answer: "Yes. See our sidewalk violation removal service." },
    ],
    related: [
      { text: "How to remove a DOB violation", href: GUIDE_DOB },
      { text: "Sidewalk violation removal", href: SIDEWALK },
      { text: "Local Law 11 / safety assessment", href: "/services/emergency-service/safety-assessment" },
      { text: "Building violations guide", href: "/blog/nyc-building-violations-dob-removal" },
    ],
    checkBeforePublishing: [
      "Two tracks; payment does not close a summons; Certificate of Correction via DOB NOW: Safety: NYC DOB pages.",
      "Stop work order penalties $6,000 / $12,000: NYC DOB SWO page. Who may file the Certificate of Correction: confirm with DOB and the company.",
    ],
  },

  // 5. Pavers and patios
  [PATIOS]: {
    path: PATIOS,
    seoTitle: "Paver Patio Installation NYC | Patios and Walkways",
    metaDescription:
      "Paver patios, walkways and driveways in NYC, built on a proper base with drainage planned for small yards. Written estimate.",
    h1: "Paver Patio Installation in NYC",
    primaryKeyword: "paver installation nyc",
    intro:
      "A paver patio lasts when what you cannot see is done right: the base, the slope and the edges. We design and install paver patios, walkways and driveways for NYC yards, including rowhouse backyards with no side access.",
    blocks: [
      {
        h2: "Paver services",
        list: [
          { label: "Paver patios", text: "in concrete pavers, brick or natural stone." },
          { label: "Bluestone patios,", text: "a classic choice for brownstone and rowhouse yards." },
          { label: "Walkway pavers", text: "for front paths and side yards." },
          { label: "Paver driveways", text: "built on a deeper base to carry vehicles." },
        ],
      },
      {
        h2: "Base, drainage and edges: what makes pavers last",
        paragraphs: ["Pavers sink and spread when the base is thin or the edges are loose. We excavate, compact a crushed-stone base in layers, set the pavers on a bedding layer, lock the edges with a restraint and sweep sand into the joints. The surface is sloped so water runs away from your house and does not end up in your neighbor's yard."],
      },
      {
        h2: "Small yards and rowhouse access",
        paragraphs: ["Many NYC yards can only be reached through the house or a narrow alley. We plan how materials come in and how soil goes out before we price the job, and protect floors and hallways on the route."],
      },
      {
        h2: "What moves the price",
        paragraphs: ["The area, the material, how much excavation and base the yard needs, drainage work and access."],
      },
    ],
    faqs: [
      { question: "Pavers or poured concrete?", answer: "Pavers cost more up front and can be lifted and relaid if something settles. Concrete costs less and cracks are harder to hide." },
      { question: "Do I need a permit for a patio in NYC?", answer: "It depends on the property and the scope. We check this for your property before work starts." },
    ],
    related: [
      { text: "Backyard concrete", href: "/services/concrete-services/backyard-concrete" },
      { text: "Driveway replacement", href: "/services/concrete-services/driveway-replacement" },
      { text: "Retaining walls", href: "/services/masonry-work/retaining-walls" },
      { text: "Steps and stoops", href: "/services/masonry-work/steps-repair-construction" },
    ],
    checkBeforePublishing: ["Permit answer: architect/expediter, NYC DOB. Installation method: crew lead to confirm."],
  },

  // 6. Brownstone restoration (new trade hub)
  [BROWNSTONE]: {
    path: BROWNSTONE,
    seoTitle: "Brownstone Restoration NYC | Historic Facades and Stoops",
    metaDescription:
      "Brownstone restoration in NYC: facade patching and full refacing, stoops, lintels, sills and cornices, matched to your block. Written estimate.",
    h1: "Brownstone Restoration in NYC",
    primaryKeyword: "brownstone restoration nyc",
    intro:
      "Brownstone is a soft sandstone. After a century of water and winters it flakes, cracks and loses its detail. We restore brownstone facades, stoops, lintels, sills and cornices, from small patches to full refacing, and match color and tooling to the houses around you.",
    blocks: [
      {
        h2: "Brownstone services",
        list: [
          { label: "Facade patching", text: "for isolated damage on otherwise sound stone." },
          { label: "Full refacing (resurfacing)", text: "when the face of the stone is failing across the facade." },
          { label: "Stoop repair and rebuilding:", text: "treads, risers, cheek walls and newel posts." },
          { label: "Lintels and sills", text: "above and below windows." },
          { label: "Limestone and brick", text: "on the same house." },
        ],
        links: [
          { text: "Stoop repair", href: "/services/masonry-work/steps-repair-construction" },
          { text: "Lintel replacement", href: "/services/masonry-work/lintel-replacement" },
          { text: "Facade restoration", href: "/services/masonry-work/facade-restoration" },
          { text: "Brick pointing", href: POINTING },
        ],
      },
      {
        h2: "Patch, resurface or full reface: how we decide",
        paragraphs: [
          "We sound the facade by tapping it, to find where the surface has come loose from the stone behind. Small, separate areas can be patched. When the loose areas join up, or old cement patches and paint are trapping water, patching only moves the problem along, and refacing is the better choice.",
          "Refacing means cutting the failed stone back to sound material, building it up again in coats, and tooling the final tinted coat to bring back the original lines and details. We show you a color sample on the wall before the finish coat goes on.",
        ],
      },
      {
        h2: "Landmark districts",
        paragraphs: [
          "Many brownstone blocks in Brooklyn and Manhattan sit in historic districts. There, the Landmarks Preservation Commission has to approve exterior work before it starts, and materials and finish are matched to what the Commission expects for your block.",
        ],
      },
      {
        h2: "What moves the price",
        paragraphs: ["The size of the facade, how much stone has failed, the amount of carved detail, scaffold and sidewalk shed needs, and Landmarks requirements."],
      },
      {
        h2: "Service areas",
        links: [
          { text: "Brooklyn", href: "/locations/brooklyn" },
          { text: "Manhattan", href: "/locations/manhattan" },
        ],
      },
    ],
    faqs: [
      { question: "Why is my brownstone crumbling?", answer: "Water soaks into the soft stone, freezes and pushes the surface off in layers. Old cement patches and sealers often make it worse by trapping moisture." },
      { question: "Can you match the original color?", answer: "Yes. We tint the finish coat and put a sample on your facade for approval first." },
      { question: "Can brownstone work be done in winter?", answer: "Not in freezing conditions, so schedules depend on the weather." },
    ],
    related: [
      { text: "Masonry services", href: "/services/masonry-work" },
      { text: "Facade restoration", href: "/services/masonry-work/facade-restoration" },
      { text: "Brick pointing", href: POINTING },
      { text: "Facade restoration guide", href: "/blog/facade-restoration-nyc-guide" },
    ],
    checkBeforePublishing: ["Landmarks approval: NYC LPC. Who prepares the LPC application: the company. Technical description: lead mason to review."],
  },

};

export const getPageCopy = (path: string): PageCopy | undefined => pageCopy[path];


