import type { PageCopy, CopyBlock } from "./pageCopy";

/**
 * Strategy P2/P3 service pages (briefs #31-113) that had no existing equivalent, plus fire- and
 * water-damage pages added from Search Console demand. General trade content only.
 * OWNER: delete any service you do not offer.
 */

type Child = PageCopy & { parent: { name: string; href: string } };
const L = (text: string, href: string) => ({ text, href });

const PARENTS: Record<string, string> = {
  "roofing-services": "Roofing",
  "masonry-work": "Masonry",
  "concrete-services": "Concrete",
  "home-renovation": "Home Renovation",
  "emergency-service": "Emergency Services",
  sidewalk: "Sidewalk",
  waterproofing: "Waterproofing",
  painting: "Painting",
  violations: "Violations",
  commercial: "Commercial",
};

function svc(
  cat: string,
  slug: string,
  d: {
    title: string; meta: string; h1: string; kw: string; intro: string;
    blocks: CopyBlock[]; faqs: { question: string; answer: string }[]; related: { text: string; href: string }[];
    check?: string;
  },
): [string, Child] {
  const path = `/services/${cat}/${slug}`;
  return [path, {
    path, parent: { name: PARENTS[cat], href: `/services/${cat}` },
    seoTitle: d.title, metaDescription: d.meta, h1: d.h1, primaryKeyword: d.kw, intro: d.intro,
    blocks: d.blocks, faqs: d.faqs, related: d.related,
    checkBeforePublishing: [d.check ?? "Owner to confirm this service is offered and the method described matches how the crew works."],
  }];
}

const price = (what: string): CopyBlock => ({ h2: "What moves the price", paragraphs: [what + " Every estimate is written and itemized."] });

export const servicePages: Record<string, Child> = Object.fromEntries([
  // ─── ROOFING ──────────────────────────────────────────────────────────────
  svc("roofing-services", "epdm-roofing", {
    title: "EPDM Rubber Roofing NYC | Repair and Installation", h1: "EPDM Rubber Roofing in NYC", kw: "rubber roof nyc",
    meta: "EPDM rubber roof repair and installation for NYC flat roofs: seam repairs, patches, flashing and full replacements. Written estimate.",
    intro: "EPDM is a synthetic rubber membrane used on many NYC flat roofs. We repair failing seams and punctures and install new EPDM roofs with proper flashing at parapets, drains and penetrations.",
    blocks: [
      { h2: "EPDM repairs", list: [{ text: "Re-adhering and re-taping open seams." }, { text: "Patching punctures and splits." }, { text: "Re-flashing parapets, curbs and drains." }] },
      { h2: "When to replace", paragraphs: ["Widespread seam failure, shrinkage pulling the membrane away from edges, or wet insulation underneath usually means replacement makes more sense than more patches."] },
      price("Roof size, number of penetrations, condition of the deck and insulation, and access."),
    ],
    faqs: [{ question: "Is EPDM good for NYC roofs?", answer: "It is flexible in cold weather and simple to repair. Seams are the weak point as it ages." }, { question: "Can EPDM be coated?", answer: "Yes, with compatible coatings, which can also add reflectivity." }],
    related: [L("TPO vs EPDM vs torch-down", "/blog/tpo-vs-epdm-vs-torch-down"), L("Flat roofing", "/services/roofing-services/flat-roofing")],
  }),
  svc("roofing-services", "torch-down-roofing", {
    title: "Torch-Down Roofing NYC | Modified Bitumen Roofs", h1: "Torch-Down Roofing in NYC", kw: "torch down roofing nyc",
    meta: "Torch-down (modified bitumen) roofing in NYC: repairs and new roofs installed by FDNY-certified torch operators. Written estimate.",
    intro: "Modified bitumen, usually torched down in layers, is a tough flat-roof system that handles foot traffic well. We repair and install torch-down roofs with the fire precautions NYC requires.",
    blocks: [
      { h2: "Fire safety", paragraphs: ["Torch-applied roofing in NYC requires workers holding an FDNY Certificate of Fitness, a fire watch and extinguishers on the roof. Torches are kept away from combustible edges, which are detailed with self-adhered materials instead."] },
      { h2: "Repairs", paragraphs: ["Blistered, split or open laps are cut out and re-torched; flashing at parapets and drains is rebuilt where it has pulled away."] },
      price("Number of plies, tear-off of old layers, roof size, and parapet and drain details."),
    ],
    faqs: [{ question: "How many layers does a torch-down roof have?", answer: "Typically a base sheet and a granulated cap sheet; the spec depends on the roof." }],
    related: [L("TPO vs EPDM vs torch-down", "/blog/tpo-vs-epdm-vs-torch-down"), L("Flat roofing", "/services/roofing-services/flat-roofing")],
    check: "FDNY Certificate of Fitness requirement for torch-applied roofing.",
  }),
  svc("roofing-services", "roof-coating", {
    title: "Roof Coating NYC | Silicone and Reflective Coatings", h1: "Roof Coating in NYC", kw: "silicone roof coating nyc",
    meta: "Silicone and reflective roof coatings for NYC flat roofs: extend roof life, seal minor defects and cut heat gain. Written estimate.",
    intro: "A coating can extend the life of a flat roof that is still basically sound. We clean, repair and coat roofs with silicone or acrylic systems matched to the existing membrane.",
    blocks: [
      { h2: "When a coating makes sense", paragraphs: ["Coatings work on roofs with dry insulation and minor defects. They are not a fix for a roof that is already saturated or failing across large areas."] },
      { h2: "Process", steps: [{ text: "Inspect and confirm the insulation is dry." }, { text: "Clean and repair seams, flashing and blisters." }, { text: "Prime where required and apply the coating at the specified thickness." }] },
      { h2: "Cool roofs", paragraphs: ["White and reflective coatings reduce heat absorbed by the roof, which NYC's energy code encourages on low-slope roofs."] },
    ],
    faqs: [{ question: "Will a coating stop leaks?", answer: "It seals minor defects; active leaks need their source repaired first." }],
    related: [L("Roof waterproofing", "/services/roofing-services/roof-waterproofing"), L("Flat roofing", "/services/roofing-services/flat-roofing")],
  }),
  svc("roofing-services", "slate-roof-repair", {
    title: "Slate Roof Repair NYC | Slates, Flashing and Valleys", h1: "Slate Roof Repair in NYC", kw: "slate roof repair nyc",
    meta: "Slate roof repair in NYC: replacing broken and missing slates, copper flashing and valleys on historic homes. Written estimate.",
    intro: "Slate roofs can last generations when the slates, fasteners and flashing are maintained. We replace broken slates, repair flashing and valleys, and match existing slate where possible.",
    blocks: [
      { h2: "Common repairs", list: [{ text: "Replacing cracked, slipped or missing slates." }, { text: "Valley and step flashing repairs." }, { text: "Chimney and dormer flashing." }] },
      { h2: "Walking on slate", paragraphs: ["Slate breaks under foot traffic, so repairs are done from ladders, hooks or staging, never by walking the roof."] },
      { h2: "Landmarks", paragraphs: ["On landmarked buildings, roofing material changes need Landmarks Preservation Commission approval."] },
    ],
    faqs: [{ question: "Can old slate be matched?", answer: "Often, with salvaged or new slate of similar color and size." }],
    related: [L("Roof leak repair", "/services/roofing-services/roof-leakage-repair"), L("Roof flashing repair", "/services/roofing-services/roof-flashing-repair")],
  }),
  svc("roofing-services", "skylights", {
    title: "Skylight Installation and Repair NYC | Leak-Free Curbs", h1: "Skylight Installation and Repair in NYC", kw: "skylight installation nyc",
    meta: "Skylight installation, replacement and leak repair for NYC flat and pitched roofs, with properly flashed curbs. Written estimate.",
    intro: "Most skylight leaks come from the curb and flashing, not the glass. We repair and replace skylights and rebuild the curbs and flashing around them.",
    blocks: [
      { h2: "Services", list: [{ text: "Leak repair at curbs and flashing." }, { text: "Replacement of cracked or fogged units." }, { text: "New skylights and roof hatches." }] },
      { h2: "Permits", paragraphs: ["Cutting a new opening in a roof can involve structural work and a DOB permit. We confirm what your project needs first."] },
    ],
    faqs: [{ question: "Why does my skylight leak only in heavy rain?", answer: "Usually failed flashing or a low curb letting water over the edge." }],
    related: [L("Roof leak repair", "/services/roofing-services/roof-leakage-repair"), L("Flat roofing", "/services/roofing-services/flat-roofing")],
  }),
  svc("roofing-services", "gutters", {
    title: "Gutter Installation and Repair NYC | Gutters and Leaders", h1: "Gutter Installation and Repair in NYC", kw: "gutter installation nyc",
    meta: "Gutter and leader installation, repair and cleaning for NYC homes, sized and pitched to move water away from walls and foundations.",
    intro: "Gutters and leaders carry roof water away from your walls and foundation. We install, repair and re-pitch them so water goes where it should.",
    blocks: [
      { h2: "Services", list: [{ text: "Seamless and sectional gutter installation." }, { text: "Leader (downspout) replacement and extensions." }, { text: "Re-pitching sagging gutters and resealing joints." }] },
      { h2: "Why it matters", paragraphs: ["Overflowing gutters soak brick walls and send water toward basements. Many wall and basement leaks start here."], links: [L("Why is my wall leaking?", "/blog/why-is-my-wall-leaking")] },
    ],
    faqs: [{ question: "How often should gutters be cleaned?", answer: "At least yearly, more often under trees." }],
    related: [L("Basement waterproofing", "/services/waterproofing/basement-waterproofing"), L("Shingle roofing", "/services/roofing-services/shingle-roofing")],
  }),
  svc("roofing-services", "roof-flashing-repair", {
    title: "Roof Flashing Repair NYC | Parapets, Chimneys, Walls", h1: "Roof Flashing Repair in NYC", kw: "roof flashing repair nyc",
    meta: "Roof flashing repair in NYC at parapets, chimneys, walls, skylights and drains: the most common source of roof leaks. Written estimate.",
    intro: "Flashing seals the joints where a roof meets a wall, chimney, curb or drain. It is the most common source of roof leaks, and we repair or replace it properly.",
    blocks: [
      { h2: "Where flashing fails", list: [{ text: "Base flashing at parapet walls." }, { text: "Counter-flashing set into mortar joints." }, { text: "Chimney and skylight flashing." }, { text: "Drain and penetration flashing." }] },
      { h2: "Repair approach", paragraphs: ["Old flashing is removed back to sound material, the substrate is repaired, and new flashing is installed and terminated so water cannot get behind it."] },
    ],
    faqs: [{ question: "Can flashing be repaired with sealant?", answer: "Sealant is a temporary measure. Lasting repairs replace the flashing." }],
    related: [L("Parapet wall repair", "/services/masonry-work/parapet-wall"), L("Roof leak repair", "/services/roofing-services/roof-leakage-repair")],
  }),
  svc("roofing-services", "roof-deck", {
    title: "Roof Deck Construction NYC | Pavers, Wood and Composite", h1: "Roof Deck Construction in NYC", kw: "roof deck nyc",
    meta: "Roof deck construction in NYC: pedestal pavers, wood and composite decks built to protect the roof below, with permits checked.",
    intro: "A roof deck turns unused roof into living space, but it must protect the waterproofing underneath and meet NYC's rules. We build decks that do both.",
    blocks: [
      { h2: "Deck types", list: [{ text: "Pedestal paver systems that sit on the roof without penetrating it." }, { text: "Wood and composite decks on sleepers." }, { text: "Railings and guards to code height." }] },
      { h2: "Rules", paragraphs: ["Roof decks in NYC can require a DOB permit, structural review, fire-rated materials and compliant guards and access. We check your building's situation with an architect or engineer before building."] },
      { h2: "Protect the roof", paragraphs: ["The roof under the deck should be in good condition first; it is hard to reach once the deck is down."] },
    ],
    faqs: [{ question: "Do I need a permit for a roof deck in NYC?", answer: "Often yes. It depends on the structure, size, materials and access." }],
    related: [L("Iron railings", "/services/home-renovation/iron-railings"), L("Flat roofing", "/services/roofing-services/flat-roofing")],
    check: "NYC roof deck permit, fire-rating and guard requirements: NYC DOB.",
  }),

  // ─── MASONRY / FACADE ─────────────────────────────────────────────────────
  svc("masonry-work", "stone-work", {
    title: "Stone Work NYC | Stone Walls, Veneer and Steps", h1: "Stone Work in NYC", kw: "stone work nyc",
    meta: "Stone masonry in NYC: natural stone walls, veneer, steps and repairs, set with mortar matched to the stone. Written estimate.",
    intro: "We build and repair natural stone walls, veneer, steps and copings, matching stone, joints and mortar to what is already on the property.",
    blocks: [
      { h2: "Services", list: [{ text: "Stone retaining and garden walls." }, { text: "Stone veneer on facades and foundations." }, { text: "Stone steps, treads and copings." }, { text: "Repointing and resetting loose stone." }] },
      price("Stone type, wall height and thickness, foundation work and access."),
    ],
    faqs: [{ question: "Can you match existing stone?", answer: "Usually, by sourcing a similar stone and matching the joint style." }],
    related: [L("Retaining walls", "/services/masonry-work/retaining-walls"), L("Steps", "/services/masonry-work/steps-repair-construction")],
  }),
  svc("masonry-work", "limestone-restoration", {
    title: "Limestone Restoration NYC | Facades, Sills, Lintels", h1: "Limestone Restoration in NYC", kw: "limestone restoration nyc",
    meta: "Limestone restoration in NYC: cleaning, patching, Dutchman repairs and repointing on facades, sills, lintels and trim.",
    intro: "Limestone trim and facades weather, crack and stain over time. We clean, patch and repair limestone so repairs blend with the original stone.",
    blocks: [
      { h2: "Repair methods", list: [{ label: "Patching:", text: "tinted restoration mortar for smaller losses." }, { label: "Dutchman repairs:", text: "setting a new piece of stone into a cut-out area." }, { label: "Repointing:", text: "soft mortar suited to limestone." }, { label: "Cleaning:", text: "gentle methods that do not damage the stone face." }] },
      { h2: "Landmarks", paragraphs: ["On landmarked buildings, limestone repairs and cleaning methods need Landmarks Preservation Commission approval."] },
    ],
    faqs: [{ question: "Can stained limestone be cleaned?", answer: "Usually, with methods tested on a small area first." }],
    related: [L("Facade restoration", "/services/masonry-work/facade-restoration"), L("Brownstone restoration", "/brownstone-restoration")],
  }),
  svc("masonry-work", "landmark-facade-restoration", {
    title: "Landmark Facade Restoration NYC | LPC-Approved Work", h1: "Landmark Facade Restoration in NYC", kw: "landmark facade restoration",
    meta: "Facade restoration for NYC landmarks and historic district buildings: work planned around Landmarks Preservation Commission approval.",
    intro: "Exterior work on an individual landmark or a building in a historic district needs Landmarks Preservation Commission approval before it starts. We plan materials and methods so they can be approved and match the building.",
    blocks: [
      { h2: "How it works", steps: [{ text: "Survey the facade and document conditions." }, { text: "Prepare the scope, materials and samples with your architect." }, { text: "Submit to the LPC and receive approval." }, { text: "Carry out the work to the approved scope." }] },
      { h2: "Typical work", paragraphs: ["Brownstone and limestone repair, brick repointing with matched mortar, cornice and lintel repairs, and window and stoop restoration."], links: [L("Brownstone restoration", "/brownstone-restoration"), L("Limestone restoration", "/services/masonry-work/limestone-restoration")] },
    ],
    faqs: [{ question: "Is my building landmarked?", answer: "Check the LPC's online map or ask us to look it up." }],
    related: [L("Facade restoration", "/services/masonry-work/facade-restoration"), L("Cornice repair", "/services/masonry-work/cornice-repair")],
    check: "LPC process statements: NYC LPC.",
  }),
  svc("masonry-work", "cornice-repair", {
    title: "Cornice Repair NYC | Metal, Wood and Stone Cornices", h1: "Cornice Repair in NYC", kw: "cornice repair nyc",
    meta: "Cornice repair in NYC: securing, repairing and restoring sheet-metal, wood and stone cornices on rowhouses and apartment buildings.",
    intro: "Cornices crown NYC rowhouses and apartment buildings, and a loose one is a falling hazard. We secure, repair and restore sheet-metal, wood and stone cornices.",
    blocks: [
      { h2: "Common problems", list: [{ text: "Rusted or split sheet metal." }, { text: "Rotted wood framing behind the face." }, { text: "Loose or cracked stone pieces." }, { text: "Failed flashing letting water in from above." }] },
      { h2: "Safety", paragraphs: ["Loose cornice pieces can fall onto the sidewalk. Hazardous conditions may need sidewalk protection until repaired, and on taller buildings they will be flagged in a Local Law 11 inspection."], links: [L("Local Law 11 repairs", "/services/violations/local-law-11")] },
    ],
    faqs: [{ question: "Repair or replace a cornice?", answer: "Sound framing can be repaired and re-clad; badly deteriorated cornices may be replicated." }],
    related: [L("Facade restoration", "/services/masonry-work/facade-restoration"), L("Landmark facade restoration", "/services/masonry-work/landmark-facade-restoration")],
  }),
  svc("masonry-work", "chimney-relining", {
    title: "Chimney Relining NYC | Liners for Boilers and Fireplaces", h1: "Chimney Relining in NYC", kw: "chimney relining nyc",
    meta: "Chimney relining in NYC: stainless steel and other liners for boiler and fireplace chimneys, sized for the appliance.",
    intro: "A chimney liner protects the masonry from heat and corrosive flue gases and keeps them venting safely. We install liners sized for your boiler, furnace or fireplace.",
    blocks: [
      { h2: "When a liner is needed", list: [{ text: "Cracked or missing clay tiles." }, { text: "A new or converted boiler or furnace." }, { text: "Mortar and brick deteriorating from flue gases." }] },
      { h2: "Safety", paragraphs: ["Gas and oil appliance venting must meet code and be sized correctly. Work on gas appliances is coordinated with a licensed plumber."] },
    ],
    faqs: [{ question: "Why did my boiler replacement require a new liner?", answer: "Newer appliances often vent at different temperatures and need a correctly sized liner." }],
    related: [L("Chimney repair", "/services/masonry-work/chimney-caps-rebuilds"), L("Brick pointing", "/services/masonry-work/brick-grinding-pointing")],
  }),

  // ─── SIDEWALK ─────────────────────────────────────────────────────────────
  svc("sidewalk", "curb-repair", {
    title: "Curb Repair NYC | Concrete and Steel-Faced Curbs", h1: "Curb Repair in NYC", kw: "curb repair nyc",
    meta: "Curb repair and replacement in NYC: concrete and steel-faced curbs and driveway curb cuts, built to DOT specifications with permits.",
    intro: "Curbs are often repaired with the sidewalk in front of them. We repair and replace concrete and steel-faced curbs to DOT specifications.",
    blocks: [
      { h2: "Permits", paragraphs: ["Curb work is done under a DOT permit, and new curb cuts for driveways have their own approval process."] },
      price("Length of curb, steel facing, driveway aprons and whether the sidewalk is being replaced too."),
    ],
    faqs: [{ question: "Is the curb the owner's responsibility?", answer: "Curb responsibility differs from sidewalk responsibility in some cases. Check your DOT notice or ask us." }],
    related: [L("Sidewalk hub", "/services/sidewalk"), L("Sidewalk replacement", "/services/concrete-services/sidewalk-replacement")],
    check: "Curb responsibility and curb-cut rules: NYC DOT.",
  }),
  svc("sidewalk", "bluestone-sidewalk", {
    title: "Bluestone Sidewalk Repair NYC | Historic Flagstone", h1: "Bluestone Sidewalk Repair in NYC", kw: "bluestone sidewalk repair",
    meta: "Bluestone and flagstone sidewalk repair in NYC: resetting and replacing historic stone flags, including in landmark districts.",
    intro: "Many brownstone blocks still have bluestone sidewalks. We reset and replace stone flags so the sidewalk is level and safe while keeping its character.",
    blocks: [
      { h2: "Landmark districts", paragraphs: ["In some historic districts, bluestone sidewalks are protected and must be repaired in kind. Check with the LPC before replacing stone with concrete."] },
      { h2: "Repairs", paragraphs: ["Lifted flags are taken up, the base is regraded and compacted, and the flags are reset or replaced with matching stone."] },
    ],
    faqs: [{ question: "Can I replace bluestone with concrete?", answer: "Outside protected areas usually yes, under a DOT permit. In landmark districts check first." }],
    related: [L("Sidewalk hub", "/services/sidewalk"), L("Brownstone restoration", "/brownstone-restoration")],
  }),
  svc("sidewalk", "cellar-doors-vaults", {
    title: "Cellar Door Replacement NYC | Sidewalk Vaults", h1: "Cellar Doors and Sidewalk Vaults in NYC", kw: "cellar door replacement nyc",
    meta: "Sidewalk cellar door replacement and vault repairs in NYC: steel doors, frames and the structure beneath the sidewalk.",
    intro: "Sidewalk cellar doors and vaults are structural parts of the walk. We replace doors and frames and repair the vault structure under the sidewalk.",
    blocks: [
      { h2: "Services", list: [{ text: "Steel sidewalk door and frame replacement." }, { text: "Hinge, latch and safety fixes." }, { text: "Vault roof and beam repairs, with an engineer where needed." }] },
      { h2: "Liability", paragraphs: ["Loose or uneven doors are trip hazards and can lead to violations. Vault repairs often need engineering and a permit."] },
    ],
    faqs: [{ question: "Who is responsible for a sidewalk cellar door?", answer: "Generally the property owner." }],
    related: [L("Sidewalk violation removal", "/services/concrete-services/sidewalk-violation-removal"), L("Sidewalk hub", "/services/sidewalk")],
  }),

  // ─── CONCRETE ─────────────────────────────────────────────────────────────
  svc("concrete-services", "basement-floor", {
    title: "Basement Floor Concrete NYC | New Slabs and Repairs", h1: "Basement Floor Concrete in NYC", kw: "basement floor concrete",
    meta: "Basement concrete floors in NYC: new slabs, cracked-floor replacement and leveling, with vapor barrier and drainage planned in.",
    intro: "A basement slab is the base for everything above it. We break out failed floors and pour new slabs with the vapor barrier and drainage planned in.",
    blocks: [
      { h2: "Services", list: [{ text: "Replacing cracked or heaved basement floors." }, { text: "New slabs after plumbing or drainage work." }, { text: "Leveling for flooring." }] },
      { h2: "Water first", paragraphs: ["If water is coming through the floor, an interior drainage system is usually installed before the new slab."], links: [L("Basement waterproofing", "/services/waterproofing/basement-waterproofing")] },
    ],
    faqs: [{ question: "Can a basement floor be poured with the house occupied?", answer: "Yes. Access, ventilation and dust are planned for." }],
    related: [L("Basement renovation", "/services/home-renovation/basement-renovation"), L("Foundation work", "/services/concrete-services/foundation-work")],
  }),
  svc("concrete-services", "concrete-repair-resurfacing", {
    title: "Concrete Repair and Resurfacing NYC | Slabs, Steps", h1: "Concrete Repair and Resurfacing in NYC", kw: "concrete repair nyc",
    meta: "Concrete repair and resurfacing in NYC: cracks, spalls and worn surfaces on driveways, steps, patios and slabs. Written estimate.",
    intro: "Not every worn slab needs replacing. We repair cracks and spalls and resurface concrete that is structurally sound, and tell you plainly when replacement is the better choice.",
    blocks: [
      { h2: "When resurfacing works", paragraphs: ["Surface scaling and minor cracking on a slab that is not sunken or heaved. Badly cracked, sunken or undermined concrete needs replacement."] },
      { h2: "Services", list: [{ text: "Crack and spall repair." }, { text: "Resurfacing overlays." }, { text: "Step nosing and edge repairs." }] },
    ],
    faqs: [{ question: "Does resurfacing clear a sidewalk violation?", answer: "Generally no; DOT violations usually require replacing the flagged sections." }],
    related: [L("Driveway replacement", "/services/concrete-services/driveway-replacement"), L("Concrete services", "/services/concrete-services")],
  }),
  svc("concrete-services", "stamped-concrete", {
    title: "Stamped Concrete NYC | Patios, Walkways, Driveways", h1: "Stamped Concrete in NYC", kw: "stamped concrete nyc",
    meta: "Stamped and decorative concrete in NYC for patios, walkways and driveways: patterns, colors and sealing. Written estimate.",
    intro: "Stamped concrete gives the look of stone or brick with the cost and strength of a poured slab. We pour, color, stamp and seal it for patios, walks and driveways.",
    blocks: [
      { h2: "Maintenance", paragraphs: ["Stamped concrete should be resealed periodically to keep its color and protect it from de-icing salts."] },
      { h2: "Stamped concrete or pavers?", paragraphs: ["Pavers can be lifted and relaid if something settles; stamped concrete is one slab. See our comparison guide."], links: [L("Pavers vs concrete patio", "/blog/pavers-vs-concrete-patio")] },
    ],
    faqs: [{ question: "Is stamped concrete slippery?", answer: "It can be when wet; slip-resistant additives in the sealer help." }],
    related: [L("Backyard concrete", "/services/concrete-services/backyard-concrete"), L("Paver patios", "/services/masonry-work/patios")],
  }),

  // ─── OUTDOOR ──────────────────────────────────────────────────────────────
  svc("masonry-work", "decks", {
    title: "Deck Builder NYC | Wood and Composite Decks", h1: "Deck Building in NYC", kw: "deck builder nyc",
    meta: "Deck building in NYC: wood and composite backyard decks with railings and stairs, permits checked first. Written estimate.",
    intro: "We build wood and composite decks for NYC backyards, with railings, stairs and footings sized for the job.",
    blocks: [
      { h2: "Materials", list: [{ label: "Pressure-treated wood:", text: "lower cost, needs regular sealing." }, { label: "Composite:", text: "higher cost, low maintenance." }] },
      { h2: "Permits", paragraphs: ["Many decks need a DOB permit, especially raised decks or those attached to the house. We confirm before building."] },
    ],
    faqs: [{ question: "Do I need a permit for a deck in NYC?", answer: "Often, depending on height, size and attachment. We check for your property." }],
    related: [L("Backyard renovation", "/services/masonry-work/backyard-renovation"), L("Roof deck", "/services/roofing-services/roof-deck")],
  }),
  svc("masonry-work", "fences", {
    title: "Fence Installation NYC | Wood, Vinyl and Iron Fences", h1: "Fence Installation in NYC", kw: "fence installation nyc",
    meta: "Fence installation and repair in NYC backyards and front yards: wood, vinyl and iron fences set on solid posts.",
    intro: "We install and repair wood, vinyl and iron fences for NYC yards, with posts set to last and gates that close properly.",
    blocks: [
      { h2: "Before we build", paragraphs: ["Property lines between NYC yards are often unclear. Confirm the line, and talk to your neighbor, before a shared fence goes up."] },
      price("Length, height, material, gates and whether old fencing must be removed."),
    ],
    faqs: [{ question: "How tall can a fence be in NYC?", answer: "Height limits depend on zoning and location on the lot. We check before building." }],
    related: [L("Backyard renovation", "/services/masonry-work/backyard-renovation"), L("Iron railings", "/services/home-renovation/iron-railings")],
  }),
  svc("masonry-work", "yard-drainage", {
    title: "Yard Drainage NYC | Drains, Grading and Dry Wells", h1: "Yard Drainage in NYC", kw: "yard drainage nyc",
    meta: "Yard drainage solutions in NYC: regrading, area drains, channel drains and leader connections to stop ponding and basement leaks.",
    intro: "Water that pools in your yard or runs toward the house ends up in the basement. We regrade and install drains to send it away.",
    blocks: [
      { h2: "Solutions", list: [{ text: "Regrading so the yard slopes away from the house." }, { text: "Area and channel drains." }, { text: "Extending and connecting leaders." }] },
      { h2: "Neighbors", paragraphs: ["Water cannot simply be redirected onto a neighbor's property. Drainage is planned to discharge legally."] },
    ],
    faqs: [{ question: "Will drainage fix my wet basement?", answer: "It often helps a lot; some basements also need waterproofing." }],
    related: [L("Basement waterproofing", "/services/waterproofing/basement-waterproofing"), L("Backyard renovation", "/services/masonry-work/backyard-renovation")],
  }),
  svc("masonry-work", "pergolas", {
    title: "Pergola Builder NYC | Wood and Aluminum Pergolas", h1: "Pergola Building in NYC", kw: "pergola builder nyc",
    meta: "Pergolas for NYC backyards and roof decks: wood and aluminum structures anchored properly for wind. Written estimate.",
    intro: "A pergola adds shade and structure to a yard or roof deck. We build wood and aluminum pergolas anchored for NYC wind conditions.",
    blocks: [
      { h2: "Roof decks", paragraphs: ["Pergolas on roofs need anchoring that does not compromise the waterproofing, and may need a permit."] },
      price("Size, material, footings and whether it sits on a yard or roof."),
    ],
    faqs: [{ question: "Do pergolas need a permit?", answer: "Sometimes, especially on roofs. We check first." }],
    related: [L("Decks", "/services/masonry-work/decks"), L("Roof deck", "/services/roofing-services/roof-deck")],
  }),

  // ─── WATERPROOFING ────────────────────────────────────────────────────────
  svc("waterproofing", "terrace-balcony-waterproofing", {
    title: "Terrace Waterproofing NYC | Balconies and Setbacks", h1: "Terrace and Balcony Waterproofing in NYC", kw: "terrace waterproofing nyc",
    meta: "Terrace, balcony and setback waterproofing in NYC: membranes, drains and door thresholds that stop leaks into units below.",
    intro: "Terraces sit over someone's ceiling, so a failed membrane means a leak below. We remove pavers, waterproof the deck and rebuild the drains and door thresholds.",
    blocks: [
      { h2: "Where terraces leak", list: [{ text: "Door thresholds without upturned membrane." }, { text: "Clogged or poorly flashed drains." }, { text: "Membrane ending below the wall flashing." }] },
      { h2: "Process", steps: [{ text: "Lift pavers or tile." }, { text: "Repair the deck and slope to drains." }, { text: "New membrane turned up walls and thresholds." }, { text: "Reinstall pavers on pedestals or a protected bed." }] },
    ],
    faqs: [{ question: "Can terrace tiles be saved?", answer: "Sometimes; many terraces are converted to pedestal pavers for easier future access." }],
    related: [L("Leak detection", "/services/waterproofing/leak-detection"), L("Waterproofing hub", "/services/waterproofing")],
  }),

  // ─── PAINTING / INTERIOR FINISHES ─────────────────────────────────────────
  svc("painting", "exterior-painting", {
    title: "Exterior Painting NYC | Houses, Trim and Facades", h1: "Exterior Painting in NYC", kw: "exterior painting nyc",
    meta: "Exterior painting in NYC: houses, trim, stucco and masonry coatings with proper prep and breathable paints. Written estimate.",
    intro: "Exterior paint has to survive NYC weather. We scrape, repair and prime properly, and use breathable coatings on masonry and stucco.",
    blocks: [
      { h2: "Surfaces", list: [{ text: "Wood siding and trim." }, { text: "Stucco and painted masonry." }, { text: "Metal railings and fire escapes." }] },
      { h2: "Masonry caution", paragraphs: ["Unpainted brick and brownstone usually should stay unpainted. Painting them can trap moisture."] },
      { h2: "Lead paint", paragraphs: ["Exterior paint on pre-1978 buildings is handled with lead-safe practices under the EPA RRP rule."] },
    ],
    faqs: [{ question: "When is the best time to paint outside?", answer: "Dry weather within the paint maker's temperature range, typically spring through fall." }],
    related: [L("Fire escape painting", "/services/masonry-work/fire-escape-painting"), L("Painting hub", "/services/painting")],
  }),
  svc("painting", "commercial-painting", {
    title: "Commercial Painting NYC | Common Areas, Offices, Stores", h1: "Commercial Painting in NYC", kw: "commercial painting nyc",
    meta: "Commercial painting in NYC: building common areas, offices and storefronts, scheduled around tenants and business hours.",
    intro: "We paint lobbies, hallways, stairwells, offices and storefronts, scheduled around residents and business hours.",
    blocks: [
      { h2: "Scheduling", paragraphs: ["Work can be phased floor by floor or done after hours to keep buildings and businesses running."] },
      { h2: "Paperwork", paragraphs: ["Insurance certificates for owners and managing agents, written scopes and finish schedules."] },
    ],
    faqs: [{ question: "Can you work nights or weekends?", answer: "Where the building allows it." }],
    related: [L("Commercial contractor", "/services/commercial"), L("Property managers", "/property-managers")],
  }),
  svc("painting", "cabinet-painting", {
    title: "Cabinet Painting NYC | Kitchen Cabinet Refinishing", h1: "Cabinet Painting in NYC", kw: "cabinet painting nyc",
    meta: "Kitchen cabinet painting in NYC: degreasing, sanding, priming and durable finishes for a new look without new cabinets.",
    intro: "Painting sound cabinets is a fraction of the cost of replacing them. We clean, sand, prime and finish doors and boxes for a durable result.",
    blocks: [
      { h2: "Process", steps: [{ text: "Remove doors and hardware; label everything." }, { text: "Degrease, sand and prime." }, { text: "Apply durable finish coats." }, { text: "Reinstall and adjust." }] },
    ],
    faqs: [{ question: "Will painted cabinets chip?", answer: "Proper prep and a hard-wearing finish reduce chipping significantly." }],
    related: [L("Kitchen renovation", "/services/home-renovation/kitchen-renovation"), L("Interior painting", "/services/painting/interior-painting")],
  }),
  svc("painting", "drywall", {
    title: "Drywall Installation and Repair NYC | Taping, Finishing", h1: "Drywall Installation and Repair in NYC", kw: "drywall installation nyc",
    meta: "Drywall installation, repair, taping and finishing in NYC apartments and homes, ready for paint.",
    intro: "We hang, tape and finish drywall for renovations and repair holes, cracks and water damage so walls are ready for paint.",
    blocks: [
      { h2: "Services", list: [{ text: "New walls and ceilings." }, { text: "Patch and hole repair." }, { text: "Water-damage replacement after the leak is fixed." }, { text: "Fire-rated assemblies where required." }] },
    ],
    faqs: [{ question: "Drywall or plaster repair?", answer: "In prewar buildings, sound plaster is usually repaired rather than replaced." }],
    related: [L("Plaster repair", "/services/painting/plaster-repair"), L("Interior painting", "/services/painting/interior-painting")],
  }),
  svc("painting", "wallpaper-installation", {
    title: "Wallpaper Installation NYC | Hanging and Removal", h1: "Wallpaper Installation in NYC", kw: "wallpaper installation nyc",
    meta: "Wallpaper hanging and removal in NYC homes: wall prep, pattern matching and clean seams.",
    intro: "Good wallpaper starts with smooth walls. We remove old paper, prepare the surface and hang new wallpaper with matched patterns and tight seams.",
    blocks: [{ h2: "Services", list: [{ text: "Removal of old wallpaper." }, { text: "Skim coating and priming." }, { text: "Hanging paper and murals." }] }],
    faqs: [{ question: "Can wallpaper go over old paper?", answer: "It is not recommended; removal gives a better, longer-lasting result." }],
    related: [L("Interior painting", "/services/painting/interior-painting"), L("Plaster repair", "/services/painting/plaster-repair")],
  }),
  svc("painting", "power-washing", {
    title: "Power Washing NYC | Sidewalks, Patios, Building Walls", h1: "Power Washing in NYC", kw: "power washing nyc",
    meta: "Power washing in NYC for sidewalks, patios, decks and suitable building surfaces, with pressure matched to the material.",
    intro: "We clean sidewalks, patios, decks and suitable building surfaces, adjusting pressure and method to the material so it is not damaged.",
    blocks: [{ h2: "Masonry caution", paragraphs: ["High pressure can erode mortar, brownstone and soft brick. Historic masonry is cleaned with gentle, tested methods instead."] }],
    faqs: [{ question: "Can you power wash brick?", answer: "Sound modern brick, carefully. Historic and soft masonry needs gentler cleaning." }],
    related: [L("Exterior painting", "/services/painting/exterior-painting"), L("Decks", "/services/masonry-work/decks")],
  }),

  // ─── RENOVATION / INTERIOR ────────────────────────────────────────────────
  svc("home-renovation", "flooring", {
    title: "Flooring Installation NYC | Wood, Tile, Vinyl", h1: "Flooring Installation in NYC", kw: "flooring installation nyc",
    meta: "Flooring installation in NYC apartments and homes: hardwood, engineered wood, vinyl plank and tile, with subfloor leveling.",
    intro: "We install hardwood, engineered wood, vinyl plank and tile, starting with a flat, sound subfloor.",
    blocks: [
      { h2: "Apartments", paragraphs: ["Many co-ops and condos require sound-reducing underlayment under hard floors. We check the building's rules first."] },
      price("Material, room size, subfloor repairs and removal of old flooring."),
    ],
    faqs: [{ question: "Can new floors go over old ones?", answer: "Sometimes, if the old floor is flat and sound and door heights allow." }],
    related: [L("Tile installation", "/services/home-renovation/tile-installation"), L("Apartment renovation", "/services/home-renovation/apartment-renovation")],
  }),
  svc("home-renovation", "tile-installation", {
    title: "Tile Installation NYC | Bathrooms, Kitchens, Floors", h1: "Tile Installation in NYC", kw: "tile installation nyc",
    meta: "Tile installation in NYC bathrooms, kitchens and floors: waterproofed shower walls, level floors and clean grout lines.",
    intro: "Tile is only as good as what is under it. We waterproof wet areas, flatten floors and set tile with clean, even grout lines.",
    blocks: [{ h2: "Wet areas", paragraphs: ["Shower walls and floors get a waterproofing membrane before tile, so water does not reach the framing."] }],
    faqs: [{ question: "How long does a tiled shower take?", answer: "Several days, allowing for waterproofing and curing." }],
    related: [L("Bathroom renovation", "/services/home-renovation/bathroom-renovation"), L("Flooring", "/services/home-renovation/flooring")],
  }),
  svc("home-renovation", "carpentry", {
    title: "Carpentry NYC | Trim, Doors, Built-ins and Framing", h1: "Carpentry in NYC", kw: "carpentry nyc",
    meta: "Carpentry in NYC: framing, doors, trim and moldings, built-ins and repairs for apartments and houses.",
    intro: "From framing walls to installing doors, trim and built-ins, our carpentry is done to fit older, out-of-square NYC buildings.",
    blocks: [{ h2: "Services", list: [{ text: "Interior framing." }, { text: "Doors and hardware." }, { text: "Trim, moldings and casings, including matching prewar profiles." }, { text: "Built-in shelving and closets." }] }],
    faqs: [{ question: "Can you match old moldings?", answer: "Often, with stock profiles or custom-milled pieces." }],
    related: [L("Interior remodeling", "/services/home-renovation/interior-remodeling"), L("Apartment renovation", "/services/home-renovation/apartment-renovation")],
  }),
  svc("home-renovation", "demolition", {
    title: "Interior Demolition NYC | Selective and Gut Demo", h1: "Interior Demolition in NYC", kw: "demolition contractor nyc",
    meta: "Interior and selective demolition in NYC apartments and houses: asbestos survey, permits, protection and debris removal.",
    intro: "We handle interior and selective demolition, from a single kitchen to a full gut, with the surveys, protection and debris removal NYC buildings require.",
    blocks: [
      { h2: "Before demolition", paragraphs: ["NYC requires an asbestos investigation before most demolition and alteration permits. Older buildings also need lead-safe practices."] },
      { h2: "Protection", paragraphs: ["Hallways, elevators and neighbors are protected, and debris is removed under the building's rules."] },
    ],
    faqs: [{ question: "Do I need a permit for demolition?", answer: "Interior demolition that is part of an alteration usually falls under that permit. We confirm." }],
    related: [L("Gut renovation", "/services/home-renovation/gut-renovation"), L("Structural repairs", "/services/home-renovation/structural-repairs")],
    check: "Asbestos (DEP) and DOB permit statements.",
  }),
  svc("home-renovation", "home-additions", {
    title: "Home Additions NYC | Rear Extensions and Dormers", h1: "Home Additions in NYC", kw: "home addition nyc",
    meta: "Home additions in NYC: rear extensions, dormers and vertical additions, built with an architect's filed plans and DOB permits.",
    intro: "Adding space to an NYC house means zoning, structural design and DOB approval. We build additions from your architect's approved plans.",
    blocks: [
      { h2: "Approvals", paragraphs: ["Additions need drawings filed with DOB by a registered architect or engineer, and must fit zoning limits. In historic districts, the LPC must approve too."] },
      { h2: "Types", list: [{ text: "Rear extensions." }, { text: "Dormers and attic conversions." }, { text: "Vertical additions where zoning allows." }] },
    ],
    faqs: [{ question: "How long do approvals take?", answer: "Often longer than construction. Start with your architect early." }],
    related: [L("Brownstone renovation", "/services/home-renovation/brownstone-renovation"), L("Design-build", "/services/custom-home-building/design-build")],
  }),
  svc("home-renovation", "structural-repairs", {
    title: "Structural Repairs NYC | Joists, Beams, Walls", h1: "Structural Repairs in NYC", kw: "structural repairs nyc",
    meta: "Structural repairs in NYC buildings: joists, beams, bearing walls and lintels, carried out to an engineer's design and DOB permits.",
    intro: "Sagging floors, cracked bearing walls and failed beams need an engineer's design and a contractor who builds it correctly. We carry out structural repairs to stamped drawings.",
    blocks: [
      { h2: "Common repairs", list: [{ text: "Sistering or replacing joists." }, { text: "New beams and posts." }, { text: "Bearing wall and masonry repairs." }, { text: "Shoring during the work." }] },
      { h2: "Engineering", paragraphs: ["Structural work is designed by a professional engineer and usually needs a DOB permit and inspections."] },
    ],
    faqs: [{ question: "Is a cracked wall structural?", answer: "Some cracks are cosmetic; others are not. An engineer should assess significant or growing cracks." }],
    related: [L("Foundation work", "/services/concrete-services/foundation-work"), L("Lintel replacement", "/services/masonry-work/lintel-replacement")],
  }),
  svc("home-renovation", "windows", {
    title: "Window Replacement NYC | Homes and Apartments", h1: "Window Replacement in NYC", kw: "window replacement nyc",
    meta: "Window replacement in NYC homes and buildings: sized, flashed and sealed into masonry openings, with board and LPC rules checked.",
    intro: "A new window only performs if it is flashed and sealed into the wall correctly. We replace windows and repair the masonry and lintels around them.",
    blocks: [
      { h2: "Approvals", paragraphs: ["Co-ops often have window rules, and landmarked buildings need LPC approval for window changes."] },
      { h2: "The opening matters", paragraphs: ["Rusted lintels and failed perimeter seals are repaired during replacement so the new window does not leak."], links: [L("Lintel replacement", "/services/masonry-work/lintel-replacement"), L("Window caulking", "/services/masonry-work/window-caulking")] },
    ],
    faqs: [{ question: "Do I need a permit to replace windows?", answer: "Like-for-like replacement often does not; changes to openings usually do. LPC rules apply in historic districts." }],
    related: [L("Siding", "/services/home-renovation/siding"), L("Facade restoration", "/services/masonry-work/facade-restoration")],
  }),
  svc("home-renovation", "siding", {
    title: "Siding Contractor NYC | Vinyl and Fiber Cement", h1: "Siding Installation in NYC", kw: "siding contractor nyc",
    meta: "Siding installation and repair in NYC: vinyl, fiber cement and wood siding with proper house wrap and flashing.",
    intro: "Many homes in Queens, Staten Island and the Bronx are sided. We install and repair vinyl, fiber cement and wood siding over properly flashed walls.",
    blocks: [{ h2: "Behind the siding", paragraphs: ["Water-resistive barrier, window and door flashing, and corner details matter more than the siding itself."] }],
    faqs: [{ question: "Vinyl or fiber cement?", answer: "Vinyl costs less and needs little upkeep; fiber cement is more durable and fire resistant." }],
    related: [L("Windows", "/services/home-renovation/windows"), L("Exterior painting", "/services/painting/exterior-painting")],
  }),
  svc("home-renovation", "iron-railings", {
    title: "Iron Railings NYC | Stoop, Stair and Roof Railings", h1: "Iron Railings in NYC", kw: "iron railings nyc",
    meta: "Iron and steel railings in NYC: stoop, stair, roof and balcony railings fabricated, installed, repaired and painted.",
    intro: "We fabricate, install and repair iron and steel railings for stoops, stairs, roofs and balconies, set firmly into masonry or concrete.",
    blocks: [
      { h2: "Safety", paragraphs: ["Railings must meet code height and spacing, and loose posts are a common hazard and violation."] },
      { h2: "Repairs", paragraphs: ["Rusted posts are cut out and reset, and railings are scraped, primed and painted."] },
    ],
    faqs: [{ question: "Why do railing posts loosen?", answer: "Water rusts the post where it enters the masonry, which cracks around it." }],
    related: [L("Steps and stoops", "/services/masonry-work/steps-repair-construction"), L("Fire escape painting", "/services/masonry-work/fire-escape-painting")],
  }),

  // ─── VIOLATIONS / COMPLIANCE ──────────────────────────────────────────────
  svc("violations", "ecb-oath-violations", {
    title: "ECB Violation Removal NYC | OATH Summons Corrections", h1: "ECB (OATH) Violation Removal in NYC", kw: "ecb violation removal",
    meta: "ECB / OATH violation removal in NYC: we correct the condition and document it for your Certificate of Correction in DOB NOW: Safety.",
    intro: "ECB violations are now OATH summonses. Paying the penalty does not close them; the condition must be corrected and certified. We do the correction and document it.",
    blocks: [
      { h2: "How it closes", steps: [{ text: "Correct the cited condition, with a permit if needed." }, { text: "Document it with dated photos and records." }, { text: "File a Certificate of Correction through DOB NOW: Safety." }] },
      { h2: "Cure dates", paragraphs: ["Correcting and certifying by the cure date on the summons avoids the hearing and penalty."] },
    ],
    faqs: [{ question: "What is an ECB violation?", answer: "A summons heard by OATH (formerly the Environmental Control Board), with a hearing and penalty." }],
    related: [L("Paid the fine but still open?", "/blog/certificate-of-correction-dob-now"), L("DOB violation removal", "/services/concrete-services/dob-violation-removal")],
    check: "DOB / OATH pages on publish date.",
  }),
  svc("violations", "hpd-violations", {
    title: "HPD Violation Removal NYC | Housing Repairs", h1: "HPD Violation Removal in NYC", kw: "hpd violation removal",
    meta: "HPD violation removal for NYC landlords: we correct leaks, mold, plaster, paint and other housing conditions and document the work.",
    intro: "HPD issues housing maintenance violations for conditions like leaks, mold, broken plaster and peeling paint. We make the repairs and give you documentation to certify them.",
    blocks: [
      { h2: "Common conditions", list: [{ text: "Leaks and water damage." }, { text: "Mold." }, { text: "Broken plaster and peeling paint, including lead-paint conditions." }, { text: "Defective windows and doors." }] },
      { h2: "Certification", paragraphs: ["Owners certify corrections to HPD by the deadline on the notice, and HPD may reinspect. Check the current process on HPD's site."] },
    ],
    faqs: [{ question: "Are HPD and DOB violations the same?", answer: "No. They are issued by different agencies and closed differently." }],
    related: [L("Landlords", "/landlords"), L("Plaster repair", "/services/painting/plaster-repair")],
    check: "HPD certification process: NYC HPD.",
  }),
  svc("violations", "parapet-inspection", {
    title: "Parapet Inspection NYC | Local Law 126 Compliance", h1: "Parapet Inspection and Repairs in NYC", kw: "parapet inspection nyc",
    meta: "Parapet inspections and repairs for NYC buildings, including the annual parapet observation rules, with repairs carried out to code.",
    intro: "NYC requires owners of many buildings with parapets facing a street or public way to have them observed regularly and repaired when unsafe. We inspect, document and repair parapets.",
    blocks: [
      { h2: "What we look for", list: [{ text: "Leaning or bulging walls." }, { text: "Cracked or loose copings." }, { text: "Open joints and missing mortar." }, { text: "Failed flashing at the roof side." }] },
      { h2: "Repairs", paragraphs: ["Repointing, coping replacement, partial and full rebuilds, and bracing."], links: [L("Parapet wall repair", "/services/masonry-work/parapet-wall"), L("Parapet repair guide", "/blog/parapet-wall-repair-nyc-guide")] },
    ],
    faqs: [{ question: "Which buildings need parapet observations?", answer: "Since January 1, 2024, DOB requires an annual observation of parapets that front a public right-of-way, at any building height. Detached one- and two-family homes are exempt, and a mason or bricklayer may do the observation. Check DOB's parapet page for current rules." }],
    related: [L("Local Law 11 repairs", "/services/violations/local-law-11"), L("Sidewalk sheds", "/services/violations/sidewalk-sheds")],
    check: "Parapet observation rule (LL126 of 2021 / 1 RCNY 103-15): confirm scope with NYC DOB.",
  }),
  svc("violations", "sidewalk-sheds", {
    title: "Sidewalk Sheds and Scaffolding NYC | Facade Work", h1: "Sidewalk Sheds and Scaffolding in NYC", kw: "sidewalk shed nyc",
    meta: "Sidewalk sheds and scaffolding for NYC facade, roof and Local Law 11 work, coordinated with the repairs so they come down sooner.",
    intro: "Sidewalk sheds protect the public during facade and roof work. We coordinate sheds and scaffolding with the repairs, so the work gets done and the shed comes down.",
    blocks: [
      { h2: "Permits", paragraphs: ["Sheds and scaffolds require DOB permits and installation by licensed riggers or erectors where required."] },
      { h2: "Keep it short", paragraphs: ["Sheds left up for years cost money and hurt storefronts. Planning repairs to start when the shed goes up shortens the time it stays."] },
    ],
    faqs: [{ question: "Why has my shed been up so long?", answer: "Usually because repairs have not started. The shed protects the public until the unsafe condition is fixed." }],
    related: [L("Local Law 11 repairs", "/services/violations/local-law-11"), L("Facade restoration", "/services/masonry-work/facade-restoration")],
    check: "Owner to confirm whether sheds are supplied in-house or through a partner.",
  }),
  svc("violations", "dob-permits", {
    title: "DOB Permit Services NYC | Permits for Your Project", h1: "DOB Permits for Your Project in NYC", kw: "dob permit services",
    meta: "Help with NYC DOB permits for repairs and renovations: what your job needs, who files it, and work carried out under the permit.",
    intro: "Knowing which permit a job needs, and who must file it, avoids violations later. We tell you what your project needs and carry out the work under the permit with your architect or engineer.",
    blocks: [
      { h2: "Who files", paragraphs: ["Many permits are filed by a registered architect or engineer; some are pulled by licensed or registered contractors. An expediter can manage filings."], links: [L("Contractor, expediter or engineer?", "/blog/contractor-vs-expediter-vs-engineer")] },
      { h2: "Common permits", list: [{ text: "Alteration permits for renovations." }, { text: "Plumbing and electrical permits by licensed trades." }, { text: "Sidewalk shed and scaffold permits." }, { text: "DOT permits for sidewalk work." }] },
    ],
    faqs: [{ question: "What happens if work is done without a permit?", answer: "It can bring violations, penalties and the need to legalize the work later." }],
    related: [L("Renovation permits in NYC", "/blog/renovation-permits-nyc-dob"), L("Violations hub", "/services/violations")],
  }),

  // ─── COMMERCIAL ───────────────────────────────────────────────────────────
  svc("commercial", "building-maintenance", {
    title: "Building Maintenance Contractor NYC | Exterior Repairs", h1: "Building Maintenance Contractor in NYC", kw: "building maintenance contractor nyc",
    meta: "Building maintenance contractor for NYC owners and managers: roofs, facades, parapets, sidewalks and leaks handled on a schedule.",
    intro: "Planned maintenance costs less than emergency repairs and keeps buildings out of violation. We inspect and maintain roofs, facades, parapets and sidewalks for owners and managers.",
    blocks: [
      { h2: "What we maintain", list: [{ text: "Roofs, drains and flashing." }, { text: "Facades, mortar and caulking." }, { text: "Parapets and copings." }, { text: "Sidewalks and curbs." }] },
      { h2: "Reporting", paragraphs: ["Photo reports after each visit so managers and boards can plan repairs."] },
    ],
    faqs: [{ question: "Do you offer maintenance contracts?", answer: "Ask us; we can set up a schedule for your buildings." }],
    related: [L("Property managers", "/property-managers"), L("Commercial hub", "/services/commercial")],
  }),
  svc("commercial", "storefront-renovation", {
    title: "Storefront Renovation NYC | Facades and Fit-Outs", h1: "Storefront Renovation in NYC", kw: "storefront renovation nyc",
    meta: "Storefront renovation in NYC: facades, entrances, signage backing and interior fit-outs, with permits and landlord approvals.",
    intro: "A storefront has to look right, open on time and pass inspection. We renovate storefront facades and interiors with permits and landlord approvals in place.",
    blocks: [{ h2: "Approvals", paragraphs: ["Storefront work can need DOB permits, landlord approval, and in historic districts, LPC approval. Signs have their own rules."] }],
    faqs: [{ question: "Can you work while the store is open?", answer: "Often, with phasing and after-hours work." }],
    related: [L("Commercial hub", "/services/commercial"), L("Office renovation", "/services/commercial/office-renovation")],
  }),
  svc("commercial", "office-renovation", {
    title: "Office Renovation NYC | Interior Build-Outs", h1: "Office Renovation in NYC", kw: "office renovation nyc",
    meta: "Office renovation and build-outs in NYC: partitions, ceilings, flooring and finishes, scheduled around the building's rules.",
    intro: "We renovate offices and build out commercial interiors: partitions, ceilings, flooring, finishes and coordination with licensed trades.",
    blocks: [{ h2: "Building rules", paragraphs: ["Commercial buildings set work hours, freight elevator bookings and insurance requirements. We work within them."] }],
    faqs: [{ question: "Do office renovations need permits?", answer: "Most build-outs do, filed by an architect or engineer." }],
    related: [L("Commercial hub", "/services/commercial"), L("Storefront renovation", "/services/commercial/storefront-renovation")],
  }),

  // ─── EMERGENCY (from Search Console demand) ───────────────────────────────
  svc("emergency-service", "fire-damage-restoration", {
    title: "Fire Damage Restoration NYC | Repair and Rebuild", h1: "Fire Damage Restoration in NYC", kw: "fire damage repair contractor nyc",
    meta: "Fire damage repair in NYC: securing the building, structural repairs and rebuilding after a fire, with documentation for insurance.",
    intro: "After a fire, the building has to be made safe, then rebuilt. We board up and secure, remove damaged materials, carry out structural repairs and rebuild, with photos and scopes for your insurer.",
    blocks: [
      { h2: "What happens first", steps: [{ text: "Secure the building: board-up and roof protection." }, { text: "Document damage with photos for insurance." }, { text: "Remove burned and water-damaged materials." }] },
      { h2: "Rebuilding", paragraphs: ["Structural repairs are designed by an engineer where needed, and DOB permits are filed before rebuilding. Smoke and soot cleaning specialists may be brought in for contents and odor."] },
      { h2: "Vacate orders", paragraphs: ["If the City issued a vacate order, the required repairs must be completed before it can be lifted."] },
    ],
    faqs: [{ question: "Can you work with my insurance adjuster?", answer: "We provide scopes and photos your adjuster can use." }, { question: "Do you do smoke and odor cleaning?", answer: "We focus on the building repairs and coordinate specialists for cleaning." }],
    related: [L("Board-up service", "/services/emergency-service/board-up-service"), L("Water damage restoration", "/services/emergency-service/water-damage-restoration")],
    check: "Owner to confirm fire restoration scope and any partners used.",
  }),
  svc("emergency-service", "water-damage-restoration", {
    title: "Water Damage Repair NYC | Leaks, Floods, Rebuilds", h1: "Water Damage Repair in NYC", kw: "water damage restoration nyc",
    meta: "Water damage repair in NYC: stopping the source, removing wet materials and rebuilding walls, ceilings and floors after leaks and floods.",
    intro: "Water damage is fixed in the right order: stop the source, dry out, remove what cannot be saved, then rebuild. We handle the source repair and the rebuild.",
    blocks: [
      { h2: "Order of work", steps: [{ text: "Find and stop the source: roof, wall, plumbing or flooding." }, { text: "Dry out; remove wet drywall, insulation and flooring." }, { text: "Check for mold." }, { text: "Rebuild and refinish." }] },
      { h2: "Documentation", paragraphs: ["Photos and written scopes for insurance claims."] },
    ],
    faqs: [{ question: "How quickly should water damage be addressed?", answer: "As soon as possible; wet materials can start growing mold within a few days." }],
    related: [L("Leak detection", "/services/waterproofing/leak-detection"), L("Water damage guide", "/blog/water-damage-restoration-bronx")],
  }),
]);

// ─── Remaining briefs: 2 waterproofing services + 4 trade hubs ─────────────
Object.assign(servicePages, Object.fromEntries([
  svc("waterproofing", "foundation-waterproofing", {
    title: "Foundation Waterproofing NYC | Exterior and Interior", h1: "Foundation Waterproofing in NYC", kw: "foundation waterproofing nyc",
    meta: "Foundation waterproofing in NYC: exterior membranes and drainage, crack injection and interior drainage systems for stone, brick and concrete foundations.",
    intro: "Older NYC foundations are stone, brick or block, and water finds its way through all of them. We waterproof from outside where it can be dug, and manage water inside where it cannot.",
    blocks: [
      { h2: "Methods", list: [{ label: "Exterior:", text: "excavate, repair, apply membrane and drainage board, add footing drains." }, { label: "Crack injection:", text: "for individual cracks in poured concrete walls." }, { label: "Interior drainage:", text: "perimeter drain and sump where outside access is not possible." }] },
      { h2: "Attached buildings", paragraphs: ["Rowhouses share walls and have little outside access, so interior systems and front areaway work are common."] },
    ],
    faqs: [{ question: "Is exterior waterproofing always better?", answer: "It stops water at the wall, but needs excavation; interior systems are often the practical choice in attached buildings." }],
    related: [L("Basement waterproofing", "/services/waterproofing/basement-waterproofing"), L("Foundation work", "/services/concrete-services/foundation-work")],
  }),
  svc("waterproofing", "exterior-wall-waterproofing", {
    title: "Exterior Wall Waterproofing NYC | Masonry Leaks", h1: "Exterior Wall Waterproofing in NYC", kw: "exterior wall waterproofing nyc",
    meta: "Exterior wall waterproofing in NYC: repointing, caulking, breathable water repellents and coatings to stop leaks through brick, stone and stucco walls.",
    intro: "Water gets through walls at open mortar joints, cracks, failed caulking and window heads. We find the path and seal it with methods that let masonry breathe.",
    blocks: [
      { h2: "What we do", list: [{ text: "Repointing open joints." }, { text: "Caulking at windows, joints and dissimilar materials." }, { text: "Breathable water-repellent treatments where suitable." }, { text: "Elastomeric coatings on suitable surfaces." }] },
      { h2: "Do not trap water", paragraphs: ["Non-breathable sealers on old masonry can trap moisture and cause spalling. Treatment is chosen for the wall."] },
    ],
    faqs: [{ question: "Will a sealer stop my wall leak?", answer: "Only if the wall is otherwise sound. Open joints and cracks must be repaired first." }],
    related: [L("Why is my wall leaking?", "/blog/why-is-my-wall-leaking"), L("Window caulking", "/services/masonry-work/window-caulking")],
  }),
]));

const hub = (path: string, d: { title: string; meta: string; h1: string; kw: string; intro: string; links: { text: string; href: string }[]; faqs: { question: string; answer: string }[] }): [string, Child] =>
  [path, { path, parent: { name: "Services", href: "/services" }, seoTitle: d.title, metaDescription: d.meta, h1: d.h1, primaryKeyword: d.kw, intro: d.intro,
    blocks: [{ h2: "Services", links: d.links }, { h2: "How we work", steps: [{ text: "Inspect and document the conditions." }, { text: "Written, itemized estimate and any permits or approvals." }, { text: "Work done and photographed." }] }],
    faqs: d.faqs, related: [L("Free estimate", "/free-estimate")], checkBeforePublishing: ["Owner to confirm services offered."] }];

Object.assign(servicePages, Object.fromEntries([
  hub("/services/chimney", { title: "Chimney Repair and Relining NYC | Masonry Chimneys", h1: "Chimney Services in NYC", kw: "chimney repair nyc",
    meta: "Chimney repair, rebuilding, caps and relining in NYC for houses and apartment buildings. Written estimate.",
    intro: "Chimneys are exposed on every side and fail at the crown, mortar joints and flashing. We repair, rebuild, cap and reline chimneys.",
    links: [L("Chimney repair and rebuilds", "/services/masonry-work/chimney-caps-rebuilds"), L("Chimney relining", "/services/masonry-work/chimney-relining"), L("Roof flashing repair", "/services/roofing-services/roof-flashing-repair")],
    faqs: [{ question: "Why is my chimney leaking?", answer: "Usually a cracked crown, open joints or failed flashing where it meets the roof." }] }),
  hub("/services/pavers-patios", { title: "Pavers and Patios NYC | Patios, Walkways, Driveways", h1: "Pavers and Patios in NYC", kw: "paver patio nyc",
    meta: "Paver patios, walkways and driveways in NYC, plus stamped concrete, steps and drainage. Written estimate.",
    intro: "We build paver and stone patios, walkways and driveways on properly prepared bases, with drainage planned in.",
    links: [L("Patios", "/services/masonry-work/patios"), L("Stamped concrete", "/services/concrete-services/stamped-concrete"), L("Backyard renovation", "/services/masonry-work/backyard-renovation"), L("Yard drainage", "/services/masonry-work/yard-drainage"), L("Pavers vs concrete patio", "/blog/pavers-vs-concrete-patio")],
    faqs: [{ question: "Pavers or concrete?", answer: "Pavers can be lifted and relaid; concrete is one slab. See our comparison guide." }] }),
  hub("/services/exterior-renovation", { title: "Exterior Renovation NYC | Siding, Windows, Facades", h1: "Exterior Renovation in NYC", kw: "exterior renovation nyc",
    meta: "Exterior renovation for NYC homes: siding, windows, stucco, facades, roofs, stoops and railings in one coordinated project.",
    intro: "When a house needs several exterior trades, one contractor coordinating roof, walls, windows and entry saves time and avoids gaps between trades.",
    links: [L("Siding", "/services/home-renovation/siding"), L("Windows", "/services/home-renovation/windows"), L("Stucco", "/services/stucco"), L("Facade restoration", "/services/masonry-work/facade-restoration"), L("Roofing", "/services/roofing-services"), L("Stoops and steps", "/services/masonry-work/steps-repair-construction"), L("Iron railings", "/services/home-renovation/iron-railings"), L("Exterior painting", "/services/painting/exterior-painting")],
    faqs: [{ question: "Can you do the whole exterior?", answer: "Yes, we coordinate the trades in the right order." }] }),
]));
