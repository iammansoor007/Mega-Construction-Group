import { BlogPost } from "../blogsData";
import { blogAuthor, a, CAL_DATE, CAL_DATE_FMT } from "./_shared";

const BROWNSTONE = "/brownstone-restoration";
const POINTING = "/services/masonry-work/brick-grinding-pointing";
const STUCCO = "/services/stucco/stucco-repair";
const WATERPROOF = "/services/masonry-work/waterproofing";

const base = {
  publishDate: CAL_DATE,
  editDate: CAL_DATE,
  formattedDate: CAL_DATE_FMT,
  formattedEditDate: CAL_DATE_FMT,
  author: blogAuthor,
  category: "Masonry & Brick Restoration",
  categorySlug: "masonry-work",
};

// Week 34
export const stuccoVsEifsPost: BlogPost = {
  ...base,
  category: "Stucco & EIFS",
  categorySlug: "stucco",
  slug: "stucco-vs-eifs",
  title: "Stucco vs EIFS (Dryvit): Differences for NYC Homes",
  seoTitle: "Stucco vs EIFS (Dryvit): Differences for NYC Homes",
  metaDescription: "Traditional stucco vs EIFS (Dryvit): how each is built, how to tell which you have, how they fail and how they are repaired on NYC homes.",
  readTime: "7 min read",
  primaryKeyword: "stucco vs eifs",
  supportingKeywords: ["stucco vs dryvit", "eifs repair nyc", "how to tell stucco from eifs", "synthetic stucco", "stucco repair nyc"],
  featuredImage: "/assets/stock/blog-stucco-vs-eifs.jpg",
  imageAlt: "Close-up of an EIFS wall section beside traditional cement stucco on an NYC home",
  excerpt: "They look alike from the sidewalk, but traditional stucco and EIFS are built differently, fail differently and are repaired differently. Here is how to tell them apart.",
  keyTakeaways: [
    { label: "Traditional Stucco", text: "Cement-based, applied in coats over lath or masonry; hard and dense." },
    { label: "EIFS", text: "Foam insulation board with a thin synthetic finish; sounds hollow and feels softer." },
    { label: "Both Fail From Water", text: "Most serious damage in both systems starts at windows, flashing and parapet caps." },
    { label: "Repairs Differ", text: "Identify the system before any repair; mixing methods causes failures." },
  ],
  ctaBox: { badge: "Stucco & EIFS", title: "Not Sure Which You Have?", description: "We inspect the wall, identify the system and trace any water source before pricing the repair.", buttonText: "Request a Stucco Inspection", buttonHref: STUCCO },
  tableOfContents: [
    { id: "what-stucco-is", title: "1. What Traditional Stucco Is" },
    { id: "what-eifs-is", title: "2. What EIFS (Dryvit) Is" },
    { id: "tell-apart", title: "3. How to Tell Which You Have" },
    { id: "how-they-fail", title: "4. How Each One Fails" },
    { id: "repairs", title: "5. How Each One Is Repaired" },
    { id: "comparison", title: "6. Side-by-Side Comparison" },
    { id: "faqs", title: "7. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "what-stucco-is", title: "What Traditional Stucco Is", paragraphs: [
      "Traditional stucco is a cement-based plaster applied in coats, usually a scratch coat, a brown coat and a finish coat, over metal lath or directly onto masonry. It cures hard and dense and has been used on NYC rowhouses and detached homes for generations.",
    ] },
    { id: "what-eifs-is", title: "What EIFS (Dryvit) Is", paragraphs: [
      "EIFS, the Exterior Insulation and Finish System, is foam insulation board fastened or glued to the wall, covered with a reinforced base coat and a thin synthetic finish. Dryvit is a well-known brand, so many people call any EIFS \"Dryvit\". Its advantage is insulation on the outside of the wall.",
    ] },
    { id: "tell-apart", title: "How to Tell Which You Have", paragraphs: [
      "Tap the wall. Traditional stucco sounds solid; EIFS sounds hollow.",
      "Press firmly. EIFS can give slightly; stucco does not.",
      "Look at a damaged edge or penetration. Foam behind the finish means EIFS.",
    ], callout: { type: "tip", title: "Check before any repair", text: "A contractor should confirm the system before quoting. Repairing EIFS with cement stucco methods, or the reverse, usually fails." } },
    { id: "how-they-fail", title: "How Each One Fails", paragraphs: [
      "Traditional stucco cracks with building movement, and water that gets behind it rusts the lath and freezes, so sections bulge and let go.",
      "EIFS is vulnerable at joints, windows and penetrations. Water that gets behind the foam can be trapped against the wall and cause hidden rot or damage before anything shows on the surface.",
    ] },
    { id: "repairs", title: "How Each One Is Repaired", paragraphs: [
      `Stucco: cut out the failed area, repair the lath and flashing, rebuild in coats and match the finish. See our ${a(STUCCO, "stucco repair service")}.`,
      `EIFS: cut out damaged board and finish, fix the water entry point, replace board, mesh and base coat, and refinish. See ${a("/services/stucco/eifs-systems", "EIFS systems")}.`,
    ] },
    { id: "comparison", title: "Side-by-Side Comparison", paragraphs: [], table: { headers: ["", "Traditional stucco", "EIFS"], rows: [
      ["Build-up", "Cement coats over lath or masonry", "Foam board, mesh, base and synthetic finish"],
      ["Feel and sound", "Hard, solid", "Slight give, hollow"],
      ["Insulation", "Little", "Continuous exterior insulation"],
      ["Impact resistance", "High", "Lower; can dent"],
      ["Main failure", "Cracking and water behind the coat", "Water trapped behind the foam at joints and openings"],
    ] } },
  ],
  faqs: [
    { question: "Is Dryvit the same as stucco?", answer: "No. Dryvit is a brand of EIFS, which uses foam board and a synthetic finish. Traditional stucco is cement-based." },
    { question: "Which is better for an NYC home?", answer: "Stucco is tougher and simpler; EIFS insulates better. The right choice depends on the building and how well water is managed at openings." },
    { question: "Can EIFS be repaired, or does it have to be replaced?", answer: "Localized EIFS damage can be repaired once the water source is fixed. Widespread hidden damage may need larger sections replaced." },
  ],
  relatedServices: [
    { title: "Stucco Repair", href: STUCCO, badge: "Service" },
    { title: "EIFS Systems", href: "/services/stucco/eifs-systems", badge: "Service" },
    { title: "Stucco Services", href: "/services/stucco", badge: "Hub" },
  ],
};

// Week 35
export const whyBrownstoneCrumblesPost: BlogPost = {
  ...base,
  slug: "why-brownstone-crumbles",
  title: "Why Is My Brownstone Crumbling? Causes and Fixes",
  seoTitle: "Why Is My Brownstone Crumbling? Causes and Fixes",
  metaDescription: "Why brownstone flakes, spalls and crumbles on NYC facades and stoops, what makes it worse, and when it needs patching or full refacing.",
  readTime: "7 min read",
  primaryKeyword: "why is my brownstone crumbling",
  supportingKeywords: ["brownstone spalling", "brownstone flaking", "brownstone repair brooklyn", "brownstone restoration nyc", "brownstone stoop crumbling"],
  featuredImage: "/assets/stairs-background-brick-wall-streets-old-city-idea-screensaver-article-about-travel-comfortable-urban-environment-free-space.jpg",
  imageAlt: "Weathered brownstone facade with flaking stone on a Brooklyn rowhouse",
  excerpt: "Brownstone is a soft sandstone. Water, freeze-thaw cycles and old cement patches make it flake and crumble. Here is what is happening and how it is fixed.",
  keyTakeaways: [
    { label: "Soft Stone", text: "Brownstone is a soft sandstone that absorbs water." },
    { label: "Freeze-Thaw", text: "Water inside the stone freezes and pushes the surface off in layers." },
    { label: "Bad Old Repairs", text: "Hard cement patches, paint and sealers often trap moisture and speed up damage." },
    { label: "Act Early", text: "Loose stone can fall; small repairs now avoid full refacing later." },
  ],
  ctaBox: { badge: "Brownstone Restoration", title: "Is Your Brownstone Flaking?", description: "We sound the facade, map the loose areas and tell you whether patching or refacing makes sense.", buttonText: "Request a Facade Visit", buttonHref: BROWNSTONE },
  tableOfContents: [
    { id: "what-brownstone-is", title: "1. What Brownstone Is" },
    { id: "water-freeze", title: "2. Water and Freeze-Thaw" },
    { id: "bedding", title: "3. How the Stone Was Set" },
    { id: "bad-repairs", title: "4. Repairs That Make It Worse" },
    { id: "warning-signs", title: "5. Warning Signs" },
    { id: "fixes", title: "6. How It Is Fixed" },
    { id: "faqs", title: "7. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "what-brownstone-is", title: "What Brownstone Is", paragraphs: [
      "Brownstone is a sedimentary sandstone, quarried mostly in the 1800s and used across Brooklyn and Manhattan rowhouses. It is soft and easy to carve, which is why it carries so much detail, but it absorbs water readily.",
    ] },
    { id: "water-freeze", title: "Water and Freeze-Thaw", paragraphs: [
      "Rain soaks into the stone. In winter that water freezes and expands, pushing the outer layer away from the stone behind it. Over many winters the face flakes, blisters and falls off in sheets.",
    ] },
    { id: "bedding", title: "How the Stone Was Set", paragraphs: [
      "Sandstone forms in layers. Much brownstone was cut and set with those layers standing upright, parallel to the facade, which makes it easy for whole layers to peel off once water gets between them.",
    ] },
    { id: "bad-repairs", title: "Repairs That Make It Worse", paragraphs: [
      "Hard cement patches, non-breathable paints and some sealers stop the stone from drying. Moisture gets trapped behind them and the stone decays faster around and under the repair.",
    ], callout: { type: "warning", title: "Falling stone is a safety issue", text: "Loose pieces over a stoop or sidewalk can fall. If you see pieces on the ground, have the facade checked promptly." } },
    { id: "warning-signs", title: "Warning Signs", paragraphs: [
      "Flaking or sheets of stone peeling away.", "Hollow sound when the stone is tapped.", "Lost carved detail on lintels, sills and cornices.", "Cracked or patched areas that look a different color.", "Crumbling stoop treads and cheek walls.",
    ] },
    { id: "fixes", title: "How It Is Fixed", paragraphs: [
      `Isolated damage can be patched. When loose areas join up across the facade, full refacing is usually the better choice. Our guide to ${a("/blog/brownstone-patch-vs-reface", "brownstone patch vs full reface")} explains how to decide, and our ${a(BROWNSTONE, "brownstone restoration")} page covers the work. In historic districts the Landmarks Preservation Commission must approve exterior work first.`,
    ] },
  ],
  faqs: [
    { question: "Why is my brownstone peeling in layers?", answer: "Water gets between the stone's natural layers, freezes and pushes the outer layer off." },
    { question: "Should I seal my brownstone?", answer: "Be careful. Some sealers trap moisture and accelerate damage. Get advice from a restoration contractor first." },
    { question: "Can crumbling brownstone be saved?", answer: "Usually. Damaged stone is cut back and rebuilt with a tinted restoration mortar tooled to match the original." },
  ],
  relatedServices: [
    { title: "Brownstone Restoration", href: BROWNSTONE, badge: "Service" },
    { title: "Facade Restoration", href: "/services/masonry-work/facade-restoration", badge: "Service" },
    { title: "Stoop Repair", href: "/services/masonry-work/steps-repair-construction", badge: "Service" },
  ],
};

// Week 36
export const brownstonePatchVsRefacePost: BlogPost = {
  ...base,
  slug: "brownstone-patch-vs-reface",
  title: "Brownstone Patch vs Full Reface: Which Do You Need?",
  seoTitle: "Brownstone Patch vs Full Reface: Which Do You Need?",
  metaDescription: "When brownstone can be patched, when it needs full refacing, how a contractor decides, and what each job involves on an NYC facade.",
  readTime: "6 min read",
  primaryKeyword: "brownstone patch vs full reface",
  supportingKeywords: ["brownstone refacing", "brownstone resurfacing", "brownstone patching", "brownstone facade repair"],
  featuredImage: "/assets/stock/blog-brownstone-patch-vs-reface.jpg",
  imageAlt: "Mason refacing a brownstone facade on an NYC rowhouse",
  excerpt: "Patching fixes isolated damage. Refacing rebuilds the whole face when failure is widespread. Here is how the choice is made.",
  keyTakeaways: [
    { label: "Sounding", text: "Tapping the facade finds where the surface has come loose." },
    { label: "Patch", text: "Right for small, separate damaged areas on sound stone." },
    { label: "Reface", text: "Right when loose areas join up or old patches and paint trap water." },
    { label: "Sample First", text: "A color sample on the wall should be approved before the finish coat." },
  ],
  ctaBox: { badge: "Brownstone Restoration", title: "Patch or Reface?", description: "We sound your facade and show you on a marked-up photo where the stone has failed.", buttonText: "Request a Facade Visit", buttonHref: BROWNSTONE },
  tableOfContents: [
    { id: "sounding", title: "1. How the Facade Is Assessed" },
    { id: "patching", title: "2. When Patching Works" },
    { id: "refacing", title: "3. When Refacing Is the Better Choice" },
    { id: "process", title: "4. What Refacing Involves" },
    { id: "landmarks", title: "5. Landmark Districts" },
    { id: "faqs", title: "6. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "sounding", title: "How the Facade Is Assessed", paragraphs: [
      "The facade is sounded by tapping it, to find where the surface has come loose from the stone behind. Loose areas sound hollow. Mapping them shows whether the damage is isolated or widespread.",
    ] },
    { id: "patching", title: "When Patching Works", paragraphs: [
      "Small, separate areas on otherwise sound stone can be cut back and patched with a tinted restoration mortar. Patching costs less and keeps more original stone, but patches can show as the facade weathers.",
    ] },
    { id: "refacing", title: "When Refacing Is the Better Choice", paragraphs: [
      "When the loose areas join up, or old cement patches and paint are trapping water across the facade, patching only moves the problem along. Refacing treats the whole face at once and gives a uniform finish.",
    ] },
    { id: "process", title: "What Refacing Involves", paragraphs: [
      "1. Cut the failed stone back to sound material.",
      "2. Build it up again in coats, with anchoring where needed.",
      "3. Apply a tinted finish coat and tool it to restore the original lines and details.",
      "4. Approve a color sample on the wall before the finish coat goes on.",
      "Work cannot be done in freezing conditions, so timing depends on the weather.",
    ] },
    { id: "landmarks", title: "Landmark Districts", paragraphs: [
      `Many brownstone blocks are in historic districts, where the Landmarks Preservation Commission must approve exterior work before it starts. See ${a(BROWNSTONE, "brownstone restoration")} and ${a("/blog/why-brownstone-crumbles", "why brownstone crumbles")}.`,
    ] },
  ],
  faqs: [
    { question: "Will a brownstone patch match?", answer: "A tinted patch can match closely, but it may weather differently from the stone around it." },
    { question: "How long does refacing last?", answer: "It depends on the work and on water management, especially at the cornice, sills and parapet. Ask your contractor what they stand behind." },
  ],
  relatedServices: [
    { title: "Brownstone Restoration", href: BROWNSTONE, badge: "Service" },
    { title: "Facade Restoration", href: "/services/masonry-work/facade-restoration", badge: "Service" },
  ],
};

// Week 37
export const whenToRepointBrickPost: BlogPost = {
  ...base,
  slug: "when-to-repoint-brick",
  title: "Signs Your Brick Needs Pointing (and When to Do It)",
  seoTitle: "Signs Your Brick Needs Pointing (and When to Do It)",
  metaDescription: "Eight signs your brick needs pointing, how to check the mortar yourself, and the best time of year to repoint in NYC.",
  readTime: "6 min read",
  primaryKeyword: "signs brick needs pointing",
  supportingKeywords: ["when to repoint brick", "brick pointing nyc", "mortar crumbling", "best time to repoint", "tuckpointing signs"],
  featuredImage: "/assets/stock/blog-when-to-repoint-brick.jpg",
  imageAlt: "Eroded mortar joints on an NYC brick wall that need repointing",
  excerpt: "Mortar is meant to wear out before the brick does. Here is how to tell when yours has, and when in the year to fix it.",
  keyTakeaways: [
    { label: "Key Test", text: "If you can scrape mortar out with a key, it needs pointing." },
    { label: "Recessed Joints", text: "Joints worn well back from the brick face let water in." },
    { label: "Season", text: "Mortar should not be placed in freezing conditions; spring through fall is typical." },
    { label: "Match the Mortar", text: "Older NYC brick needs a soft, lime-rich mortar, not a hard modern mix." },
  ],
  ctaBox: { badge: "Brick Pointing", title: "Mortar Looking Tired?", description: "We inspect walls, parapets and chimneys and send photos with a written scope.", buttonText: "Get a Pointing Estimate", buttonHref: POINTING },
  tableOfContents: [
    { id: "why-mortar-fails", title: "1. Why Mortar Wears Out" },
    { id: "signs", title: "2. Eight Signs You Need Pointing" },
    { id: "self-check", title: "3. How to Check It Yourself" },
    { id: "when", title: "4. Best Time of Year" },
    { id: "what-happens-if-wait", title: "5. What Happens If You Wait" },
    { id: "faqs", title: "6. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "why-mortar-fails", title: "Why Mortar Wears Out", paragraphs: [
      "Mortar is designed to be softer than brick, so it takes the wear from weather and movement instead of the brick. Over decades it erodes, cracks and falls out, and water starts getting into the wall.",
    ] },
    { id: "signs", title: "Eight Signs You Need Pointing", paragraphs: [
      "1. Mortar you can scrape out with a key.", "2. Joints worn back from the brick face.", "3. Open gaps or cracks between bricks.", "4. Loose bricks, especially at parapets and chimneys.", "5. White salt stains (efflorescence).", "6. Damp patches inside after rain.", "7. Stair-step cracks through the joints.", "8. Mortar dust or sand at the base of the wall.",
    ] },
    { id: "self-check", title: "How to Check It Yourself", paragraphs: [
      "From the ground, look at the joints with binoculars for gaps and shadows. Where you can reach safely, scratch a joint with a key. Sound mortar resists; failed mortar crumbles to sand. Never climb onto roofs or parapets yourself.",
    ] },
    { id: "when", title: "Best Time of Year", paragraphs: [
      "Mortar should not be placed in freezing conditions, so most pointing in NYC is scheduled from spring through fall. Book early: masonry contractors' calendars fill up in spring.",
    ] },
    { id: "what-happens-if-wait", title: "What Happens If You Wait", paragraphs: [
      `Water in the wall leads to spalled brick, rusted lintels, leaning parapets and interior damage, which turns a pointing job into a rebuild. See ${a("/blog/brick-pointing-cost-nyc", "brick pointing cost in NYC")} and our ${a(POINTING, "brick pointing service")}.`,
    ] },
  ],
  faqs: [
    { question: "How often does brick need repointing?", answer: "Well-done pointing lasts many years; exposed walls, parapets and chimneys wear first." },
    { question: "Can I repoint in winter?", answer: "Not in freezing conditions. Most pointing is scheduled spring through fall." },
    { question: "Is tuckpointing the same as repointing?", answer: "In everyday use, yes. Strictly, tuckpointing is a decorative finish." },
  ],
  relatedServices: [
    { title: "Brick Pointing", href: POINTING, badge: "Service" },
    { title: "Brick Replacement", href: "/services/masonry-work/brick-replacement", badge: "Service" },
    { title: "Parapet Wall Repair", href: "/services/masonry-work/parapet-wall", badge: "Service" },
  ],
};

// Week 47
export const whyIsMyWallLeakingPost: BlogPost = {
  ...base,
  category: "Waterproofing",
  slug: "why-is-my-wall-leaking",
  title: "Why Is My Wall Leaking? Finding the Source in NYC",
  seoTitle: "Why Is My Wall Leaking? Finding the Source in NYC",
  metaDescription: "Water coming through a wall in an NYC building? The common sources, from mortar and windows to parapets and roofs, and how a leak is traced.",
  readTime: "7 min read",
  primaryKeyword: "why is my wall leaking",
  supportingKeywords: ["water coming through brick wall", "wall leak when it rains", "exterior wall waterproofing nyc", "leak detection nyc", "masonry leak"],
  featuredImage: "/assets/stock/blog-why-is-my-wall-leaking.jpg",
  imageAlt: "Water stain on an interior wall below a window in an NYC apartment",
  excerpt: "Water rarely comes in where the stain appears. Here are the most common sources of wall leaks in NYC buildings and how to find the real one.",
  keyTakeaways: [
    { label: "Stain ≠ Source", text: "Water travels inside walls; the stain is often far from the entry point." },
    { label: "Usual Suspects", text: "Mortar joints, window perimeters, lintels, parapets, roof flashing and copings." },
    { label: "Timing Helps", text: "Leaks only during wind-driven rain point to the facade; constant damp may be plumbing." },
    { label: "Fix the Source", text: "Painting over a stain or sealing the inside does not stop the water." },
  ],
  ctaBox: { badge: "Waterproofing", title: "Water Coming Through a Wall?", description: "We trace the water from outside in and fix the entry point, not just the stain.", buttonText: "Request a Leak Inspection", buttonHref: WATERPROOF },
  tableOfContents: [
    { id: "stain-vs-source", title: "1. Why the Stain Is Not the Source" },
    { id: "common-sources", title: "2. Common Sources in NYC Buildings" },
    { id: "clues", title: "3. Clues From When It Leaks" },
    { id: "how-traced", title: "4. How a Leak Is Traced" },
    { id: "fixes", title: "5. Typical Fixes" },
    { id: "faqs", title: "6. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "stain-vs-source", title: "Why the Stain Is Not the Source", paragraphs: [
      "Water that gets into a masonry wall travels down and sideways through joints and cavities before it shows up inside. A stain under a window may come from the parapet two floors up.",
    ] },
    { id: "common-sources", title: "Common Sources in NYC Buildings", paragraphs: [
      `Failed mortar joints: see ${a("/blog/when-to-repoint-brick", "signs your brick needs pointing")}.`,
      "Window perimeters: dried-out caulking and failed sill joints.",
      "Rusted steel lintels: cracks above windows let water in.",
      `Parapets and copings: cracked caps and open joints at the roofline. See ${a("/blog/parapet-wall-repair-nyc-guide", "parapet wall repair")}.`,
      `Roof flashing: where the roof meets the wall. See ${a("/blog/flat-roof-repair-nyc-guide", "flat roof repair")}.`,
      "Cracked stucco or brownstone that lets water behind the surface.",
    ] },
    { id: "clues", title: "Clues From When It Leaks", paragraphs: [], table: { headers: ["When it leaks", "Likely source"], rows: [
      ["Only in wind-driven rain", "Facade: mortar, windows, lintels"],
      ["Any heavy rain, top floor", "Roof, flashing, parapet"],
      ["Days after rain", "Water stored in masonry, slow path"],
      ["All the time, no link to rain", "Plumbing or condensation"],
    ] } },
    { id: "how-traced", title: "How a Leak Is Traced", paragraphs: [
      "A contractor inspects the exterior above and around the stain, checks roof and parapet details, and may use moisture meters, controlled water testing on one area at a time, or opening a small section to see inside.",
    ] },
    { id: "fixes", title: "Typical Fixes", paragraphs: [
      `Repointing, recaulking windows, replacing lintels, rebuilding copings, new flashing, and in some cases a breathable water repellent. See our ${a(WATERPROOF, "waterproofing service")} and ${a("/services/masonry-work/window-caulking", "window caulking")}.`,
    ] },
  ],
  faqs: [
    { question: "Why does my wall only leak when it rains hard?", answer: "Wind-driven rain pushes water through weak mortar, windows and lintels on the exposed side of the building." },
    { question: "Can I seal the wall from inside?", answer: "Interior sealing hides the symptom. The water needs to be stopped where it enters." },
    { question: "Is a wall leak an emergency?", answer: "Active leaks near electrical fixtures, or with bulging plaster or loose masonry outside, should be checked right away." },
  ],
  relatedServices: [
    { title: "Waterproofing", href: WATERPROOF, badge: "Service" },
    { title: "Brick Pointing", href: POINTING, badge: "Service" },
    { title: "Lintel Replacement", href: "/services/masonry-work/lintel-replacement", badge: "Service" },
  ],
};
