import { BlogPost } from "../blogsData";
import { blogAuthor, a, CAL_DATE, CAL_DATE_FMT } from "./_shared";

const BROWNSTONE = "/brownstone-restoration";
const POINTING = "/services/masonry-work/brick-grinding-pointing";
const STUCCO = "/services/stucco/stucco-repair";
const WATERPROOF = "/services/masonry-work/waterproofing";

/** Last content edit for the posts in this file. */
const EDIT_DATE = "2026-12-23";
const EDIT_DATE_FMT = "December 23, 2026";

const base = {
  publishDate: CAL_DATE,
  editDate: EDIT_DATE,
  formattedDate: CAL_DATE_FMT,
  formattedEditDate: EDIT_DATE_FMT,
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
  readTime: "9 min read",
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
    { id: "nyc-winters", title: "7. Stucco vs EIFS in NYC Freeze-Thaw Winters" },
    { id: "barrier-vs-drainage", title: "8. Barrier vs Drainage EIFS" },
    { id: "inspection-checklist", title: "9. What an Inspection Should Cover" },
    { id: "switching", title: "10. Can You Put Stucco Over EIFS?" },
    { id: "coatings", title: "11. Painting and Coating Each System" },
    { id: "faqs", title: "12. Frequently Asked Questions" },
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
    { id: "nyc-winters", title: "Is Stucco or EIFS Better in NYC Freeze-Thaw Winters?", paragraphs: [
      "In New York the stucco vs EIFS question mostly comes down to water: how each system handles a winter of freeze-thaw cycles, salt splash near the sidewalk and wind-driven rain on the exposed side of the house. Cement stucco absorbs some moisture and dries back out through its face, so a hairline crack is usually not a crisis. A crack that runs through to the lath is different. Water sitting against steel lath rusts it, rust expands, and the coat loses its grip and starts to bulge.",
      "EIFS sheds rain very well at its surface, but the foam and the thin reinforced base coat do not store and release moisture the way a thick cement coat does. Once water slips past a failed sealant joint at a window, an older EIFS wall gives it nowhere to go. On a detached house in Staten Island or a semi-attached home in Queens with many windows, the number of joints matters more than the square footage of wall.",
      "Ground level is where both systems take a beating in the city. Cladding that runs down into soil, mulch or a concrete patio wicks water and de-icing salt upward. Look for a clear gap above grade, with a weep screed at the bottom of stucco or a finished, back-wrapped edge at the bottom of EIFS.",
    ] },
    { id: "barrier-vs-drainage", title: "Barrier EIFS vs Drainage EIFS: Which One Is on Your House?", paragraphs: [
      "Not all EIFS is built the same way. Many older installations are barrier systems: the foam was glued straight to the sheathing, and the only defense against water was the outer finish and the sealant joints. Drainage EIFS adds a water-resistive barrier behind the foam and a path for water to escape at the bottom, often through grooved adhesive or a drainage mat and a starter track with weep openings.",
      "You usually cannot tell which type you have from the sidewalk. Clues include the age of the installation, a starter track along the bottom edge, and any paperwork from the original job. A contractor can confirm it with a small probe cut that is patched afterward. The answer changes the repair plan: a barrier wall with wet sheathing behind it is a much bigger job than a drainage wall with one leaking window joint.",
      "Three-coat cement stucco over wood framing depends on the same idea, a layer of building paper or housewrap behind the lath and a weep screed at the base. Over solid brick or block, as on the rear walls of many rowhouses, stucco is bonded directly to the masonry, and the masonry absorbs whatever water gets through a crack.",
    ] },
    { id: "inspection-checklist", title: "What Should a Stucco or EIFS Inspection Include?", paragraphs: [
      "Before accepting a price to repair either system, ask what the inspection covered. A useful one includes each item below, with photos.",
    ], listItems: [
      "Identify the system with a tap test and a probe at a penetration, and state stucco, barrier EIFS or drainage EIFS in writing.",
      "Check every window and door perimeter for cracked, open or missing sealant joints and for head flashing over the openings.",
      "Look at the base of the wall for a weep screed or finished EIFS edge and for clearance above soil, pavers or a lower roof.",
      "Inspect parapet caps, coping and roof-to-wall flashing, where water often enters well above the stained area.",
      "Map cracks, bulges, soft spots and stains, and note which elevations face the prevailing weather.",
      "Take moisture readings or make probe cuts where staining or softness suggests a wet substrate.",
      "List light fixtures, hose bibs, vents, railings and cable entries that pass through the cladding, since each one is a joint that can leak.",
    ] },
    { id: "switching", title: "Can You Put Stucco Over EIFS, or Replace EIFS With Stucco?", paragraphs: [
      "Applying cement stucco directly over EIFS does not work. The foam cannot carry the weight, and the two materials expand and contract differently, so the new coat cracks and lets go. To move from EIFS to traditional stucco, the EIFS is stripped to the sheathing or masonry, wet or soft sheathing is replaced, a water-resistive barrier and lath go on, and the stucco is built up in coats. Our " + a("/services/stucco/stucco-removal-replacement", "stucco removal and replacement") + " page describes that work.",
      "Going the other direction, adding EIFS over old cement stucco to gain exterior insulation, is possible only when the stucco is sound and well bonded. Loose or water-damaged stucco must come off first. Either way, the wall gets thicker or thinner at every window and door, so the openings need new flashing and sealant details rather than a wider bead of caulk.",
      "On a building in a landmarked district, changing the exterior cladding generally needs Landmarks Preservation Commission review, and larger recladding jobs may need a DOB permit. Settle who files what before the work is scheduled.",
    ] },
    { id: "coatings", title: "How Do You Paint Stucco vs EIFS?", paragraphs: [
      "Cement stucco takes a breathable masonry paint or an elastomeric coating. Elastomerics bridge hairline cracks, but on a wall that is already wet they can hold moisture in and blister. EIFS is normally recoated with primers and finishes compatible with the original system, not a general exterior house paint, because the wrong product can crack or soften the finish. Very dark colors on EIFS can overheat the foam in direct summer sun, so check the system's color limits before a dramatic change. See " + a("/services/stucco/stucco-painting", "stucco painting") + " and " + a("/services/stucco/color-matching", "stucco color matching") + " for finish work.",
    ] },
  ],
  faqs: [
    { question: "Is Dryvit the same as stucco?", answer: "No. Dryvit is a brand of EIFS, which uses foam board and a synthetic finish. Traditional stucco is cement-based." },
    { question: "Which is better for an NYC home?", answer: "Stucco is tougher and simpler; EIFS insulates better. The right choice depends on the building and how well water is managed at openings." },
    { question: "Can EIFS be repaired, or does it have to be replaced?", answer: "Localized EIFS damage can be repaired once the water source is fixed. Widespread hidden damage may need larger sections replaced." },
    { question: "How can I tell if my house has EIFS without damaging it?", answer: "Tap and press the wall first. EIFS sounds hollow and gives slightly under a thumb; cement stucco is hard and solid. Then look where a light fixture, vent or hose bib passes through, since a gap there often shows foam. If it is still unclear, a contractor can make a small probe cut and patch it." },
    { question: "Does EIFS cause mold or rot?", answer: "EIFS itself does not rot, but water that gets behind older barrier-type EIFS can stay trapped against wood sheathing and framing, which leads to rot and mold. The risk is highest at windows, doors, deck ledgers and roof-to-wall joints, so keeping sealant joints and flashing in good shape is the main defense." },
    { question: "Is stucco or EIFS cheaper to repair?", answer: "Neither is automatically cheaper. A small stucco patch on masonry is usually simple, and an EIFS patch is quick when the foam and sheathing behind it are dry. Costs climb on either system once wet substrate has to be opened and replaced, so hidden water damage drives the price more than the cladding type." },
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
  readTime: "8 min read",
  primaryKeyword: "why is my brownstone crumbling",
  supportingKeywords: ["brownstone spalling", "brownstone flaking", "brownstone repair brooklyn", "brownstone restoration nyc", "brownstone stoop crumbling"],
  featuredImage: "/assets/stairs-background-brick-wall-streets-old-city-idea-screensaver-article-about-travel-comfortable-urban-environment-free-space.jpg",
  imageAlt: "Weathered brownstone facade with flaking stone on a Brooklyn rowhouse",
  excerpt: "Brownstone is a soft sandstone. Water, freeze-thaw cycles and old cement patches make it flake and crumble. Here is what is happening and how it is fixed.",
  keyTakeaways: [
    { label: "Soft Stone", text: "Brownstone is a soft sandstone that absorbs water." },
    { label: "Freeze-Thaw", text: "Trapped water expands as it freezes and forces the outer face off, one layer at a time." },
    { label: "Bad Old Repairs", text: "Hard cement patches, paint and sealers often hold moisture in the stone, and decay speeds up around them." },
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
    { id: "symptoms", title: "7. Spalling vs Flaking vs Delamination" },
    { id: "stoops-sills", title: "8. Why Stoops and Sills Crumble First" },
    { id: "water-sources", title: "9. Where the Water Comes From" },
    { id: "safety", title: "10. Is Crumbling Brownstone Dangerous?" },
    { id: "owner-steps", title: "11. What Owners Can Do Now" },
    { id: "faqs", title: "12. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "what-brownstone-is", title: "What Brownstone Is", paragraphs: [
      "Brownstone is sandstone, a sedimentary rock, quarried mostly in the 1800s and used across Brooklyn and Manhattan rowhouses. It is soft and easy to carve, which is why it carries so much detail, but it absorbs water readily.",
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
      `Damage confined to a few spots can be patched. Once the loose patches connect across the front, a full reface is usually the sounder fix. ${a("/blog/brownstone-patch-vs-reface", "Our patch-or-reface guide")} walks through that decision, and the ${a(BROWNSTONE, "brownstone restoration")} page describes the work itself. On a landmarked block, LPC sign-off comes before any exterior work.`,
    ] },
    { id: "symptoms", title: "Brownstone Spalling vs Flaking vs Delamination: What Are You Looking At?", paragraphs: [
      "Owners use these words loosely, but each points to a slightly different problem, and the pattern tells a contractor a lot about why the brownstone is crumbling and how far it has gone.",
    ], table: { headers: ["What you see", "What it usually means", "Typical response"], rows: [
      ["Thin flakes or powder at the surface", "Salts and moisture breaking down the outer grains", "Find the water source; monitor or patch locally"],
      ["Sheets peeling off parallel to the face", "Delamination along the stone's bedding planes", "Sound the area; cut back and rebuild"],
      ["Chunks breaking off at edges and corners", "Spalling from freeze-thaw or rusting iron anchors", "Remove loose pieces; repair and check anchors"],
      ["Bulging or blistered surface", "Layer has separated and is still hanging on", "Treat as loose; remove before it falls"],
      ["Crumbling around an old patch", "Hard cement repair trapping water", "Remove the patch and repair with compatible mortar"],
    ] } },
    { id: "stoops-sills", title: "Why Do Brownstone Stoops and Window Sills Crumble First?", paragraphs: [
      "Flat and sloped surfaces take far more water than the vertical face. Rain sits on stoop treads, sills and lintel tops, and snow melts slowly on them for days. Then comes rock salt. Salt dissolved in meltwater soaks into the stone and recrystallizes as it dries, which breaks the surface apart from inside. That is why the treads and cheek walls of a Brooklyn stoop often look far worse than the upper facade.",
      "Iron is the other culprit. Railings, newel posts and old cramps set into the stone rust, and rust takes up more room than the original metal, which splits the stone around it. A crack radiating from a railing post is a sign the post needs to be reset with a non-rusting detail, not just patched over. Our " + a("/services/masonry-work/steps-repair-construction", "stoop and step repair") + " page covers that work.",
      "Use calcium magnesium acetate or sand on brownstone steps instead of rock salt where you can, and shovel before it is packed into ice.",
    ] },
    { id: "water-sources", title: "Where Does the Water Getting Into Brownstone Come From?", paragraphs: [
      "Crumbling stone is a symptom. The water feeding it usually comes from a few repeat locations on Park Slope, Bed-Stuy, Harlem and Upper West Side rowhouses alike:",
    ], listItems: [
      "A leaking cornice or gutter that spills water down the face instead of into the leader.",
      "Missing or failed drips under sills and lintels, so water runs back along the underside and into the wall.",
      "Open mortar joints between stones, especially at the parapet and the top floor.",
      "Downspouts that are broken, disconnected or emptying against the stoop or areaway wall.",
      "Cracked parapet copings letting water down into the wall core from above.",
    ] },
    { id: "safety", title: "Is Crumbling Brownstone Dangerous?", paragraphs: [
      "It can be. A flake the size of a coin is a maintenance problem; a slab of loose stone over a stoop or sidewalk is a hazard to people walking below. Owners are responsible for keeping their facade safe, and DOB can issue violations for unsafe exterior conditions regardless of building height.",
      "Most brownstones are under seven stories, so they are not part of the Facade Inspection and Safety Program that covers taller buildings under Local Law 11. That means no one is required to look at the facade on a schedule, and loose stone can go unnoticed for years. A close look every few years, and after any piece falls, is a sensible habit. If you find fallen stone, keep people away from the area below and have the loose material removed promptly.",
    ], callout: { type: "tip", title: "Look after a hard winter", text: "Freeze-thaw damage shows up in late winter and spring. Walk the sidewalk in front of the house after the thaw and look for fresh chips or sand on the stoop and in the areaway." } },
    { id: "owner-steps", title: "What Can You Do Now to Slow Brownstone Decay?", paragraphs: [
      "None of these replace a proper repair, but they slow the damage between now and when the work is done:",
    ], listItems: [
      "Clear gutters and check that leaders connect and discharge away from the stone.",
      "Re-caulk the joints where sills and window frames meet the stone.",
      "Stop using rock salt on the stoop.",
      "Do not paint or seal the stone without advice; both can trap moisture.",
      "Photograph the facade each spring so you can compare and see what has changed.",
      "Have loose pieces over the entrance or sidewalk taken down before they fall.",
    ] },
  ],
  faqs: [
    { question: "Why is my brownstone peeling in layers?", answer: "Water gets between the stone's natural layers, freezes and pushes the outer layer off." },
    { question: "Is it a good idea to seal brownstone?", answer: "Be careful. Some sealers trap moisture and accelerate damage. Get advice from a restoration contractor first." },
    { question: "Can crumbling brownstone be saved?", answer: "Usually. The damaged stone is cut back to a sound base, rebuilt in colored restoration mortar and tooled until it matches the original surface." },
    { question: "Does rock salt damage brownstone stoops?", answer: "Yes. Salt dissolves in meltwater, soaks into the soft sandstone and recrystallizes as it dries, which breaks the surface apart from within. Repeated winters of salting are a common reason stoop treads crumble faster than the facade. Sand or a less aggressive de-icer such as calcium magnesium acetate is gentler on the stone." },
    { question: "Is crumbling brownstone a structural problem?", answer: "Usually not. Most brownstone decay is surface deterioration of the stone facing, while the brick backup wall carries the load. It becomes more serious when large pieces are loose, when anchors have rusted, or when cracks run through lintels and sills. A contractor can sound the facade and tell you which situation you have." },
    { question: "Can damaged brownstone be replaced with new stone?", answer: "Sometimes. In a dutchman repair, the damaged section is cut out and a new piece of matching sandstone is fitted in its place, which suits carved elements or high-wear spots. Finding stone that matches in color and grain takes effort, so most facade repairs use tinted restoration mortar instead. In historic districts, LPC reviews the approach." },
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
  readTime: "7 min read",
  primaryKeyword: "brownstone patch vs full reface",
  supportingKeywords: ["brownstone refacing", "brownstone resurfacing", "brownstone patching", "brownstone facade repair"],
  featuredImage: "/assets/stock/blog-brownstone-patch-vs-reface.jpg",
  imageAlt: "Mason refacing a brownstone facade on an NYC rowhouse",
  excerpt: "Patching fixes isolated damage. Refacing rebuilds the whole face when failure is widespread. Here is how the choice is made.",
  keyTakeaways: [
    { label: "Sounding", text: "Tapping across the whole front shows which areas ring hollow and have separated." },
    { label: "Patch", text: "Right for small, separate damaged areas on sound stone." },
    { label: "Reface", text: "Right when the hollow areas link together, or old patches and paint hold water in the stone." },
    { label: "Sample First", text: "Approve a trial patch of color and texture, made on the facade itself, before the last coat." },
  ],
  ctaBox: { badge: "Brownstone Restoration", title: "Patch or Reface?", description: "We sound your facade and show you on a marked-up photo where the stone has failed.", buttonText: "Have Your Facade Sounded", buttonHref: BROWNSTONE },
  tableOfContents: [
    { id: "sounding", title: "1. How the Facade Is Assessed" },
    { id: "patching", title: "2. When Patching Works" },
    { id: "refacing", title: "3. When to Reface Instead" },
    { id: "process", title: "4. What Refacing Involves" },
    { id: "landmarks", title: "5. Historic Districts and LPC Approval" },
    { id: "comparison", title: "6. Patch vs Reface Compared" },
    { id: "tipping-point", title: "7. When Patching Stops Making Sense" },
    { id: "why-patches-fail", title: "8. Why Brownstone Patches Fail" },
    { id: "painted-brownstone", title: "9. Painted or Coated Brownstone" },
    { id: "contractor-questions", title: "10. Questions to Ask Before Refacing" },
    { id: "faqs", title: "11. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "sounding", title: "How the Facade Is Assessed", paragraphs: [
      "A mason taps across the face and listens for the hollow note that means the outer layer has separated from the stone underneath. Marking every hollow spot on a photo turns that into a map, and the map shows whether the damage sits in a few separate places or runs across the front.",
    ] },
    { id: "patching", title: "When Patching Works", paragraphs: [
      "If the damage is confined to small, separate spots and the stone around them is solid, each spot can be cut back and filled with restoration mortar colored to the stone. It is the cheaper option and saves more of the original stone, though the repairs may become visible as the front ages.",
    ] },
    { id: "refacing", title: "When Should You Reface Instead?", paragraphs: [
      "Once the hollow areas link up, or layers of old cement patching and paint are holding water in the face, spot repairs just shift the failure to the next weak area. Refacing deals with the entire front in one job and leaves one even finish.",
    ] },
    { id: "process", title: "What Refacing Involves", paragraphs: [
      "1. Remove the deteriorated face until solid stone is reached.",
      "2. Rebuild the surface in successive layers, adding anchors wherever the depth calls for them.",
      "3. Put on the tinted final coat and tool it so the original moldings, edges and texture come back.",
      "4. Before that final coat, the owner approves a color sample made on the facade itself.",
      "None of this can happen in freezing weather, so the temperature sets the schedule.",
    ] },
    { id: "landmarks", title: "Historic Districts and LPC Approval", paragraphs: [
      `Many of the city's brownstone rows sit inside historic districts, and there the Landmarks Preservation Commission has to sign off on exterior work before it begins. Our ${a(BROWNSTONE, "brownstone restoration page")} covers the full service, and ${a("/blog/why-brownstone-crumbles", "the guide to why brownstone decays")} explains the causes behind the damage.`,
    ] },
    { id: "comparison", title: "Brownstone Patch vs Full Reface: Side-by-Side", paragraphs: [
      "The brownstone patch vs full reface decision is easier to see laid out. Neither is better in general; each suits a different pattern of damage.",
    ], table: { headers: ["", "Patching", "Full refacing"], rows: [
      ["Best for", "Isolated loose spots on sound stone", "Loose areas linked across the facade"],
      ["Original stone kept", "Most of it", "Sound stone behind the new face"],
      ["Appearance", "Patches may show as they weather", "One uniform finish over the whole face"],
      ["Access", "Ladder, lift or limited scaffold", "Usually full scaffold, often a sidewalk shed"],
      ["Old patches and paint", "Left in place around the repair", "Removed as part of the job"],
      ["Season", "Above-freezing weather", "Above-freezing weather, longer window needed"],
      ["Landmarked block", "LPC review of materials and color", "LPC review of materials, color and details"],
    ] } },
    { id: "tipping-point", title: "How Much Damage Before Refacing Makes More Sense Than Patching?", paragraphs: [
      "There is no fixed share of the facade that triggers refacing. What a contractor looks for is the pattern on the sounding map. When hollow areas are scattered, with solid stone between them, patching works. When they run together across a floor, wrap around window surrounds, or cluster under the cornice, the face is failing as a layer, and patching one spot loosens the edge of the next.",
      "Other signs point the same way. Several generations of patches in different colors, a facade painted or coated to hide earlier repairs, or carved lintels and sills that have lost their profiles all suggest that patching has already been tried and has run its course. At that stage, repeated patch jobs every few years can end up costing more over time than doing the face once.",
      "Many owners split the difference: reface the worst elevation or the parlor-floor level and patch the rest. That is reasonable if the remaining stone sounds solid. Ask for the marked-up sounding photos so you can see where the line was drawn.",
    ] },
    { id: "why-patches-fail", title: "Why Do Brownstone Patches Fall Off?", paragraphs: [
      "Most failed patches share the same faults, and you can ask a contractor how they avoid each one:",
    ], listItems: [
      "Feathered edges: mortar spread thin at the edges cracks and lifts. The repair area should be cut back square to a consistent depth.",
      "Too hard a mix: a cement-rich patch is stronger and less permeable than the stone, so moisture leaves through the stone around it and that stone decays.",
      "No mechanical key: deeper repairs need anchors or pins so the patch does not depend on bond alone.",
      "Applied over loose stone: if the surrounding area was never sounded, the patch sits on material that is already letting go.",
      "Cold or hot weather: mortar placed near freezing, or in direct summer sun without curing, does not develop a good bond.",
    ] },
    { id: "painted-brownstone", title: "What If the Brownstone Has Been Painted?", paragraphs: [
      "Paint on brownstone is common on older rowhouses, often applied to hide mismatched patches. Many masonry paints slow the stone's drying, and moisture builds behind the film until both paint and stone surface peel together. Before choosing between patch and reface, a test area of paint removal shows the condition of the stone underneath. Sometimes it is better than expected; often the paint was hiding widespread failure.",
      "If the paint comes off and the stone is mostly sound, patching plus cleaning may be enough. If it reveals loose stone across the face, refacing is usually the cleaner path. Paint removal methods should be gentle enough not to scour the soft stone; ask what product and pressure will be used. Our " + a("/services/masonry-work/facade-cleaning", "facade cleaning") + " page covers cleaning methods.",
    ] },
    { id: "contractor-questions", title: "Questions to Ask a Contractor Before Brownstone Refacing", paragraphs: [
      "Use these questions to compare proposals on the same terms:",
    ], listItems: [
      "Will you sound the whole facade and give me a marked-up photo of the loose areas?",
      "What mortar will you use, and is it softer and more breathable than the stone?",
      "How deep will you cut back, and where will you install anchors?",
      "Who prepares and files the LPC application if the house is in a historic district?",
      "Who handles any scaffold or sidewalk shed permits?",
      "Will you make a color and texture sample on the wall for my approval before the finish coat?",
      "How will you restore carved details, cornice returns and window surrounds?",
      "What will you do about the sills, lintel tops and cornice so water stops feeding the new surface?",
    ] },
  ],
  faqs: [
    { question: "Will a brownstone patch match?", answer: "A tinted patch can match closely, but it may weather differently from the stone around it." },
    { question: "What decides how long a refaced front lasts?", answer: "It depends on the work and on water management, especially at the cornice, sills and parapet. Ask your contractor what they stand behind." },
    { question: "Is brownstone refacing done with real stone?", answer: "Usually not. The failed face is rebuilt in restoration mortar colored to match, then tooled to bring back the original lines and texture of the stone. New sandstone is sometimes set in as a dutchman for carved or heavily worn pieces, but replacing a whole face with new stone is rare because matching stone is hard to source." },
    { question: "Do I need a permit to reface a brownstone?", answer: "In a historic district you generally need Landmarks Preservation Commission approval before work starts. Scaffolding or a sidewalk shed over a public sidewalk generally needs DOB permits too. Outside landmarked areas, routine facade repair may not need a separate work permit, but check current DOB rules with your contractor for your specific scope." },
    { question: "Can brownstone be refaced in winter?", answer: "Only when temperatures stay above freezing. Restoration mortar needs above-freezing temperatures while it sets and cures, so most refacing in NYC runs from spring through fall. Late-season jobs can sometimes continue under heated enclosures, but that adds cost and complexity. Book early in the year if you want the work finished before winter." },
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
  readTime: "7 min read",
  primaryKeyword: "signs brick needs pointing",
  supportingKeywords: ["when to repoint brick", "brick pointing nyc", "mortar crumbling", "best time to repoint", "tuckpointing signs"],
  featuredImage: "/assets/stock/blog-when-to-repoint-brick.jpg",
  imageAlt: "Eroded mortar joints on an NYC brick wall that need repointing",
  excerpt: "Mortar is meant to wear out before the brick does. Here is how to tell when yours has, and when in the year to fix it.",
  keyTakeaways: [
    { label: "Key Test", text: "If you can scrape mortar out with a key, it needs pointing." },
    { label: "Recessed Joints", text: "Joints worn well back from the brick face let water in." },
    { label: "Season", text: "Fresh mortar must not freeze, so most jobs run between spring and fall." },
    { label: "Match the Mortar", text: "Older NYC brick needs a soft, lime-rich mortar, not a hard modern mix." },
  ],
  ctaBox: { badge: "Brick Pointing", title: "Mortar Looking Tired?", description: "We inspect walls, parapets and chimneys and send photos with a written scope.", buttonText: "Get a Pointing Estimate", buttonHref: POINTING },
  tableOfContents: [
    { id: "why-mortar-fails", title: "1. Why Mortar Wears Out" },
    { id: "signs", title: "2. Eight Signs You Need Pointing" },
    { id: "self-check", title: "3. How to Check It Yourself" },
    { id: "when", title: "4. Best Time of Year" },
    { id: "what-happens-if-wait", title: "5. What Happens If You Wait" },
    { id: "where-first", title: "6. Where Brick Fails First" },
    { id: "pointing-vs-replacement", title: "7. Repointing vs Tuckpointing vs Brick Replacement" },
    { id: "which-mortar", title: "8. Which Mortar for Old NYC Brick" },
    { id: "done-right", title: "9. How Repointing Should Be Done" },
    { id: "permits", title: "10. Permits and Landmarks" },
    { id: "faqs", title: "11. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "why-mortar-fails", title: "Why Mortar Wears Out", paragraphs: [
      "Mortar is designed to be softer than brick, so it takes the wear from weather and movement instead of the brick. Over decades it erodes, cracks and falls out, and water starts getting into the wall.",
    ] },
    { id: "signs", title: "Eight Signs You Need Pointing", paragraphs: [
      "1. Joints that crumble when scratched with a key.", "2. Joints worn back from the brick face.", "3. Open gaps or cracks between bricks.", "4. Loose bricks, especially at parapets and chimneys.", "5. White salt stains (efflorescence).", "6. Wet spots on interior walls after a storm.", "7. Stair-step cracks through the joints.", "8. Mortar dust or sand at the base of the wall.",
    ] },
    { id: "self-check", title: "How to Check It Yourself", paragraphs: [
      "From the ground, look at the joints with binoculars for gaps and shadows. Where you can reach safely, scratch a joint with a key. Sound mortar resists; failed mortar crumbles to sand. Never climb onto roofs or parapets yourself.",
    ] },
    { id: "when", title: "Best Time of Year", paragraphs: [
      "New mortar cannot be laid when it might freeze, which puts most NYC pointing between spring and fall. Book early, because masonry contractors' calendars fill up in spring.",
    ] },
    { id: "what-happens-if-wait", title: "What Happens If You Wait", paragraphs: [
      `Water in the wall leads to spalled brick, rusted lintels, leaning parapets and interior damage, which turns a pointing job into a rebuild. For prices, read ${a("/blog/brick-pointing-cost-nyc", "what brick pointing costs in NYC")}; for the work itself, see our ${a(POINTING, "brick pointing service")}.`,
    ] },
    { id: "where-first", title: "Where Do the Signs Your Brick Needs Pointing Show Up First?", paragraphs: [
      "Mortar does not wear evenly across a building. The signs brick needs pointing almost always appear first where the wall gets the most water and the least protection, so check these spots before judging the whole facade.",
      "Parapets and chimneys are exposed on both faces and at the top, so they wet through and freeze harder than any other masonry. Joints directly under copings and cornices take water that runs off the cap. Corners and the edges of window openings catch wind-driven rain. On rowhouses in Bed-Stuy, Crown Heights and the South Bronx, the rear wall often looks far worse than the front because it was built with cheaper common brick and has had less maintenance. Side walls exposed when a neighboring building was demolished were never meant to face the weather at all and frequently need attention first.",
      "On detached and semi-attached houses in Queens and Staten Island, look hardest at the chimney above the roofline and at brick steps and planters, where de-icing salt and standing water attack the joints.",
    ] },
    { id: "pointing-vs-replacement", title: "Do You Need Repointing, Tuckpointing or Brick Replacement?", paragraphs: [
      "People use these terms interchangeably. They are different jobs, and the right one depends on whether the problem is the mortar, the brick or both.",
    ], table: { headers: ["Job", "What it is", "When you need it"], rows: [
      ["Repointing", "Raking out failed mortar and refilling the joints", "Mortar is eroded or cracked; bricks are sound"],
      ["Tuckpointing", "Repointing plus a fine contrasting line for a crisp look", "Mostly a finish choice on visible facades"],
      ["Brick replacement", "Cutting out damaged bricks and setting new ones", "Bricks are spalled, cracked or loose"],
      ["Partial rebuild", "Taking down and relaying a section of wall", "Parapets or chimneys leaning or bulging"],
    ] } },
    { id: "which-mortar", title: "What Mortar Should Be Used to Repoint Old NYC Brick?", paragraphs: [
      "The new mortar should be weaker and more permeable than the brick. Most NYC buildings put up before the 1930s were built with mortar high in lime, using brick that is softer than what is made today. If they are repointed with a hard, cement-heavy mix, the joints become stronger than the units around them. Water then leaves the wall through the brick faces instead of the joints, and the brick edges spall.",
      "For older brick, contractors typically use a lime mortar or a soft mix such as Type O or a lime-rich Type N, matched to what was there originally. Type S and other high-strength mixes are meant for structural and below-grade work, not for repointing a 19th-century facade. Color matters too: sand and pigment should match the existing joints so the repair does not show as a grid of new lines. Our " + a("/services/masonry-work/lime-mortar-restoration", "lime mortar restoration") + " page explains when lime is the right choice.",
    ] },
    { id: "done-right", title: "How Should Brick Repointing Be Done?", paragraphs: [
      "A good pointing job is mostly preparation. These are the steps to look for, and to ask about when comparing quotes:",
    ], listItems: [
      "Rake out failed mortar to sound material; a common rule of thumb is to go two to two and a half times as deep as the joint is wide.",
      "Remove mortar without chipping brick edges or widening the joints, using hand tools or careful grinding.",
      "Brush and rinse out the joints so new mortar bonds to clean masonry, and dampen them before filling.",
      "Pack deep joints in layers, letting each one firm up before the next.",
      "Tool the joints when the mortar is thumbprint-hard, matching the original joint profile.",
      "Keep the work damp and shaded while it cures; protect it from rain, direct sun and freezing.",
    ] },
    { id: "permits", title: "Do You Need a Permit to Repoint Brick in NYC?", paragraphs: [
      "Routine repointing on a small building often does not need its own DOB work permit, but the access often does. Scaffolding and sidewalk sheds over a public sidewalk generally require DOB permits, and pointing done as part of Local Law 11 facade repairs on taller buildings is tied to that filing. Check current DOB rules for your scope before the job is booked.",
      "In a landmarked district, repointing generally needs Landmarks Preservation Commission approval, because mortar color, joint width and profile change how a facade looks. Ask the contractor who prepares that application and allow time for it in your schedule. See our " + a("/services/masonry-work/landmark-facade-restoration", "landmark facade restoration") + " page for more on historic work.",
    ] },
  ],
  faqs: [
    { question: "How often does brick need repointing?", answer: "Well-done pointing lasts many years; exposed walls, parapets and chimneys wear first." },
    { question: "Can I repoint in winter?", answer: "Not while temperatures are freezing. Most pointing happens between spring and fall." },
    { question: "Is tuckpointing the same as repointing?", answer: "In everyday speech, yes. Technically, tuckpointing adds a decorative finish line on top of repointing." },
    { question: "Can I repoint just part of a wall?", answer: "Yes. Spot repointing of the worst areas, such as a parapet, a chimney or the joints under a cornice, is common and sensible. The new mortar should be matched in color and hardness so the patched areas blend in and do not damage nearby brick. If failed joints are spread across the whole wall, full repointing is usually better value." },
    { question: "Why is the new mortar a different color from the old?", answer: "Fresh mortar is usually lighter or brighter until it cures and weathers, and the old joints have decades of dirt on them. A good contractor matches sand and pigment to cleaned samples of the original mortar and makes a test panel. Some difference at first is normal; a stark mismatch after a few months is not." },
    { question: "Will repointing stop my wall from leaking?", answer: "It will if failed joints are the entry point, and they often are on older NYC brick. But leaks can also come from window perimeters, rusted lintels, copings or roof flashing. Have the source traced before you pay for pointing alone, or the stain may come back after the next wind-driven storm." },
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
  editDate: "2026-12-26", formattedEditDate: "December 26, 2026",
  slug: "why-is-my-wall-leaking",
  title: "Why Is My Wall Leaking? Finding the Source in NYC",
  seoTitle: "Why Is My Wall Leaking? Finding the Source in NYC",
  metaDescription: "Water coming through a wall in an NYC building? The common sources, from mortar and windows to parapets and roofs, and how a leak is traced.",
  readTime: "8 min read",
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
    { id: "rain-plumbing-condensation", title: "6. Rain, Plumbing or Condensation?" },
    { id: "brick-looks-fine", title: "7. Why a Sound-Looking Brick Wall Still Leaks" },
    { id: "by-building-type", title: "8. Wall Leaks by NYC Building Type" },
    { id: "sealers", title: "9. Do Waterproof Sealers Stop a Leak?" },
    { id: "before-inspection", title: "10. What to Do Before the Inspection" },
    { id: "faqs", title: "11. Frequently Asked Questions" },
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
      `Terrace planters: built-in planters above a room that let water past a failed liner into the wall below. See ${a("/services/waterproofing/terrace-balcony-waterproofing", "planter waterproofing")}.`,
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
    { id: "rain-plumbing-condensation", title: "Is My Wall Leaking From Rain, Plumbing or Condensation?", paragraphs: [
      "Before anyone climbs a ladder, rule out the inside of the building. Asking why is my wall leaking only gets a useful answer once you know whether the water comes from outside at all.",
      "Rain leaks track the weather. The stain grows during or soon after a storm, especially one with strong wind against that side of the building, and dries out in a dry spell. Plumbing leaks ignore the weather. If the wet patch stays damp through a week of dry days, or sits on a wall shared with a bathroom, kitchen or riser, suspect pipes. In a house with its own water meter, turn off every fixture and watch the meter; if it still moves, water is going somewhere.",
      "Condensation is the third possibility, and it is common in winter on uninsulated exterior walls of pre-war buildings. Warm, moist indoor air hits the cold wall behind a bed or a dresser and leaves damp patches or mold in corners and along the floor. It tends to appear in cold dry weather, not in rain, and improves with better ventilation and air movement.",
    ] },
    { id: "brick-looks-fine", title: "Why Is My Brick Wall Leaking When It Looks Fine From Outside?", paragraphs: [
      "Old NYC masonry walls are usually solid, two or three bricks thick, with no cavity and no through-wall flashing. They work by absorbing rain and drying out before it reaches the inside face. Hairline cracks between mortar and brick, too small to see from the street, let wind-driven rain past that buffer. So can a wall that has been painted or coated, because it can no longer dry outward between storms.",
      "Newer brick veneer and cavity walls work differently. They rely on flashing above lintels and at floor lines, with weep holes to let water out. If the weeps are blocked with mortar or caulk, or the flashing was cut short, water collects in the cavity and finds its way in, even though the face brick looks perfect. Look for weep holes along the bottom of the wall and above windows; if there are none on a cavity wall, that is worth raising with your contractor.",
    ] },
    { id: "by-building-type", title: "Where Do Wall Leaks Start in Different NYC Buildings?", paragraphs: [
      "Each building type has its own usual weak points. Use this as a starting point when you describe the leak to a contractor.",
    ], table: { headers: ["Building type", "Common leak points"], rows: [
      ["Brownstone or brick rowhouse", "Cornice and gutter, parapet copings, sills without drips, rear wall mortar"],
      ["Pre-war walk-up or elevator building", "Parapets, rusted lintels, window perimeters, open joints on exposed elevations"],
      ["Detached frame house (Queens, Staten Island)", "Window and door flashing, siding or stucco joints, chimney flashing"],
      ["Newer brick veneer building", "Blocked weep holes, missing lintel flashing, sealant joints at floor lines"],
      ["Side wall exposed by a demolition next door", "Unfinished party wall never built to shed weather"],
    ] } },
    { id: "sealers", title: "Do Waterproof Sealers Stop a Leaking Brick Wall?", paragraphs: [
      "Sometimes, but only as the last step. A penetrating, breathable water repellent, typically a silane or siloxane product, can cut down how much rain a sound brick wall absorbs. It does not bridge open joints, cracks or failed caulking, so it will not stop a leak whose source is any of those. Repairs come first, then the repellent if it still makes sense.",
      "Avoid film-forming coatings and paints sold as waterproofing for old masonry. They trap moisture that gets in from behind or above, which leads to peeling, efflorescence and spalled brick a few winters later. Ask the contractor which product they propose and whether it lets the wall breathe. Our " + a("/services/waterproofing", "waterproofing services") + " overview covers the options.",
    ] },
    { id: "before-inspection", title: "What Should You Do Before a Leak Inspection?", paragraphs: [
      "A few minutes of record keeping makes tracing the leak much faster:",
    ], listItems: [
      "Photograph the stain with the date, and note the weather and wind direction when it appeared.",
      "Mark the edge of the wet area lightly in pencil so you can see if it grows.",
      "Note whether it shows during the storm, hours later or days later.",
      "Look at the outside from the street or a neighbor's yard for open joints, cracked sills or a broken leader above the stain.",
      "Move furniture and valuables away, and keep electrical devices clear of the wet area.",
      "Do not caulk or paint over anything yet; it can hide the evidence the inspector needs.",
    ] },
  ],
  faqs: [
    { question: "Why does my wall only leak when it rains hard?", answer: "Wind-driven rain pushes water through weak mortar, windows and lintels on the exposed side of the building." },
    { question: "Can I seal the wall from inside?", answer: "Interior sealing hides the symptom. The water needs to be stopped where it enters." },
    { question: "Is a wall leak an emergency?", answer: "Active leaks near electrical fixtures, or with bulging plaster or loose masonry outside, should be checked right away." },
    { question: "Why is my wall wet but there is no visible leak?", answer: "Damp walls with no drip are often condensation on a cold, uninsulated exterior wall, especially behind furniture in winter. It can also be water stored in the masonry that is slowly drying inward after rain, or a small hidden plumbing leak. Check whether the damp tracks rain, cold weather or neither to narrow it down." },
    { question: "Can a wall leak come from my neighbor's building?", answer: "Yes, in attached NYC rowhouses and walk-ups it happens often. Water can enter at a neighbor's roof-to-wall flashing, a shared parapet or an open joint along the party wall line, then travel into your side. Tracing it may need access to the adjoining roof, so a cooperative conversation with the neighbor helps." },
    { question: "Who fixes a wall leak in an NYC apartment?", answer: "In a rental, the exterior walls are normally the owner's responsibility, so report it to the landlord in writing; if it is not addressed, tenants can file a complaint with HPD through 311. In a co-op, exterior walls are usually the corporation's responsibility under the proprietary lease, but check your lease and building rules." },
  ],
  relatedServices: [
    { title: "Waterproofing", href: WATERPROOF, badge: "Service" },
    { title: "Brick Pointing", href: POINTING, badge: "Service" },
    { title: "Lintel Replacement", href: "/services/masonry-work/lintel-replacement", badge: "Service" },
  ],
};
