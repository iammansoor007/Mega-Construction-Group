import type { PageCopy, CopyBlock } from "./pageCopy";

/**
 * Service pages for gaps found against a competitor's service list (Dec 2026).
 * Near-duplicates of existing pages were NOT built (gutters, tuckpointing, custom-color pointing, stone repointing,
 * natural stone installation, building restoration, facade crack repair, facade inspection, fire escape inspection,
 * stucco crack repair, textured stucco, brick pressure washing, commercial siding) to avoid cannibalization.
 * OWNER: delete any service you do not offer, and verify every item in checkBeforePublishing.
 */

type Child = PageCopy & { parent: { name: string; href: string } };
const L = (text: string, href: string) => ({ text, href });

const PARENTS: Record<string, string> = {
  "masonry-work": "Masonry",
  "concrete-services": "Concrete",
  stucco: "Stucco",
  "home-renovation": "Home Renovation",
  violations: "Violations",
};

const BASE_CHECK = "Owner to confirm this service is offered and the method described matches how the crew works.";

function page(
  cat: string,
  slug: string,
  d: {
    title: string; meta: string; h1: string; kw: string; intro: string;
    blocks: CopyBlock[]; faqs: { question: string; answer: string }[]; related: { text: string; href: string }[];
    check?: string[];
  },
): [string, Child] {
  const path = `/services/${cat}/${slug}`;
  return [path, {
    path, parent: { name: PARENTS[cat], href: `/services/${cat}` },
    seoTitle: d.title, metaDescription: d.meta, h1: d.h1, primaryKeyword: d.kw, intro: d.intro,
    blocks: d.blocks, faqs: d.faqs, related: d.related,
    checkBeforePublishing: [BASE_CHECK, ...(d.check ?? [])],
  }];
}

const P = (h2: string, ...paragraphs: string[]): CopyBlock => ({ h2, paragraphs });
const LI = (h2: string, items: string[], intro?: string): CopyBlock => ({ h2, paragraphs: intro ? [intro] : undefined, list: items.map((text) => ({ text })) });
const ST = (h2: string, items: [string, string][]): CopyBlock => ({ h2, steps: items.map(([label, text]) => ({ label, text })) });
const Q = (question: string, answer: string) => ({ question, answer });

export const gapPages: Record<string, Child> = Object.fromEntries([
  // ─── MASONRY ──────────────────────────────────────────────────────────────
  page("masonry-work", "lime-mortar-restoration", {
    title: "Lime Mortar Repointing NYC | Historic Brick Repair", h1: "Lime Mortar Restoration in NYC", kw: "lime mortar repointing nyc",
    meta: "Lime mortar repointing for pre-war NYC brick and brownstone: soft mortar matched to old masonry so bricks are not cracked by hard cement.",
    intro: "Lime mortar restoration means raking out failed joints on an older brick or stone wall and refilling them with a soft lime-based mix that suits the original masonry instead of fighting it.",
    blocks: [
      P("Why pre-1920s walls want lime, not hard cement",
        "Most rowhouses, tenements and churches put up before the 1920s were laid in mortar rich in lime and low in Portland cement. That old mix is softer and more porous than the brick beside it. Moisture leaves the wall through the joints, so the joints wear first, which is how the builders intended it.",
        "Fill those joints with a dense gray cement and the balance flips. Water gets trapped behind the hard bead, and each January freeze pops off brick faces while the new mortar sits there untouched. Renewing a joint is cheap. Replacing face brick on a historic wall is not."),
      LI("Scope of a lime repointing job", [
        "Judging the existing mortar's hardness, color and sand by eye or by lab analysis.",
        "Raking joints by hand, or with careful grinding, to roughly two to two and a half times their width.",
        "Mixing lime putty or natural hydraulic lime, occasionally with a little white cement where a stronger mix is specified.",
        "Packing the new mortar in layers and tooling it to the original joint profile.",
        "Cutting out earlier cement patches that are chewing up neighboring brick.",
      ]),
      LI("How you can tell the joints have failed", [
        "A house key slides into sandy, recessed joints.",
        "Brick faces are flaking right next to gray patch joints from a past repair.",
        "White salt bloom outside lines up with damp plaster inside.",
        "Fine cracks step up through the mortar around windows and lintels.",
      ]),
      P("Lime putty or NHL",
        "Lime putty mortars are the softest and most vapor-open, but they harden slowly and must be shielded from frost and quick drying. Natural hydraulic lime, sold in grades NHL 2, 3.5 and 5, sets faster and copes better with weather while giving up a bit of breathability. Which grade fits depends on how soft the brick or stone is and how exposed that elevation is.",
        "Color comes mostly from sand plus any pigment. Wet mortar always reads darker than it will dry, so test panels are left to cure before anyone signs off."),
      ST("Order of work on a lime job", [
        ["Survey.", "Walk the elevation and note damaged brick, old patches and leak spots."],
        ["Test panel.", "A small area in the chosen mix and finish, left to cure for approval."],
        ["Rake out.", "Remove decayed mortar without widening joints or chipping brick edges."],
        ["Repoint.", "Pack in lifts, tool at the right moment, then mist or cover so the lime cures slowly."],
        ["Clean.", "Brush off smears once the joints have firmed."],
      ]),
      P("Landmarks and sidewalk filings",
        "Repointing in kind is ordinarily treated as maintenance, though a sidewalk shed or a tall scaffold can bring in DOB filings. Inside a historic district, or on an individual landmark, the Landmarks Preservation Commission regulates repointing and expects a match to the original color, texture and joint shape. Expect an LPC permit before starting."),
      P("Cost factors for lime repointing",
        "Wall square footage, the share of joints that have failed, how many cement patches must be cut out, ladders versus pipe scaffold versus a swing stage, broken brick to replace, season, and any LPC review. You get a written, itemized number."),
      P("Buildings that do not need it",
        "If your building went up after the 1950s with hard modern brick, a standard Portland mix is usually fine. Brownstone owners, pre-war co-op boards and congregations with old masonry churches are the people who call for lime work."),
    ],
    faqs: [
      Q("Is lime mortar weaker than cement mortar?", "Softer, on purpose. When the joint gives before the brick, you renew the joint and keep the brick."),
      Q("Can an old building be repointed with regular mortar?", "Plenty were, and that is a big reason so many pre-war brick faces are spalling today."),
      Q("How long does lime take to harden?", "Weeks rather than days. Rain, strong sun and frost have to be kept off it meanwhile."),
      Q("Can lime work happen in winter?", "Lime must not freeze while it cures, so most crews schedule it between April and October unless the wall is tented and heated."),
      Q("Will new joints match the old color?", "Sand and pigment get adjusted on test panels until the dry color is close. Fresh joints still look brighter for a season or two."),
      Q("Do we need LPC approval?", "If the building is designated or sits in a historic district, yes in most cases. We look up the designation before quoting."),
      Q("How long do lime joints last?", "Decades on a sheltered wall. Parapets and chimneys wear out sooner."),
    ],
    related: [L("Brick grinding and pointing", "/services/masonry-work/brick-grinding-pointing"), L("Landmark facade restoration", "/services/masonry-work/landmark-facade-restoration"), L("When to repoint brick", "/blog/when-to-repoint-brick"), L("Why brownstone crumbles", "/blog/why-brownstone-crumbles"), L("Brownstone restoration", "/brownstone-restoration")],
    check: ["LPC permit requirement for repointing in historic districts.", "Rake-out depth (2 to 2.5 times joint width) matches the crew's spec."],
  }),

  page("masonry-work", "concrete-block-work", {
    title: "Concrete Block Contractor NYC | CMU Walls and Repairs", h1: "Concrete Block Work in NYC", kw: "concrete block contractor nyc",
    meta: "Concrete block (CMU) walls in NYC: garden walls, garage and backyard walls, block repairs, grouted and reinforced cores. Itemized written estimate.",
    intro: "Concrete block work is building and repairing walls of concrete masonry units (CMU), from backyard and garage walls to cellar partitions and the backup wythe behind a brick face.",
    blocks: [
      P("Block is everywhere once you look",
        "The back of a Queens garage, the yard wall between two attached houses in Canarsie, a cellar partition, the stair shaft of a 1980s apartment house: all likely CMU. It goes up fast, accepts rebar and grout, and runs cheaper than brick for walls that will be stuccoed, painted or hidden behind something else."),
      LI("Jobs we take on", [
        "Freestanding and property-line walls in yards and along driveways.",
        "Garage and shed walls, with lintels over the openings.",
        "Rebuilding cracked or leaning runs of older block.",
        "Closing up unused windows and doors.",
        "Block foundations and knee walls for porches or additions, where an engineer calls for them.",
      ]),
      LI("Trouble in existing CMU", [
        "Stair-step cracks through the bed joints after settlement or frost heave.",
        "Horizontal cracking and bowing where soil leans on a below-grade wall.",
        "Water passing straight through hollow units, since plain CMU is porous.",
        "Spalled faces and rusted bars where water has sat inside the cores.",
      ]),
      P("Choosing units and reinforcement",
        "Hollow block suits most walls. Solid or fully grouted units come in where strength or fire separation matters. Split-face and ground-face block give a finished look with no stucco. Taller or soil-holding walls get vertical bars grouted into cores plus ladder reinforcing every few courses; bar size and spacing come from a design, not from guessing.",
        "Because block drinks water, an exterior wall needs a finish plan from day one: stucco, a masonry coating, damp-proofing on the soil side, or ground-face units with a sealer."),
      ST("From footing to cap", [
        ["Site check.", "Measure, look at soil and drainage, confirm the lot line and height."],
        ["Footing.", "Dig below frost depth and pour concrete where a new wall needs one."],
        ["Lay up.", "Set units on a mortar bed, keep courses level and plumb, add steel per design."],
        ["Grout and cap.", "Fill the specified cores and cap the top so rain stays out."],
        ["Finish.", "Stucco, coating or sealer, then backfill with drainage stone if the wall holds earth."],
      ]),
      P("When DOB gets involved",
        "A new wall retaining soil above a set height, a wall that is part of a building, or a new garage generally needs DOB approval with drawings from a licensed engineer or architect. Low garden walls are often simpler, though height, location and zoning all play in. Street-visible work in a historic district may also go to LPC."),
      P("What changes a block wall quote",
        "Length and height, footing work, rebar and grout, unit type, how far materials must be carried through a narrow side yard, tearing out an old wall, and the finish. Engineering and filing fees are shown on their own lines."),
      P("Block, brick, or both",
        "Block is the practical pick when the wall will be covered, the budget is tight, or height calls for grouted steel. Brick wins where people see the wall up close or it must match the neighbors. Plenty of walls combine the two: CMU for strength, brick or stone veneer on the face."),
    ],
    faqs: [
      Q("Does a block wall need a footing?", "Any wall of real height does, poured below frost depth. Block stacked on bare soil or old paving cracks within a few winters."),
      Q("Can cracked CMU be repaired?", "Joint cracks can be repointed. A bowing or leaning wall usually needs that section rebuilt with steel."),
      Q("Is CMU waterproof?", "Not at all. Plain block soaks up rain, so the outside needs stucco, a coating or damp-proofing."),
      Q("Can stone or stucco go over block?", "Yes, block makes a good base for both, and for thin brick too."),
      Q("Does a block retaining wall need an engineer?", "Above modest heights, yes. DOB generally wants a design for retaining walls past certain limits."),
      Q("How long does a wall take?", "Mostly a function of length, height and footing cure time, since block cannot go on green concrete."),
    ],
    related: [L("Retaining walls", "/services/masonry-work/retaining-walls"), L("Foundation work", "/services/concrete-services/foundation-work"), L("Stucco repair", "/services/stucco/stucco-repair"), L("Backyard concrete", "/services/concrete-services/backyard-concrete"), L("Concrete contractor guide", "/blog/concrete-contractor-bronx-guide")],
    check: ["DOB permit thresholds for retaining and freestanding walls."],
  }),

  page("masonry-work", "brick-veneer", {
    title: "Brick Veneer NYC | Installation and Repair", h1: "Brick Veneer in NYC", kw: "brick veneer nyc",
    meta: "Brick veneer installation and repair in NYC: full-bed and thin brick over block, frame or concrete, with flashing, weeps and ties done right.",
    intro: "Brick veneer is one layer of brick tied to a backup wall instead of carrying the building's weight, and it is how nearly every modern brick wall in New York is built.",
    blocks: [
      P("Full-bed versus thin brick",
        "Full-bed veneer uses standard-depth brick in mortar with an air gap behind, held to the backup by metal ties. You see it on most newer apartment houses and many one- and two-family homes. Thin brick is a slice roughly half an inch to an inch deep, stuck to a prepared surface much like tile. It weighs little and needs no ledge, which helps on interior walls, storefronts and existing block, but it lives or dies by its bond."),
      LI("Typical veneer projects", [
        "New facades and additions on wood or steel framing.",
        "Re-facing a block garage, foundation or yard wall to match the house.",
        "Feature walls in apartments and restaurants, in thin brick.",
        "Rebuilding bulged or cracked runs of an existing veneer.",
      ]),
      LI("Failures in existing veneers", [
        "Bulges where ties rusted away or were never set at proper spacing.",
        "Leaks because mortar droppings clog the cavity and there are no weeps.",
        "Cracks at corners and along long walls with no expansion joints.",
        "Broken brick over windows where the steel angle has rusted.",
      ]),
      P("What keeps a veneer dry",
        "A veneer is a rain screen. Some water always gets through clay brick, so the wall depends on what sits behind it: a clear air space, a water-resistive barrier on the backup, through-wall flashing at the base and over every opening, and weeps that let water drain out. Ties must resist corrosion and be spaced as code requires. Expansion joints matter because fired clay grows slightly over the years while concrete and block shrink.",
        "Thin brick has no cavity, so surface prep, the right setting mortar and a sound substrate decide its lifespan."),
      ST("Laying a new veneer", [
        ["Base.", "Confirm a footing, ledge or shelf angle for full brick, or a sound flat substrate for thin brick."],
        ["Barrier and flashing.", "Weather barrier, base flashing and flashing above openings go on first."],
        ["Lay.", "Set brick with ties at the required spacing, keeping the cavity clear."],
        ["Movement joints.", "Install expansion joints and sealant where the drawings show them."],
        ["Wash down.", "Clean with a method suited to that brick."],
      ]),
      P("Filings for veneer work",
        "New exterior veneer or a facade rebuild is generally filed with DOB, and taller buildings later fall under facade inspection cycles. In historic districts LPC controls brick color, size and bond pattern. Interior thin brick usually needs nothing on its own."),
      P("Price drivers for veneer",
        "Wall area, height and access, whether a ledge or shelf angle must be added, the brick itself, how many windows and doors need flashing, removal of old veneer, and the amount of cutting at corners."),
      P("Finding a match",
        "On repairs and additions the hard part is often locating brick that matches. Salvage from the same wall, reclaimed brick and custom blends are all options; samples go up next to the wall before anything is ordered."),
    ],
    faqs: [
      Q("Is veneer real brick?", "Full veneer is ordinary brick. The name just means it does not hold the building up."),
      Q("Why is my brick wall bulging?", "Failed or missing ties, or rusting steel behind. Get a bulge looked at soon."),
      Q("Can thin brick be used outdoors?", "On a properly prepared exterior substrate with freeze-thaw rated materials, yes. Bond and drainage details matter more outside."),
      Q("What are weep holes?", "Small openings at the base and above openings that let cavity water drain out instead of into rooms."),
      Q("Can my block garage get a brick face?", "Often, if a footing or ledge can carry it. Thin brick works when there is no room for a full ledge."),
      Q("Is a permit needed?", "Usually a DOB filing for exterior veneer, plus LPC in a historic district."),
    ],
    related: [L("Brick replacement", "/services/masonry-work/brick-replacement"), L("Lintel replacement", "/services/masonry-work/lintel-replacement"), L("Facade restoration", "/services/masonry-work/facade-restoration"), L("Why is my wall leaking", "/blog/why-is-my-wall-leaking")],
    check: ["DOB filing requirements for new exterior veneer and facade rebuilds."],
  }),

  page("masonry-work", "stone-veneer", {
    title: "Stone Veneer NYC | Natural and Manufactured Stone", h1: "Stone Veneer in NYC", kw: "stone veneer nyc",
    meta: "Natural and manufactured stone veneer for NYC homes and storefronts: lath, scratch coat, flashing and drainage set up so the stone stays dry.",
    intro: "Stone veneer is a thin layer of natural or cast stone attached to a wall for its looks, and whether it survives New York winters comes down mostly to what is installed behind it.",
    blocks: [
      P("Quarried thin stone or cast product",
        "Natural thin veneer is real quarried stone sawn to about an inch thick. It weathers like stone, keeps its color and can be cut and shaped on site. Manufactured stone is pigmented concrete cast in molds. It is lighter and usually cheaper, but the color sits at or near the surface, so a chip or a cut edge can expose a gray core, and some products fade.",
        "Full-thickness stone laid with ties and a cavity is a separate, heavier system that needs a foundation ledge."),
      LI("Where people put it", [
        "Foundation skirts and porch bases on detached houses in Staten Island and Queens.",
        "Columns, chimneys and accent walls.",
        "Storefront bulkheads and entry surrounds.",
        "Outdoor kitchens, planters and garden walls over a block core.",
      ]),
      LI("Calls we get about stone veneer", [
        "Pieces working loose or dropping because the bond let go.",
        "Staining and rot behind veneer on wood-frame houses.",
        "Stone run right down into soil or paving, wicking water up.",
        "Cracked joints and missing pieces after hard winters.",
      ]),
      P("Installing adhered stone so it lasts",
        "On frame walls the assembly usually includes two layers of weather-resistive barrier or a drainage mat, corrosion-resistant lath screwed into studs, a scratch coat, then stone set in mortar with joints filled or dry-stacked. A weep screed at the bottom lets water escape, and flashing goes in at windows, decks and roof lines. Sound block or concrete can often take stone directly after cleaning and a bonding coat.",
        "Most failures we tear apart trace to skipped barrier layers, no weep screed, or stone run tight to grade."),
      ST("Steps on a stone veneer job", [
        ["Open up.", "Check the substrate; on repairs, find out what sits behind the old stone."],
        ["Prepare.", "Barrier, lath and scratch coat on framing; clean and bond coat on masonry."],
        ["Dry lay.", "Spread pieces on the ground to balance color and size."],
        ["Set and point.", "Back-butter each piece, press it home, point joints to the chosen style."],
        ["Edges.", "Caps, sills, flashing and sealant at windows and wall ends."],
      ]),
      P("Approvals for exterior stone",
        "Adding stone to a building's exterior may need a DOB filing depending on scope, and LPC must approve visible changes on landmarked buildings. Many historic districts will not accept cast stone on a front facade. We check the address before work begins."),
      P("Budget drivers for stone",
        "Natural versus cast product, square footage, the count of outside corners (corner pieces cost more), stripping failed veneer and fixing what is behind it, access, and joint style."),
      P("Reset or rebuild",
        "A few loose pieces on a dry, sound wall can be reset. When stone is falling in many spots or the wall behind is wet, the fix is to strip it and rebuild the assembly with drainage."),
    ],
    faqs: [
      Q("Is manufactured stone a good idea here?", "It holds up when installed with drainage and kept off grade. Natural stone resists chipping and fading better."),
      Q("Why are stones falling off?", "Water behind the veneer, poor surface prep or missing lath. Cure the cause before resetting."),
      Q("Can stone go over brick?", "Often, if the brick is sound and clean. Painted or sealed brick needs prep or lath first."),
      Q("What does dry-stack mean?", "Stones fit tight with little or no visible mortar, though they are still bonded behind."),
      Q("Should stone veneer be sealed?", "Not always. Some stones benefit from a breathable repellent; film-forming sealers can trap moisture."),
      Q("Can it go on an inside wall?", "Yes, on a suitable substrate, after checking weight and the wall's fire rating."),
    ],
    related: [L("Stone work", "/services/masonry-work/stone-work"), L("Brick veneer", "/services/masonry-work/brick-veneer"), L("Storefront renovation", "/services/commercial/storefront-renovation"), L("Exterior renovation", "/services/exterior-renovation")],
    check: ["Whether LPC accepts manufactured stone in specific districts; DOB filing threshold for exterior veneer."],
  }),

  page("masonry-work", "veneer-pillars", {
    title: "Brick and Stone Pillars NYC | Gate Piers and Columns", h1: "Brick and Stone Pillars in NYC", kw: "brick pillars nyc",
    meta: "Brick and stone pillars in NYC: new gate piers, stoop and porch columns, driveway pillars with caps and lights, plus rebuilding leaning ones.",
    intro: "Masonry pillars are the brick or stone piers at gates, driveways, stoops and porches; we build new ones and rebuild old ones that have cracked, leaned or lost their caps.",
    blocks: [
      P("Why pillars take a beating",
        "Walk any block in Bayside, Throgs Neck or Dyker Heights and you will see brick piers at front gates, at the ends of low walls and along driveways. They stand alone in the weather, get clipped by cars, and often carry heavy iron gates that slowly lever them out of plumb."),
      LI("New work and repairs", [
        "Gate and fence piers sized to hold swinging gates and hinges.",
        "Driveway entry piers, often wired for lights and house numbers.",
        "Porch and stoop columns faced in brick or stone around a structural core.",
        "Caps in precast concrete, limestone or bluestone.",
      ]),
      LI("Warning signs on a pier", [
        "A lean, which points to a moving footing or a gate pulling it over.",
        "Vertical cracks from rusting steel or a wet core freezing.",
        "A loose or missing cap letting rain straight into the top.",
        "Open joints and loose brick near the base where snow and salt pile up.",
      ]),
      P("Building a pier that stays plumb",
        "Every pier needs its own footing below frost depth. Setting one on a sidewalk slab or a shallow pad is the most common reason they tip. The core is usually grouted block or concrete with vertical bars, giving a solid anchor for hinges and a chase for wiring. Brick, natural stone or veneer goes on the outside. A cap that overhangs with a drip edge, set on a full mortar bed or flashing, keeps water out of the top.",
        "Veneer-faced piers cost less and let the core carry steel, but the facing must be tied or bonded properly."),
      ST("Rebuilding a pier", [
        ["Assess.", "Measure the lean and look at the footing and gate load."],
        ["Take down.", "Dismantle the failed pier and set aside good brick or stone."],
        ["Footing.", "Excavate and pour new where needed."],
        ["Core and face.", "Reinforced core with conduit, then the visible face."],
        ["Cap and gate.", "Set the cap and rehang the gate after the mortar cures."],
      ]),
      P("Sidewalk and landmark limits",
        "Piers on private property are usually simple. Anything sitting in or altering the public sidewalk falls under DOT, front-yard structures in historic districts go to LPC, and taller walls near lot lines can hit zoning height limits."),
      P("Pillar pricing factors",
        "How many piers and how big, solid versus veneer, footing work, brick or stone choice, cap material, wiring, and demolition of the old pier."),
      P("Matching the house",
        "We try to match brick or stone to the house and front wall, and suggest cap profiles that suit the street."),
    ],
    faqs: [
      Q("Why did my pier lean?", "Usually a shallow footing, or years of a heavy gate pulling on it."),
      Q("Can a leaning pier be pushed back?", "Rarely. It almost always comes down and goes back up on a proper footing."),
      Q("Can pillars have lights?", "Yes. Conduit runs through the core during the build, and a licensed electrician makes the connections."),
      Q("Which cap works best?", "One that overhangs on all sides with a drip edge. Stone and precast both do the job."),
      Q("Will my existing gate fit?", "Usually. Hinge anchors are cast into the core at the right height."),
      Q("Can old brick go back on?", "Sound brick can be cleaned and relaid, which helps the rebuilt pier blend in."),
    ],
    related: [L("Iron railings and gates", "/services/home-renovation/iron-railings"), L("Fences", "/services/masonry-work/fences"), L("Steps repair and construction", "/services/masonry-work/steps-repair-construction"), L("Stone work", "/services/masonry-work/stone-work")],
    check: ["Electrical work for pillar lights is by a licensed electrician (confirm who performs it)."],
  }),

  page("masonry-work", "commercial-masonry", {
    title: "Commercial Masonry Contractor NYC | Facades and Walls", h1: "Commercial Masonry in NYC", kw: "commercial masonry contractor nyc",
    meta: "Commercial masonry in NYC: facade repairs, brick and block walls, parapets and storefronts for owners, managers and co-op boards. Itemized scope.",
    intro: "Commercial masonry is brick, block and stone work on apartment buildings, mixed-use properties, stores, schools and offices, where schedules, tenants, insurance and filings matter as much as the trowel.",
    blocks: [
      P("Who hires us for this",
        "Property managers, co-op and condo boards, owners and general contractors bring us in for facade items from inspection reports, leaks, parapet rebuilds, interior block walls and pre-sale or refinancing repairs. The trade is the same as residential masonry. The difference is working on occupied buildings with a lot more coordination."),
      LI("Common commercial scopes", [
        "Repointing and brick replacement on multi-story elevations.",
        "Parapet, coping and cornice items flagged in facade reports.",
        "Lintel and shelf angle replacement where steel has rusted.",
        "Block partitions, shaft walls and rated walls inside.",
        "Storefront masonry, bulkheads and loading dock walls.",
      ]),
      LI("What managers usually ask for", [
        "A proposal that tracks the engineer's or architect's report line by line.",
        "Certificates of insurance naming the owner and the managing agent.",
        "A schedule that keeps entrances open and noise inside permitted hours.",
        "Photo logs and close-out paperwork for whoever files the sign-off.",
      ]),
      P("Access is the big decision",
        "On a commercial facade, how you reach the wall often costs more than the masonry. Pipe scaffold gives steady platforms for heavy, long work; a swing stage reaches tall walls without loading the sidewalk; a boom lift suits a low building with curb room. Each carries its own cost, permit path and impact on tenants. Materials follow the building: matched original brick and mortar on pre-war stock, standard units on modern ones."),
      ST("How a commercial job is run", [
        ["Documents.", "Read the inspection report, drawings or violation."],
        ["Walk.", "Confirm quantities, access and protection."],
        ["Proposal.", "Itemized to the report, with access priced separately."],
        ["Filings.", "Permits and sidewalk protection lined up with the owner's design professional."],
        ["Close-out.", "Daily clean-up, photos and paperwork for sign-off."],
      ]),
      P("City programs that usually apply",
        "Buildings over six stories fall under the Facade Inspection and Safety Program (Local Law 11), and unsafe items it finds must be repaired and re-inspected. Sheds and scaffolds need DOB permits. Landmarks need LPC approval. Swing stages must be rigged under a licensed rigger, and anyone on a supported scaffold needs DOB-required training."),
      P("Where commercial money goes",
        "Facade height and access method, item count, sidewalk protection, work-hour limits, material matching, engineering, and the months equipment stays up. A shed that lingers can eat a big share of a budget, so finishing quickly is real savings."),
      P("Have these ready",
        "The inspection report, open violations, and the building's height and address. With those in hand the first visit produces a useful scope."),
    ],
    faqs: [
      Q("Do you work from an engineer's report?", "Yes. Proposals follow the report items so the engineer can check them off."),
      Q("Can tenants stay in the building?", "Yes. Entrances get protection and the schedule is set with management."),
      Q("Who files?", "Depends on the job. Facade repairs often need a design professional; we work with yours or suggest one."),
      Q("Can you send insurance certificates?", "Certificates naming the owner and managing agent go out before mobilizing."),
      Q("Can masonry be done in winter?", "Some, under enclosures with heat. Mortar and sealant have temperature limits."),
      Q("Do you build interior block walls?", "Yes, partitions and shafts built to the drawings."),
    ],
    related: [L("Local Law 11 / FISP", "/services/violations/local-law-11"), L("Facade restoration", "/services/masonry-work/facade-restoration"), L("Parapet wall", "/services/masonry-work/parapet-wall"), L("Commercial services", "/services/commercial"), L("Commercial and multifamily renovation", "/blog/commercial-multifamily-renovation-nyc")],
    check: ["FISP threshold (more than six stories) and scaffold training/rigger license statements.", "Insurance coverage details before promising certificates."],
  }),

  page("masonry-work", "church-restoration", {
    title: "Church Restoration NYC | Masonry, Steeples and Stone", h1: "Church Masonry Restoration in NYC", kw: "church restoration nyc",
    meta: "Church masonry restoration in NYC: stone and brick repair, repointing, steeples, parapets and stained-glass openings for congregations and trustees.",
    intro: "Church restoration covers the exterior masonry of a house of worship: stone and brick walls, towers and steeples, buttresses, parapets, and the stonework around stained glass.",
    blocks: [
      P("Old, tall and carved",
        "Many of the city's churches, synagogues and mosques date from the 1800s and early 1900s and are built of brownstone, limestone, granite, brick and terra cotta. Walls are thick, towers are tall and much of the trim is carved. They were laid in soft mortar and many carry decades of harder patching. Money is usually raised in stages, so a plan that tackles the worst first matters a lot."),
      LI("What we usually find", [
        "Eroded mortar on towers and gable ends, which take the worst weather.",
        "Spalling brownstone and sandstone, especially carved pieces.",
        "Loose finials, pinnacles and coping.",
        "Leaks at roof-to-wall joints and at gutters hidden behind parapets.",
        "Rusted iron cramps cracking the stone around them.",
      ]),
      P("Repair choices",
        "Joints are repointed in mortar matched to the original, usually lime-rich. Damaged stone can be patched with mineral repair mortars, cut out and replaced with a new piece (a dutchman), or pinned with stainless steel. Anything loose up high is secured first. Cleaning uses the gentlest method that works, since grit blasting wrecks stone faces. Patching costs less and suits small defects; new stone lasts longer and costs more."),
      ST("A phased plan", [
        ["Survey.", "Hands-on inspection from a lift or rope access, with photos."],
        ["Make safe.", "Secure or take down anything that could fall."],
        ["Stop water.", "Roof edges, parapets, flashing and the worst joints come first."],
        ["Masonry.", "Repointing and stone repair elevation by elevation."],
        ["Clean.", "A gentle wash once repairs are finished."],
      ]),
      P("Landmarks, permits and grants",
        "A good number of New York churches are individual landmarks or sit in historic districts, so exterior work usually needs an LPC permit with materials reviewed. Scaffolds and sheds need DOB permits, and tall buildings fall under facade inspection rules. Congregations applying for preservation grants should ask the funder what documentation it wants."),
      P("Around services and events",
        "Noise, dust and staging are planned around worship, weddings, funerals and community programs, with entrances kept open under protection."),
      P("What sets a church budget",
        "Tower height and special scaffolding, stone type, amount of carving, LPC review, phasing over several seasons, and replacement versus patching. Phases are itemized so boards can fund them one at a time."),
      P("Interior damage is a clue",
        "Falling plaster inside usually means water is coming through the walls or roof edge. Repairing the outside first keeps interior work from being wasted."),
    ],
    faqs: [
      Q("Is our church landmarked?", "Search the address on the LPC map. Designation or a historic district means exterior work needs LPC approval."),
      Q("Can we do it in stages?", "Most church projects are phased by priority and funding."),
      Q("Do you fix stained glass?", "We handle masonry and sealing around the openings. Glass goes to stained-glass studios."),
      Q("Can old stone be matched?", "Often, with stone from similar quarries or tinted repair mortar."),
      Q("Will scaffolding block the doors?", "A shed or covered walkway keeps entrances usable."),
      Q("Why is plaster coming down inside?", "Usually water through the wall or roof edge. Fix the exterior first."),
    ],
    related: [L("Landmark facade restoration", "/services/masonry-work/landmark-facade-restoration"), L("Lime mortar restoration", "/services/masonry-work/lime-mortar-restoration"), L("Limestone restoration", "/services/masonry-work/limestone-restoration"), L("Terra cotta facade repair", "/services/masonry-work/terracotta-facade-repair"), L("Facade restoration guide", "/blog/facade-restoration-nyc-guide")],
    check: ["Confirm the company performs church/tower work and which access methods (rope access, lifts) it offers.", "LPC approval statements."],
  }),

  page("masonry-work", "structural-crack-repair", {
    title: "Masonry Crack Repair NYC | Brick Wall Cracks Fixed", h1: "Masonry Wall Crack Repair in NYC", kw: "brick wall crack repair nyc",
    meta: "Cracked brick or block walls in NYC: we find the cause, then stitch, rebuild or repoint so the crack stays closed. Engineer involved when needed.",
    intro: "Masonry crack repair means working out why a brick, stone or block wall cracked, fixing that cause, then closing the crack with stitching, rebuilding or repointing so it does not reopen.",
    blocks: [
      P("Reading the crack first",
        "A short hairline crack following mortar is often shrinkage or seasonal movement. A crack that is wide, growing, runs through brick rather than joints, or shows up alongside sloping floors and sticking windows points to something bigger. No repair holds until the cause is known."),
      LI("Patterns and likely causes", [
        "Stair-step cracks near a corner: settlement under part of the wall.",
        "Vertical cracks near the ends of long walls: thermal or moisture movement with no expansion joint.",
        "Diagonals from window corners: lintel trouble or settlement.",
        "Horizontal cracks with bowing: rusting steel, failed ties, or soil pushing on a cellar wall.",
        "Cracks around beams or shelf angles: rust jacking, where expanding rust shoves masonry apart.",
      ]),
      P("Fixes and their limits",
        "Helical stainless bars grouted into slots cut along the joints (crack stitching) reconnect a wall across the crack with little demolition. Rebuilding is the answer when brick is broken or the wall is out of plumb. Rusted lintels and shelf angles must be exposed and treated or replaced, then the masonry relaid. Where a wall is pulling away from the floors, helical ties into the framing can pin it back. Epoxy injection suits some concrete and solid masonry but not walls that need to move or breathe."),
      ST("Working through a crack repair", [
        ["Look and measure.", "Width, length, both faces of the wall, photos."],
        ["Monitor.", "Gauges show whether it is still opening."],
        ["Engineer.", "Large or active cracks go to a licensed engineer who specifies the fix."],
        ["Repair.", "Stitching, rebuilding, ties or lintel work as specified."],
        ["Blend.", "Repoint with matched mortar."],
      ]),
      P("Agencies with a say",
        "Rebuilding bearing walls or swapping lintels usually needs a DOB permit filed by a design professional. Cracks in a Local Law 11 report have to be repaired and the filing updated. HPD can write violations for cracked walls in residential buildings, and LPC reviews visible changes in historic districts."),
      P("Crack repair cost drivers",
        "Cause and size, any steel replacement, wall height and access, engineering and filing, brick matching, and finishing work on the inside face."),
      P("When not to wait",
        "Falling brick, a wall that has visibly shifted, or a crack that opens over a few weeks needs attention now, with the area below fenced off."),
    ],
    faqs: [
      Q("Can I caulk the crack?", "It hides the symptom, rarely matches, and often lets water in behind it."),
      Q("How can I tell if it is still moving?", "A crack gauge or pencil marks with dates, checked over several weeks."),
      Q("Is an engineer needed?", "For wide, active or structural cracks, yes. Small joint cracks usually not."),
      Q("What is crack stitching?", "Stainless bars grouted into cut joints across the crack, tying both sides together."),
      Q("Will insurance pay?", "Depends on the policy and cause. Settlement and wear are often excluded; ask your carrier."),
      Q("Can rust really split a wall?", "Yes. Rust takes up several times the volume of the steel it replaces."),
    ],
    related: [L("Structural repairs", "/services/home-renovation/structural-repairs"), L("Lintel replacement", "/services/masonry-work/lintel-replacement"), L("Foundation repair guide", "/blog/structural-foundation-repair-new-york"), L("Brick replacement", "/services/masonry-work/brick-replacement"), L("HPD violations", "/services/violations/hpd-violations")],
    check: ["Statements about DOB permits for structural masonry repair and HPD violations for cracked walls."],
  }),

  page("masonry-work", "facade-cleaning", {
    title: "Facade Cleaning NYC | Brick and Stone Cleaning", h1: "Facade Cleaning in NYC", kw: "facade cleaning nyc",
    meta: "Brick and stone facade cleaning in NYC: soot, graffiti, efflorescence and paint removed with the gentlest method that works, without scarring.",
    intro: "Facade cleaning takes soot, grime, stains, salt bloom and old coatings off brick, stone and terra cotta using the mildest method that gets the result, so the surface survives.",
    blocks: [
      P("Clean without scarring",
        "City masonry builds up decades of carbon, crust and growth. Cleaning makes a building look cared for and lets masons see cracks and bad joints. Heavy pressure or grit blasting, though, strips the fired skin off brick and the face off soft stone, leaving it thirstier and quicker to decay. That skin never comes back."),
      LI("What comes off", [
        "Soot and pollution crust on brick, brownstone, limestone and granite.",
        "Efflorescence, the white salt bloom pushed out by moisture.",
        "Mortar smears and staining from earlier repairs.",
        "Paint and coatings, where the owner wants bare masonry.",
        "Graffiti, rust streaks, moss and algae.",
      ]),
      P("Mildest method first",
        "Low-pressure rinsing with soft brushes handles light dirt. Steam or heated low-pressure water lifts grease and growth without chemicals. Detergents and masonry cleaners matched to the material break down soot; acid cleaners suit some brick yet etch limestone and marble. Poultices pull out deep stains. Strippers take paint off in rounds. Fine abrasive systems come out only where testing proves they do no harm."),
      ST("Sequence on a cleaning job", [
        ["Identify.", "Brick, stone type and coatings each react differently."],
        ["Test.", "Small hidden patches, left to dry and compared."],
        ["Protect.", "Cover windows, plantings, sidewalk and drains."],
        ["Work top down.", "Section by section, rinsing thoroughly."],
        ["Review.", "Catch missed spots and list defects that turned up."],
      ]),
      P("Runoff, lead and landmarks",
        "Chemical runoff cannot simply be hosed into storm drains; DEP regulates what goes into the sewer system. Stripping paint on older buildings may disturb lead, which brings in EPA lead-safe rules for homes and child-occupied spaces built before 1978. Landmarked buildings need LPC sign-off, and LPC generally turns down harsh methods. Sidewalk scaffolds need DOB permits."),
      P("How cleaning is priced",
        "Facade area and height, how dirty it is, the material, coating removal, number of test areas, access, and protection for windows and neighbors."),
      P("Clean before repairs",
        "Cleaning ahead of repointing shows the wall's real condition and gives a true color target for mortar and patching."),
      P("Sealers afterward",
        "A breathable water repellent suits some porous masonry. Others are better left bare; we judge wall by wall."),
    ],
    faqs: [
      Q("Will a pressure washer hurt brick?", "High pressure can. Masonry cleaning mostly uses low pressure with the right cleaner."),
      Q("Can paint come off brick?", "Usually, with strippers in stages, though paint that soaked deep may leave a ghost."),
      Q("What are white stains on brick?", "Salt bloom carried out by moisture. Find the moisture source too."),
      Q("Can landmarks be cleaned?", "Yes, with LPC approval and tested gentle methods."),
      Q("How long does it stay clean?", "Traffic, trees and exposure decide; many owners repeat after several years."),
      Q("Do you take off graffiti?", "Yes, choosing a remover that suits the masonry and paint."),
    ],
    related: [L("Facade restoration", "/services/masonry-work/facade-restoration"), L("Power washing", "/services/painting/power-washing"), L("Limestone restoration", "/services/masonry-work/limestone-restoration"), L("Asbestos and lead paint", "/services/violations/asbestos-lead-paint")],
    check: ["DEP runoff/discharge statement and LPC cleaning guidance."],
  }),

  page("masonry-work", "terracotta-facade-repair", {
    title: "Terra Cotta Facade Repair NYC | Restoration", h1: "Terra Cotta Facade Repair in NYC", kw: "terra cotta repair nyc",
    meta: "Terra cotta facade repair in NYC: cracked and spalled units patched, pinned or replaced, rusted anchors fixed, glaze and joints restored.",
    intro: "Terra cotta repair restores the glazed or unglazed fired-clay units on many pre-war NYC facades, fixing cracked pieces and the rusted anchors that usually cause the cracking.",
    blocks: [
      P("A pre-war cladding",
        "From roughly the 1880s through the 1930s, architectural terra cotta dressed cornices, window surrounds, spandrels and entire facades across Manhattan, Brooklyn and the Bronx. The units are hollow, often glazed, and hung on a steel frame or masonry backup with iron or steel clips. The clay itself is durable. Trouble starts when water gets inside the units or reaches the anchors."),
      LI("Typical failures", [
        "Cracked pieces, often from rusting anchors swelling inside.",
        "Crazed or spalled glaze that lets water into the clay body.",
        "Open joints at the tops of cornices and sills that fill units with water.",
        "Displaced pieces, a falling hazard and a common inspection finding.",
        "Old cement patches or paint that trap moisture.",
      ]),
      P("Patch, pin or replace",
        "Small spalls and glaze losses can be patched with compatible mortars and coatings, which is cheaper but may not match glaze shine. Cracked but stable pieces can be pinned with stainless steel and the cracks sealed. Badly damaged units are replaced, either with new terra cotta made to match (long lead time, best look) or with cast stone or glass-fiber reinforced concrete (faster, different up close). Rusted anchors are cleaned and coated or swapped for stainless."),
      ST("How we approach terra cotta", [
        ["Hands-on survey.", "Sound each unit to find hollow and loose pieces."],
        ["Secure.", "Remove or strap anything that could drop."],
        ["Record.", "Photos, profile drawings and molds for replacements."],
        ["Repair.", "Anchors, pinning, patching and new units."],
        ["Seal.", "Repoint and seal joints so water stays out."],
      ]),
      P("FISP and LPC",
        "Terra cotta on buildings over six stories is examined under Local Law 11, where loose or cracked units are frequent unsafe findings. On landmarks, LPC must approve the work and looks hard at substitute materials. Scaffolds and sheds need DOB permits, and many repairs are filed through a design professional."),
      P("Schedule and cost drivers",
        "Number of damaged units, custom replacements, anchor condition, height, LPC review and how long scaffolds and sheds stay up. New-unit lead time often sets the whole schedule."),
      P("Cheapest prevention",
        "Keeping joints and the tops of projections sealed and draining is what keeps terra cotta in service."),
      P("Painted units",
        "Paint over terra cotta can hold water in. Removal or a breathable coating may be part of the repair."),
    ],
    faqs: [
      Q("Can broken terra cotta be matched?", "Yes, by casting new units from molds or using substitutes, with glaze color checked on samples."),
      Q("Why do pieces crack?", "Rusting anchors inside, and water coming in through open joints."),
      Q("Is cast stone acceptable?", "Sometimes. On landmarks LPC decides; elsewhere it is cost versus appearance."),
      Q("Is a cracked unit dangerous?", "Loose or shifted units can fall. Have them checked and secured promptly."),
      Q("How long do new units take?", "Custom terra cotta has long lead times; ask the manufacturer for current estimates."),
      Q("Can terra cotta be painted?", "It can, but paint often holds moisture. Breathable coatings are preferred."),
    ],
    related: [L("Cornice repair", "/services/masonry-work/cornice-repair"), L("Local Law 11 / FISP", "/services/violations/local-law-11"), L("Landmark facade restoration", "/services/masonry-work/landmark-facade-restoration"), L("FISP guide", "/blog/local-law-11-nyc-fisp-guide")],
    check: ["Confirm the company does terra cotta work and its supplier relationships; LPC statements."],
  }),

  page("masonry-work", "fire-escape-repair", {
    title: "Fire Escape Repair NYC | Steel, Stairs and Anchors", h1: "Fire Escape Repair in NYC", kw: "fire escape repair nyc",
    meta: "Fire escape repair in NYC: rusted platforms, stairs, ladders, brackets and wall anchors repaired so they pass inspection and stay safe to use.",
    intro: "Fire escape repair fixes rusted or damaged steel on an exterior fire escape: platforms, stairs, drop ladders, railings, brackets and the anchors holding it to the wall.",
    blocks: [
      P("Old steel, little use",
        "Most fire escapes in the city are decades old, iron or steel, and soaked by rain, snow and salt. Paint wears thin, rust starts at joints and where steel enters brick, and anchors corrode in the wall. Since nobody uses them day to day, damage goes unnoticed until an inspection, an HPD violation, or a failure. Where a fire escape is a required exit, it has to work every day."),
      LI("Damage we repair", [
        "Rusted or holed platform slats and stair treads.",
        "Loose railings and corroded connections.",
        "Drop ladders and counterweights that stick or are missing parts.",
        "Brackets and anchors pulling out of cracked brick.",
        "Rust-stained, cracked masonry at anchor points.",
      ]),
      P("How the repairs are done",
        "Bad pieces are cut out and replaced with new steel, bolted or welded to match the original. Brackets and anchors are reset in sound masonry and the surrounding brick rebuilt. Afterward the steel is scraped, primed and painted. If a design professional finds the structure unsafe, load testing or repairs to drawings may follow. Welding on site needs fire precautions and properly certified workers."),
      ST("Repair sequence", [
        ["Inspect.", "Every level, connection and anchor, with photos."],
        ["Scope.", "A design professional reviews and specifies where needed."],
        ["File.", "Permits before structural work."],
        ["Repair.", "New steel members, reset anchors, masonry rebuilt."],
        ["Paint.", "Prep and coat, then any re-inspection."],
      ]),
      P("FISP, HPD, DOB and FDNY",
        "On buildings over six stories, fire escapes are examined during the Local Law 11 facade cycle. HPD can write violations for defective or blocked fire escapes in residential buildings. Structural repairs typically need a DOB permit through a design professional. Hot work on site needs FDNY-certified workers and a fire watch where required."),
      P("What a fire escape repair costs depends on",
        "Floors and levels, extent of rust, repair versus replacement of parts, anchor and masonry work, access and protection below, painting and engineering."),
      P("Condition check without a report",
        "We can walk the fire escape and give a written list of what we see. A formal FISP report must be signed by a qualified exterior wall inspector, not a contractor."),
      P("Simple upkeep",
        "Repaint on a regular cycle and keep platforms clear of plants, storage and air conditioners."),
    ],
    faqs: [
      Q("Who must fix a fire escape?", "The owner. Tenants can report problems to the owner or 311."),
      Q("Is rust on a fire escape dangerous?", "Surface rust is a warning. Holes, loose rails or pulled anchors are hazards."),
      Q("Can a fire escape be taken off?", "Only where other legal exits exist and DOB approves, which takes a design professional and a filing."),
      Q("Does repair need a permit?", "Structural repair usually does. Painting alone usually does not."),
      Q("How often should it be repainted?", "Every few years depending on exposure; peeling paint is the signal."),
      Q("Can the drop ladder be fixed?", "Yes, including counterweights, hinges and missing parts."),
    ],
    related: [L("Fire escape painting", "/services/masonry-work/fire-escape-painting"), L("Fire escape installation", "/services/masonry-work/fire-escape-installation"), L("Fire escape painting guide", "/blog/fire-escape-painting-nyc-guide"), L("Local Law 11 / FISP", "/services/violations/local-law-11"), L("HPD violations", "/services/violations/hpd-violations")],
    check: ["Fire escapes inspected under FISP; HPD violation authority; DOB permit for structural repairs; FDNY certificate of fitness for hot work.", "Confirm who does welding and holds certificates."],
  }),

  page("masonry-work", "fire-escape-installation", {
    title: "Fire Escape Replacement NYC | New Steel to Drawings", h1: "Fire Escape Installation and Replacement in NYC", kw: "fire escape installation nyc",
    meta: "Fire escape replacement and fabrication in NYC: new platforms, stairs and ladders built to engineer drawings and filed with DOB before work begins.",
    intro: "Fire escape installation in NYC nearly always means replacing an existing one, or large parts of it, with new steel built to a design professional's drawings and filed with DOB.",
    blocks: [
      P("Patching versus starting over",
        "Repairs make sense when damage is local. Once rust has spread through most platforms, stairs and brackets, or anchors have failed in many spots, replacement can cost less over time than patch after patch. New buildings rely on interior stairs, so a fire escape on a building that never had one is unusual; talk to an architect before planning one."),
      LI("Parts of a replacement", [
        "Drawings matched to the building and current code.",
        "Shop fabrication of platforms, stairs, railings and ladders.",
        "Staged removal of the old structure so exits stay usable where possible.",
        "New brackets set into repaired brick.",
        "Primer and finish, or hot-dip galvanizing where specified.",
      ]),
      LI("Settle these early", [
        "Which apartments depend on it as a second way out.",
        "How tenants exit while work is underway.",
        "Curb or yard access for a crane, lift and deliveries.",
        "Whether masonry around the anchors needs work first.",
      ]),
      P("Painted or galvanized",
        "Painted steel is standard and easy to match to existing details. Galvanized steel holds off rust far longer but costs more and needs special prep if it will be painted. Bolted connections make swapping parts easier later; welded ones look cleaner. The right mix follows the building's exposure and the owner's maintenance habits."),
      ST("Getting a new fire escape up", [
        ["Survey and drawings.", "Measure and have the design professional draw it."],
        ["Approvals.", "DOB permit, plus LPC if landmarked."],
        ["Fabricate.", "Steel built off site to approved drawings."],
        ["Install.", "Old sections out, new ones in, level by level."],
        ["Sign-off.", "Paint, inspections and permit close-out."],
      ]),
      P("Who regulates it",
        "DOB permits new and replacement fire escapes. HPD enforces their condition in residential buildings. FDNY rules govern cutting and welding. LPC approves street-facing changes on landmarks."),
      P("Replacement budget drivers",
        "Height, number of levels and stairs, finish, anchor masonry, access, tenant protection, engineering and permits, and fabrication lead time."),
      P("Ask about licenses",
        "This work mixes structural steel, welding, rigging and masonry. Ask any contractor which licenses and certificates their crew holds for each part."),
    ],
    faqs: [
      Q("Can a new building have a fire escape?", "Current codes rely on interior exit stairs, so new ones are mostly replacements on older buildings."),
      Q("Is a permit required?", "Yes, a DOB permit with drawings."),
      Q("How do tenants get out during the work?", "Work is staged so exits stay available, or alternatives are set up in advance."),
      Q("Is galvanizing worth it?", "It stretches the time between paint jobs, at a higher upfront cost."),
      Q("Can we replace only some parts?", "Often. Full replacement is for widespread decay."),
      Q("Who designs it?", "A licensed engineer or architect."),
    ],
    related: [L("Fire escape repair", "/services/masonry-work/fire-escape-repair"), L("Fire escape painting", "/services/masonry-work/fire-escape-painting"), L("Renovation permits in NYC", "/blog/renovation-permits-nyc-dob"), L("DOB permits", "/services/violations/dob-permits")],
    check: ["Whether the company fabricates/installs fire escapes or subcontracts; DOB permit requirement; current code position on new fire escapes."],
  }),

  // ─── STUCCO ───────────────────────────────────────────────────────────────
  page("stucco", "stucco-removal-replacement", {
    title: "Stucco Removal and Replacement NYC | New Stucco", h1: "Stucco Removal and Replacement in NYC", kw: "stucco replacement nyc",
    meta: "Stucco removal and replacement in NYC: failed stucco stripped to the wall, damage behind it fixed, then new lath, scratch, brown and finish coats.",
    intro: "Stucco replacement means stripping failed stucco to the wall, fixing whatever is behind it, and putting on a new system with proper drainage and flashing.",
    blocks: [
      P("When patches stop working",
        "Patching is fine for local damage on a dry wall. When cracks run across whole elevations, big areas sound hollow under a knuckle, or stains and soft spots show inside, the problem is behind the stucco. A patch over a wet or detached base buys a season or two at most."),
      LI("Signs it is time to strip", [
        "Large hollow or bulging areas where the coat has let go.",
        "Cracking everywhere and pieces dropping off.",
        "Rot or mold behind the stucco on frame houses.",
        "Leaks at windows that patching never stopped.",
        "Layers of old patches and paint that no longer bond.",
      ]),
      P("Systems compared",
        "Masonry walls can often take stucco directly after cleaning and a bonding agent, in two or three coats. Wood frame gets a three-coat system over weather barrier and metal lath, with a weep screed at the base. One-coat fiber-reinforced stucco is faster but thinner. Acrylic finishes resist cracking and come in many colors; cement finishes breathe better and patch more easily later. EIFS is a separate foam-insulated system with its own drainage needs."),
      ST("Tear-off to finish coat", [
        ["Test cuts.", "Small openings reveal the condition underneath."],
        ["Strip.", "Old stucco and lath off, windows and plants protected."],
        ["Fix the base.", "Sheathing, masonry and flashing at windows and roof lines."],
        ["New coats.", "Barrier, lath and weep screed, then scratch, brown and finish with cure time between."],
        ["Close out.", "Control joints, sealant at openings, clean-up."],
      ]),
      P("Permits and hidden hazards",
        "Replacing exterior cladding may need a DOB filing depending on building and scope, and landmarked buildings need LPC approval. Older stucco and paint can contain lead, and buildings must be checked for asbestos before permitted demolition; certified firms handle any regulated material."),
      P("Replacement cost drivers",
        "Wall area and height, damage found behind, system choice, texture and color, number of openings, scaffolding and disposal."),
      P("Season",
        "Cement stucco needs moderate temperatures to cure, so most exterior work runs spring through fall."),
      P("Picking a texture",
        "Smooth, sand float and heavier dash finishes are all possible. Sample boards let you see texture and color before the last coat."),
    ],
    faqs: [
      Q("Can new stucco go over old?", "Only if the old coat is sound and bonded. Hollow or cracked stucco has to come off."),
      Q("How long does replacement take?", "Size and cure time between coats set the pace, and weather can stretch it."),
      Q("What is a weep screed?", "A metal strip at the bottom edge on frame walls that lets trapped water drain."),
      Q("Is acrylic finish better?", "It cracks less and holds color. Cement finishes breathe and patch more easily."),
      Q("Will you find damage underneath?", "Often some. Test cuts give a better read before the price is final."),
      Q("Can stucco go on in winter?", "Only with enclosures and heat; most work happens in warmer months."),
    ],
    related: [L("Stucco repair", "/services/stucco/stucco-repair"), L("Stucco vs EIFS", "/blog/stucco-vs-eifs"), L("Stucco waterproofing", "/services/stucco/stucco-waterproofing"), L("Exterior wall waterproofing", "/services/waterproofing/exterior-wall-waterproofing")],
    check: ["DOB filing threshold for replacing exterior cladding; asbestos survey requirement before permitted demolition."],
  }),

  page("stucco", "stucco-waterproofing", {
    title: "Stucco Waterproofing NYC | Sealing Stucco Walls", h1: "Stucco Waterproofing in NYC", kw: "stucco waterproofing nyc",
    meta: "Stucco waterproofing in NYC: cracks routed and sealed, flashing fixed at windows and roofs, then breathable elastomeric or repellent coatings.",
    intro: "Stucco waterproofing keeps rain out of stucco walls by sealing cracks, fixing flashing at openings, and applying a coating that sheds water while letting the wall dry.",
    blocks: [
      P("Where the water really enters",
        "Stucco is cement and soaks up water, and hairline cracks let in more. The worst leaks, though, are at transitions: windows, doors, roof edges, decks, pipe penetrations, and the bottom edge where stucco meets soil or pavement. Fixing those details does more than any coating."),
      LI("Clues that water is getting in", [
        "Dark streaks that linger after rain.",
        "Stains, peeling paint or mold on the inside of outside walls.",
        "Cracked stucco around window corners and dried-out sealant.",
        "White salt bloom on the face.",
        "Blistered paint on the stucco itself.",
      ]),
      P("Elastomeric or penetrating",
        "Cracks are opened and filled with flexible patch or sealant first. Missing flashing at window heads, sills and roof-wall joints is added or rebuilt. Then one of two coating families goes on. Elastomerics are thick and stretchy, bridge hairlines and add color, but can trap moisture on a wall that is already wet. Silane and siloxane repellents soak in, leave the look unchanged and breathe well, but will not bridge cracks. The wall's condition and exposure decide."),
      ST("Waterproofing steps", [
        ["Find entry points.", "Inspection, and spray testing where needed."],
        ["Prep.", "Wash and remove loose paint and patches."],
        ["Details.", "Seal cracks, rebuild flashing, redo sealant joints."],
        ["Coat.", "Apply at the specified coverage rate."],
        ["Verify.", "Check after the next heavy storm."],
      ]),
      P("Permits and mold",
        "Coating and sealing are usually maintenance with no permit, though scaffolds or sidewalk protection may need one. LPC approves color or finish changes on landmarks. Where leaks caused mold in larger apartment buildings, NYC has assessment and remediation rules handled by licensed mold professionals."),
      P("Waterproofing price factors",
        "Wall area and height, crack count, flashing repairs, coating type, access and surface prep."),
      P("When a coating will not save it",
        "Hollow stucco, pieces falling, or rotting sheathing behind mean replacement, not a coating. We tell you so."),
      P("Keeping it dry",
        "Re-seal joints at windows and doors every several years and recoat when the finish wears thin."),
    ],
    faqs: [
      Q("Is stucco waterproof?", "No. It sheds most rain but absorbs water and depends on flashing and coatings."),
      Q("Should I use elastomeric paint?", "On cracked walls that are dry, it helps. On damp walls a breathable repellent is safer."),
      Q("Why does stucco leak at windows?", "Usually failed sealant or missing flashing at the window, not the stucco face."),
      Q("Can hairlines be ignored?", "They are common, but sealing them before coating helps keep water out."),
      Q("How long does a coating last?", "Several years to over a decade depending on product and exposure."),
      Q("Can the color be matched?", "Elastomerics can be tinted. Clear repellents leave color unchanged."),
    ],
    related: [L("Stucco repair", "/services/stucco/stucco-repair"), L("Exterior wall waterproofing", "/services/waterproofing/exterior-wall-waterproofing"), L("Window caulking", "/services/masonry-work/window-caulking"), L("Why is my wall leaking", "/blog/why-is-my-wall-leaking")],
    check: ["NYC mold rules (Local Law 61 of 2018 / Local Law 55) apply to the right building sizes."],
  }),

  page("stucco", "stucco-painting", {
    title: "Stucco Painting NYC | Exterior Stucco Paint", h1: "Stucco Painting in NYC", kw: "stucco painting nyc",
    meta: "Exterior stucco painting in NYC: cracks patched, surface cleaned and primed, then breathable masonry paint or elastomeric coating applied.",
    intro: "Stucco painting is recoating exterior stucco with masonry paints that bond to cement and let moisture out, after cracks and loose spots have been repaired.",
    blocks: [
      P("Why paint peels off stucco",
        "Most peeling comes from moisture and poor prep, not the brand on the can. Paint over dirty, chalky or damp stucco does not grip. Fresh stucco is highly alkaline and burns many paints if coated too soon. A dense, non-breathing film on a wall that takes on water will blister as the water tries to leave."),
      LI("What a paint job includes", [
        "Low-pressure washing to strip dirt, chalk and growth.",
        "Scraping loose paint and patching cracks and hollow spots.",
        "Masonry primer on patches and bare areas.",
        "Two finish coats of masonry paint, or elastomeric where cracks need bridging.",
        "Trim painting and protection of windows, plantings and paving.",
      ]),
      LI("Time to repaint when", [
        "A hand comes away chalky.",
        "Paint is peeling, blistering or badly faded.",
        "Hairlines show through the film.",
        "Rust, water or growth stains won't wash off.",
      ]),
      P("Choosing a paint",
        "100 percent acrylic masonry paint is the usual pick: it breathes, flexes a little and holds color. Elastomerics are much thicker and bridge hairlines but want a dry wall or they blister. Silicate mineral paints bond chemically with cement and breathe very well, best on unpainted surfaces. Rough textures soak up more paint than smooth ones."),
      ST("How the painting goes", [
        ["Check.", "Moisture, cracks and loose areas."],
        ["Wash and patch.", "Clean, let dry, scrape and repair."],
        ["Prime.", "Masonry primer where needed."],
        ["Two coats.", "Spray, roll or brush, back-rolled into the texture."],
        ["Walk-through.", "Touch-ups and clean-up."],
      ]),
      P("Lead rules and landmark color",
        "In homes and child-occupied facilities built before 1978, disturbing paint falls under the EPA Renovation, Repair and Painting rule, which calls for a certified firm and lead-safe practices. Local Law 1 adds requirements for many older NYC apartment buildings. LPC approves color changes on landmarks."),
      P("Paint job price factors",
        "Wall area and height, texture, crack and patch work, number of colors and trim, paint system, access and lead-safe requirements."),
      P("Weather window",
        "Paint needs dry surfaces and temperatures within the label range, so most stucco painting runs from spring to early fall."),
    ],
    faqs: [
      Q("Can new stucco be painted right away?", "Let it cure, often several weeks, or use a primer made for fresh masonry."),
      Q("What paint suits stucco?", "Acrylic masonry paint for most walls; elastomeric for crack bridging on dry walls."),
      Q("Why is my stucco paint peeling?", "Moisture, poor cleaning, or a paint that does not breathe."),
      Q("Spray or roll?", "Usually both: spray for coverage, then back-roll into the texture."),
      Q("Can painted stucco go back to bare?", "Stripping stucco is hard. A mineral or matching finish coat is often simpler."),
      Q("Is lead a concern?", "On pre-1978 homes, yes, and lead-safe practices apply when old paint is disturbed."),
    ],
    related: [L("Exterior painting", "/services/painting/exterior-painting"), L("Stucco repair", "/services/stucco/stucco-repair"), L("Stucco waterproofing", "/services/stucco/stucco-waterproofing"), L("Asbestos and lead paint", "/services/violations/asbestos-lead-paint")],
    check: ["Confirm the company is an EPA RRP-certified firm before stating lead-safe work in-house."],
  }),

  // ─── CONCRETE ─────────────────────────────────────────────────────────────
  page("concrete-services", "asphalt-driveway-blacktop", {
    title: "Asphalt Driveway Paving NYC | Blacktop Installation", h1: "Asphalt Driveway Paving in NYC", kw: "asphalt driveway nyc",
    meta: "Asphalt and blacktop driveways in NYC: excavation, compacted stone base, hot-mix paving, resurfacing and sealcoating for homes in the outer boroughs.",
    intro: "Asphalt driveway paving is hot-mix blacktop laid over a compacted stone base, the most common driveway surface on detached and semi-attached homes in Queens, Staten Island, the Bronx and Brooklyn.",
    blocks: [
      P("Blacktop or concrete",
        "Asphalt flexes, goes down quickly and usually costs less up front. You can drive on it sooner and repair it by patching or overlaying. It wants sealcoat every few years and softens a little in July heat. Concrete lasts longer with less upkeep but costs more and is hard to repair invisibly. Plenty of owners pick asphalt for a long driveway and concrete or pavers near the house."),
      LI("Driveway services", [
        "New driveways with excavation and stone base.",
        "Full tear-out of broken driveways down to subgrade.",
        "Overlays where the existing base is sound.",
        "Pothole and utility-trench patching.",
        "Sealcoating and crack filling.",
      ]),
      LI("What goes wrong", [
        "Alligator cracking over a weak or wet base.",
        "Potholes where puddles froze.",
        "Dips over old trenches or soft fill.",
        "Crumbling edges with no curb or edging.",
        "Water running toward the garage instead of away.",
      ]),
      P("Base first",
        "The part you never see decides how long it lasts. Old material comes out, subgrade is graded and compacted, and crushed stone goes down and gets compacted again. Hot-mix asphalt follows, often a binder course and a top course, rolled while hot. Slope carries water away from the house toward a drain or the street. An overlay only holds where the base is solid; otherwise old cracks reflect through."),
      ST("Paving day and before", [
        ["Visit.", "Measure, check drainage and probe the existing base."],
        ["Dig out.", "Remove old surface and soft soil."],
        ["Stone.", "Grade, compact subgrade, place and compact stone."],
        ["Pave.", "Lay and roll asphalt to thickness and slope."],
        ["Wait.", "Keep cars off as advised; sealcoat later."],
      ]),
      P("Curb cuts and front yards",
        "Private property work is usually simple. The curb cut and the strip of sidewalk to the street fall under DOT, and adding or changing a curb cut needs DOB and DOT approval and must meet zoning. Paving over front yards is limited in many residential zones, so check before paving a yard. Don't drain onto a neighbor's lot."),
      P("Driveway cost drivers",
        "Area, demolition, base depth, number of courses, drainage, edging, curb and sidewalk work, and room for trucks and rollers."),
      P("Making it last",
        "Sealcoat every few years, fill cracks before winter, and keep heavy trucks off fresh asphalt on hot days."),
    ],
    faqs: [
      Q("When can I park on new asphalt?", "Cars usually after a few days, longer in heat. You get specific advice for your job."),
      Q("Can you pave over my old driveway?", "If the base is sound and drainage works, an overlay is possible. Otherwise remove it."),
      Q("How often to sealcoat?", "Every few years depending on traffic and sun."),
      Q("Is a permit needed?", "Private-lot work often not; curb cuts and sidewalk work need City approval."),
      Q("Can paving happen in winter?", "Hot-mix needs mild weather; most is done spring to fall."),
      Q("Why is it cracking?", "Water in the base, or a base that was too thin."),
    ],
    related: [L("Driveway replacement", "/services/concrete-services/driveway-replacement"), L("Parking lot paving", "/services/concrete-services/parking-lot-paving"), L("Curb repair", "/services/sidewalk/curb-repair"), L("Pavers vs concrete", "/blog/pavers-vs-concrete-patio")],
    check: ["Curb cut approval process (DOB/DOT) and front-yard paving zoning limits."],
  }),

  page("concrete-services", "parking-lot-paving", {
    title: "Parking Lot Paving NYC | Asphalt and Concrete Lots", h1: "Parking Lot Paving in NYC", kw: "parking lot paving nyc",
    meta: "Parking lot paving in NYC: asphalt and concrete lots, resurfacing, pothole repair, drainage, curbs and line striping for commercial and residential owners.",
    intro: "Parking lot paving means building, resurfacing and repairing asphalt or concrete lots for apartment buildings, stores, churches, schools and businesses, including drainage, curbs and striping.",
    blocks: [
      P("Lots wear fast",
        "Lots behind apartment houses, store lots, church and school lots and small business yards take heavy daily loads. Once water gets under the pavement and freezes, small defects spread quickly. Condition is also a liability question, since trip hazards and potholes generate claims."),
      LI("Lot services", [
        "New lots with excavation, stone base and paving.",
        "Mill and overlay: grind off the worn top and repave.",
        "Full-depth repair of failed sections.",
        "Crack sealing and sealcoat.",
        "Catch basins, trench drains and regrading for ponding.",
        "Concrete curbs, wheel stops, striping and signs.",
      ]),
      LI("Problems we fix in lots", [
        "Ponding and ice in low areas.",
        "Alligator cracking in drive lanes and at dumpster pads.",
        "Potholes and broken edges.",
        "Faded striping, including accessible stalls.",
      ]),
      P("Material choice by area",
        "Asphalt suits drive aisles and stalls because it places and repairs quickly and cheaply. Concrete is better where trucks turn, at dumpster pads and loading spots, and where oil drips soften asphalt. Mill and overlay stretches a lot with a sound base for far less than rebuilding; where the base has failed, full-depth repair is needed or cracks reappear within a season or two."),
      ST("Running a lot project", [
        ["Map.", "Measure, trace drainage and mark failures."],
        ["Phase.", "Keep part of the lot open if the business needs it."],
        ["Prep.", "Mill, dig out failed spots, fix drains."],
        ["Place.", "Pave and compact asphalt or pour concrete."],
        ["Stripe.", "Stalls, accessible spaces and arrows."],
      ]),
      P("Zoning, DEP and accessibility",
        "New lots and changes to the number or layout of spaces can involve zoning and DOB approval. Curb cuts and sidewalk work need DOT and DOB. Sewer connections for stormwater fall under DEP, and larger new paved areas may carry stormwater rules. Accessible stalls must meet ADA and NYC accessibility requirements, so a changed layout should be checked by a design professional."),
      P("Lot paving cost factors",
        "Lot size, base condition, overlay versus rebuild, drainage, concrete areas, striping, phasing, and night or weekend work."),
      P("A maintenance rhythm",
        "Seal cracks yearly and sealcoat every few years to keep water out of the base and push back major repaving."),
    ],
    faqs: [
      Q("Can the lot stay open?", "Usually in phases. A short full closure is sometimes faster."),
      Q("Overlay or rebuild?", "Overlay where the base is solid; rebuild where it has failed."),
      Q("Do you stripe?", "Yes, stalls, arrows and accessible markings."),
      Q("Why does water pond?", "Settled low spots or clogged or missing drains. Regrading and new drains fix it."),
      Q("Is a permit needed?", "Repaving in place often not; new lots, curb cuts and drain connections usually yes."),
      Q("How long does sealcoat last?", "A few years depending on traffic."),
    ],
    related: [L("Asphalt driveway paving", "/services/concrete-services/asphalt-driveway-blacktop"), L("Concrete repair and resurfacing", "/services/concrete-services/concrete-repair-resurfacing"), L("Commercial services", "/services/commercial"), L("Building maintenance", "/services/commercial/building-maintenance")],
    check: ["Permit/zoning triggers for new lots; DEP stormwater rule thresholds; confirm company owns or rents paving and striping equipment."],
  }),

  // ─── HOME RENOVATION ──────────────────────────────────────────────────────
  page("home-renovation", "garage-repair-renovation", {
    title: "Garage Repair and Renovation NYC | Rebuilds", h1: "Garage Repair and Renovation in NYC", kw: "garage renovation nyc",
    meta: "Garage repair and renovation in NYC: roofs, walls, slabs, doors and conversions for detached and attached garages in Queens, Brooklyn and beyond.",
    intro: "Garage repair and renovation fixes roofs, walls, slabs and doors on detached and attached garages, and turns tired garages into workshops, storage or, where zoning allows, living space.",
    blocks: [
      P("The typical outer-borough garage",
        "Lots of houses in Queens, Staten Island, the Bronx and parts of Brooklyn have a small detached or row garage of block, brick or wood frame built generations ago. Nobody touches it until the roof leaks, the slab breaks or a wall leans. Tuck-under garages have their own issues: water running in off the driveway, and the ceiling that separates the car from the bedrooms."),
      LI("Frequent repairs", [
        "Flat roof leaks and rotted roof decks.",
        "Cracked or leaning block and brick walls.",
        "Broken or sunken floors.",
        "Rotted door jambs, headers and trim.",
        "Water coming in at the threshold.",
      ]),
      LI("Upgrades people ask for", [
        "Rebuilding a failing garage on new footings.",
        "New overhead doors and openers, framing repaired.",
        "Insulation, drywall, lights and outlets for a workshop.",
        "Epoxy floors and wall storage.",
        "Conversion to a room, where zoning and code allow.",
      ]),
      P("Repair or rebuild",
        "Fixing is cheaper when walls and footings are sound. Once walls lean, the slab is broken and the deck is rotten, rebuilding is often better value. Stuccoed block is durable and fairly quick; framing is cheaper but must be protected near grade. Flat garage roofs are typically redone in modified bitumen or rubber. In an attached garage, finishes must keep the fire separation required between garage and house."),
      ST("Garage project steps", [
        ["Look over.", "Roof, walls, slab, door and drainage."],
        ["Decide.", "Repair or rebuild, and whether filings are needed."],
        ["Structure.", "Footings, walls, slab, roof."],
        ["Door.", "Framing, door install, weatherstrip."],
        ["Fit-out.", "Wiring by a licensed electrician, coatings, interior work."],
      ]),
      P("Filings for garages",
        "New garages, rebuilds, structural changes and conversions to living space generally need DOB permits with drawings, and conversions also hinge on zoning and parking rules. Electrical work is done and filed by a licensed electrician. Curb cut changes involve DOT. Roof patches and like-for-like doors are usually simpler."),
      P("Garage cost factors",
        "Size, repair versus rebuild, roof type, new slab, door style, electrical, permits and drawings, and how far materials travel through a narrow yard."),
      P("Shared row garages",
        "Where garages share walls or roofs, the shared parts may need a neighbor's agreement. We flag them during the estimate."),
    ],
    faqs: [
      Q("Can my garage become a bedroom?", "Sometimes, depending on zoning, parking rules and code. It takes DOB permits and drawings."),
      Q("Patch the garage roof or redo it?", "Small leaks get patched. A soft or rotten deck means re-roofing."),
      Q("Can a leaning wall be saved?", "Minor movement can be braced; serious lean usually means rebuilding."),
      Q("Does a new overhead door need a permit?", "Like-for-like usually not. Widening the opening is structural."),
      Q("Can you pour a new floor?", "Yes, with base prep and a slope toward the door."),
      Q("Is wiring included?", "A licensed electrician handles it within the project."),
    ],
    related: [L("Concrete block work", "/services/masonry-work/concrete-block-work"), L("Flat roofing", "/services/roofing-services/flat-roofing"), L("Driveway replacement", "/services/concrete-services/driveway-replacement"), L("Renovation permits in NYC", "/blog/renovation-permits-nyc-dob")],
    check: ["Garage conversion rules (zoning, parking, DOB) described generally only; confirm electrician arrangement."],
  }),

  // ─── VIOLATIONS ───────────────────────────────────────────────────────────
  page("violations", "fire-code-violations", {
    title: "FDNY Violation Repairs NYC | Fire Code Fixes", h1: "Fire Code Violation Repairs in NYC", kw: "fdny violation removal nyc",
    meta: "FDNY and fire code violations in NYC: we do the construction repairs behind the violation, like fire doors, rated walls and exits, so it can be cured.",
    intro: "Fire code violation repairs fix the conditions the FDNY or DOB cited, such as damaged fire doors, holes in rated walls, blocked exits and missing firestopping, so the owner can certify the correction.",
    blocks: [
      P("Which agency wrote it",
        "The FDNY enforces the Fire Code through inspections and can issue violation orders and summonses heard at OATH. DOB enforces fire-related Building Code items such as rated construction. HPD cites residential conditions like doors that no longer self-close. Each has its own cure and certification process, so step one is reading exactly who issued it and what it asks for."),
      LI("Construction fixes we handle", [
        "Rated doors and frames repaired or replaced, with closers.",
        "Holes and penetrations in rated walls and ceilings patched and firestopped.",
        "Rated enclosures rebuilt around stairs, boiler rooms and shafts.",
        "Exit paths cleared and rebuilt, including stairs and handrails.",
        "Fire escapes repaired and cleared.",
      ]),
      LI("Outside our scope", [
        "Sprinklers, standpipes and alarms, which licensed suppression and alarm contractors install.",
        "Filing certificates of correction without the owner's authorization.",
        "FDNY certificates of fitness for building staff.",
      ], "Some items need other licensed trades:"),
      P("Rated means every part",
        "A rated assembly works only if each piece is rated: door, frame, hardware and glass, or the wall's board layers, studs and joint treatment. Penetrations get tested firestop systems chosen for the wall and for what passes through it. Patching a rated wall with ordinary materials is a classic reason violations bounce back. Labels and product listings go to the owner for records."),
      ST("Curing the violation", [
        ["Read it.", "Agency, condition, deadline."],
        ["Visit.", "Confirm scope and any other trades needed."],
        ["Fix.", "Rated products and tested systems, photos before and after."],
        ["Paper.", "Documents for the owner's certification."],
        ["Follow-up.", "The owner or representative books re-inspection or attends the hearing."],
      ]),
      P("Deadlines and penalties",
        "FDNY, DOB, HPD and OATH may all be involved. Deadlines and penalties vary, and missing a hearing or cure date can raise fines. Some cures need a design professional or a permit, such as rebuilding a rated stair enclosure. Look up open items on the agency portals and confirm what each requires."),
      P("Fire violation cost factors",
        "Item count, door and frame types, size of wall repairs, access to occupied units, other trades, and any permit work."),
      P("Stopping repeat violations",
        "Propped-open self-closing doors and holes cut for cable runs are behind many repeat citations. Routine walk-throughs catch them."),
    ],
    faqs: [
      Q("Can you remove an FDNY violation?", "We do the repairs. Clearing it runs through the issuing agency's process, handled by the owner or a representative."),
      Q("What is firestopping?", "Sealing gaps around pipes and cables in rated walls with tested materials so fire and smoke can't pass."),
      Q("Do you install sprinklers?", "No; licensed fire suppression contractors do."),
      Q("Can a fire door be repaired?", "Closers and some hardware, yes. Damaged doors and frames usually need rated replacements."),
      Q("How quickly must it be fixed?", "Check the deadline printed on the order."),
      Q("Will it come back?", "Not if rated materials are used and doors stay closed and clear."),
    ],
    related: [L("ECB/OATH violations", "/services/violations/ecb-oath-violations"), L("HPD violations", "/services/violations/hpd-violations"), L("DOB violation removal", "/services/concrete-services/dob-violation-removal"), L("DOB vs ECB/OATH violations", "/blog/dob-vs-ecb-oath-violations"), L("NYC violation lookup", "/blog/nyc-violation-lookup")],
    check: ["Agency roles for fire violations (FDNY, DOB, HPD, OATH) and certification processes.", "Confirm firestop products/installers used."],
  }),

  page("violations", "asbestos-lead-paint", {
    title: "Asbestos and Lead Paint in NYC Renovations", h1: "Asbestos and Lead Paint in NYC Renovations", kw: "asbestos lead paint nyc renovation",
    meta: "How asbestos and lead paint are handled in NYC renovations: licensed investigators and abatement firms, DEP and EPA rules, and how we coordinate.",
    intro: "Asbestos and lead paint have to be identified, and where needed handled by licensed specialists, before renovation disturbs them; we plan our projects around that.",
    blocks: [
      P("Common in older NYC stock",
        "A large share of city buildings went up before asbestos and lead paint were restricted. Asbestos turns up in pipe wrap, floor tile, mastic, plaster, roofing and window putty. Lead paint is common on walls, windows, doors and exterior trim. Left alone, much of it can stay put; cut, sanded or demolished, it throws off dust that is a real health hazard, above all for young children."),
      LI("Who does which part", [
        "A DEP-certified asbestos investigator surveys materials before permitted work that may disturb them.",
        "Licensed abatement contractors remove or encapsulate asbestos under DEP rules.",
        "Lead inspectors or risk assessors test paint; certified renovation firms follow EPA lead-safe rules.",
        "The general contractor sequences abatement and clearance ahead of construction.",
      ]),
      LI("Usual hiding places", [
        "Boiler and pipe insulation in cellars.",
        "9-inch vinyl tiles and black mastic.",
        "Old roofing and flashing cement.",
        "Window sashes, sills and doors with many paint layers.",
        "Exterior trim, fire escapes and railings.",
      ]),
      P("How the regulated work is done",
        "Asbestos removal happens in containment under negative air, with wetting and sealed disposal by licensed workers, then air monitoring and clearance before others return. Lead-safe renovation uses plastic containment, no dry sanding or open-flame burning, HEPA vacuuming and cleaning verification. Sometimes encapsulating or enclosing material in place is safer and cheaper than removal; the investigator or assessor advises."),
      ST("Fitting it into a renovation", [
        ["Survey early.", "Owner hires a certified investigator before design is final."],
        ["Schedule.", "Abatement is built into the project timeline."],
        ["Abate.", "A licensed firm does the regulated work and clearance testing."],
        ["Build.", "Our crew starts in affected areas after clearance."],
        ["File.", "Survey, abatement and clearance records kept for permits and the owner."],
      ]),
      P("The rules in brief",
        "DEP regulates asbestos in New York City, and DOB generally requires an asbestos investigation report before issuing permits for work that may disturb building materials. The EPA Renovation, Repair and Painting rule covers paint disturbance in homes and child-occupied facilities built before 1978. Local Law 1 of 2004 sets lead-safe requirements for many pre-1960 apartment buildings, enforced by HPD. We do not hold asbestos abatement licenses; licensed firms perform regulated work."),
      P("Cost depends on what the survey finds",
        "Quantity and type of material, containment, whether tenants are home, clearance testing, and knock-on effects on the schedule. Abatement firms price their own work."),
      P("If you suspect it",
        "Stop disturbing it and have it tested. Never sand, scrape or tear out a material to find out."),
    ],
    faqs: [
      Q("Do you remove asbestos?", "No. Licensed abatement contractors do, and we coordinate with them."),
      Q("Is a survey needed for my permit?", "DOB generally requires an asbestos investigation for permitted work; confirm for your job."),
      Q("My building is from 1965. Lead paint?", "Lead paint was sold until 1978, so testing is the only way to know."),
      Q("Can lead paint just be painted over?", "Encapsulation with approved products is an option, done by qualified people under the rules."),
      Q("Can tenants stay during abatement?", "Depends on scope; work areas are sealed off and cleared before reoccupancy."),
      Q("Who pays for the survey?", "Usually the owner, as part of permit preparation."),
    ],
    related: [L("Renovation permits in NYC", "/blog/renovation-permits-nyc-dob"), L("Gut renovation", "/services/home-renovation/gut-renovation"), L("Demolition", "/services/home-renovation/demolition"), L("HPD violations", "/services/violations/hpd-violations")],
    check: ["Company does NOT hold an asbestos abatement license; confirm whether it is an EPA RRP-certified firm.", "DOB asbestos investigation (ACP-5) requirement, DEP role, Local Law 1 scope (pre-1960 buildings, child under 6)."],
  }),

  page("violations", "pipe-scaffolding", {
    title: "Pipe Scaffolding NYC | Supported Scaffold Installation", h1: "Pipe Scaffolding in NYC", kw: "pipe scaffolding nyc",
    meta: "Pipe and frame scaffolding for NYC facade, roof and masonry work: permits, trained crews, netting and sidewalk protection planned with the job.",
    intro: "Pipe scaffolding is a supported scaffold of steel tubes or frames built up the face of a building, giving crews stable platforms for facade, masonry, roof and window work.",
    blocks: [
      P("The workhorse for heavy facade work",
        "Supported scaffolds carry parapet rebuilds, brick replacement, full-wall repointing, lintel and cornice work and window swaps. They hold materials and several people at once and stay steady for months. On tall buildings, or where the sidewalk can't be blocked, a swing stage may fit better."),
      LI("Pieces of a scaffold job", [
        "Drawings where code requires them, based on height and loads.",
        "Ties into the building at set spacing, base plates and mud sills.",
        "Planks, guardrails, toe boards and debris netting.",
        "A sidewalk shed or overhead protection where people walk.",
        "Ongoing inspections while it stands.",
      ]),
      LI("Complaints we hear", [
        "Scaffolds left up months after work stopped, still costing rent.",
        "Violations for missing netting, rails or permits.",
        "Facade damage from badly placed ties.",
      ]),
      P("Tube, frame, or something else",
        "Tube-and-clamp fits irregular buildings and setbacks. Frame scaffold goes up faster on straight walls. Supported systems occupy sidewalk or yard space and need protection below; suspended scaffolds leave the sidewalk freer but need roof anchors and a licensed rigger. For low buildings and short jobs, a boom lift can be cheaper."),
      ST("Erect to dismantle", [
        ["Plan.", "Pick a type from the scope, height and site."],
        ["Permits.", "Scaffold and shed permits filed where required."],
        ["Erect.", "Trained crew installs scaffold, ties and protection."],
        ["Inspect.", "Competent-person checks during use."],
        ["Strike.", "Take it down promptly when work ends."],
      ]),
      P("Scaffold rules in the city",
        "DOB requires permits for supported scaffolds above certain heights and for all sidewalk sheds. People who erect, modify or remove supported scaffolds, and people who work from them, need DOB-recognized training. Above a set height, a design professional must draw the scaffold. Larger buildings carry site safety requirements, and neighboring property may need protection or access agreements."),
      P("Scaffold cost drivers",
        "Facade height and length, scaffold type, sidewalk protection, rental duration, netting and lighting, permits and engineering, and access over neighbors' property."),
      P("Time is money",
        "Rental runs by the week or month. Planning the work before the scaffold goes up and striking it promptly is the surest way to save."),
    ],
    faqs: [
      Q("Does scaffolding need a permit?", "Many supported scaffolds and every sidewalk shed do. Height and location decide."),
      Q("Do workers need training?", "Yes, DOB-approved supported scaffold training for erectors and users."),
      Q("Pipe scaffold or swing stage?", "Pipe for heavy, long work on low and mid-rise buildings; swing stage for tall walls and tight sidewalks."),
      Q("Can it sit on my neighbor's property?", "Only with consent or a legal access arrangement."),
      Q("Why is netting required?", "It catches falling debris and is mandatory on many facade scaffolds."),
      Q("How fast does it go up?", "Small scaffolds can rise in a day or two; large ones take longer."),
    ],
    related: [L("Sidewalk sheds", "/services/violations/sidewalk-sheds"), L("Rigging", "/services/violations/rigging"), L("Local Law 11 / FISP", "/services/violations/local-law-11"), L("Facade restoration", "/services/masonry-work/facade-restoration")],
    check: ["Owner must confirm who erects scaffolds and their DOB training cards (SST / supported scaffold 4- and 32-hour).", "DOB permit and design thresholds for supported scaffolds (e.g. 40 ft / 75 ft)."],
  }),

  page("violations", "rigging", {
    title: "Rigging Contractor NYC | Hoisting and Swing Stages", h1: "Rigging for Construction in NYC", kw: "rigging contractor nyc",
    meta: "Construction rigging in NYC: swing stages, hoisting of equipment and materials, and roof anchors, done under licensed riggers per DOB rules.",
    intro: "Rigging in NYC construction is hoisting and suspended scaffold work, such as swing stages for facade repairs and lifting materials or equipment, which DOB requires to be done under licensed riggers.",
    blocks: [
      P("What counts as rigging",
        "On facade and roof jobs, rigging includes hanging swing stages from the roof, setting outrigger beams and tiebacks, and lifting materials, rooftop units or steel with cranes, derricks or hoists. A mistake drops a load or a worker, which is why the city controls who may do it."),
      LI("Rigging on our projects", [
        "Swing stages for repointing, sealant and facade repairs on taller buildings.",
        "Hoisting roofing materials and debris.",
        "Lifting rooftop HVAC units, tanks or steel.",
        "Installing and testing roof anchors and davits.",
      ]),
      LI("NYC licenses", [
        "DOB Master Rigger licenses cover hoisting loads above set weights and heights.",
        "DOB Special Rigger licenses cover installing suspended scaffolds.",
        "Crane operators hold DOB licenses for their crane class.",
        "Workers on suspended scaffolds need DOB-recognized training.",
      ], "New York City issues its own:"),
      P("Choosing the setup",
        "Swing stages are efficient on tall, straight walls and keep the sidewalk mostly open, but they need sound roof structure or anchors and stop in high wind. Pipe scaffold is steadier for heavy masonry. Small loads ride a hoist or material lift; heavy units may need a mobile crane and a street closure. The plan follows the building, the load and the block."),
      ST("Rigging sequence", [
        ["Roof survey.", "Structure, anchors, parapets and street conditions."],
        ["Plan.", "Rigging plan, engineered where required."],
        ["Permits.", "DOB, plus DOT for crane placement or closures."],
        ["Rig.", "Licensed rigger installs and supervises."],
        ["Remove.", "Daily checks, then removal and roof patching at anchor points."],
      ]),
      P("DOB, DOT and LPC",
        "DOB licenses riggers and enforces suspended scaffold and hoisting rules. DOT permits crane placement and street or sidewalk closures. On landmarks, permanent roof anchors visible from the street need LPC approval."),
      P("Rigging cost drivers",
        "Building height, roof condition, number of drops, load weight, crane needs, street permits, duration and engineering."),
      P("Our role",
        "We plan the work and coordinate it with licensed riggers. Ask to see the rigger's DOB license for your job."),
    ],
    faqs: [
      Q("Do you hold a rigging license?", "Rigging is done under a DOB-licensed rigger for each job; ask for the license number."),
      Q("What is a swing stage?", "A suspended platform hung on cables from the roof and moved up and down the facade."),
      Q("Can my roof hold a swing stage?", "Depends on the roof and parapet; an engineer checks anchors and outriggers."),
      Q("Does a crane need a street permit?", "Usually from DOT, sometimes with off-hour limits."),
      Q("Are roof anchors permanent?", "They can be, and they make future facade work easier."),
      Q("Swing stage or pipe scaffold?", "Swing stage for tall walls and lighter tasks; pipe scaffold for heavy, long work."),
    ],
    related: [L("Pipe scaffolding", "/services/violations/pipe-scaffolding"), L("Sidewalk sheds", "/services/violations/sidewalk-sheds"), L("Commercial masonry", "/services/masonry-work/commercial-masonry"), L("Commercial roofing guide", "/blog/commercial-roofing-nyc-guide")],
    check: ["Owner must confirm which licensed rigger performs work; company should not imply it holds a Master or Special Rigger license unless true.", "License categories and thresholds per DOB."],
  }),
]);

// Page-specific additions (kept separate so each page reaches full length without shared boilerplate).
const EXTRA: Record<string, { blocks: CopyBlock[]; faqs: { question: string; answer: string }[] }> = {
  "/services/masonry-work/lime-mortar-restoration": {
    blocks: [P("Mistakes we undo on old walls",
      "Three repairs show up again and again on Brooklyn and Harlem rowhouses. First, a smeared skim of cement over the whole joint and part of the brick, done to save rake-out time; it seals the face and the brick behind it rots. Second, joints ground out with an oversized blade that nicks every brick edge, so the finished wall looks like it has wide, sloppy joints forever. Third, bright white joints on a wall that was originally a buff or reddish mortar. Each of these is fixable, but slowly, so getting the first repointing right saves money for decades.")],
    faqs: [Q("Can you tell what the original mortar was?", "Often by looking at protected joints under cornices or behind downspouts, where the old mix survives. A lab analysis gives binder and sand ratios when a landmark job needs them.")],
  },
  "/services/masonry-work/concrete-block-work": {
    blocks: [P("Drainage behind a block wall that holds soil",
      "Most block retaining walls that fail in the outer boroughs were not overloaded by soil alone; they were overloaded by water. Rain soaks the backfill, the soil gets heavy, winter freezes it, and the wall gets pushed from behind. A wall built to last has free-draining crushed stone behind it, a perforated pipe at the footing leading somewhere useful, filter fabric to keep fines out of the stone, and weep openings near the bottom of the face. The soil side gets a damp-proof coating so water does not wick through and stain the face. On a tight lot where the pipe cannot daylight, it may tie to a drywell, which itself has rules, so it is planned before the footing is dug.")],
    faqs: [Q("What is the difference between CMU and cinder block?", "Old cinder block used coal ash as aggregate. Today's units are concrete block, which is stronger and more uniform; the names get used interchangeably."), Q("Can a block wall be painted?", "Yes, with a masonry primer and breathable paint, ideally after a block filler on rough units.")],
  },
  "/services/masonry-work/brick-veneer": {
    blocks: [P("Mid-century apartment houses with veneer problems",
      "Many 1950s to 1970s apartment houses in Queens and the Bronx were built with brick tied to block backup and steel shelf angles at each floor. Those angles were often set without enough soft joint beneath them. As the concrete frame shortened and the brick grew, the brick got squeezed, producing horizontal cracks and spalls at each floor line. Repair means cutting a proper movement joint under each angle, treating or replacing rusted steel, adding flashing, and rebuilding the courses above. It is detailed work that usually ties into a facade inspection report and a design professional's drawings."),
      LI("Questions to ask before a veneer job", [
        "Where will the expansion joints be, and what sealant is specified?",
        "What tie type and spacing will be used?",
        "How will the cavity be kept free of mortar droppings?",
        "Which flashing material goes over openings, and does it extend past the jambs with end dams?",
      ])],
    faqs: [],
  },
  "/services/masonry-work/stone-veneer": {
    blocks: [P("Stone choices common in the city",
      "Bluestone and Pennsylvania fieldstone give an earthy, gray-brown look and hold up well to freeze-thaw. Granite is the hardest and sheds stains, good near sidewalks and steps. Limestone and sandstone veneers are softer and more absorbent, beautiful on sheltered walls but more prone to weathering at grade. Ledgestone panels, sold in interlocking strips, go up quickly and suit modern facades. For houses in flood-prone parts of Staten Island or the Rockaways, a stone that tolerates repeated wetting and a detail that lets the wall dry quickly matter more than appearance."),
      LI("Details people skip", [
        "Clearance of a few inches between the bottom stone and soil or paving.",
        "Kick-out flashing where a roof edge dies into a stone wall.",
        "Sealant joints, not mortar, where stone meets window frames.",
      ])],
    faqs: [Q("How heavy is adhered stone?", "Thin natural stone and cast products are light enough for most framed walls, but weight is still checked on older or altered framing.")],
  },
  "/services/masonry-work/veneer-pillars": {
    blocks: [P("Sizing a pier for a heavy gate",
      "A double driveway gate in wrought iron can weigh several hundred pounds, and most of that load hangs off one top hinge as a lever. A pier that looks fine on a fence line will rack under that kind of pull. For gate piers we size the footing larger, run continuous vertical steel from the footing into the cap, and embed hinge plates or through-bolts into grout rather than into the brick face. If an automatic opener is planned, its arm or ground track is located before the footing is poured, so nobody has to cut into new masonry later. Gate makers often provide hinge loads; we pass them to the engineer when the gate is large.",
      "Freestanding piers along a low front wall carry no gate, so they can be smaller, but they still need their own footing and a cap that sheds water."),
      LI("Cap materials compared", [
        "Precast concrete: affordable, many profiles, can crack at thin edges if handled badly.",
        "Limestone: classic look on brick, softer, stains near salt.",
        "Bluestone: hard and dark, matches bluestone walks.",
        "Granite: toughest and most expensive, often used at driveways where cars clip corners.",
      ])],
    faqs: [Q("How tall can a front-yard pier be?", "Zoning limits fence and wall heights in front yards in many districts. We check your zoning district before finalizing height.")],
  },
  "/services/masonry-work/commercial-masonry": {
    blocks: [P("Mixed-use buildings and storefront fronts",
      "Two- to six-story mixed-use buildings line most commercial avenues from Fordham Road to Flatbush. Their facades often combine original brick above with storefronts that have been rebuilt several times below. Trouble concentrates where the two meet: the steel beam over the storefront rusts, brick above it cracks, and water runs into the store ceiling. Repair means shoring, opening up the masonry, treating or replacing the beam, adding flashing with end dams, and rebuilding the brick. The store usually stays open, so work is staged behind protection with access kept for customers."),
      LI("Interior block walls on commercial fit-outs", [
        "Fire-rated CMU around stairs and mechanical rooms, laid to the rated design.",
        "Grouted, reinforced walls where shelving or equipment will be anchored.",
        "Coordination with electricians and plumbers for sleeves and boxes before the wall closes.",
      ]),
      P("Reporting during the job",
        "Managers get photo updates by drop or floor, quantity tracking against the proposal, and early notice when opened-up conditions differ from what the report predicted.")],
    faqs: [Q("Can you work nights or weekends?", "Where noise rules and the permit allow, and with agreement on any premium for off-hours.")],
  },
  "/services/masonry-work/church-restoration": {
    blocks: [P("Towers, steeples and bell openings",
      "Towers concentrate everything that is hard about church work. They are the tallest, windiest and wettest part of the building, and their tops are reached only by special scaffolding, rope access or large lifts. Louvered belfry openings let driving rain in, so the masonry below them is often saturated. Pinnacles and crosses are pinned with old iron that rusts and splits the stone. Spires may be stone, slate over timber, or metal over framing, each needing a different trade. We assess the masonry portions and bring in roofers, sheet-metal workers or carpenters for the rest, so a tower is addressed top to bottom rather than in pieces.",
      "Scaffolding a tower is a large share of its repair budget. Grouping every repair at that height into one mobilization is the most efficient way to spend that money."),
      LI("Paperwork boards often request", [
        "A conditions report with photos keyed to elevations.",
        "Itemized phases with quantities for comparing bids.",
        "Material submittals for LPC or a funder.",
        "Close-out photos showing completed repairs.",
      ])],
    faqs: [Q("How long does a phase take?", "It varies with height and scope; tower phases take longest because of access setup.")],
  },
  "/services/masonry-work/structural-crack-repair": {
    blocks: [P("Rowhouse front walls and cellar walls",
      "In attached houses, the front and rear walls often crack where they meet the party walls, because the front wall has pulled away slightly over a century. The giveaway is a vertical crack in the corner of a front room, plaster separating where the side wall meets the front, or a gap at the window trim. Repair usually means ties drilled through the front wall into the floor joists or party wall, with the outside holes repointed so they disappear. Bulges in the front of a brownstone or brick rowhouse need careful measuring; small long-standing ones may be stable, while recent movement calls for an engineer before anyone opens the wall.",
      "Cellar walls in Queens and Staten Island houses crack for a different reason: soil and water pressure. Horizontal cracks with inward lean need an engineered fix such as bracing, anchors or a rebuilt wall, plus drainage outside, so the pressure is reduced as well as resisted."),
      LI("What to send us before a visit", [
        "Photos of the crack with a coin or tape measure for scale.",
        "Any engineer reports or violation notices.",
        "When you first noticed it and whether it has changed.",
      ])],
    faqs: [Q("Can cracks be repaired from the outside only?", "Many can. Some ties and bracing need access from inside, which we plan with you.")],
  },
  "/services/masonry-work/facade-cleaning": {
    blocks: [P("Material by material",
      "Brownstone is a soft sandstone; cleaning stays mild, with low pressure and gentle cleaners, because the surface erodes and many brownstone fronts are already patched. Limestone and marble dissolve in acid, so only neutral or alkaline products touch them, followed by careful rinsing. Granite tolerates more, though polished granite can be dulled. Glazed brick and glazed terra cotta clean easily, but cracked glaze must not be forced with pressure. Common red brick handles a wider range, yet some soft handmade brick from the 1800s is as fragile as stone. Painted surfaces need a lead test before stripping begins.",
      "Paint removal is slower and dearer than cleaning. It often takes two or three applications of stripper, each with a dwell time, before the brick shows clean. Ghosting in deep pores sometimes remains, and the owner decides whether another round is worth it."),
      LI("Questions worth asking any cleaning contractor", [
        "What pressure will be used, measured at the nozzle?",
        "Which product, and is it safe for my stone?",
        "Where does the runoff go?",
        "Will you do test patches I can see dry?",
      ])],
    faqs: [Q("Do you clean storefront granite?", "Yes, with products safe for granite and polished finishes, tested first.")],
  },
  "/services/masonry-work/terracotta-facade-repair": {
    blocks: [P("How a cornice unit fails, step by step",
      "Take a typical glazed cornice block on a Manhattan loft building. The top joint opens slightly after decades of sun. Rain soaks into the hollow core and sits there. The iron anchor inside begins to rust and swell. One winter, water in the core freezes, the glaze crazes, and the rusting anchor cracks the unit's web. A piece of the nosing loosens. That sequence is why repairs focus on two things together: making the anchor sound, and making the top of the unit shed water. A patched face over a rusting anchor will crack again.",
      "For units that stay, the joints are cut out and repointed or sealed, small weep holes may be drilled at the low point of hollow units, and the top surface may receive a flashing or a coating. Replacement units get stainless anchors and are set so their tops drain outward."),
      LI("Substitute materials compared", [
        "New fired terra cotta: closest match in glaze and weathering, longest lead time.",
        "Glass-fiber reinforced concrete: lightweight panels, good for large profiles.",
        "Cast stone: heavier, suits unglazed units, matte finish.",
        "Fiberglass or polymer: used selectively for ornaments high up, not common on primary facades.",
      ])],
    faqs: [Q("Does LPC require new terra cotta?", "LPC looks at each case. Visible units on prominent facades are more likely to need matching material.")],
  },
  "/services/masonry-work/fire-escape-repair": {
    blocks: [P("Parts that fail first",
      "On the fire escapes we inspect, the same few components go first. Platform slats rust where they cross the supporting angles, because water collects at each crossing. Stair stringers rust at their feet on each landing. Bracket ends rust where they enter the wall, hidden by a ring of caulk or mortar, so a bracket can look fine while its embedded end has thinned. Drop ladder pivots seize after years of disuse, and counterweight cables fray. Inspection therefore includes chipping back mortar around a few bracket ends, tapping steel for hollowness, and working the drop ladder.",
      "If a bracket end is badly reduced, the anchor is replaced: masonry around it is removed, a new bracket or anchor goes in to the engineer's detail, and the brick is rebuilt and flashed so water drains away from the steel instead of into the wall."),
      LI("Things that should not sit on a fire escape", [
        "Plants, grills and furniture that block the path.",
        "Window air conditioners resting on platforms.",
        "Window gates that are not an approved type for fire escape windows.",
      ])],
    faqs: [Q("Can a window gate stay on a fire escape window?", "Only approved gates that open from inside without a key. Check current FDNY and HPD guidance.")],
  },
  "/services/masonry-work/fire-escape-installation": {
    blocks: [P("Coordinating with tenants",
      "Replacing a fire escape on an occupied six-story walk-up is as much logistics as steel. Apartments that depend on it as their second exit are identified before any steel comes off. Removal and installation go one bay or one level at a time, with temporary protection at window openings. Residents get written notice of dates and times, and window access is arranged so crews never surprise anyone. Where a whole section must be out of service, the owner's design professional advises on temporary measures, which may include a fire watch.",
      "Cranes or boom lifts setting new sections from the street need DOT permits and sometimes weekend work. In tight rear yards, sections may be carried in and assembled in place."),
      P("Fabrication details that matter",
        "Shop drawings show every member, connection and anchor. We check them against site measurements before fabrication, because NYC facades are rarely plumb and window positions vary floor to floor. Galvanized parts are field-touched where cut. Slats are spaced so a heel cannot catch, and drop ladders are tested before sign-off."),
    ],
    faqs: [Q("How long is a fire escape out of service?", "It depends on staging. Planning keeps exits available for as much of the work as possible.")],
  },
  "/services/stucco/stucco-removal-replacement": {
    blocks: [P("What turns up behind failed stucco",
      "On frame houses in Queens, Staten Island and the north Bronx, failed stucco usually hides one of a few conditions. The most common is wet sheathing under windows, where the window was never flashed and water ran behind the stucco for years. Another is rusted lath that no longer holds anything, often cheap mesh in a wet spot. On masonry rowhouses, stucco may hide cracked or crumbling brick, old wiring holes, or a previous repair. Each changes the plan, which is why test cuts come before the price is final.",
      "Where rot is found, damaged sheathing and framing are replaced before the new system goes on. Windows that leaked get sill pans and head flashing, sometimes requiring interior trim to come off. These steps add cost, but skipping them guarantees the new stucco fails the same way."),
      LI("Control joints and cracking", [
        "Large wall areas are divided by control joints so shrinkage cracks land in the joint, not across the wall.",
        "Joints go at window corners and floor lines where stress concentrates.",
        "Expansion joints separate stucco from dissimilar materials like wood trim.",
      ])],
    faqs: [Q("Is EIFS the same as stucco?", "No. EIFS uses foam board with a thin synthetic finish. It looks similar but behaves differently and is repaired differently.")],
  },
  "/services/stucco/stucco-waterproofing": {
    blocks: [P("Spray testing to find a leak",
      "Some leaks are obvious. Others show up as a ceiling stain a floor below the real entry point. Spray testing isolates the source: water is applied to one small area at a time, starting low and moving up, while someone watches inside. Typical culprits are window head flashing, a deck ledger, a roof-to-wall joint, a light fixture or a hose bib cut through the stucco with no seal. Once found, the repair targets that point instead of coating an entire wall that is not the problem.",
      "Owners are often surprised that a few feet of flashing fixes what years of paint coats did not."),
      LI("Where stucco meets other materials", [
        "Window and door frames: backer rod and sealant, with flashing above.",
        "Roofs and decks: counterflashing or kick-out flashing.",
        "Ground and paving: a weep screed or a gap, never buried stucco.",
        "Pipes and vents: sealed sleeves or flanges.",
      ])],
    faqs: [Q("Should the whole wall be coated if one area leaks?", "Not necessarily. Fixing the leak point first and coating later for appearance is often the better order.")],
  },
  "/services/stucco/stucco-painting": {
    blocks: [P("Color choices and how they wear",
      "Dark colors absorb more heat, which makes stucco move more through the day and show hairline cracking sooner, especially on south and west walls. They also fade faster under sun. Light and mid-tone earth colors hide street grime and last well. Owners who want a strong color often put it on trim, doors or a recessed panel and keep the main wall lighter. In a historic district, LPC may have expectations about color, so check before ordering.",
      "Sample patches on the actual wall, viewed in morning and late afternoon light, settle most color debates. Colors look lighter outdoors than on a chip in a store."),
      LI("Trim and details painted with the walls", [
        "Window sills and surrounds.",
        "Railings and metal flashing, with a primer made for metal.",
        "Downspouts and leaders, if the owner wants them to blend in.",
        "Wood fascia and soffits, scraped and primed separately.",
      ])],
    faqs: [Q("How long should exterior stucco paint last?", "With good prep, many years. South-facing walls and darker colors fade sooner."), Q("Do you paint the trim too?", "Yes, with primers chosen for each material.")],
  },
  "/services/concrete-services/asphalt-driveway-blacktop": {
    blocks: [P("Driveways on narrow city lots",
      "Many outer-borough driveways are a single car wide, run between houses, and end at a garage or a backyard slab. Equipment has to fit through that gap, so smaller rollers and hand work are used, and hot mix is moved by wheelbarrow or small loader. House walls on both sides need protection from splatter and sealcoat overspray. Drainage is the trickiest part: water has nowhere to go but toward the street or into a drain, and the driveway often pitches toward a garage or cellar entry. A trench drain at the garage door or the bottom of a sloped driveway may be needed, tied into a proper outlet.",
      "Shared driveways need both owners to agree on the work and how costs split. We can price each side separately to keep the paperwork simple."),
      LI("Edging options", [
        "Belgian block (granite pavers) set in concrete: durable, classic look.",
        "Concrete curb: clean, low maintenance.",
        "Steel or aluminum edging: low-profile, fine for gardens.",
        "No edging: cheapest, but edges crumble sooner.",
      ])],
    faqs: [Q("Do you sealcoat existing driveways?", "Yes, after cleaning and crack filling.")],
  },
  "/services/concrete-services/parking-lot-paving": {
    blocks: [P("Layout, striping and accessible spaces",
      "Restriping is a chance to rethink the lot. Stall dimensions, aisle widths and turning paths may not match how it is used today, now that vans and SUVs have replaced small cars. Accessible stalls with access aisles belong on the shortest accessible route to the entrance, at a gentle slope, with proper signs. Arrows, fire lanes where required, and no-parking zones near dumpsters or loading doors are laid out before paint goes down. Thermoplastic markings last longer on busy lanes; waterborne traffic paint is cheaper and easier to redo.",
      "If the number or arrangement of spaces changes, a design professional should confirm the plan meets zoning and accessibility rules before striping."),
      LI("Drainage fixes we commonly install", [
        "New catch basins at low points with a proper outlet.",
        "Trench drains across entrances.",
        "Regrading to move water away from building doors.",
        "Repair of broken basin tops and frames.",
      ]),
      P("Working around a business",
        "Retail lots are paved at night or on slow days where possible, in sections, with signs and cones so customers can still find a way in.")],
    faqs: [Q("Can you work overnight?", "Where noise rules and the property allow, yes.")],
  },
  "/services/home-renovation/garage-repair-renovation": {
    blocks: [P("Turning a garage into a workshop or gym",
      "For owners who use the garage as a workspace, upgrades are mostly about comfort and power. Walls get insulation and drywall, moisture-resistant near the floor. The ceiling is insulated if there is living space above or a roof directly over. The floor can be ground and coated with epoxy or polyaspartic, which resists oil and sweeps easily. A licensed electrician adds circuits sized for tools, lights and perhaps a heater or mini-split. Windows or a side door bring in light and air. Much of this can happen without changing the garage's legal use, which keeps permits simpler than a full conversion.",
      "Ventilation matters if engines or finishes will be used inside. Exhaust fans and make-up air are worth planning early."),
      LI("Garage door choices", [
        "Insulated steel sectional: common, quiet, good value.",
        "Wood or wood-look: suits older houses, needs more care.",
        "Roll-up: saves ceiling space in short garages.",
        "Carriage-style swing doors: classic, need clear swing space in front.",
      ])],
    faqs: [Q("Does the floor need replacing for epoxy?", "Not if it is sound. Cracks are repaired and the surface is ground before coating.")],
  },
  "/services/violations/fire-code-violations": {
    blocks: [P("Fire doors in apartment buildings",
      "A large share of fire-related items in multiple dwellings involve doors. Apartment entrance doors in many buildings must be self-closing, and stair doors in rated enclosures must close and latch on their own. Closers wear out, hinges sag, and residents prop doors open. Replacing a closer is simple; replacing a door means matching the rating, size, hardware and labels. Doors with painted-over or missing labels, or swapped for non-rated wood doors, are common findings. Each replacement door and frame comes with documentation the owner keeps.",
      "Frames are often the harder part. Steel frames set in masonry may need cutting out and new frames grouted in, which disturbs plaster and paint; in older buildings that brings lead-safe practices into play."),
      LI("Typical penetrations that need firestopping", [
        "Cable bundles for internet and TV run through corridor walls.",
        "Plumbing pipes through floors in risers.",
        "Abandoned openings from old ductwork.",
        "Gaps around new electrical panels.",
      ])],
    faqs: [Q("Do you work in occupied apartments?", "Yes, with access scheduled through management.")],
  },
  "/services/violations/asbestos-lead-paint": {
    blocks: [P("Lead paint in rental apartments",
      "Owners of many pre-1960 rental buildings have obligations under Local Law 1 when a child under six lives in a unit, including annual inquiries, investigations and correcting lead hazards with safe work practices. Apartment turnover brings its own requirements. Renovation in those units follows lead-safe practices and, depending on scope, clearance dust testing by an independent party. Owners should read HPD guidance and keep records, because HPD inspects and issues violations for lead conditions. We schedule our work so testing and clearance fit around construction.",
      "Tenant communication matters: notices, temporary relocation when required, and clear word on when units can be reoccupied."),
      LI("Paperwork owners should keep", [
        "Asbestos survey and any abatement and clearance reports.",
        "Lead inspection, risk assessment and clearance results.",
        "Notices given to tenants.",
        "Certifications of the firms that did the regulated work.",
      ])],
    faqs: [Q("Do small repairs need lead-safe practices?", "Under the EPA RRP rule, work above small minimum areas in covered housing does, and NYC rules can reach smaller areas in certain units.")],
  },
  "/services/violations/pipe-scaffolding": {
    blocks: [P("Scaffolds on attached rowhouses",
      "Scaffolding a three- or four-story rowhouse looks simple until you consider the neighbors. The scaffold face usually crosses the lot line onto adjacent stoops or areaways. Ties go into your own facade, but base plates may need to sit on a neighbor's paving or over a cellar hatch. Rear-yard scaffolds often must be carried through the house or over a fence. A written access agreement with each neighbor, protection for their property and a photo record before work starts prevent most disputes. If a neighbor refuses, New York law offers a court process for owners who need access, which takes time.",
      "Sidewalk sheds in front are a separate permit, often required where work happens above the sidewalk, depending on the building and scope."),
      LI("Loads and planking", [
        "Scaffold rated for masonry loads when brick and mortar will be staged on it.",
        "Full planking at work levels, with guardrails and toe boards.",
        "Netting to contain dust and debris from grinding.",
      ])],
    faqs: [Q("Who owns the scaffold?", "Often a scaffold company that rents it for the job. We coordinate erection, inspections and removal.")],
  },
  "/services/violations/rigging": {
    blocks: [P("Roof checks before hanging a stage",
      "A swing stage puts concentrated loads on the roof through outrigger beams and counterweights, or on permanent davits and anchors. Before rigging, the roof structure, parapet strength and membrane are checked. Counterweights sit on protective pads so insulation and membranes are not crushed. Tiebacks attach to structural members or engineered anchors, never to vent pipes or railings. Old parapets, often the reason for the work in the first place, are not used for support unless an engineer approves. After the job, any roof penetrations from temporary anchors are flashed by a roofer.",
      "Wind governs the schedule. Stages come down or are secured when gusts pick up, and work pauses in storms."),
      LI("Hoisting on tight city sites", [
        "Material hoists mounted on scaffolds for brick and mortar.",
        "Rooftop davits for smaller loads.",
        "Mobile cranes on the street for heavy units, with DOT permits.",
        "Hand-carrying when nothing else fits, which affects cost and schedule.",
      ])],
    faqs: [Q("What happens to the roof afterward?", "Anchor points and any equipment damage are repaired and flashed.")],
  },
};

for (const [k, x] of Object.entries(EXTRA)) {
  const p = gapPages[k];
  if (!p) continue;
  const at = Math.max(p.blocks.length - 2, 0);
  p.blocks.splice(at, 0, ...x.blocks);
  p.faqs.push(...x.faqs);
}

// Second round of page-specific sections (Dec 2026 expansion to 1,200+ words per page).
const EXTRA2: Record<string, { blocks: CopyBlock[]; faqs: { question: string; answer: string }[] }> = {
  "/services/masonry-work/lime-mortar-restoration": {
    blocks: [
      P("Brownstone, limestone and brick each want something different",
        "Brownstone fronts in Park Slope, Fort Greene and Harlem usually have fine, tight joints, sometimes only an eighth of an inch wide, because the blocks were dressed smooth. Raking those out by grinder is almost impossible without scarring the stone, so the work is slow hand chiseling with narrow tools. Limestone trim around doors and windows tolerates a slightly harder lime mix, but its joints should still be weaker than the stone. Common red brick on the side and rear walls of rowhouses is the most forgiving; joints are wider and the brick is fired harder, so an NHL 3.5 mix is a frequent choice there.",
        "One building can therefore need two or three mortars. We write the mix for each material into the scope so nobody on the scaffold reaches for the wrong bag."),
      P("Curing lime in a New York summer",
        "Heat and wind are a bigger threat to lime than people expect. A wall facing west in July can bake fresh joints dry in an afternoon, and lime that dries before it carbonates turns powdery. Crews work the shady side in the morning and the sunny side later, hang damp burlap or shade cloth over finished areas, and mist the joints several times a day for the first days. In spring and fall the risk flips to frost at night, so a cold forecast means covering the wall or stopping early. None of this shows up on a price sheet, but it is the difference between joints that last forty years and joints that dust out in five."),
      LI("How we keep the old brick intact during rake-out", [
        "Hand tools first on soft or historic brick; power tools only where test areas show the brick can take it.",
        "Blades narrower than the joint, guided so they never touch the arris.",
        "Head joints cleaned by hand, since a spinning blade cannot reach them without overcutting.",
        "Dust extraction on grinders, which also keeps the street and neighbors cleaner.",
      ]),
    ],
    faqs: [
      Q("Is lime mortar more expensive than cement?", "The material costs a little more and the curing care adds labor. On a pre-war wall that is usually far cheaper than replacing spalled brick later."),
      Q("Can lime and cement mortar be mixed on one wall?", "Areas can be done in different mixes when the materials differ, such as stone trim and brick field. Patching soft lime joints with hard cement on the same surface is what causes trouble."),
    ],
  },
  "/services/masonry-work/concrete-block-work": {
    blocks: [
      P("Block walls along a property line",
        "A big share of block work in Queens, Staten Island and the east Bronx is a wall on or near a lot line, either a garden wall or the back wall of a garage. Before anyone digs, the line itself has to be clear. Old fences rarely sit on the true line, and a wall built a foot onto a neighbor's lot becomes a long argument. A survey, or at least the neighbor's written agreement, is worth having first. Footings also spread wider than the wall, so a footing poured right at the line can cross under the neighbor's yard unless it is designed as an offset footing.",
        "Drainage from a new wall can't be pushed onto the adjoining lot. If the yard is being raised behind the wall, that water has to be collected and sent somewhere legal."),
      P("Fire separation and interior block",
        "Inside buildings, block is often chosen because a fully grouted or properly specified CMU wall can achieve a fire-resistance rating that would need several layers of board in a framed wall. Boiler rooms, trash rooms and stair enclosures in apartment buildings are common places for it. The rating depends on unit thickness, the type of aggregate, grout, and how openings and penetrations are treated, so the wall is built to the architect's rated design and penetrations are sealed with listed firestop products. Rated doors and frames must also match."),
      LI("Problems we see on old block yard walls", [
        "Caps missing for years, letting rain run straight down the cores.",
        "Rusted fence posts set in the top course, splitting the units.",
        "Tree roots lifting one end of the wall.",
        "Ivy pulling at joints and holding moisture.",
        "Previous patching with hard cement that has since popped loose.",
      ]),
      P("Tying new block to old structures",
        "When a new block wall meets an existing house or garage, the joint between them is a weak point. Some designs tie the new wall into the old with anchors; others leave a deliberate movement joint with sealant so the two can move independently. Which is right depends on footings and loads, and we follow the engineer's call on anything structural."),
    ],
    faqs: [
      Q("Can block be laid in winter?", "With cold-weather precautions such as heated materials and covered, warmed work areas. Mortar must not freeze before it gains strength."),
      Q("Can you match the look of split-face block on an old wall?", "Close matches are often possible, though new units look brighter until they weather."),
    ],
  },
  "/services/masonry-work/brick-veneer": {
    blocks: [
      P("Veneer on frame houses in the outer boroughs",
        "Detached and semi-attached frame houses in Staten Island, eastern Queens and parts of the Bronx often have brick veneer on the front only, with siding on the sides and back. The brick usually sits on a ledge of the foundation wall and is tied back to the wood sheathing. Over decades two failures show up. The ties rust where water collects, and the wood behind rots where the flashing at the base or at windows was missing. You notice it as a hollow sound when tapping the brick, cracks that open at the corners, or soft spots around windows inside.",
        "Repair means opening a test area to see the sheathing and ties, then deciding between local tie replacement with retrofit helical ties and removing and relaying the veneer with a proper barrier and flashing."),
      P("Mortar for veneer and why color matters",
        "Most modern veneers are laid in Type N or Type S mortar, chosen by the designer for strength and exposure. Mortar is roughly a fifth of a brick wall's visible surface, so its color shifts the whole look. Gray mortar makes red brick read darker; buff or tinted mortar warms it up. On additions, matching the old mortar is as important as matching the brick, and the joint tool profile, concave, flush or raked, has to match too. Raked joints look sharp but hold water on the ledge of each brick, so they are a poor choice on exposed walls."),
      LI("Retrofit ties for existing veneer", [
        "Helical stainless ties driven through a mortar joint into the backup.",
        "Expansion anchors for solid backup walls.",
        "Spacing set by the engineer based on the original tie failures.",
        "Small holes pointed over afterward with matching mortar.",
      ]),
      P("Thin brick inside apartments",
        "Thin brick feature walls in kitchens and living rooms are popular in Brooklyn and Manhattan apartments. On drywall they need a bonding method approved by the product maker, and around stoves they need to meet clearances. A sealer helps keep kitchen grease from staining porous brick."),
    ],
    faqs: [
      Q("Can veneer be added to a house that has none?", "If the foundation offers a ledge or a footing can be added, yes, and thin brick is an option where it cannot."),
      Q("Will retrofit ties show?", "Only as small pointed spots in the joints, which blend in once weathered."),
    ],
  },
  "/services/masonry-work/stone-veneer": {
    blocks: [
      P("Storefronts and lobbies",
        "In retail and apartment lobbies, stone veneer turns up on bulkheads under display windows, entry piers, and lobby walls. Outside, a storefront bulkhead sits at sidewalk level and gets salt, snow piles and impact from hand trucks, so dense stones like granite or a hard limestone are better there than soft sandstone or cast products. Edges and outside corners are the vulnerable spots; returns made from solid pieces or mitered stone hold up better than thin faces glued at a corner. Inside a lobby, weight and fire rating of the wall matter, and large-format panels are usually mechanically anchored rather than just adhered.",
        "Storefronts in historic districts need LPC approval for materials, and many districts favor materials that match the original building."),
      P("Freeze-thaw and de-icing salt",
        "The city's winters cycle above and below freezing many times. Water in the pores of a porous stone expands when it freezes, and salt solutions make the problem worse. Near steps, sidewalks and driveways, choose stones with low absorption, slope sills and caps so water drains, and keep calcium chloride away from the stone. Rock salt piled against a veneer base all winter does more damage than any storm."),
      LI("Fixing a loose section properly", [
        "Remove loose stones and number them so they go back in the same place.",
        "Cut out failed scratch coat and check the barrier and lath behind.",
        "Repair or replace the barrier, add flashing or a weep screed where missing.",
        "Reset stones with fresh mortar and point joints to match.",
      ]),
      P("Interior fireplaces",
        "Stone veneer on a fireplace surround needs non-combustible backing in the zone the code requires around the opening. On older working fireplaces in brownstones, the stone goes over the existing masonry rather than over wood framing."),
    ],
    faqs: [
      Q("Can stone veneer be cleaned?", "Yes, with cleaners suited to the stone type. Acid products are kept away from limestone and marble."),
      Q("Does cast stone fade?", "Some products lose color over years in strong sun. Natural stone holds its color through the piece."),
    ],
  },
  "/services/masonry-work/veneer-pillars": {
    blocks: [
      P("Stoop and porch columns",
        "Porch columns on detached houses in the outer boroughs often look like solid brick but are hollow shells around a steel post or a wood column. When the post rusts or the wood rots, the shell cracks and the porch roof can sag. Before rebuilding the brick, the structural support inside has to be checked and replaced if needed, with the roof shored while the column is apart. A new column can be a concrete-filled steel post wrapped in brick or stone veneer, with flashing at the top where the porch beam sits so water does not run down inside.",
        "Stoop piers at the bottom of front stairs hold railings and newel posts. When the railing anchors rust, they crack the cap and the top courses. Resetting the railing in a new cap with sleeves and non-shrink grout stops the cycle."),
      P("Lighting, mailboxes and intercoms",
        "Driveway and gate piers often carry lights, mailbox inserts, address numbers or an intercom keypad. All need to be planned before the core is built. Conduits go into the core from the footing up, boxes are set flush with the face, and cap lights get a wire chase through the cap bed. Mailbox inserts must meet postal requirements, and intercom and gate controls are wired by the appropriate trades. Changing your mind after the pier is built usually means cutting into new masonry."),
      LI("Common pier dimensions people choose", [
        "Small garden piers: about one brick and a half square, for low walls.",
        "Standard gate piers: larger, to fit a reinforced core and hinge anchors.",
        "Driveway entry piers: often the tallest, scaled to the house front.",
      ]),
      P("Salvaging and cleaning old brick",
        "When an old pier comes down, sound brick is cleaned of mortar with hammers and chisels. Brick with cracked faces or deep salt damage is set aside. The salvaged brick goes on the most visible faces so the rebuilt pier matches the house and wall."),
    ],
    faqs: [
      Q("Can a porch column be replaced without taking the roof down?", "Yes. The roof is shored with temporary posts while the column is rebuilt."),
      Q("Do caps need to be sealed?", "A dense cap with a drip edge rarely needs a sealer. The bed joint under it must be solid."),
    ],
  },
  "/services/masonry-work/commercial-masonry": {
    blocks: [
      P("Before and after a Local Law 11 filing",
        "Most commercial masonry calls on taller buildings start with a FISP report. The qualified exterior wall inspector classifies conditions as safe, safe with a repair and maintenance program, or unsafe. Unsafe conditions trigger sidewalk protection and a correction deadline, while items flagged for repair need fixing before the next cycle. For a contractor, the report is the scope. Our proposal lists each report item by location and drop, with quantities, so the inspector can confirm completion. When we open the wall and find more damage than the report predicted, the inspector or engineer is called before extra work goes ahead, so the owner is not surprised by quantities.",
        "After repairs, the inspector files an amended report, and the sidewalk shed can come down once the unsafe condition is corrected and accepted. Every extra month the shed stays up costs the owner rent."),
      P("Mortar and brick matching at scale",
        "On a large facade, matching is a supply chain problem. Brick for a full elevation may have to come from one production run so the color stays consistent. Mortar color is controlled by pre-blended bags or by measured batching rather than eyeballing by the shovel. We build mock-up panels on site for the owner and design professional to approve before production work starts, and keep them visible as the reference."),
      LI("Protecting tenants and the public", [
        "Debris netting and toe boards on scaffolds.",
        "Overhead protection at entrances.",
        "Dust controls during cutting and grinding.",
        "Notices for residents about work hours and window access.",
        "Clean-up of sidewalks at the end of each day.",
      ]),
      P("Steel lintels and shelf angles",
        "Rusting steel over windows and at floor lines is the single most common structural masonry repair on mid-century apartment buildings. It involves removing brick, cleaning or replacing the steel, installing flashing with end dams, and rebuilding. It is usually filed with DOB through a design professional."),
    ],
    faqs: [
      Q("How long does a shed stay up?", "Until repairs are done and the unsafe condition is cleared. A tight schedule saves the owner shed rental."),
      Q("Can you work with our expediter?", "Yes. We provide the information expediters and design professionals need for filings."),
    ],
  },
  "/services/masonry-work/church-restoration": {
    blocks: [
      P("Brownstone churches",
        "Many 19th-century churches in Brooklyn and Manhattan are built of brownstone, the same sandstone used on rowhouses but in larger blocks and more carving. Brownstone was often set with its bedding planes vertical, parallel to the face, which lets the face peel off in sheets as water gets between layers. Repair choices are patching with mineral repair mortars tinted to the stone, cutting back to sound stone and installing a dutchman, or full replacement with new sandstone. Replacement stone is available from quarries producing similar material, though color varies, so samples are compared on site. Patching has to be keyed and anchored, not just skimmed, or it delaminates."),
      P("Gutters, leaders and hidden roof drainage",
        "Churches often hide their gutters behind parapets or inside stone cornices. When those built-in gutters leak, water pours into the top of the wall for years before anyone sees a stain. Masonry repairs without fixing the drainage are wasted. We check gutters, leaders and their connections at the start, and coordinate with roofers or sheet-metal workers to reline built-in gutters with copper or membrane where needed."),
      LI("Stone repair methods compared", [
        "Repointing: renews joints, the most common and cheapest repair.",
        "Mineral patching: fills losses in place, good for modest damage.",
        "Dutchman: replaces part of a stone with a new piece, good for deep localized damage.",
        "Full replacement: new stone, the longest-lasting and most costly.",
        "Pinning: stainless pins to secure cracked or loose pieces.",
      ]),
      P("Working with congregation budgets",
        "Boards rarely fund everything at once. We break scopes into urgent safety items, watertightness, and longer-term restoration, with honest notes on what can wait and what cannot. That gives trustees a basis for fundraising and grant applications."),
    ],
    faqs: [
      Q("Do you work with preservation architects?", "Yes, and many church projects benefit from one, especially for LPC applications."),
      Q("Can the bells stay in service?", "Usually, with schedules coordinated so crews are not in the tower when bells ring."),
    ],
  },
  "/services/masonry-work/structural-crack-repair": {
    blocks: [
      P("Monitoring a crack the simple way",
        "Before calling anyone, you can learn a lot with a pencil and a phone. Mark the ends of the crack with short lines and the date. Photograph it with a ruler beside it from the same spot every few weeks. If the crack grows past the marks or widens, it is active and the cause is ongoing. Plastic crack monitors that stick across the crack give more precise readings and cost little. Cracks that open in winter and close in summer are usually thermal; ones that grow steadily usually are not.",
        "Bring those dated photos to the site visit. They often answer the question an engineer would otherwise need months to find out."),
      P("Underpinning and foundation causes",
        "If a crack is caused by a footing settling, repairing the wall alone just waits for the next crack. Causes in the city include leaking sewer or water lines washing out soil, nearby excavation, old fill under part of the house, and tree roots drying clay soils in some outer-borough neighborhoods. The engineer may recommend underpinning, helical piles, or simply fixing the leak and monitoring. Foundation work near an adjoining building has its own DOB requirements and is planned with care. We carry out masonry repairs once the foundation issue is addressed."),
      LI("Signs that call for an engineer, not just a mason", [
        "Cracks wider than a few millimeters or growing.",
        "Bulges or a wall out of plumb.",
        "Doors and windows that suddenly stick.",
        "Cracks through brick and stone, not just joints.",
        "Recent excavation or construction next door.",
      ]),
      P("Matching the finished repair",
        "Stitching bars are hidden in the joints and pointed over. Rebuilt areas use salvaged or matched brick and tinted mortar. The goal is that a passerby cannot tell where the crack was."),
    ],
    faqs: [
      Q("My neighbor's construction cracked my wall. What now?", "Document it with dated photos and notify the neighbor and DOB. An engineer's report helps any claim."),
      Q("Do all cracks need repair?", "Small, stable joint cracks can just be repointed during routine maintenance."),
    ],
  },
  "/services/masonry-work/facade-cleaning": {
    blocks: [
      P("Graffiti on storefronts and side walls",
        "Graffiti removal on masonry works best when it is fast. Fresh spray paint lifts more easily than paint that has baked in for months. Removers are chosen for the paint and the surface: solvent gels for most spray paints on brick, specialized products for markers, and gentler systems on limestone or brownstone. A ghost often remains on porous brick after the first pass, and a poultice or second treatment fades it. Painting over graffiti with a mismatched patch of color looks worse than the original tag on many buildings, so removal is usually better. Anti-graffiti coatings make future removal easier, but some change the look or breathability of masonry, so they are tested first."),
      P("Biological growth on shaded walls",
        "North walls, rear yards and areaways stay damp and grow algae, moss and lichens. Growth holds water against the wall and its roots can work into joints. Biocidal cleaners kill the growth, which then rinses off over days or weeks; scrubbing hard right away can scratch the surface. If a wall keeps growing green, the moisture source, such as a leaking leader or a clogged drain above, needs attention."),
      LI("Protecting what is around the wall", [
        "Plastic sheeting taped over windows and doors.",
        "Covering plants and shrubs or watering them before and after.",
        "Drain covers and containment where runoff could reach storm sewers.",
        "Signs and barriers on the sidewalk while rinsing.",
        "Masking metal and glass that cleaners could etch.",
      ]),
      P("Cleaning ahead of a FISP inspection",
        "Some owners clean before a facade inspection so the inspector can see joints and cracks clearly. That can be worthwhile on very dirty elevations, but cleaning should not hide or alter conditions the inspector needs to see."),
    ],
    faqs: [
      Q("Will cleaning reveal damage?", "Often. Cracks and patched areas show clearly once the dirt is gone."),
      Q("Is sandblasting ever used?", "Rarely on historic masonry. Fine, low-pressure abrasive systems are used only after testing."),
    ],
  },
  "/services/masonry-work/terracotta-facade-repair": {
    blocks: [
      P("Glazed terra cotta buildings around the city",
        "From the lofts of the Flatiron District and SoHo to Art Deco apartment buildings along the Grand Concourse, glazed terra cotta is a big part of the city's architecture. Colors range from cream and buff that imitate limestone to blues, greens and polychrome. Each color is a glaze fired onto the clay. Matching a glaze for a replacement unit means the manufacturer tests and fires samples, compares them under daylight, and adjusts. On buildings with many identical units, a replacement made from a mold of an existing unit can be very close; on unique ornaments, a sculptor may make a new model."),
      P("Coatings for crazed glaze",
        "Fine crazing in old glaze lets in some water. Where units are otherwise sound, a breathable, compatible coating can reduce absorption and restore color uniformity. Coatings are tested on site and reviewed by the design professional, and LPC where applicable, because some products change appearance or trap moisture. Coatings are maintenance, not a fix for structural cracking."),
      LI("Making a unit safe when it cannot be repaired right away", [
        "Strap or net the unit to hold loose pieces.",
        "Remove dangerous fragments and store them for matching.",
        "Keep sidewalk protection in place until the repair is complete.",
        "Document what was done for the inspector's report.",
      ]),
      P("Steel frames behind terra cotta",
        "Terra cotta on steel-framed buildings often surrounds steel columns and spandrel beams. When those members rust, they expand and crack the cladding around them. Repair can mean removing units, cleaning and coating the steel, adding flashing, and reinstalling or replacing the units. It is filed and designed by the engineer."),
    ],
    faqs: [
      Q("Can original units be removed and reinstalled?", "Often, if they come out intact. They are numbered, stored and reset with new anchors."),
      Q("Is terra cotta repair a FISP item?", "Loose or cracked terra cotta on buildings over six stories is commonly reported under FISP."),
    ],
  },
  "/services/masonry-work/fire-escape-repair": {
    blocks: [
      P("Rear fire escapes on walk-ups",
        "Many fire escapes on tenement buildings in the Lower East Side, Washington Heights and Bushwick are on the rear wall over yards. Access is harder than at the front: no curb space for a lift, tight yards, and often neighbors' yards in the way. Steel may need to be carried through the building or lowered by hand. Scaffolds in yards need the yard owner's permission. These logistics add time, so rear fire escapes often cost more to repair than front ones of the same size."),
      P("Painting after repairs",
        "New steel and repaired areas are primed with a rust-inhibiting primer immediately after installation. The whole fire escape is then usually painted so the coating system is uniform. Older paint may contain lead. On pre-1978 buildings, scraping and sanding old paint follows lead-safe practices, and lead testing is a good first step before removal. Paint choices for steel include alkyd and urethane systems; the right one depends on prep and the existing coating."),
      LI("What a site report from us includes", [
        "Photos of each level and problem area.",
        "A list of components needing repair or replacement.",
        "Masonry issues at anchors and brackets.",
        "Notes on blockages or hazards for the owner to address.",
      ]),
      P("Coordinating with a FISP inspector",
        "If your building is in the FISP cycle, we work from the qualified exterior wall inspector's findings, then provide photos and details of completed repairs for the amended report."),
    ],
    faqs: [
      Q("Can you repair the fire escape while tenants are home?", "Yes, with notice. Window access is coordinated so crews do not surprise anyone."),
      Q("Does paint stop rust?", "It slows it. Repairs to rusted steel come first, then a proper primer and finish."),
    ],
  },
  "/services/masonry-work/fire-escape-installation": {
    blocks: [
      P("Why old fire escapes were built the way they were",
        "Most fire escapes in the city went up in the late 1800s and early 1900s, after tenement laws required a second way out for apartments. They were designed for a light load and a short use, then left in place for a century. Original connections were often riveted or bolted iron, and brackets were let into the brick with lead or sulfur. Understanding that history matters, because a replacement has to meet current loading and code expectations, not just copy what was there. The design professional sets those requirements."),
      P("Anchoring new brackets into old masonry",
        "The masonry around old fire escapes has usually suffered from rusting anchors. Before new brackets go in, damaged brick is removed and rebuilt, sometimes with solid units or grout where the bracket will sit. New anchors are designed for the loads and the masonry condition, and may go through the wall to plates on the inside face. Proper flashing or sealant around each bracket keeps water from running along the steel into the wall."),
      LI("Questions owners ask in the first meeting", [
        "Do all apartments need access to it?",
        "Can the layout change, for example a new stair location?",
        "Will the new fire escape need different window openings?",
        "How long will each apartment's access be affected?",
      ]),
      P("Galvanizing and painting together",
        "Hot-dip galvanized steel painted with a compatible system, called a duplex system, lasts much longer than either alone. It needs specific surface prep so paint bonds to zinc."),
    ],
    faqs: [
      Q("Can the old fire escape stay up while the new one is built?", "Sometimes partially. Staged replacement keeps parts in service."),
      Q("Does the new fire escape need an inspection?", "DOB permits include inspections and sign-off, and FISP will examine it in future cycles."),
    ],
  },
  "/services/stucco/stucco-removal-replacement": {
    blocks: [
      P("Stucco on brick rowhouses",
        "Some rowhouses in Brooklyn and the Bronx had their brick or brownstone fronts covered with stucco decades ago, often to hide damage. When that stucco fails, owners have a choice: replace it, or remove it and restore the masonry underneath. Removal can reveal attractive brick or stone, but also chopped-off ornament, filled windows and patched holes. A test area shows what is under the stucco before the decision is made. In historic districts, LPC may favor restoring the original material, and an LPC permit is required for either choice."),
      P("Lath, scratch, brown, finish",
        "Traditional three-coat stucco takes time. The scratch coat is pressed into the lath and scored to give grip. After it cures, the brown coat builds thickness and gets the wall flat. Then, after another curing period, the finish coat gives texture and color. Each coat is kept damp while it cures. Rushing the schedule leads to shrinkage cracks. One-coat systems speed things up but have their own manufacturer requirements, which we follow."),
      LI("Disposal and cleanup", [
        "Old stucco is heavy; containers are planned for weight.",
        "Dust is controlled with water and covers.",
        "Debris chutes on taller walls.",
        "Sidewalk swept and washed daily.",
      ]),
      P("Matching neighbors on attached houses",
        "On attached houses, the new stucco often butts against a neighbor's facade. The joint between them gets a clean termination and sealant so water does not run between the two walls."),
    ],
    faqs: [
      Q("Can I remove stucco to show the brick?", "Often, after testing. The brick may need repairs and repointing afterward."),
      Q("How thick is new stucco?", "Traditional three-coat systems are roughly seven-eighths of an inch total. One-coat systems are thinner."),
    ],
  },
  "/services/stucco/stucco-waterproofing": {
    blocks: [
      P("Below-grade stucco and parging",
        "On many outer-borough houses, the foundation wall above grade is finished with a thin cement coat called parging, which looks like stucco. Parging cracks and peels when water wicks up from the soil or when the gutter splashes against it. It is not waterproofing; it is a finish. If a basement leaks, the fix is usually grading away from the wall, extending leaders, and in some cases exterior or interior waterproofing, not more parging. We repair parging as a cosmetic layer once the water source is controlled."),
      P("Choosing a repellent for masonry stucco",
        "Silane and siloxane water repellents penetrate into cement-based materials and line the pores so water beads off while vapor still passes. They work best on clean, dry, crack-free surfaces. Product choice depends on the substrate's pH and porosity. Testing a small area and spraying water on it after curing shows whether beading is good. Repellents wear over years and need reapplication."),
      LI("Common NYC leak points on stucco houses", [
        "Window air conditioner sleeves without proper seals.",
        "Deck ledgers bolted through stucco.",
        "Gutters and leaders dumping onto lower walls.",
        "Roof edges where stucco meets coping or flashing.",
      ]),
      P("Interior signs to watch",
        "Musty smells, stains on drywall below windows, and swollen baseboards on exterior walls often point to stucco leaks. Catching them early limits damage to framing."),
    ],
    faqs: [
      Q("Is parging waterproof?", "No. It is a finish coat. Water control needs grading, drainage or a membrane."),
      Q("Can I apply a repellent myself?", "Possible on small areas, but surface prep and product choice matter. Test first."),
    ],
  },
  "/services/stucco/stucco-painting": {
    blocks: [
      P("Painting stucco on attached houses",
        "On attached houses in Queens and Brooklyn, a stucco front often shares a wall line with neighbors on both sides. Painters need to cut a clean line at the party wall, avoid getting paint on a neighbor's facade, and sometimes coordinate scaffold access with them. When one house in a row is painted a very different color, it stands out; some owners talk to neighbors and coordinate colors. In historic districts LPC may weigh in."),
      P("Elastomeric coatings and their limits",
        "Elastomeric coatings are thick, rubbery films that stretch over hairline cracks. They are helpful on walls with many small cracks, but they reduce breathability. If water gets behind them from a roof, window or the ground, they can bubble and peel. That is why elastomeric jobs start with fixing water entry points, and why they are usually avoided on walls that get moisture from inside, like those over damp basements."),
      LI("Surface prep that matters most", [
        "Washing off chalk and dirt so paint grips.",
        "Removing loose and peeling paint.",
        "Filling cracks with a flexible filler.",
        "Spot-priming patched areas so they don't flash through.",
        "Letting the wall dry before painting.",
      ]),
      P("Mineral paints for unpainted stucco",
        "Silicate mineral paints soak into and bond with cement-based surfaces. They breathe well and resist fading, but need unpainted or compatible surfaces. They are a good choice for new stucco that has not been painted yet."),
    ],
    faqs: [
      Q("How many coats does stucco need?", "Usually a primer where needed and two finish coats."),
      Q("Can stucco paint be applied in the rain?", "No. The wall and weather must be dry for the time the label specifies."),
    ],
  },
  "/services/concrete-services/asphalt-driveway-blacktop": {
    blocks: [
      P("Asphalt over concrete",
        "Some owners want to pave asphalt over an old concrete driveway. It can be done if the concrete is stable, but joints and cracks in the concrete will usually reflect through the asphalt over time. Removing the concrete is often better for a long-lasting job, though it costs more. Where an overlay is chosen, cracks are filled and a tack coat is applied first. Thickness at the garage door and at the sidewalk must still work with existing levels."),
      P("Heat, sealcoat and the first summer",
        "New asphalt is softer than it will be after a year. In the first hot summer, turning car wheels while stationary can scuff it, and kickstands or jack stands can sink in. Sealcoat should wait until the asphalt has cured, often several months, then be reapplied every few years. Sealcoat protects against sun and oil but does not fix structural cracks."),
      LI("Things that shorten driveway life", [
        "Water running off the roof onto the driveway.",
        "Heavy trucks or containers on thin pavement.",
        "Oil and gas leaks softening the surface.",
        "Weeds growing in unfilled cracks.",
      ]),
      P("Apron and sidewalk",
        "The strip between your property line and the street, including the apron at the curb cut, is not ordinary private driveway. Sidewalk sections follow DOT specifications, which call for concrete, and permits are needed for work there."),
    ],
    faqs: [
      Q("Can I use asphalt for the sidewalk part?", "Public sidewalk work must meet DOT specifications, which generally call for concrete."),
      Q("How thick should a driveway be?", "Thickness depends on the base and traffic; we specify it in the estimate."),
    ],
  },
  "/services/concrete-services/parking-lot-paving": {
    blocks: [
      P("Concrete dumpster pads and loading areas",
        "Dumpster trucks put large point loads on the front wheels as they lift a container. On asphalt, that quickly creates ruts and potholes in front of the enclosure. A reinforced concrete pad sized for the truck's approach is the usual fix. Loading docks and areas where delivery trucks turn tightly also benefit from concrete. Joints are planned so cracking stays in straight lines."),
      P("Sealcoat, crack sealing and budgeting",
        "Managers often ask how to stretch the time between major paving. Crack sealing is the cheapest step: hot rubberized sealant fills cracks before water reaches the base. Sealcoat protects the surface from oxidation and oil. Patching small failed areas before they spread is next. A lot maintained this way can go much longer before a mill and overlay. We can give a multi-year plan so the board or owner can budget."),
      LI("What to send us before a site visit", [
        "A site plan or aerial photo with dimensions.",
        "Photos of problem areas, especially where water ponds.",
        "Hours the lot is in use and any closed days.",
        "Any violations or insurance notices about conditions.",
      ]),
      P("Stormwater and catch basins",
        "Catch basins and drains in private lots need cleaning so they do not clog. Broken basin frames are trip and tire hazards and should be reset in concrete. New connections to the city sewer need DEP approval."),
    ],
    faqs: [
      Q("How often should a lot be sealcoated?", "Every few years, depending on traffic and sun."),
      Q("Can you fix one pothole?", "Yes, though grouping repairs into one visit is more economical."),
    ],
  },
  "/services/home-renovation/garage-repair-renovation": {
    blocks: [
      P("Detached garage roofs",
        "Detached garages in the outer boroughs usually have flat or low-slope roofs with a membrane over wood planks or plywood. Leaks run along the planks and rot them, and the roof sags between joists. Repairs start by finding the soft areas, replacing rotted decking and any weak joists, then installing a new membrane with proper edge metal and drainage. Where garages share a roof line with neighbors, the seams between roofs need careful flashing."),
      P("Garage slabs",
        "Old garage floors crack from settlement, tree roots and heavy vehicles. Thin slabs with no reinforcing break easily. A new slab is placed over compacted stone with wire mesh or fibers, sloped toward the door, and finished smooth or broom-textured. Where water runs into the garage from the driveway, a trench drain at the door or regrading outside helps."),
      LI("Things we check before quoting a garage", [
        "Roof decking and joists for rot.",
        "Wall plumb and footings.",
        "Slab cracks and drainage.",
        "Door opening size and header condition.",
        "Electrical service and existing wiring.",
      ]),
      P("Attached garages and fire separation",
        "Garages attached to houses must be separated from living space with fire-rated construction, often gypsum board of a specified type on walls and ceilings, and doors that meet code. When renovating, that separation is preserved or upgraded."),
    ],
    faqs: [
      Q("Can a detached garage be raised in height?", "Possibly, with permits and zoning review. It often means rebuilding."),
      Q("Will a new roof fix the sag?", "Only if rotten decking and weak joists are replaced first."),
    ],
  },
  "/services/violations/fire-code-violations": {
    blocks: [
      P("Stair enclosures and exits",
        "In older multiple dwellings, the stair is the main exit path, and its enclosure must resist fire long enough for people to get out. Over the years, walls are opened for pipes and cables, doors are replaced with the wrong type, and transom windows get broken. Repair restores the enclosure: patching walls with rated assemblies, sealing penetrations, replacing doors with rated ones, and fixing transoms with approved glazing or panels. Larger changes may need a DOB filing and a design professional."),
      P("Documentation for certification",
        "Many violations are cleared by certifying that the condition was corrected. Agencies may ask for photos, invoices, and product information. We provide dated before and after photos, product data for rated doors and firestop systems, and invoices that describe the work, so the owner or their representative can certify accurately. Certifying a correction that was not made is a serious matter, so documentation should be honest and complete."),
      LI("Fire safety items for owners to check regularly", [
        "Self-closing doors close and latch.",
        "Exit signs and emergency lights work, where required.",
        "Stairs and halls clear of storage.",
        "Fire escapes clear and window gates approved.",
        "No new holes in rated walls after cable or plumbing work.",
      ]),
      P("Coordinating with other trades",
        "When a violation involves sprinklers, alarms or electrical equipment, we coordinate schedules with licensed trades so walls are opened and closed once."),
    ],
    faqs: [
      Q("Can you provide photos for certification?", "Yes, dated before and after photos with product information."),
      Q("Do rated walls need special drywall?", "Yes, the type and layers in the rated design."),
    ],
  },
  "/services/violations/asbestos-lead-paint": {
    blocks: [
      P("Kitchens and baths in pre-war apartments",
        "Kitchen and bath gut renovations in pre-war buildings frequently uncover suspect materials: layers of old flooring with black mastic, pipe insulation behind walls, plaster with possible asbestos content, and lead paint on old trim and window frames. A survey before demolition identifies them. If abatement is needed, it happens before our demolition crew starts. Co-op and condo boards often require proof of the survey and any abatement before approving a renovation."),
      P("Exterior work on older buildings",
        "Exterior projects disturb paint and caulk too. Old window caulk and glazing putty can contain asbestos. Old exterior paint on trim, fire escapes and railings often contains lead. Facade repairs that grind or scrape these materials follow the same rules: test, abate where required, and use containment and lead-safe methods for painted surfaces."),
      LI("Questions boards and owners ask", [
        "Is a survey needed if no permit is required? Testing is still wise before disturbing suspect materials.",
        "Can work continue in other rooms during abatement? Usually, if the area is sealed.",
        "Who keeps the records? The owner, with copies to the board where required.",
      ]),
      P("Choosing an abatement firm",
        "Owners choose and contract the abatement firm in many projects. We can share contacts but recommend checking licenses, insurance and references directly."),
    ],
    faqs: [
      Q("Does every renovation need an asbestos survey?", "Not every one, but DOB generally requires an investigation for permitted work. Check your scope."),
      Q("Who certifies lead clearance?", "A qualified inspector or risk assessor, independent of the contractor."),
    ],
  },
  "/services/violations/pipe-scaffolding": {
    blocks: [
      P("Scaffold inspections and logs",
        "A scaffold changes during a job. Planks get moved, ties are removed to reach brick, and netting tears. That is why scaffolds are inspected regularly by a competent person, and after storms or modifications. A log records who inspected and what was fixed. Missing or broken guardrails, missing planks, and removed ties are among the most common causes of stop-work orders. Keeping the log current protects the owner and the workers."),
      P("Winter scaffolds and enclosures",
        "For winter masonry, scaffolds are often wrapped in heavy plastic and heated so mortar can cure. Enclosures catch wind like a sail, so ties and bracing must be designed for that load. Heaters inside need fire precautions. The scaffold design should account for the enclosure from the start."),
      LI("Neighbors and the sidewalk", [
        "Lighting under sheds and scaffolds at night.",
        "Clear paths for pedestrians and wheelchairs.",
        "Protection for neighbors' windows and roofs.",
        "Posted permit and contact information.",
      ]),
      P("Removing the scaffold",
        "Dismantling follows the reverse order of erection, with ties removed only as each level comes down. Anchor holes in the facade are patched and pointed afterward."),
    ],
    faqs: [
      Q("Can a scaffold be wrapped for winter work?", "Yes, if the design accounts for wind load on the enclosure."),
      Q("Are tie holes repaired after?", "Yes, they are filled and pointed to match."),
    ],
  },
  "/services/violations/rigging": {
    blocks: [
      P("Permanent davits and anchors on taller buildings",
        "Buildings that need regular facade work or window washing often have permanent roof anchors or davit bases. They save time and money on each job because temporary outriggers and counterweights do not have to be hauled up. Permanent anchors need periodic inspection and load testing by qualified people, and records kept by the owner. When adding anchors during a roof replacement, they can be installed with proper flashing at a lower cost than adding them later."),
      P("Swing stage work in practice",
        "A typical swing stage job on a 10- to 20-story apartment building involves setting outriggers on the roof, attaching wire ropes, and lowering the stage to the street. Each drop covers a vertical strip of the facade. The crew works top to bottom, then the rig is moved to the next drop. Weather, wind and window access in apartments all affect productivity. Tenants are told when the stage will pass their windows."),
      LI("Safety elements on every suspended scaffold", [
        "Independent lifelines for each worker.",
        "Tiebacks to structural anchors.",
        "Daily inspection before use.",
        "Guardrails and toe boards on the platform.",
      ]),
      P("Coordinating with the roof",
        "Before rigging, roofs are protected with pads and boards. After the job, any damage is repaired so the roof warranty and watertightness are not compromised."),
    ],
    faqs: [
      Q("How many drops does a facade need?", "It depends on width and stage length; we plan drops during the roof survey."),
      Q("Can tenants open windows during swing stage work?", "They are asked to keep windows closed when the stage is at their floor."),
    ],
  },
};

for (const [k, x] of Object.entries(EXTRA2)) {
  const p = gapPages[k];
  if (!p) continue;
  const at = Math.max(p.blocks.length - 2, 0);
  p.blocks.splice(at, 0, ...x.blocks);
  p.faqs.push(...x.faqs);
}

// Third round: closing gaps to 1,200+ words with details specific to each service.
const EXTRA3: Record<string, CopyBlock[]> = {
  "/services/masonry-work/brick-veneer": [
    P("Cold-weather laying",
      "Brick veneer can be laid in a New York winter, but only with planning. Units must be dry and unfrozen, mortar sand and water are often heated, and finished work is covered with insulated blankets so it does not freeze for the first day or two. Below certain temperatures, an enclosure with heaters is the safer route. Antifreeze admixtures are not a substitute; most brick industry guidance warns against them because they can weaken mortar and stain the face."),
  ],
  "/services/masonry-work/stone-veneer": [
    P("Grout joint styles",
      "The joint changes the look more than many people expect. A full grout joint, struck flush or slightly recessed, gives a rustic fieldstone feel. A raked joint shows more shadow around each stone. Tight-fit or dry-stack work hides the mortar entirely but leaves fewer places for small movements to go, so the bond behind each piece has to be excellent. Grout bags let masons fill joints neatly without smearing the stone face, which is hard to clean once the mortar sets. Ask to see a sample board with the joint you like before work starts."),
  ],
  "/services/masonry-work/veneer-pillars": [
    P("Pillars next to driveways",
      "Driveway piers get hit. Delivery vans and snow plows clip corners every winter in Howard Beach and Tottenville alike. Setting the pier back a little from the drive edge, using a hard cap like granite, and adding a steel bollard inside the core near the corner makes a hit far less likely to topple it. Reflective house numbers or a small light help drivers see it at night."),
  ],
  "/services/masonry-work/commercial-masonry": [
    P("Change orders handled in writing",
      "Opened walls rarely match drawings exactly. When a lintel turns out to be worse than shown, or brick behind a patch is cracked, we photograph the condition, stop that item, and send a written change request with quantity and price before proceeding. Managers and boards get a clear record, and design professionals can confirm the fix. Unit prices for common items, such as brick replacement per unit or repointing per square foot, are agreed in the contract so small changes move quickly without new negotiation."),
  ],
  "/services/masonry-work/church-restoration": [
    P("Interior masonry and plaster after the exterior is sound",
      "Once the outside is watertight, interior walls can dry. That takes time, often a full season or more in thick masonry. Salts carried by water often bloom on interior plaster while it dries. Replastering too early traps moisture and leads to new damage. Breathable lime plasters and mineral paints suit old masonry interiors better than gypsum and acrylic paints. We advise congregations on timing so interior painting and decorative work happens after walls have dried, and coordinate with decorative painters or conservators where murals or stenciling are involved.",
      "Where pews, organs or artwork sit against wet walls, they are protected or moved before any exterior work that might push dust or water inward."),
  ],
  "/services/masonry-work/structural-crack-repair": [
    P("Cracks in block garages and yard walls",
      "Detached block garages and yard walls in the outer boroughs often crack because they were built on shallow footings or none at all. Frost lifts one end, tree roots push another, and a diagonal crack opens. On small walls, the honest answer is sometimes rebuilding the section on a proper footing rather than stitching a wall that will keep moving. On garages carrying a roof, temporary shoring holds the roof while a wall is rebuilt. We explain the options and their likely lifespans so owners can choose with clear eyes."),
  ],
  "/services/masonry-work/facade-cleaning": [
    P("Cleaning around windows and metal",
      "Most masonry cleaners can etch glass, dull aluminum frames and stain copper or bronze. Windows are covered with plastic film, and storefront metal is masked or rinsed immediately. Old wood windows get covered too, since harsh cleaners can lift paint. Where a building has stained glass or leaded windows, protection is more careful still.",
      "Sealant joints around windows are often in poor shape; cleaning may reveal them. Replacing failed sealant after cleaning is a natural next step, and we can price it with the job so the facade is both clean and tight."),
    P("Scheduling",
      "Cleaning works best in moderate temperatures. Many products need the masonry above freezing for hours after application, and rinsing in freezing weather risks ice on sidewalks. Spring and fall are the usual seasons."),
  ],
  "/services/masonry-work/terracotta-facade-repair": [
    P("Reading an older repair",
      "Many terra cotta facades carry the marks of past repairs: cement patches painted to match, units replaced with brick, missing ornament filled with stucco, or sheet-metal caps over damaged tops. Some of these were reasonable at the time. Others trap water and cause more damage. During the survey, we record each prior repair and suggest whether to leave it, remove it, or replace it. Removing a poor repair usually reveals more deterioration than expected, so quantities are kept flexible for those areas."),
  ],
  "/services/masonry-work/fire-escape-repair": [
    P("Load testing and engineer review",
      "When an engineer has concerns about a fire escape's strength, they may require a load test: weights are placed on platforms or stairs and deflection is measured. Load tests are done under the engineer's direction with safety measures in place. A failed test means repairs or replacement before the fire escape is relied on again. Owners should expect that kind of test where corrosion is severe or connections are uncertain, and plan time for it.",
      "Even without a formal test, an engineer's review gives an owner a clear basis for decisions and documentation for agencies."),
  ],
  "/services/masonry-work/fire-escape-installation": [
    P("Stairs versus ladders between levels",
      "Older fire escapes sometimes use steep vertical ladders between platforms, which are hard for children, older adults and anyone carrying something. Replacement designs often use inclined stairs with handrails where the building and code allow. Stairs take more space and add weight, so the design professional checks whether windows and the facade can accommodate them. The drop ladder or counterbalanced stair to the ground is also reviewed; it needs to reach a safe landing area, not a locked yard or a space blocked by a new fence."),
    P("Maintenance after replacement",
      "New steel still needs care. Keep platforms clear, report damage, and repaint on a regular schedule. A simple annual walk by the super or manager, with photos, catches issues early."),
  ],
  "/services/stucco/stucco-removal-replacement": [
    P("Windows during a stucco replacement",
      "Stucco replacement is the best time to fix windows. With the old finish removed, rough openings can be checked, flashing added and sills corrected. If windows are due for replacement soon, doing it at the same time avoids cutting into new stucco later. New windows get sill pans, side flashing lapped correctly, and head flashing that drains out over the stucco. Trim and casing details are agreed before the stucco goes on, so the stucco finishes cleanly against them with a sealant joint.",
      "Air conditioner sleeves, vents and light fixtures are similarly reset with proper flashing and sealed blocks."),
  ],
  "/services/stucco/stucco-waterproofing": [
    P("When a membrane is used",
      "On some walls, coatings are not enough. Exposed parapets, walls behind planters, and stucco on terraces see more water than an ordinary facade. A liquid-applied waterproofing membrane under the finish coat, or a cementitious waterproofing layer, can be used where the design calls for it. These systems have specific primers and thicknesses, and the finish coat must be compatible. They are more costly than coatings and are used where the exposure justifies them.",
      "Parapet tops in particular need coping or a metal cap, not stucco alone, because water sits on horizontal surfaces."),
    P("Maintenance calendar",
      "Look at the walls each spring for new cracks and failed sealant. Check gutters and leaders in fall. Re-coat or re-apply repellent on the schedule the product sets."),
  ],
  "/services/stucco/stucco-painting": [
    P("Spray, roll and back-roll on textured stucco",
      "Textured stucco has peaks and valleys. Spraying alone can leave thin coverage on peaks and pinholes in valleys. Back-rolling right after spraying pushes paint into every crevice and evens out the film. On very rough dash finishes, brushes reach what rollers miss. Overspray is a real concern on city lots, with cars parked close and neighbors' windows a few feet away, so spraying is done on calm days with shields and masking. On tight lots, rolling alone is sometimes the better choice.",
      "Coverage rates on stucco are lower than on smooth walls, so material quantities are higher than people expect."),
  ],
  "/services/concrete-services/asphalt-driveway-blacktop": [
    P("Permeable and alternative surfaces",
      "Some owners ask about permeable pavement to reduce runoff. Porous asphalt and permeable pavers let water drain through to a stone reservoir below. They need a deeper base, regular vacuuming to stay open, and are not suitable over poorly draining soil without an underdrain. For a small city driveway, a well-graded asphalt surface with a drain or a planted edge to catch runoff is often the practical choice. We discuss trade-offs if you are considering alternatives.",
      "Concrete ribbons with grass between them are another low-runoff option for short driveways, though they need mowing and snow is harder to clear."),
  ],
  "/services/concrete-services/parking-lot-paving": [
    P("Mill depth and overlay thickness",
      "Milling removes the top layer to a set depth so the new asphalt keeps the lot at the same level as curbs, drains and building entrances. Too shallow a mill leaves the old surface's cracks close to the top; too deep can reach a weak base. Cores or test cuts show what is underneath. Overlay thickness then matches the mill depth so drainage stays as designed. Where drains are low, they are raised to the new surface during the job."),
    P("Snow and winter",
      "Plow blades catch raised edges, manhole frames and loose patches. After paving, markers for curbs and drains help plow operators. Salt and sand should be cleared in spring so they do not grind into the surface."),
  ],
  "/services/home-renovation/garage-repair-renovation": [
    P("Converting a garage to living space",
      "A garage conversion involves much more than finishing the walls. Habitable rooms need minimum ceiling heights, windows for light and ventilation, insulation to energy code, heating, and egress. The garage floor is usually lower than the house and must be raised or insulated. If the garage counts toward required parking under zoning, converting it may not be allowed. In some cases a certificate of occupancy change is needed. An architect reviews the property before plans are made.",
      "Owners sometimes find a workshop or home gym without a change of use is easier and cheaper, and still gives most of the benefit."),
  ],
  "/services/violations/fire-code-violations": [
    P("Commercial spaces and FDNY inspections",
      "Restaurants, stores and offices get FDNY inspections too. Common construction-related findings there include blocked exits, missing exit signs, damaged rated ceilings in kitchens, and openings in walls between tenants. Fixing those means rated drywall patches, firestopping, door repairs and sometimes rebuilding walls to separate occupancies. Kitchen hoods and suppression systems are handled by licensed specialists. We work around business hours where we can, often early mornings or after closing.",
      "Before a new tenant opens, a walk-through for fire separation issues can catch problems before an inspector does."),
  ],
  "/services/violations/asbestos-lead-paint": [
    P("Schedules and surprises",
      "Even with a survey, hidden materials can turn up during demolition: an old floor under a newer one, pipe insulation inside a wall. When that happens, work in the area stops, the material is tested, and abatement is arranged if needed. Building a contingency into the schedule for possible finds is realistic, especially in buildings with many past renovations. Communicating early with the owner and board keeps a surprise from becoming a dispute."),
  ],
  "/services/violations/pipe-scaffolding": [
    P("Scaffolding on narrow streets and busy avenues",
      "On narrow side streets in Manhattan and Brooklyn, scaffold bases and sheds may leave only the minimum sidewalk width for pedestrians. On busy avenues, deliveries and bus stops complicate placement. DOT may need to approve street use for material storage or a crane. Scaffold layouts are planned with these constraints, and sometimes split into phases so only part of the facade is covered at a time.",
      "Storefronts under scaffolds still need visibility and access; signage on sheds and clear entrances keep businesses running."),
    P("Coordination with other trades",
      "Window installers, roofers and painters often share a scaffold with masons. Planning the sequence so each trade gets its turn before the scaffold comes down avoids paying to put it back up."),
  ],
  "/services/violations/rigging": [
    P("Crane picks for rooftop equipment",
      "Replacing a rooftop HVAC unit or water tank on a mid-rise often means a crane on the street for one day. The pick is planned weeks ahead: crane size chosen for the load and reach, street closure permits from DOT, and sometimes weekend or early-morning scheduling. The roof is prepared to receive the unit, with dunnage or curbs ready. The old unit comes down first. Weather can force postponement, so a backup date is useful.",
      "Smaller loads may go up by a rooftop hoist or davit, avoiding a crane and street closure."),
    P("Responsibility and paperwork",
      "Rigging permits and licenses are tied to the licensed rigger. Owners should keep copies of permits, the rigger's license information and insurance certificates in project files."),
  ],
};

for (const [k, blocks] of Object.entries(EXTRA3)) {
  const p = gapPages[k];
  if (!p) continue;
  p.blocks.splice(Math.max(p.blocks.length - 2, 0), 0, ...blocks);
}

// Fourth round: final sections to reach 1,200+ words.
const EXTRA4: Record<string, CopyBlock[]> = {
  "/services/masonry-work/commercial-masonry": [
    P("Warranty and maintenance talk, without promises we can't back",
      "Boards often ask how long repairs will last. The honest answer depends on exposure, materials and upkeep. We describe expected maintenance, such as sealant renewal at windows and periodic checks of parapets, and leave any written warranty terms to the contract."),
  ],
  "/services/masonry-work/church-restoration": [
    P("Rose windows and tracery",
      "Stone tracery in large windows is thin and exposed on both faces. Cracks often start where iron armatures holding the glass meet the stone. Repairs involve resetting or replacing armature anchors in stainless steel, pinning cracked tracery, and repointing the fine joints. Glass panels are removed by a stained-glass studio when the stone around them needs deep work, then reinstalled once the masonry is sound. Protective glazing over old windows is a separate decision with ventilation details that matter."),
  ],
  "/services/masonry-work/structural-crack-repair": [
    P("Chimneys and parapets",
      "Tall, thin masonry above the roof cracks first, because it is exposed on all sides and has little weight holding it down. Chimneys lean as mortar on the windward side washes out; parapets crack at corners and bow outward. Both can drop brick onto roofs or sidewalks. Taking the unstable part down to sound masonry and rebuilding it with proper flashing and caps is usually the fix, rather than stitching."),
  ],
  "/services/masonry-work/facade-cleaning": [
    P("Water use and neighbors",
      "Rinsing a large facade uses a lot of water. Low-volume equipment and planned rinsing reduce spray drift onto neighboring buildings, parked cars and pedestrians. We let neighbors know in advance and pick days with low wind."),
  ],
  "/services/masonry-work/terracotta-facade-repair": [
    P("Joint materials for terra cotta",
      "Joints between glazed units were originally mortar. Where units move with temperature, some joints, especially on horizontal surfaces and at the tops of cornices, work better with sealant over backer rod. The choice is made by location: mortar in vertical faces to match the original look, sealant where water sits or movement concentrates."),
  ],
  "/services/masonry-work/fire-escape-repair": [
    P("Gooseneck ladders and roof access",
      "Some fire escapes connect to the roof by a gooseneck ladder at the top level. These ladders rust at their rooftop anchors and where they pass over the parapet. Repairs include new rails, anchors set into sound masonry or roof structure, and flashing where the ladder meets the roof so the membrane is not punctured."),
  ],
  "/services/masonry-work/fire-escape-installation": [
    P("Street-facing fire escapes and appearance",
      "On front facades, fire escapes are part of the building's look. Replacement steel can follow original patterns, like decorative brackets or railing pickets, where the design allows. On landmarked buildings LPC reviews details, and keeping the historic character is part of the approval."),
  ],
  "/services/stucco/stucco-removal-replacement": [
    P("Insulation upgrades during replacement",
      "With stucco stripped, it is the moment to add exterior insulation. Options include rigid mineral wool or foam board under a stucco system designed for it, or switching to EIFS. Each changes wall thickness, so window and door trim must be extended, and fire and energy code requirements apply. An architect or the system manufacturer defines the assembly."),
  ],
  "/services/stucco/stucco-waterproofing": [
    P("Stucco on chimneys",
      "Stuccoed chimneys take weather on all sides. Cracks on chimney stucco let water into the masonry and down into the house. A proper chimney cap with a drip edge, flashing at the roof and a breathable coating help. If the stucco is hollow, it is removed and the chimney masonry checked before re-stuccoing."),
  ],
  "/services/stucco/stucco-painting": [
    P("Repainting over old elastomeric",
      "If a wall already has an elastomeric coating that is sound, a compatible acrylic or elastomeric topcoat can go over it. If it is peeling in sheets, it must be stripped, which is labor-intensive. Testing adhesion with tape on a few spots shows which situation you are in before a price is set."),
  ],
  "/services/concrete-services/asphalt-driveway-blacktop": [
    P("Patching utility cuts",
      "When a gas, water or sewer line is replaced, the trench across a driveway is often patched quickly and sinks later. A proper patch saw-cuts clean edges, compacts the trench backfill in layers, rebuilds the stone base and paves with a tack coat at the edges. Done that way, it stays level with the old surface."),
  ],
  "/services/concrete-services/parking-lot-paving": [
    P("Lot lighting and bollards",
      "Pole bases, bollards and light fixtures often sit in islands or at lot edges. Paving work protects them and their wiring. Damaged bollards near storefronts are replaced or reset in concrete footings, with any electrical work by a licensed electrician. Good lighting also helps drivers see curbs and markings at night."),
  ],
  "/services/home-renovation/garage-repair-renovation": [
    P("Water at the garage door",
      "Many garages in the city sit at the bottom of a driveway that slopes toward them. Rain runs right under the door. A trench drain across the opening, tied to a proper outlet, a raised threshold seal, and regrading where possible keep water out. Checking where the drain discharges is part of the job, since it cannot dump onto a neighbor's property."),
  ],
  "/services/violations/fire-code-violations": [
    P("Cellar and boiler room separations",
      "Boiler rooms in older apartment buildings often have walls and ceilings that were opened for new pipes and never closed properly. Fire-rated ceilings over boilers, rated doors and sealed penetrations are common correction items. Work is scheduled with the heating contractor so the boiler stays in service during the heating season."),
  ],
  "/services/violations/asbestos-lead-paint": [
    P("Dust control during ordinary work",
      "Even after testing and any abatement, dust control during construction protects residents. Plastic barriers, HEPA vacuums, sealed debris bags, and cleaning at the end of each day keep dust from spreading through hallways. These habits cost little and reduce complaints from neighbors and boards."),
  ],
  "/services/violations/pipe-scaffolding": [
    P("Scaffold over roofs and setbacks",
      "Buildings with setbacks or lower adjoining roofs often need scaffolds that start on a roof rather than the ground. The roof must carry the scaffold load, so the design professional checks it, and the roof surface is protected with boards and pads. Drainage on that roof must stay open so water does not pond under the scaffold base."),
    P("Fall protection inside the scaffold",
      "Guardrails are the main protection on supported scaffolds. Where guardrails cannot be installed, such as during erection, workers use personal fall arrest tied to proper anchors. Training covers both."),
  ],
  "/services/violations/rigging": [
    P("Rigging on landmarked and decorative roofs",
      "Older buildings may have ornamental cornices, balustrades and copper roofs that cannot take outrigger loads or anchors. Rigging plans route loads to structure behind them, use protective padding, and avoid drilling into decorative elements. On landmarks, anchor locations may need LPC review. Planning for this early prevents damage that is expensive to repair."),
    P("When rigging is not the answer",
      "On low buildings, a boom lift or pipe scaffold is often simpler than a suspended stage. Choosing the method that fits the job saves money and risk."),
  ],
};

for (const [k, blocks] of Object.entries(EXTRA4)) {
  const p = gapPages[k];
  if (!p) continue;
  p.blocks.splice(Math.max(p.blocks.length - 2, 0), 0, ...blocks);
}

// Fifth round: last top-ups.
const EXTRA5: Record<string, CopyBlock> = {
  "/services/masonry-work/facade-cleaning": P("A realistic result",
    "Century-old masonry will not look new after cleaning. Weathering, old patches and color variation between bricks remain, and that character is part of an old building. The aim is to remove harmful soiling and staining without scarring, not to make every brick identical. Test patches set expectations before the scaffold goes up, so the owner sees what clean will actually look like on their wall."),
  "/services/masonry-work/terracotta-facade-repair": P("Records for the next cycle",
    "Each repaired or replaced unit is mapped on elevation drawings with photos. At the next facade inspection, that record shows the inspector what was done and where, and helps spot new problems quickly. Owners should keep it with the building's FISP files."),
  "/services/masonry-work/fire-escape-repair": P("Drop ladders and counterbalanced stairs",
    "The bottom section of many fire escapes is a drop ladder or a counterbalanced stair that swings down when someone steps on it. If it is rusted in place, people on the lowest platform cannot reach the ground. Cleaning and lubricating hinges, replacing worn cables and counterweight parts, and testing the movement are part of every repair. The landing area below must be clear, not blocked by fences, garbage cans or parked bikes."),
  "/services/masonry-work/fire-escape-installation": P("Budgeting the whole job",
    "Owners sometimes price only the steel. A full replacement also includes engineering, permits, removal and disposal of old steel, masonry repairs at anchors, scaffolding or lifts, tenant protection, painting, and inspections. Seeing all of these in one itemized estimate avoids surprises midway. Lead times for fabricated steel can also set the start date, so ordering early keeps the schedule realistic."),
  "/services/stucco/stucco-removal-replacement": P("Choosing between repair and replacement on a budget",
    "Some owners replace one elevation at a time, starting with the wall in the worst shape, often the one facing the prevailing weather. That spreads cost over years. The risk is a visible change in color and texture between old and new walls, which can be evened out later with a uniform coat of paint or finish across all elevations."),
  "/services/stucco/stucco-waterproofing": P("Planters and terraces against stucco walls",
    "Raised planters built against a stucco wall keep soil wet against it all year. Over time water wicks behind the stucco and into the structure. A waterproofed liner inside the planter, a drainage layer and a gap or protection board at the wall prevent that. On terraces, the joint where the deck membrane turns up the wall needs a proper upturn and counterflashing before stucco covers it. These junctions cause many of the leaks we trace on townhouses and penthouse terraces."),
  "/services/stucco/stucco-painting": P("Mildew and shaded walls",
    "Walls behind trees or in narrow side yards grow mildew, which looks like dark speckles. Painting over it without treatment lets it grow back through the new paint. A mildewcide wash, rinse and full drying come first. Paints with added mildew resistance help on shaded walls. Trimming plants back from the wall improves airflow and drying."),
  "/services/concrete-services/asphalt-driveway-blacktop": P("Questions to ask a paving contractor",
    "How deep will the stone base be, and will it be compacted in layers? How thick will the asphalt be after rolling? Where will water drain? Is removal of the old driveway included? Who handles any curb or sidewalk permits? A written answer to each question makes estimates comparable and keeps everyone clear on what is being built."),
  "/services/concrete-services/parking-lot-paving": P("Insurance and liability",
    "Potholes and heaved slabs are common causes of trip-and-fall and vehicle damage claims. Insurers sometimes inspect lots and send notices requiring repairs. Fixing flagged items quickly, keeping dated photos of the work, and documenting routine maintenance gives owners a record they can share with carriers. We provide photos and descriptions of completed repairs for that purpose."),
  "/services/home-renovation/garage-repair-renovation": P("Demolition of an old garage",
    "When an old garage is beyond repair, demolition comes first. Utilities are disconnected by the right parties, any suspect materials such as old roofing or siding are tested, and debris is removed in containers sized for the site. A DOB demolition filing may be needed depending on the structure. The slab and footings are assessed for reuse before a new garage is planned on the same spot."),
  "/services/violations/fire-code-violations": P("Common misunderstandings",
    "Owners sometimes assume painting a door red or adding a closer makes it a fire door. A fire door is a tested, labeled assembly with a matching frame and hardware. Others think spray foam seals rated penetrations; ordinary foam is not a firestop. Using the right listed products the first time is the fastest way to clear a violation."),
  "/services/violations/asbestos-lead-paint": P("Roofing and exterior caulk",
    "On older roofs, layers of felt, flashing cement and coatings can contain asbestos. Before tear-off, samples are taken. Exterior window caulk and glazing putty on older buildings can contain asbestos as well. Facade and window projects include them in the survey so crews know what they are dealing with before cutting or scraping."),
  "/services/violations/pipe-scaffolding": P("Choosing a scaffold company",
    "Ask for the company's insurance, its experience with buildings of your height, who prepares drawings when needed, and how inspections are logged. Confirm that erectors hold the required DOB training cards. The cheapest scaffold bid can become expensive if it is late, non-compliant or stays up longer than planned."),
  "/services/violations/rigging": P("Insurance for rigging work",
    "Rigging and suspended scaffold work carry specific insurance requirements. Owners and managers should request certificates naming them as additional insureds and confirm coverage limits with their own broker before work begins."),
};

for (const [k, block] of Object.entries(EXTRA5)) {
  const p = gapPages[k];
  if (!p) continue;
  p.blocks.splice(Math.max(p.blocks.length - 2, 0), 0, block);
}

// Sixth round: one extra FAQ on the pages still just under 1,200 words.
const EXTRA6: Record<string, { question: string; answer: string }[]> = {
  "/services/masonry-work/fire-escape-installation": [Q("Can the fire escape be relocated to a different wall?", "Occasionally, but it changes which apartments can reach it and how people get to the ground. A design professional must show the new layout still gives every required unit a compliant second exit, and DOB reviews the filing.")],
  "/services/stucco/stucco-waterproofing": [Q("Will a waterproof coating stop rising damp at the base of the wall?", "No. Moisture wicking up from soil needs the stucco cut back from grade, a weep screed or gap, and better drainage. Sealing the bottom of the wall tighter can actually hold the water in and make peeling worse."), Q("How soon can a coating go on after crack repair?", "Once patching materials have cured per their labels, usually days, and the wall has dried after any rain.")],
  "/services/stucco/stucco-painting": [Q("Should the stucco be pressure washed before painting?", "Washed, yes, but at low pressure. High pressure can erode soft finish coats and drives water deep into the wall, which then needs days to dry before paint goes on."), Q("Can you color-match my current paint?", "A clean chip from the wall can be scanned and matched, then checked on a test patch.")],
  "/services/concrete-services/asphalt-driveway-blacktop": [Q("What about tar-and-chip surfaces?", "Chip seal is a layer of liquid asphalt topped with stone. It has a rustic look and grips well, but loose stone gets tracked around and it is less common on city lots.")],
  "/services/concrete-services/parking-lot-paving": [Q("Do you remove old striping before new layout?", "Where the layout changes, old lines are ground off or covered so drivers are not confused by ghost markings."), Q("Can wheel stops be reused?", "Sound concrete wheel stops can be reset with new pins once paving is done; cracked ones are replaced.")],
  "/services/home-renovation/garage-repair-renovation": [Q("Can a carport be enclosed into a garage?", "Sometimes. Enclosing it adds walls, a door and possibly a footing, and usually needs a DOB filing and a zoning check, since an enclosed structure counts differently than an open one.")],
  "/services/violations/fire-code-violations": [Q("Is caulk acceptable for sealing gaps in a fire-rated wall?", "Only a firestop sealant listed for that wall type, gap size and penetrating item. Ordinary acrylic or silicone caulk is not a firestop and will not satisfy an inspector."), Q("Do transom windows over apartment doors matter?", "In many older buildings, yes. Broken or open transoms in rated corridors are frequently cited and get fixed with approved glazing or rated panels.")],
  "/services/violations/asbestos-lead-paint": [Q("Can a home test kit confirm lead or asbestos?", "Lead swab kits can give a rough indication but are not a substitute for testing by a certified inspector. Asbestos is confirmed by lab analysis of samples taken by a certified investigator."), Q("Does vinyl flooring always contain asbestos?", "No. Many older tiles and mastics did, so they are tested before removal.")],
  "/services/violations/pipe-scaffolding": [Q("What happens if a scaffold gets a violation?", "The issue is corrected right away, such as replacing missing rails or netting, and the owner or permit holder follows the agency's process to resolve it. Work may stop until the condition is fixed."), Q("Can lights be mounted on the scaffold?", "Yes, and under sheds lighting is required at night.")],
  "/services/violations/rigging": [Q("What is the difference between a rigger and a scaffold erector?", "In NYC terms, licensed riggers handle hoisting and suspended scaffold installation under DOB licenses. Supported scaffolds are erected by trained crews under the scaffold permit holder. Many jobs involve both."), Q("Can a swing stage be used in winter?", "Yes, within wind and temperature limits; masonry and sealant work on the stage still needs suitable weather.")],
};

for (const [k, faqs] of Object.entries(EXTRA6)) {
  const p = gapPages[k];
  if (!p) continue;
  p.faqs.push(...faqs);
}

gapPages["/services/concrete-services/parking-lot-paving"].faqs.push(Q("Can a gravel lot be paved?", "Yes. The gravel is regraded and compacted, topped up with crushed stone where thin, and paved. Drainage is designed at the same time, since a paved surface sheds water instead of soaking it up."));
