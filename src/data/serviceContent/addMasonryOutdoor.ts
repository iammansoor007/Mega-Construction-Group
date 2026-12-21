import type { CopyBlock } from "../pageCopy";

type Add = { blocks: CopyBlock[]; faqs: { question: string; answer: string }[] };
const P = (h2: string, ...paragraphs: string[]): CopyBlock => ({ h2, paragraphs });
const L = (h2: string, items: [string, string][]): CopyBlock => ({ h2, list: items.map(([label, text]) => ({ label, text })) });
const F = (question: string, answer: string) => ({ question, answer });

// Extra sections appended to existing pages, keyed by page path.
export const addMasonryOutdoor: Record<string, Add> = {
  "/services/masonry-work/stone-work": {
    blocks: [
      P("Reading a stone wall before anyone touches it",
        "We start at the base. A wall that kicks out at the bottom course usually has a footing or water problem; one that bellies halfway up is often being pushed by saturated soil behind it. Those are different repairs, and guessing wrong means rebuilding the same section twice.",
        "Next we look at the joints. Fresh-looking gray cement smeared over old lime joints tells us someone has patched it before, and that patch may be trapping water inside the wall. Hairline cracks that step diagonally through the mortar point to settlement. A crack that runs straight through the stones themselves is rarer and more worrying.",
        "Then we check what sits above and behind: a driveway, a neighbor's shed, a big tree, a downspout dumping onto the soil. Half the stone walls we rebuild in the outer boroughs failed because of water arriving from somewhere nobody thought about."),
      L("Stone we commonly work with in the city", [
        ["Fieldstone and rubble", "The irregular gray and brown stone behind older houses in Riverdale, Staten Island and parts of Queens. Hard to match exactly; salvage from the same wall is the best source."],
        ["Granite", "Used for curbs, steps and heavy walls. Very durable, heavy to handle, and cut pieces often need a saw rather than a hammer."],
        ["Bluestone", "Flat-splitting sandstone used for treads, caps and paving. Good for steps and wall copings."],
        ["Brownstone and limestone", "Mostly facade stone on rowhouses. Covered on our limestone and brownstone pages, since the repair methods differ from garden walls."],
        ["Manufactured veneer", "Cast concrete shaped like stone, glued to a wall over lath or a scratch coat. Lighter and cheaper; it ages differently from the real thing."],
      ]),
      P("Mortar choice matters more than people think",
        "Old stone walls were laid in lime mortar that stays slightly soft. When a wall like that is repointed with hard modern cement, the joint becomes stronger than the stone, and the stone starts cracking or spalling at its edges instead of the joint taking the movement. On older work we use a lime-based or low-strength mix and keep the joints recessed slightly so water sheds off the face.",
        "New freestanding walls built today with cut stone can take a standard masonry mortar. The point is to match the mortar to the wall, not to pick the strongest bag at the supply yard."),
      P("Caps, weep holes and the top of the wall",
        "Water gets into a stone wall mostly from the top. A flat cap stone with a small overhang and a drip edge keeps rain off the joints below. On retaining walls, weep openings near the bottom let water behind the wall escape before it builds pressure. If a wall has no drainage at all, we tell you, because resetting the face alone will not hold."),
    ],
    faqs: [
      F("Can a leaning stone wall be pushed back into place?", "Rarely. Stone walls do not bend back. The usual fix is taking down the leaning section, correcting the base and drainage, and relaying the same stones."),
      F("Do you work with stone I already bought?", "Yes, if it suits the job. We will look at it first and tell you if there is not enough or if some pieces are too thin or soft for where you want them."),
      F("Is it worth saving the original stones?", "Usually. Old stone has weathered color that new stone takes years to reach, and reusing it keeps the wall looking like one piece."),
    ],
  },

  "/services/masonry-work/limestone-restoration": {
    blocks: [
      P("Where limestone sits on a New York building",
        "On most rowhouses and tenements the limestone is trim, not the whole front: window sills and lintels, door surrounds, belt courses between floors, and sometimes a rusticated base at the stoop or ground floor. Larger prewar apartment houses and institutional buildings may be faced in it from sidewalk to cornice.",
        "Trim pieces take the worst weather. A sill catches every rain that runs down the glass above it. A lintel spans an opening, so if the steel or iron behind it rusts, the expanding rust can crack the stone from the inside. That is why the same building can have sound limestone walls and badly broken sills."),
      L("What to tell us when you call", [
        ["Where the damage is", "Which floor, which window, front or rear. Photos from the sidewalk with a zoom are a good start."],
        ["Whether pieces have fallen", "Any fragment on the sidewalk or in a planter changes the urgency and may call for temporary protection."],
        ["Past repairs", "Paint, coatings, cement patches or sealers on the stone affect what we can do and what has to be removed first."],
        ["Landmark status", "If the building is in a historic district, we plan for a permit application before work starts."],
        ["Inspection reports", "If a Local Law 11 report flagged the stone, send it. The engineer's notes tell us which pieces are classified unsafe."],
      ]),
      P("Rusting anchors behind the stone",
        "Many limestone pieces are held to the brick backup with iron cramps and anchors. Over a century, water reaches that iron, it rusts, and rust takes up more room than the metal it came from. The result is a crack that opens along the line of the anchor, often with an orange stain bleeding out.",
        "Patching that crack without dealing with the anchor buys a year or two. A lasting repair means opening the stone enough to reach the anchor, cleaning or cutting it out, and replacing it with stainless steel before the stone is patched or a Dutchman is set."),
      P("Mock-ups before the whole facade",
        "Limestone patches are mixed and tinted on site. Color shifts as the material cures, so we do small trial patches in an out-of-the-way spot and let them dry before matching the rest. Owners on landmarked blocks will usually need these samples anyway. On other buildings it simply keeps the finished wall from looking spotted."),
    ],
    faqs: [
      F("Why are my sills a different color from the rest of the stone?", "Sills get more water and more dirt, and many were painted or coated over the years. Careful cleaning often brings them closer, though they rarely match perfectly."),
      F("Can a cracked lintel be repaired in place?", "Sometimes. If the crack comes from a rusted anchor or support, that cause is addressed first. If the piece has lost its strength, it is replaced."),
      F("Do you remove paint from limestone?", "Yes, with strippers made for masonry and tested first on a small area. Paint removal is slow work, and some stains will remain."),
      F("Is a sealer a good idea after restoration?", "Usually not a film-forming one. Limestone needs to dry out through its face. If a water repellent is considered at all, it should be breathable and tested on a sample first."),
    ],
  },

  "/services/masonry-work/landmark-facade-restoration": {
    blocks: [
      P("Before the application goes in",
        "The slowest part of a landmark job is often the paperwork, so we start it early. We photograph every elevation, mark conditions on the photos, and write up what each repair will be and which material it uses. For straightforward repointing or in-kind patching, that package is often enough for staff-level review. Anything that changes how the building looks will need more drawings and more time.",
        "Having the facts lined up also helps with neighbors and co-op boards. People get nervous when scaffolding goes up on a historic block, and a clear scope with sample photos answers most of their questions before they ask."),
      L("Materials that trip up landmark repairs", [
        ["Portland-heavy mortar", "Harder and grayer than the original. It can be rejected outright and tends to damage soft brick."],
        ["Gray cement patches on brownstone", "Common from past decades. They hold water against the stone and usually have to come out."],
        ["Paint on masonry", "Sometimes approved to stay, sometimes required to be removed. Stripping tests decide how practical removal is."],
        ["Replacement windows and doors", "Profiles, materials and divided lights are reviewed closely; this is often a separate application."],
        ["Sheet metal and cornices", "Matching profiles may mean custom-fabricated pieces from a shop that does historic work."],
      ]),
      P("Scaffolding, sheds and the block",
        "Facade work above the first floor usually needs a sidewalk shed or pipe scaffold, which brings its own permits and inspections. On narrow historic streets we plan the setup with the neighbors' stoops, the street trees and parked cars in mind. Shed time costs money every week, so the work sequence is planned to get the high parts done and the shed down as soon as practical."),
      P("Living with the result",
        "A good landmark repair should be hard to spot from across the street. Up close you will see differences: new mortar is brighter until it weathers, and patched brownstone takes a season or two to settle into the surrounding color. That is normal. What should not happen is a patch that cracks around its edges, a joint that stands proud of the brick, or a stain running from a repair. Those are workmanship issues and we fix them."),
    ],
    faqs: [
      F("Can you do repairs while the LPC application is pending?", "Emergency stabilization to protect the public is treated differently from planned restoration. Planned work generally waits for the permit."),
      F("Do historic district rules cover the rear of my house?", "Rear facades are reviewed too, though visibility from the street often affects how strictly. Ask before you start any change."),
      F("Will you help with the Landmarks application?", "We prepare the condition photos, material samples and scope description. Where drawings by an architect are needed, we work alongside the one you hire."),
    ],
  },

  "/services/masonry-work/cornice-repair": {
    blocks: [
      P("How cornices fail from the inside",
        "A pressed-metal cornice looks solid from the sidewalk but it is a thin shell, nailed or screwed to a wood frame that is tied back to the parapet. Water gets in at open seams, through rusted holes in the top, or around the roof flashing. It sits inside the shell where nobody can see it and rots the wood brackets holding the whole thing up.",
        "By the time an owner notices a sag or a missing modillion, the framing inside has often been wet for years. That is why our first visit includes opening a few sections, not just looking from the street. The visible damage is rarely the full story."),
      L("Signs worth a closer look", [
        ["Rust streaks on the brick below", "Water is passing through the metal and running down the wall."],
        ["A gap between the cornice and the roof", "Flashing has pulled away or the cornice has dropped."],
        ["Birds going in and out", "There is an opening, and nesting material holds more water against the framing."],
        ["Paint peeling in sheets", "The metal underneath is corroding and pushing the paint off."],
        ["Pieces on the roof or sidewalk", "Treat this as urgent and keep people away from the area below."],
      ]),
      P("Roof flashing is part of the job",
        "Most cornice leaks start where the roof meets the back of the cornice. If we repair the metal and leave the roof edge alone, water finds its way back in within a few seasons. We check the coping or flashing along the parapet and, where it is part of the same problem, include it in the scope or coordinate with whoever maintains your roof."),
      P("Painting and upkeep after repair",
        "Repaired sheet metal needs a rust-inhibiting primer on bare spots and a good exterior finish coat. Painting a cornice is easiest while the scaffold is still up, so we usually plan the paint at the end of the repair. After that, a look from a roof hatch or across the street every year or two catches small openings before they turn into rotted framing again."),
    ],
    faqs: [
      F("Can a wood cornice be saved?", "Often, if rot is limited to parts. Damaged pieces are cut out and replaced with matching profiles, then primed and painted."),
      F("Who makes replacement cornice pieces?", "Missing sections are fabricated by sheet metal or millwork shops working from the existing profile, a sample or old photos."),
      F("Do I need a sidewalk shed for cornice work?", "Work at the roof line over a public sidewalk generally needs overhead protection. The setup depends on building height and street conditions."),
    ],
  },

  "/services/masonry-work/chimney-relining": {
    blocks: [
      P("Why old flues and new boilers do not mix",
        "Older boilers ran hot, and lots of that heat went up the chimney, keeping it warm and dry. Many newer, more efficient units send cooler exhaust up the flue. That cooler gas can condense inside an oversized, unlined or clay-lined chimney, and the condensate is acidic. Over time it eats mortar joints and leaves a damp, crumbling flue.",
        "That is the usual reason a heating contractor says a liner is needed when a boiler is swapped. It is not an upsell; the new appliance needs a flue sized and built for its exhaust. The appliance manufacturer's instructions and local code decide what is acceptable."),
      L("Signs inside the house", [
        ["White staining on the chimney", "Efflorescence on the brick in the attic or a top-floor closet can mean moisture is moving through the flue."],
        ["Water at the boiler connection", "Condensate dripping back down the vent pipe is a common symptom."],
        ["Debris at the cleanout", "Pieces of tile or crumbled mortar at the base of the chimney show the flue is coming apart."],
        ["Smell of exhaust", "Any exhaust smell indoors needs the gas utility or a licensed professional right away, not a call for a quote."],
      ]),
      P("Chimneys on rowhouses and small buildings",
        "On attached houses, chimneys often share walls with the neighbors' flues, and some old chimneys carry two or three flues side by side. We confirm which flue serves your appliance before lining it. Roof access matters too: if the only way up is a narrow hatch, materials and equipment come up through the building, and we plan protection for the stairs and top floor."),
      P("The masonry around the liner",
        "A liner fixes the inside, but the chimney still has to stand. We look at the crown at the top, the brick above the roofline, and the flashing where the chimney passes through the roof. Cracked crowns and open joints let water into the masonry and can loosen the top courses. Those repairs are often done at the same visit, since the roof setup is already in place."),
    ],
    faqs: [
      F("Can an unused chimney be left alone?", "If nothing vents into it, it still needs a cap or cover and sound masonry above the roof. Unused chimneys can let in water and animals."),
      F("Does a liner need to be inspected later?", "Yes. Flues should be checked periodically, and the appliance's service technician usually looks at the vent connection during regular maintenance."),
      F("Who connects the boiler to the new liner?", "The heating contractor normally makes the appliance connection. We coordinate so the liner, cap and connection fit together."),
    ],
  },

  "/services/masonry-work/decks": {
    blocks: [
      P("Decks behind attached houses",
        "Most decks we build in the city sit off a parlor-floor or kitchen door on the back of a rowhouse or semi-attached house. The yard is narrow, the neighbors' windows look straight down, and the only way to bring lumber in is often through the basement or along a shared alley. Those facts shape the design as much as the owner's wish list.",
        "A deck at kitchen height also shades the yard under it. Some owners like the covered space for bikes or a grill; others are surprised by how dark and damp it gets. We talk about what happens under the deck, including drainage and whether the ground should be paved or graveled first."),
      L("Choices that change how a deck lives", [
        ["Board direction", "Boards run across the joists. Diagonal patterns look sharp but take more cutting and closer joist spacing."],
        ["Stair placement", "Stairs eat yard space. Turning them along the house wall can save several feet of patio."],
        ["Privacy screens", "Slatted panels on one side block a neighbor's view without fully closing the air off."],
        ["Built-in benches and planters", "Handy, but every built-in adds weight and places for water to sit. We detail them to drain."],
        ["Lighting", "Low-voltage stair and post lights are the usual choice; wiring goes to a licensed electrician."],
      ]),
      P("Flashing the ledger",
        "The board bolted to the house is the most important part of an attached deck and the most often done wrong. Without metal or membrane flashing over it, rain runs down the wall, gets behind the ledger and rots both the board and the house framing or sill behind it. On masonry walls the ledger is anchored into solid brick or block, never into a veneer, stucco skin or loose mortar.",
        "When we tear off an old deck, this is where we look first. More than once the deck was fine but the house wall behind it needed repair before a new one could go up."),
      P("Living with wood versus composite",
        "Pressure-treated lumber is cheaper up front and easy to repair board by board, but it checks, splinters and needs cleaning and sealing on a regular cycle. Composite costs more and gets hot in full sun, especially darker colors, but it does not need staining. Either way, the framing underneath is usually treated lumber, so the structure still needs to be kept dry and ventilated."),
    ],
    faqs: [
      F("Can a deck be built over a basement entrance?", "Often, with an opening or hatch left for access. We plan framing around it so the stair below stays usable."),
      F("How much clearance is needed under a deck?", "Enough to keep framing off the soil and allow air to move. Ground-level decks need special lumber rated for ground contact."),
      F("Can you rebuild only the stairs?", "Yes. Stairs usually wear out first. We check the landing and footings at the bottom before rebuilding them."),
    ],
  },

  "/services/masonry-work/fences": {
    blocks: [
      P("Fences on narrow city lots",
        "Behind most rowhouses the yard is bounded on three sides by fences, and every one of them is a negotiation. One neighbor wants privacy, another wants light for a garden, and the rear neighbor may have a garage wall that already does the job. Before pricing anything, we walk each side and note who owns what, what is attached to it, and what condition the posts are in.",
        "Old fences often lean on things they should not: a tree, a shed, the neighbor's retaining wall. Taking one down can leave the thing it was propping up exposed, so we look before we pull."),
      L("Gate details that save trouble later", [
        ["A heavier hinge post", "The post carrying a gate takes more load than any other. We set it deeper and sometimes use a steel post."],
        ["Diagonal bracing", "Wood gates without a brace sag within a season or two. The brace runs from the bottom hinge side up toward the latch."],
        ["Ground clearance", "Enough room for the gate to swing over pavers or snow without dragging."],
        ["Latch height and type", "Self-closing hardware helps where kids or dogs use the yard."],
        ["Gate width", "Wide enough for a wheelbarrow or a garbage bin if the gate is the only rear access."],
      ]),
      P("Setting posts in rubble and roots",
        "City yards are full of surprises at shovel depth: old foundations, buried brick, coal ash, concrete footings from a fence two owners ago. When a post hole hits rubble, we break through or shift the post rather than set it shallow. Near trees we dig carefully and move posts slightly where a major root sits, since cutting large roots can harm the tree and loosen the fence later as the root dies back."),
      P("Fences on top of walls and planters",
        "Where a yard steps down with a retaining wall, owners often want a fence along the top. Attaching posts to the cap of an old wall can crack it, and the wind load on a privacy fence is much higher than most people expect. We set posts behind the wall in their own footings or use surface brackets only where the wall is solid enough to take them."),
    ],
    faqs: [
      F("Which side of the fence faces out?", "Neighbors often expect the finished side toward them. It is a courtesy, not a universal rule. Settle it before construction."),
      F("Can you fix just the posts and keep the panels?", "Sometimes. If the panels are sound, new posts can be set and the panels reattached."),
      F("Do you install fences in front yards?", "Yes, including low iron fences along stoops and areaways. Front yard rules can differ from rear yards, so we check first."),
    ],
  },

  "/services/masonry-work/yard-drainage": {
    blocks: [
      P("Where the water comes from",
        "Before designing anything, we trace the water. On city lots the biggest source is usually the roof: a whole rear roof drains into one leader, and that leader often empties right at the foundation or into a buried pipe that collapsed years ago. Neighboring yards that sit higher can push water across the line. Patios poured flat or pitched toward the house collect rain and feed it straight to the back wall.",
        "Fixing the yard without fixing the leader is like mopping under a dripping faucet. So the first step is often simple: find out where the downspouts actually go, and whether that pipe still carries water anywhere."),
      L("Drainage parts and what each does", [
        ["Area drain", "A grated inlet at a low spot, piped to a safe outlet. Good for patios and areaways."],
        ["Trench or channel drain", "A long, narrow grate across a walkway or in front of a door. Catches sheet flow."],
        ["Perforated pipe in stone", "Collects water seeping through soil and carries it away. Wrapped in fabric to slow silting."],
        ["Dry well", "A buried chamber or stone pit that lets water soak in slowly. Needs soil that drains and space away from foundations."],
        ["Leader extension", "Moves roof water away from the house. Cheap, and often the single most useful change."],
      ]),
      P("Areaways and basement stairs",
        "Rear basement stairs and front areaways sit below grade, so every drop of rain that lands in them has to go somewhere. Most have a small drain at the bottom. When that drain clogs with leaves or the pipe beyond it collapses, the stairwell floods and water comes under the basement door.",
        "We clean and camera these drains where we can, and if the line is broken, we replace it. Adding a curb or raised lip at the top of the stairs and pitching the surrounding paving away from the opening cuts down how much water reaches the drain in the first place."),
      P("When the soil will not take water",
        "Much of the city sits on clay, fill or old construction debris, and that ground drains slowly. A dry well in tight soil fills up and stays full. We may dig a test hole and watch how fast water drops before committing to one. Where the ground will not absorb water, the answer is collecting it and piping it to an approved outlet instead of hoping the soil soaks it up."),
    ],
    faqs: [
      F("Can you find a buried drain line?", "Often, by running a camera or a locating line through it from a cleanout or inlet. Some old lines turn out to be broken or blocked."),
      F("Should my downspouts tie into the sewer?", "Some houses were built that way. Whether you can keep or add a connection depends on City rules and your property's plumbing."),
      F("Will grading take away yard space?", "Usually only a little. Slopes for drainage can be gentle, and most yards keep their usable area."),
    ],
  },

  "/services/masonry-work/pergolas": {
    blocks: [
      P("Sizing a pergola for a small yard",
        "The common mistake is building too big. A pergola that fills a narrow yard makes the space feel like a hallway, and posts placed in the wrong spot block the walk to the back gate. We usually start with the table or seating it will cover, add room to pull chairs out, and size the frame to that. The beams can then run past the posts a little, which gives shade without adding footprint.",
        "Height matters as well. Too low and it feels heavy; too high and the shade lands somewhere else for most of the afternoon. We check the sun path against the neighbors' walls before settling posts."),
      L("Shade options on top", [
        ["Open rafters", "Classic look. Gives broken shade that moves through the day."],
        ["Shade cloth or a sail", "Cheap and removable. Comes down for winter so it does not hold snow or tear in wind."],
        ["Retractable canopy", "Fabric on tracks. Pull it closed for shade, open for sun."],
        ["Louvered aluminum", "Blades that tilt to block sun or close against rain. Heavier, and needs solid footings."],
        ["Climbing plants", "Wisteria and grape vines look great but get heavy and need a strong frame and pruning."],
      ]),
      P("Posts, footings and old patios",
        "A pergola is mostly a wind problem, not a weight problem. Even an open frame catches wind once vines or a canopy are added, so posts need to be anchored to footings, not just set on pavers. If the pergola is going over an existing concrete patio, we check the slab thickness and condition. Thin or cracked slabs usually need separate footings cut through them, with the patio patched around the base."),
      P("Attaching to a rowhouse wall",
        "A pergola tied to the back of the house can save two posts and open the yard up. The tie-in needs the same care as a deck ledger: solid anchors in sound masonry and flashing to keep water from running down behind the board. On stucco or siding, we locate the structure behind the skin before drilling. If the wall is in rough shape, a freestanding frame is usually the smarter choice."),
    ],
    faqs: [
      F("How long does a pergola take to build?", "That depends on size, footing work and material. We give a schedule with the estimate once those are known."),
      F("Can lights or a fan be added?", "Yes. Wiring is run by a licensed electrician, and we plan chases or channels in the frame beforehand."),
      F("Can I add a pergola to my existing deck?", "Possibly, if the deck framing can take the loads. Often posts go down through the deck to their own footings."),
    ],
  },

  "/services/masonry-work/backyard-renovation": {
    blocks: [
      P("Starting with what the yard has now",
        "Most backyards we redo have layers of earlier projects: a cracked concrete slab from the sixties, a raised bed built from railroad ties, a chain-link fence, a dead shed, and soil full of brick and glass. Clearing that out is real work, and the debris often goes out in bags and wheelbarrows, down a side passage or right through the basement.",
        "We look at what can stay. A sound slab can sometimes take pavers over it. A healthy tree might anchor the design. A brick wall along the back line may only need pointing. Keeping good parts saves money and time, and it often leaves the yard with more character than a clean sweep would."),
      L("Questions we ask at the first visit", [
        ["How will you use it?", "Dinners outside, kids playing, a dog, a vegetable garden, or a quiet spot to sit. Each needs different surfaces."],
        ["Who maintains it?", "Lawns and planting beds need weekly care. Paved yards with a few planters need much less."],
        ["What bothers you now?", "Standing water, a neighbor's view, bugs, no shade, mud at the back door."],
        ["Which way does the sun come?", "North-facing yards behind tall buildings stay shaded most of the day, and that limits plant and material choices."],
        ["What is under the soil?", "Sewer or water lines, old oil tanks or cisterns change where we can dig."],
      ]),
      P("Combining paving, planting and structure",
        "In a small yard every element does two jobs. A low wall holds soil for a planting bed and doubles as seating. A pergola gives shade and screens upper-floor windows behind you. A strip of gravel along the fence catches runoff and gives you a path to the trash cans.",
        "We sketch these layers on a simple plan with measurements, then mark them on the ground with paint or stakes so you can stand in the space before anything is built. That step changes more designs than any drawing does."),
      L("Materials that hold up in city yards", [
        ["Concrete pavers", "Good value, easy to lift and relay if a pipe has to be reached later."],
        ["Bluestone", "Classic for brownstone yards. Needs a proper base and gets hot in strong sun."],
        ["Brick", "Warm, traditional look. Use paving brick, not wall brick, which can crumble in freeze-thaw."],
        ["Gravel", "Cheap and drains well. Needs an edge to keep it in place."],
        ["Wood", "Raised beds and benches. Cedar and treated lumber hold up better than untreated pine."],
      ]),
      P("Phasing a yard over more than one season",
        "Not every owner wants to do it all at once. That works, as long as the order makes sense. Drainage pipes and any electrical conduit go in first, because they run under everything else. Walls and steps come next. Paving follows, and plants go in last. Building a patio and then digging it up to add a drain is the expensive way around."),
    ],
    faqs: [
      F("Can you work around a neighbor's tree?", "Yes. We avoid cutting large roots near the trunk and adjust paving and footings around them."),
      F("What happens to the soil you dig out?", "It is bagged or loaded and hauled away. On tight lots this is a real part of the labor and is priced into the job."),
      F("Do you do the planting?", "We prepare beds and soil. Planting can be done by you, by a landscaper, or arranged through us."),
      F("Can a yard be done in winter?", "Demolition and some structural work can. Concrete and mortar need protection from freezing, and planting waits for spring."),
    ],
  },

  "/services/sidewalk/curb-repair": {
    blocks: [
      P("What a curb actually does",
        "A curb is the edge of the street's drainage system. It holds the gutter line so rainwater runs to the catch basin instead of spreading under the sidewalk, and it keeps car tires off the walk. When a section sinks or breaks, water pools at the low spot, freezes in winter, and undermines the sidewalk flags behind it.",
        "That is why a curb problem rarely stays small. A broken stretch in front of one house can show up a year later as a cracked sidewalk flag, a puddle that never dries, or a tripping edge at the corner."),
      L("Questions owners ask us at the curb", [
        ["Does the curb belong to me?", "Responsibility for curbs can differ from sidewalks. We check what applies at your address before quoting."],
        ["Can the steel edge be reused?", "Sometimes, if it is straight and not rusted through. Bent or corroded steel is replaced."],
        ["Will the road be dug up?", "A narrow strip of roadway along the gutter is usually disturbed and restored as part of curb work."],
        ["Where will cars park?", "Parking in front may be restricted while concrete cures. We post notice as the permit requires."],
      ]),
      P("Driveway aprons and the dropped curb",
        "At a driveway the curb is lowered and the sidewalk thickens so cars can cross. Aprons crack when trucks use them, when the base under them washes out, or when the original concrete was poured too thin. Replacing an apron usually means removing the dropped curb section, the sidewalk where cars cross, and sometimes a bit of the road edge, so the pieces tie together and drain properly."),
      P("Matching the street line",
        "A new curb has to line up with the ones on each side, both in height and in its run along the street. If neighbors' curbs have sunk, matching them exactly can trap water. If they are higher, a short ramp in the gutter can result. We shoot elevations along the block and set the new section so water still reaches the nearest drain, and we note when a neighboring curb is the cause of a low spot."),
      P("Granite curb resets",
        "Older blocks in Brooklyn and Manhattan still have granite curbs, and some historic districts want them kept. Granite rarely wears out. It tips, sinks or gets pushed by roots. Resetting means digging it out, rebuilding the bed, and placing the same stone back at the right height. Broken granite can be replaced with salvaged pieces where the City or a landmark rule requires it."),
    ],
    faqs: [
      F("Can a curb be raised to stop water from pooling?", "Sometimes. If the low spot comes from a sunken curb section, resetting it to the right height helps, provided the gutter still drains to a catch basin."),
      F("Can a driveway curb cut be closed?", "Yes, by restoring full-height curb and standard sidewalk. It usually needs City approval, just as opening one does."),
      F("Does salt damage curbs?", "De-icing salt speeds up scaling and cracking at the gutter line. Concrete curbs on busy plow routes wear fastest."),
    ],
  },

  "/services/sidewalk/bluestone-sidewalk": {
    blocks: [
      P("What makes bluestone different from concrete",
        "Bluestone is a dense sandstone quarried in upstate New York and Pennsylvania. It splits into flat slabs of varying thickness, and older sidewalks in neighborhoods such as Park Slope, Fort Greene, the West Village and parts of Harlem were laid with it a century or more ago. Each flag is a single piece of rock, so it does not crack the way a concrete slab does. It tips, rocks or snaps across a weak line.",
        "The thickness varies from flag to flag, so resetting one is never just a matter of digging to a fixed depth. Every stone is set to its neighbors by hand."),
      L("Matching new stone to an old walk", [
        ["Color", "Fresh bluestone is darker and more uniform. Old flags fade to gray, brown and rust tones over decades."],
        ["Finish", "Natural cleft has a rippled face that grips. Thermal finish is flatter and looks newer."],
        ["Thickness", "New flags should be close to the old ones so the base under each stays consistent."],
        ["Size", "Large old flags are hard to source today. Sometimes two smaller pieces replace one big one."],
      ]),
      P("Trees and bluestone",
        "Street trees and old bluestone walks often come as a pair, and roots are behind much of the lifting. Because the stones are separate pieces, they can be lifted around a root, the base adjusted, and the flags set back at a slightly different height to bridge the root without cutting it. When a root must be cut or a tree pit enlarged, that involves the Parks Department, and we do not touch street tree roots without the right approval."),
      P("Living with a bluestone walk",
        "Bluestone needs little care beyond keeping the joints filled and weeding them. In winter, sand or a gentle de-icer is easier on the stone than rock salt. Snow shovels with a metal edge can chip the corners of a raised flag, which is one more reason to keep the walk level. A flag that rocks under your foot should be reset early, before the corner snaps off."),
    ],
    faqs: [
      F("Where does replacement bluestone come from?", "Most new bluestone comes from quarries in the Catskills region and northeastern Pennsylvania. Salvaged flags from other jobs are sometimes available."),
      F("Can bluestone be laid in mortar?", "It can, on a concrete base. On sidewalks, a sand or stone-dust bed is common and makes future resetting easier."),
      F("Will a new flag stand out?", "At first, yes. It weathers toward the older stones over several years."),
    ],
  },

  "/services/sidewalk/cellar-doors-vaults": {
    blocks: [
      P("Why older storefronts have doors in the sidewalk",
        "Before trucks had lift gates, deliveries of coal, beer barrels and stock went straight down a chute or stair into the cellar. Sidewalk hatches made that possible without carrying everything through the store. Many buildings still use them for deliveries, trash and access to the basement, especially on commercial strips in Manhattan, Brooklyn and the Bronx.",
        "Some of these doors sit over a stair inside the building's foundation line. Others open into a vault: a cellar space that runs out under the public sidewalk, sometimes all the way to the curb."),
      L("Parts of a sidewalk door system", [
        ["Leaves", "The steel plates that swing open, usually in pairs, with a raised diamond or abrasive surface."],
        ["Frame and channel", "The steel surround set in concrete. A gutter channel under the joint carries water to a drain."],
        ["Hinges and springs", "Let the leaves open and stay up. Worn springs make doors slam."],
        ["Hold-open arms and safety rails", "Lock the doors upright and block the opening while it is in use."],
        ["Drain line", "Carries water from the channel. When it clogs, the stair below gets wet."],
      ]),
      P("When the vault roof is the problem",
        "A vault's roof is the sidewalk itself, carried on steel beams or brick arches. Water leaking through cracked concrete rusts those beams, and rust from the underside drips onto the cellar floor or flakes off as scale. If the steel has lost section, the sidewalk overhead is weaker than it looks.",
        "We open up the cellar ceiling to see the supports before giving a price on anything beyond surface repairs. Structural vault work may need an engineer and a DOB filing as well as the DOT side. In some cases owners choose to fill the vault or reduce its size instead of rebuilding it."),
      P("Keeping a hatch safe day to day",
        "Most accidents happen when doors are left open without the safety rails up, or when worn plates get slick. Replacing a door with a fresh slip-resistant surface and checking that hold-open arms lock firmly takes care of the common hazards. Staff who use the doors should know to keep the area guarded whenever the leaves are open and to close them fully when finished."),
    ],
    faqs: [
      F("Can a sidewalk door be made to lock?", "Yes. Most are locked from below with a bar or hasp. Exterior locks are possible, but should not create a tripping point on the surface."),
      F("Why does water come through the closed doors?", "Usually the gutter channel under the joint is clogged or its drain has failed, or the frame has separated from the concrete."),
      F("Can vault lights be replaced with solid concrete?", "Often, with the right approvals. Landmarked buildings may be asked to keep or restore them."),
    ],
  },

  "/services/concrete-services/basement-floor": {
    blocks: [
      P("Breaking out a floor in a lived-in house",
        "The noise and dust of breaking concrete in a cellar travel through a whole rowhouse. We seal the basement door and stair, cover the boiler and the electrical panel, and set up fans to push air out a window rather than up into the house. Jackhammer work is kept to normal working hours.",
        "Debris goes out in buckets or bags through whatever opening the house has: a rear door, an areaway stair, or a sidewalk hatch on some buildings. This is slow, and on a full-floor job it can take longer than pouring the new slab."),
      L("Things we find under old basement floors", [
        ["Clay waste lines", "Old cast iron or clay pipes under the slab may be cracked. A good time to camera and replace them."],
        ["Ash and fill", "Coal ash, brick and cinders used as fill. Removed and replaced with clean stone."],
        ["Former oil tanks or lines", "Abandoned fill pipes and fuel lines are capped or removed as required."],
        ["Footings shallower than expected", "If digging would undermine a wall, the plan changes. We stop and assess."],
      ]),
      P("Floor drains and sump pits",
        "If the new floor will have a floor drain, sump pit or interior drainage, those go in before the pour. Getting the slope right matters: water on the finished floor should run to the drain, not to the wall. A sump basin set with its rim slightly below the slab gives a place for groundwater to collect and be pumped out. The plumber or drainage crew works alongside us so the slab is poured once."),
      P("Finishing the new slab",
        "A smooth steel-trowel finish suits a finished room that will get flooring. A light broom finish gives grip in a utility area. Owners planning to finish the basement later should leave the slab time to dry before laying wood or vinyl over it; a moisture test before flooring goes down avoids trapping dampness under it."),
    ],
    faqs: [
      F("Can old pipes be replaced while the floor is open?", "Yes, and it is the cheapest time to do it. A licensed plumber handles the pipe work before we pour."),
      F("Will a new floor be warmer than the old one?", "Insulation under the slab helps, if there is depth for it. A vapor barrier also cuts down on the damp feel."),
    ],
  },

  "/services/concrete-services/concrete-repair-resurfacing": {
    blocks: [
      P("Why surface prep is most of the job",
        "Overlays fail at the bond line, almost never in the middle of the new material. If the old concrete is dusty, oily, sealed or weak at the top, the new layer peels off within a winter or two. So before anything is mixed, the slab is cleaned, loose material is ground or chipped off, and the surface is opened up so the new coat can grip.",
        "We also check moisture and temperature. Overlay materials have limits on how cold the slab and air can be during application and curing. On a cold spring morning, we may wait for the surface to warm up before starting."),
      L("Common surfaces we repair", [
        ["Stoops and steps", "Chipped nosings, cracked treads, loose railings set in crumbling concrete."],
        ["Driveways", "Scaling from salt and wear lines from tires. Deep cracks are evaluated before topping."],
        ["Garage floors", "Oil stains and pitting. Stains are cleaned or ground first so the overlay bonds."],
        ["Patios", "Surface flaking or old paint coatings that are peeling."],
        ["Walkways along the house", "Small cracks and low spots that hold water near the foundation."],
      ]),
      P("Cracks: fill, route or leave alone",
        "Not every crack needs fixing. Fine shrinkage cracks that have not moved are often left or simply sealed. Cracks that open and close with the seasons are routed out and filled with a flexible sealant, since a rigid patch will just crack again beside itself. If one side is higher than the other, the slab has moved, and a surface repair will not hide it for long.",
        "Running an overlay over a moving crack only copies it to the top. We mark moving cracks before resurfacing so a joint can be cut along the same line."),
      P("Stoop repairs on rowhouses",
        "Concrete and parged stoops on attached houses take hard use and lots of salt. The front edge of each step usually goes first, then the treads crack around the railing posts where water gets in and rusts the steel. We cut out the damaged concrete back to sound material, treat or replace the rail bases, and rebuild nosings with forms so each step keeps a crisp, even edge. Riser heights are kept consistent, since an uneven step is a trip hazard."),
    ],
    faqs: [
      F("Can a painted slab be resurfaced?", "The paint generally has to be removed first. Overlays do not bond reliably to paint or sealers."),
      F("Will resurfacing raise the floor height?", "Slightly. Thin overlays add little, but check doors and thresholds on garage and basement floors."),
      F("Can I walk on resurfaced concrete the same day?", "Often light foot traffic is allowed within hours, but it depends on the product and the weather. We tell you when."),
    ],
  },

  "/services/concrete-services/stamped-concrete": {
    blocks: [
      P("Timing is everything on pour day",
        "Stamped concrete gives the crew one window to get it right. The slab has to be firm enough to hold the pattern but soft enough to take it. Too early and the mats sink and smear; too late and the texture is shallow and patchy. Hot sun shortens that window, and cool, damp days stretch it. On larger areas we bring enough hands to stamp quickly and keep the pattern lined up.",
        "That is also why we limit how big each pour is. Two smaller pours with a planned joint between them often look better than one large slab that started to set before the stamping crew reached the far end."),
      L("Ways to add color", [
        ["Integral color", "Mixed into the concrete at the plant. Color runs through the slab, so chips do not show gray."],
        ["Color hardener", "Broadcast on the fresh surface and troweled in. Strong colors and a harder top layer."],
        ["Release agent", "Powder or liquid that keeps mats from sticking and leaves darker tones in the low spots."],
        ["Stain after curing", "Adds variation or tones down a color that came out too bright."],
      ]),
      P("Borders, steps and edges",
        "A border in a contrasting pattern or color frames the field and hides the edge where forms were. Steps can be stamped on the treads and finished on the risers, with the pattern running over the nosing. Where the patio meets the house, we keep a gap with a joint filler so the slab can move without pushing against the foundation."),
      P("Resealing and keeping it looking right",
        "Sealer protects the color and brings out the pattern, but it wears. A dull, chalky look or water soaking in instead of beading means it is time. Resealing involves cleaning the surface, letting it dry fully, and applying sealer in thin coats. Thick coats can trap moisture and turn cloudy. A small amount of anti-slip grit can be added to the sealer for areas that get wet."),
    ],
    faqs: [
      F("Can stamped concrete be used on a driveway?", "Yes, poured at driveway thickness with the right reinforcement. Deep textures can hold dirt under tires."),
      F("Can you match an existing stamped patio?", "We can come close with the same pattern and similar color. An exact match to aged concrete is hard."),
      F("Does stamped concrete need joints?", "Yes. Control joints are cut or tooled into the pattern lines so cracks fall where they are hard to see."),
    ],
  },

  "/services/sidewalk": {
    blocks: [
      P("Mixed jobs on one property",
        "Many sidewalk calls end up covering more than the walk. The curb out front has sunk, the stoop's bottom step is cracked, the path to the side door is heaving, and the areaway drain is clogged. Doing these together often costs less than separate visits, because the crew, the forms and the concrete truck are already on site.",
        "We price each item on its own line so you can decide what to do now and what to leave. Some owners fix only the public walk this year and do the stoop or yard path later."),
      L("What we need from you to quote", [
        ["Photos", "Wide shots of the whole frontage, plus close-ups of cracks, raised edges and the curb."],
        ["Address and lot type", "Corner lots have two street frontages, and that changes the size of the job."],
        ["Any paperwork", "Notices, letters or inspection reports from the City, if you have them."],
        ["Access details", "Whether there is a driveway, a cellar hatch, a tree pit or a hydrant in the area."],
      ]),
      P("What happens on the day of the pour",
        "Old flags are broken out and hauled away first. The base is graded and compacted, forms are set to the right pitch toward the curb, and steel or wire goes in where it is needed. Concrete is placed, struck off, floated and given a broom finish for grip, with joints tooled to match the surrounding sidewalk pattern.",
        "Then the walk is barricaded with tape and cones while it cures. We leave a clear path for pedestrians where the permit requires one, and we will tell you when it is safe to walk on and when it can take heavier loads."),
      P("Keeping a new sidewalk in shape",
        "New concrete benefits from not getting rock salt its first winter. Sand or a gentler de-icer is a better choice. Clear snow with a plastic shovel if you can, and keep downspouts from dumping across the walk, because ice forms there first. A small crack along a joint is normal; a flag that starts to tip is worth looking at early."),
    ],
    faqs: [
      F("Can you fix my sidewalk and my stoop at the same time?", "Yes. We quote them separately so you can choose, but doing both together usually saves setup cost."),
      F("Do corner properties cost more?", "They have more frontage and a curb ramp at the corner, which is City-controlled, so the job is often larger."),
    ],
  },

  "/services/pavers-patios": {
    blocks: [
      P("Why patios sink and how we stop it",
        "Most sunken patios we lift were built on too little base or on soft soil that was never compacted. Water then washes the fines out from under the pavers and they drop in a bowl shape, usually right where the downspout empties. Fixing it means digging below the problem, not just adding sand under the low pavers.",
        "We excavate to firm ground, lay fabric where the soil is soft, and build up the base in layers, compacting each one. The bedding layer on top is kept thin and even. It is not glamorous work and nobody sees it when the job is done, but it decides how the patio looks in five years."),
      L("Where pavers work in city yards and fronts", [
        ["Rear patios", "The most common use. Room for a table, grill and planters."],
        ["Front yards and areaways", "Replacing cracked concrete in front of rowhouses with brick-look or stone-look pavers."],
        ["Garden paths", "Narrow walks from the back door to the gate or trash area."],
        ["Pool and spa surrounds", "Textured pavers give grip and can be lifted for repairs to plumbing below."],
        ["Driveways", "Thicker units over a heavier compacted base sized for car weight."],
      ]),
      P("Edges keep everything in place",
        "Pavers lock together only if their outer edge is held. Without a restraint, the outside row creeps outward, joints open up and the whole field starts to loosen. We use concrete edging, plastic or metal restraint spiked into the base, or a solid border course set in concrete. Where a patio meets a lawn or planting bed, a firm edge also keeps soil from washing onto the pavers."),
      P("Joint sand and sealing",
        "Joints are filled with sand to lock the pavers together. Polymeric sand, which hardens when wetted, resists washing out and weeds better than plain sand, but it must be swept clean off the surface before watering or it leaves a haze. Sealing pavers is optional. It can deepen color and resist stains, though it needs renewing every few years and can make some surfaces slicker."),
      P("Steps, walls and patio levels",
        "Small yards often have a change in height between the back door and the yard, or between the house and a raised rear section. Paver steps, segmental block walls and seat walls handle these changes and keep the same materials throughout. Every step needs a solid footing and consistent riser height. Walls that hold back soil need a drained gravel backfill so water does not push them over."),
    ],
    faqs: [
      F("Can pavers be lifted to fix a pipe underneath?", "Yes. That is one of their main advantages. Pavers are numbered or stacked in order and relaid after the repair."),
      F("Do pavers get hot in summer?", "Darker colors do. Lighter colors and natural stone with a lighter tone stay cooler underfoot."),
      F("Can I mix pavers with grass or gravel?", "Yes. Stepping pavers in gravel or grass joints let water soak in and soften the look."),
    ],
  },
};

// Second round of sections per page, merged into the map above.
const MORE: Record<string, Add> = {
  "/services/masonry-work/stone-work": {
    blocks: [
      P("Stone steps that rock or sink",
        "A loose stone tread is usually sitting on a bed that has washed away or on a riser that has shifted. We lift the tread, rebuild the setting bed, check that every riser is the same height, and reset the stone with a slight pitch so rain runs off the front instead of pooling against the house."),
    ],
    faqs: [
      F("Can you cut stone on site?", "Yes, with wet saws and hand tools. Dust is controlled with water, and cutting is kept away from open windows where we can."),
    ],
  },
  "/services/masonry-work/limestone-restoration": {
    blocks: [
      P("Replacing a whole piece of stone",
        "When a sill or lintel is split through, or most of its face has fallen away, patching no longer makes sense. A replacement is cut from new limestone or, where approved, cast stone made to the same profile. The old piece is removed carefully so the brick around it is not disturbed, the bed and anchors are prepared, and the new unit is set and pointed.",
        "Lead time for cut stone can be several weeks, depending on the profile and the shop. In the meantime the opening can be protected so water and loose fragments do not become a problem."),
    ],
    faqs: [
      F("Is cast stone acceptable instead of natural limestone?", "On many buildings it is a practical match for color and profile. On landmarked facades, the choice is reviewed as part of the permit."),
    ],
  },
  "/services/masonry-work/landmark-facade-restoration": {
    blocks: [
      L("Records worth keeping after the work", [
        ["The approved permit and drawings", "Future buyers, boards and inspectors may ask for them."],
        ["Mortar and patch mix details", "Lets the next repair match without fresh testing."],
        ["Before and after photos", "Show the condition that was fixed and how it was done."],
        ["Product data for coatings or sealers", "Some products require a specific maintenance cycle."],
      ]),
      P("Older repairs we undo",
        "A lot of landmark work is reversing well-meant fixes. Brownstone rebuilt in gray cement, joints filled flush and smeared across the brick, aluminum panning wrapped over wood window frames, and fire escapes bolted through ornamental stone. Each of these may need to come out before the original material can be properly repaired, and removing them is slow, careful work."),
    ],
    faqs: [
      F("Does a landmark permit expire?", "Permits are issued for a stated period. If work does not start or finish in time, an extension may need to be requested."),
    ],
  },
  "/services/masonry-work/cornice-repair": {
    blocks: [
      L("Cornice materials by building type", [
        ["Galvanized sheet metal", "Most tenements and rowhouses built after the Civil War. Pressed into brackets, dentils and panels."],
        ["Wood", "Earlier Greek Revival and Italianate houses. Carved or built up from moldings."],
        ["Brownstone or brick", "Corbelled courses on some rowhouses and churches, repaired as masonry."],
        ["Terra cotta", "Larger apartment and commercial buildings. Glazed hollow units anchored to the frame."],
        ["Fiberglass or composite", "Modern replacements made from molds of original pieces."],
      ]),
      P("Making the area safe first",
        "If parts of a cornice are loose, the first visit may be about safety rather than repair. Loose pieces are taken down or tied back, the area below is protected, and the remaining structure is checked. Removed pieces are kept when possible, since they help a shop reproduce the profile exactly. Only once the hazard is controlled do we plan the full repair and price it."),
      P("Hidden gutters behind the cornice",
        "Many cornices have a built-in gutter in the top that carries rain to a leader. When that gutter rusts through, water dumps straight into the framing. We check it during inspection and reline or replace it as part of the scope where needed."),
    ],
    faqs: [
      F("Will my building need an engineer for cornice repairs?", "Larger buildings subject to facade inspection often involve the engineer who filed the report. Smaller jobs may not, depending on scope."),
    ],
  },
  "/services/masonry-work/chimney-relining": {
    blocks: [
      L("Questions to settle before ordering a liner", [
        ["Which appliances vent here?", "Boiler, water heater, or both. Each changes the required size."],
        ["What fuel do they burn?", "Gas and oil have different venting needs and liner material."],
        ["Is the flue straight?", "Offsets and bends make rigid liners hard to install and may call for flexible ones."],
        ["What is the flue's inside size?", "Sometimes the old tile has to be removed to fit the needed liner."],
        ["Will the old fireplace be used?", "A wood-burning fireplace needs its own flue and different materials."],
      ]),
      P("Breaking out old tile",
        "When a flue is too small or its tiles have shifted, the old liner may have to be broken out to make room. Special tools run down the flue and crush the tile, which is cleared from the bottom. It is dusty and loud, and debris falls to the cleanout, so we seal off the basement or the room at the base before we start."),
      P("Capping and finishing at the top",
        "Once the liner is in, it is fixed at the top with a plate, and a cap with a screen goes over it to keep rain, birds and debris out. The crown around it is sealed or rebuilt so water runs off instead of down the outside of the liner."),
    ],
    faqs: [
      F("Can a liner be installed in winter?", "Yes, but the heating system will be off during the work. We plan a short changeover so the house is not without heat for long."),
    ],
  },
  "/services/masonry-work/decks": {
    blocks: [
      P("Footings in city soil",
        "Deck posts carry the whole load down to a small pad of concrete in the ground, so what is under that pad matters. In older yards we often dig through fill, old brick and ash before hitting firm soil. Footings go below the frost line, and if we hit an old foundation or pipe, we adjust the post spacing instead of perching the footing on top of something unknown."),
      L("Upkeep through the year", [
        ["Spring", "Sweep out leaves from between boards and check stair treads for looseness."],
        ["Summer", "Move planters around now and then so water does not sit under them."],
        ["Fall", "Clean the surface and re-coat wood if water no longer beads."],
        ["Winter", "Use a plastic shovel. Avoid rock salt on wood and some composites."],
      ]),
      P("Roof decks are a separate job",
        "Decks on flat roofs sit on pedestals or sleepers over the roofing, not on posts in the ground. Load on the roof structure, the condition of the membrane, and access for future roof repairs all have to be worked out first. That often involves an engineer and a permit, and the roofing should be in good shape before anything is built on it."),
    ],
    faqs: [
      F("What wood do you use for framing?", "Pressure-treated lumber rated for exterior use, with galvanized or stainless connectors suited to the treatment."),
    ],
  },
  "/services/masonry-work/fences": {
    blocks: [
      L("Fence styles and where they fit", [
        ["Solid board", "Full privacy. Blocks wind and light, so plants along it may struggle."],
        ["Horizontal slat", "Modern look with small gaps. Popular in Brooklyn and Queens yards."],
        ["Lattice top", "A solid lower section with open lattice above for light."],
        ["Picket", "Low and open. More common in front yards on detached houses."],
        ["Ornamental iron or aluminum", "Lasts long, shows the yard. Aluminum does not rust."],
      ]),
      P("Repairing an old iron fence",
        "Old iron front fences on rowhouse blocks are often worth saving. Rust usually attacks the bottom rail and where posts enter the stone or concrete. We cut out rusted sections, weld in new pieces, reset posts in fresh material, then prime and paint. Missing finials and pickets can be matched from stock castings or fabricated."),
      P("Old fence removal",
        "Taking out an old fence is more than pulling panels. Posts are often set in concrete balls that have to be dug out, and chain-link posts may be rusted solid into the ground. We remove the footing or cut it below grade so the new posts can go in the right place, and haul everything away."),
      P("Wind and privacy fences",
        "Tall solid fences act like a sail. On open lots, rooftops or exposed corners, wind can push them over if posts are too far apart or too shallow. Adding small gaps between boards lets some air through and lowers the load without giving up much privacy."),
    ],
    faqs: [
      F("How long does a wood fence last?", "It depends on the wood, how it is built and how wet the ground stays. Posts usually wear out before the boards do."),
    ],
  },
  "/services/masonry-work/yard-drainage": {
    blocks: [
      P("Patios that pitch the wrong way",
        "A lot of wet basements trace back to a concrete patio that has settled toward the house. The fix is sometimes lifting and repouring part of the slab, sometimes adding a trench drain along the wall, and sometimes cutting the patio back and planting a strip that can absorb some water. We compare these on cost and on how much water is involved."),
      L("Maintenance that keeps drains working", [
        ["Clear grates", "Leaves and mulch block area drains faster than anything else."],
        ["Flush the lines", "A hose run into the inlet once or twice a year shows whether water flows."],
        ["Check leader connections", "Joints between downspouts and buried pipe come apart and leak at the foundation."],
        ["Watch after heavy storms", "Standing water a day later means something has changed."],
      ]),
      P("Cleanouts for later",
        "Every buried line should have a way in for cleaning. We add cleanouts at turns and at the ends of long runs, with caps at grade where you can find them. Years from now, when a root works into a joint, that cleanout saves digging up the yard."),
    ],
    faqs: [
      F("How deep do yard drain pipes go?", "Deep enough to keep the right slope and stay below where shovels and frost reach, which depends on the yard."),
    ],
  },
  "/services/masonry-work/pergolas": {
    blocks: [
      L("Hardware and finishes", [
        ["Galvanized or stainless fasteners", "Treated wood corrodes plain steel. Coated hardware lasts."],
        ["Post bases", "Keep wood posts off the concrete so the ends dry out."],
        ["Hidden brackets", "Cleaner look on modern designs, with the same strength."],
        ["Stain or paint", "Stain soaks in and wears gradually; paint looks crisp but peels if water gets behind it."],
      ]),
      P("Pergolas on roofs and terraces",
        "A rooftop pergola has to resist wind without punching holes in the roof. Options include weighted bases, frames tied to the parapet or bulkhead, or posts carried down to structure with flashed penetrations. Which works depends on the roof, the size of the frame and what an engineer approves. We do not drill through a roof membrane without a plan to seal it."),
      P("Steel and modern frames",
        "Steel frames allow thin posts and long spans, which suits narrow yards where every inch matters. They are heavier and need a powder coat or paint system to resist rust, and touch-ups where the finish chips. Aluminum gives a similar look with less weight and no rust, though it is less rigid over long spans."),
      P("Neighbors and sightlines",
        "A pergola near the property line can feel intrusive to the people next door. Placing it slightly off the fence, keeping its height reasonable and avoiding lights that shine into their windows goes a long way. On attached blocks we talk to owners about this before building."),
    ],
    faqs: [
      F("What wood is best for a pergola?", "Cedar resists rot and looks good unfinished. Treated pine costs less and takes paint or stain well."),
    ],
  },
  "/services/masonry-work/backyard-renovation": {
    blocks: [
      P("Budgeting a yard in stages",
        "We price backyard work by element: demolition, drainage, walls, paving, structures and planting. That way you can see what each part costs and drop or delay pieces without redesigning. Hidden conditions are the main risk on yard jobs. Buried concrete, old foundations or broken pipes can turn up once digging starts, and we raise them with you before going further."),
      L("Small additions that make a big difference", [
        ["An outdoor faucet", "Saves dragging hoses through the kitchen. A plumber adds it."],
        ["Outdoor outlets", "For lights, a grill or a fountain. Installed by a licensed electrician."],
        ["A storage bench", "Holds cushions, tools and toys out of sight."],
        ["A trash enclosure", "Screens bins and keeps animals out."],
      ]),
      P("Working with neighbors during construction",
        "Yard projects affect people next door: noise, dust, trucks out front and sometimes access across a shared line. We give neighbors a heads-up, keep dust down, and avoid touching their fences or walls without permission. If a shared fence or wall is part of the work, both owners should agree on it in writing."),
    ],
    faqs: [
      F("Should I renovate the yard before or after interior work?", "Usually after any work that would bring materials or debris through the yard. Otherwise the new patio gets damaged."),
    ],
  },
  "/services/sidewalk/curb-repair": {
    blocks: [
      L("Curb types you may see on your block", [
        ["Plain concrete", "Most common on residential streets. Poured in place."],
        ["Steel-faced concrete", "A steel angle on the top edge resists chipping from tires and plows."],
        ["Granite", "Older blocks and historic districts. Long-lasting, set in a concrete bed."],
        ["Curb ramps at corners", "Built to accessibility specifications. Usually City work rather than an owner's."],
      ]),
      P("Coordinating with the sidewalk",
        "Curb and sidewalk are usually poured on the same visit when both need work. The sidewalk is pitched toward the curb so water drains to the gutter, and the joint between them is formed so the two can move a little without cracking. Doing them together means one permit setup, one set of barricades and one concrete delivery."),
    ],
    faqs: [
      F("Can you repair just a few feet of curb?", "Yes. Short sections are common. The new piece is matched to the curb on both sides."),
    ],
  },
  "/services/sidewalk/bluestone-sidewalk": {
    blocks: [
      L("Common bluestone repairs by condition", [
        ["Rocking flag", "Lift, rebuild bed, reset."],
        ["Tilted by roots", "Lift, adjust base around roots, reset with a gentler slope."],
        ["Cracked in two", "Replace or reset both halves tight if the pieces are thick and sound."],
        ["Spalled surface", "Flip the flag if the back is good, or replace it."],
        ["Missing flag", "Fill with matching stone, not a concrete patch."],
      ]),
      P("Bluestone at the curb and driveway",
        "Where bluestone meets granite curb, the edge flags take the most abuse from plows and car tires. At driveways, thin flags can crack under vehicles. In those spots we may use thicker stone or a concrete base under it, set so the surface still matches the rest of the walk."),
      P("Mixing bluestone with concrete",
        "On blocks where some owners have switched to concrete, the walk becomes a patchwork. Where rules allow a choice, it helps to look at what neighbors have done and what a future buyer might want. In historic districts the rules may require keeping or restoring the stone."),
    ],
    faqs: [
      F("How long does a bluestone reset take?", "A few flags can often be done in a day. Larger areas take longer, especially when stone has to be ordered."),
    ],
  },
  "/services/sidewalk/cellar-doors-vaults": {
    blocks: [
      L("What drives door replacement", [
        ["Worn tread surface", "Smooth plates become slippery in rain."],
        ["Warped leaves", "Doors that no longer sit flush create a trip edge."],
        ["Broken hinges or springs", "Doors that drop or will not stay open are a hazard to staff."],
        ["Rusted frame", "When the frame goes, the door cannot be seated level."],
      ]),
      P("Filling in an old vault",
        "Some owners no longer need the space under the sidewalk and prefer to remove the risk. Filling a vault involves checking what is inside it, such as old utility lines or meters, sealing it off from the building, and filling it with approved material before a new sidewalk is poured on top. This needs approvals and may involve an engineer."),
      P("Working around storefront hours",
        "Hatch replacement blocks the sidewalk in front of a business. We schedule around opening hours where we can, keep a clear walking path, and protect the open hole at all times. Temporary covers let deliveries continue if the job runs more than a day."),
    ],
    faqs: [
      F("How long does a sidewalk door replacement take?", "The door is made to measure first. Installation itself is usually quick once the new door and frame arrive."),
    ],
  },
  "/services/concrete-services/basement-floor": {
    blocks: [
      L("Choosing a finish for the use", [
        ["Laundry and utility", "Broom finish and a slope to a floor drain."],
        ["Workshop", "Smooth finish that is easy to sweep, with a sealer against stains."],
        ["Future living space", "Smooth, flat slab with a vapor barrier and room for flooring."],
        ["Storage", "A basic finish works; raise items off the floor in case of water."],
      ]),
      P("Cracks after the pour",
        "All concrete shrinks as it cures. We cut or tool control joints so shrinkage cracks follow straight lines. A few hairline cracks in the panels are normal and do not mean the floor has failed. Wide cracks, or cracks with one side higher, are not normal, and we come back to look."),
      P("Odd-shaped cellars",
        "Old rowhouse basements are rarely square. Walls lean, columns stand in odd places, and stairs land in the middle of the room. We form around each obstacle and plan the pour sequence so finishers can reach every corner before the concrete sets."),
    ],
    faqs: [
      F("Can a basement floor be poured in winter?", "Yes, since the cellar is sheltered. The space should be kept above freezing while the concrete cures."),
    ],
  },
  "/services/concrete-services/concrete-repair-resurfacing": {
    blocks: [
      L("Finish options for overlays", [
        ["Broom", "Simple texture with grip. Standard for walks and steps."],
        ["Smooth trowel", "Indoor floors and garages."],
        ["Knockdown or swirl", "Decorative texture that hides small flaws."],
        ["Stamped or stenciled", "Patterns pressed into a thicker overlay."],
        ["Tinted", "Color added to the mix or stained after."],
      ]),
      P("Weather windows",
        "Resurfacing is done in dry weather. Rain on fresh overlay can wash the surface or leave marks, and high heat dries it before it can be finished. Spring and fall are often the best seasons. If weather turns while we are working, we stop and cover the area."),
      P("Setting expectations",
        "Resurfacing makes tired concrete look fresh and sheds water better, but it does not fix structural problems. If the slab underneath shifts, the overlay moves with it. We are honest when a slab has reached the point where replacement is the better money."),
    ],
    faqs: [
      F("Can resurfacing fix a trip hazard?", "Small lips can sometimes be feathered out. A raised edge from a moving slab usually needs the section replaced."),
    ],
  },
  "/services/concrete-services/stamped-concrete": {
    blocks: [
      L("Picking a pattern for the space", [
        ["Ashlar slate", "Rectangles of varied sizes. Looks like cut stone and suits most yards."],
        ["Random stone", "Irregular shapes, casual look. Hides cracks well."],
        ["Brick", "Pairs with brick houses. Running bond or herringbone."],
        ["Wood plank", "Looks like boards. Popular around pools."],
        ["Cobblestone", "Rounded shapes for driveways and paths."],
      ]),
      P("Base and reinforcement",
        "Most stamped patios that crack badly were poured on soft fill. We dig out soft soil, lay and compact stone, and set reinforcement as the area and use call for. Slope is built into the forms so water runs to a drain or lawn rather than toward the house."),
      P("Repairs and patches",
        "Stamped concrete can be repaired, but a patch is rarely invisible. Small chips can be filled and tinted to blend. Larger damaged areas are cut out along pattern lines and repoured with the same stamp, then colored and sealed to come as close as possible."),
    ],
    faqs: [
      F("What sealer do you use?", "A sealer made for exterior decorative concrete. Some are solvent-based, some water-based, and each has a different look."),
    ],
  },
  "/services/sidewalk": {
    blocks: [
      L("Sidewalk materials we work with", [
        ["Standard concrete", "The common choice for City sidewalks, poured to DOT specifications."],
        ["Bluestone", "Historic flags in some neighborhoods. Reset or replaced in kind."],
        ["Granite curb", "Long-lasting edge on older blocks."],
        ["Tinted concrete", "Required in some districts. Check before pouring."],
      ]),
      P("Schedule and weather",
        "Concrete is poured in dry weather above freezing. Late fall and winter jobs may need blankets or heated enclosures to protect curing concrete, which adds cost. Many owners schedule sidewalk work in spring or summer. When timing is tight, we tell you what winter work involves before you commit."),
    ],
    faqs: [
      F("Can you match the pattern of my neighbors' sidewalk?", "We tool joints and use the same finish so the new section fits in, though fresh concrete looks lighter at first."),
    ],
  },
  "/services/pavers-patios": {
    blocks: [
      L("Paver shapes and patterns", [
        ["Rectangle in running bond", "Simple and classic. Easy to cut and repair."],
        ["Herringbone", "Strongest interlock. Good for driveways and areas with heavy loads."],
        ["Basketweave", "Traditional look, pairs with brick houses."],
        ["Large-format slab", "Modern, fewer joints. Needs a flat, well-built base."],
        ["Mixed-size ashlar", "Looks like natural stone. Hides small color differences."],
      ]),
      P("Permeable pavers and city stormwater",
        "Permeable systems leave open joints packed with fine chip stone so rain soaks down through a deep, open-graded base instead of running off. They take more excavation and need joints vacuumed or refreshed over time. In yards where water has no other place to go, they can be a good answer, provided the soil below can take the water."),
      P("Cleaning and seasonal care",
        "Sweep the surface, pull weeds early and refill joints that wash out. Stains can be lifted with cleaners made for pavers. In winter, metal shovels and blades can chip edges, and some de-icers can leave marks on certain pavers, so check what the manufacturer recommends."),
    ],
    faqs: [
      F("How long does a paver patio take?", "Digging out and building the base eat up most of the days. Laying the pavers themselves tends to go quickly after that."),
    ],
  },
};
for (const [p, x] of Object.entries(MORE)) {
  const t = addMasonryOutdoor[p];
  if (t) { t.blocks.push(...x.blocks); t.faqs.push(...x.faqs); }
}

const THIRD: Record<string, Add> = {
  "/services/masonry-work/limestone-restoration": { blocks: [P("Small fixes owners can watch for", "Keep gutters and leaders over limestone trim running clear, since overflowing water stains and wears the stone faster than anything. Pull ivy off before its roots get into joints. If a small flake drops from a sill, save it and send us a photo; catching that early is the difference between a patch and a new sill.")], faqs: [] },
  "/services/masonry-work/landmark-facade-restoration": { blocks: [P("Stoops, areaways and ironwork", "The facade review usually extends down to the stoop, the areaway walls and the iron railings. Brownstone stoops are often rebuilt in the same sequence as the front: unsound material cut back, armatures set where needed, and new profiles run by hand to match the original treads and newel posts. Iron railings are stripped, repaired and painted in colors that fit the block.")], faqs: [] },
  "/services/masonry-work/cornice-repair": { blocks: [P("Why a cornice is worth keeping", "On a row of matching buildings, a missing cornice is the first thing people notice. It also protects the top of the wall: the overhang throws rain clear of the brick and the windows below. Taking it off often leads to more water in the top floor walls and a flat, unfinished look. Repair usually costs less than people fear once the framing is reached and the real extent of damage is known.")], faqs: [] },
  "/services/masonry-work/chimney-relining": { blocks: [P("Smoke chambers and fireplaces", "Owners who want to use an old fireplace again face a different set of questions than boiler owners. The firebox, damper and smoke chamber above it are checked along with the flue. Cracks and gaps in the firebox are repaired with refractory materials, and a flue serving a wood fire needs a liner rated for those temperatures.")], faqs: [] },
  "/services/masonry-work/decks": { blocks: [P("Railings and guards", "Railings on a raised deck take a sideways push from anyone who leans on them, so posts are bolted through the framing rather than nailed. Balusters are spaced closely enough that a child cannot slip through. Cable and glass infills look open and clean but need careful tensioning or framing. We confirm current code requirements for each deck before choosing a design.")], faqs: [] },
  "/services/masonry-work/fences": { blocks: [P("Gates onto the street or alley", "A gate that opens onto a sidewalk or shared alley should swing into your own yard, not out over the walk. We hang street-side gates to swing inward, with a latch reachable from both sides when that is wanted, and a closer so the gate does not stay open in the wind.")], faqs: [] },
  "/services/masonry-work/yard-drainage": { blocks: [P("Drainage around new patios and decks", "Any time a yard is paved, water that used to soak in has to be dealt with. We set paving pitch, add an area drain or a gravel strip at the low edge, and size pipes for the extra runoff. Building drainage into the design costs far less than retrofitting it after the first wet spring.")], faqs: [] },
  "/services/masonry-work/pergolas": { blocks: [P("Gutters and rain under covered pergolas", "A solid or louvered roof turns a pergola into a small building as far as rain is concerned. Water collects on top and pours off one edge, often onto the patio or against the house wall. Covered pergolas need a gutter and a downspout that drains to the yard's drainage system. Louvered systems usually have gutters built into the frame, and those need clearing just like a house gutter.")], faqs: [F("Can a pergola be moved later?", "Freestanding frames bolted to footings can sometimes be unbolted and moved, though the footings stay behind. Attached pergolas are harder to relocate.")] },
  "/services/masonry-work/backyard-renovation": { blocks: [P("Lighting a small yard", "Good yard lighting is low and soft. Step lights in walls, small fixtures along a path, and a string of lights over the table usually do more than a single floodlight. Fixtures pointed down avoid glare into neighbors' windows. Conduit for wiring goes in before paving, even if fixtures are added later."), P("Raised beds and soil", "City soil often contains lead and other contaminants, so many owners grow food in raised beds filled with clean, imported soil. Beds built from stone, block or rot-resistant wood last well. Leaving a gap between bed and fence lets air move and makes it easier to reach the back of the bed.")], faqs: [] },
  "/services/sidewalk/curb-repair": { blocks: [P("Winter wear on curbs", "Plows, salt and freezing water work on curbs harder than on any other piece of concrete outside a house. Steel facing protects the top edge, and air-entrained concrete, which is standard in exterior work in cold climates, holds up better to freeze-thaw. Even so, curbs along heavy plow routes may show wear sooner than the sidewalk behind them. Keeping the gutter clear of debris helps water drain before it freezes.")], faqs: [] },
  "/services/sidewalk/bluestone-sidewalk": { blocks: [P("Base materials under the flags", "A bluestone walk needs a firm, draining bed. We remove the old soil or loose sand, compact a layer of crushed stone, then set each flag in a thinner layer of stone dust or sand that can be adjusted by hand. The aim is a bed that supports the whole flag evenly so it does not rock on a high point or crack across a hollow. Where heavy loads cross the walk, a concrete base may be used instead.")], faqs: [F("Do I need a permit to reset bluestone in front of my house?", "Work in the public sidewalk generally needs a DOT permit, the same as concrete. We confirm what applies at your address.")] },
  "/services/sidewalk/cellar-doors-vaults": { blocks: [P("Waterproofing over a vault", "When a sidewalk over a vault is replaced, the slab is the vault's roof, so we treat it like one. A waterproof membrane or coating goes over the structural deck before the wearing surface is poured, with flashing at the building wall and around the hatch frame. This is what keeps the cellar dry afterward.")], faqs: [] },
  "/services/concrete-services/basement-floor": { blocks: [P("Ventilation and drying time", "A new slab releases a lot of moisture as it cures, and in a closed cellar that moisture fogs windows and dampens walls. Running a dehumidifier and keeping air moving for the first weeks helps. Hold off on stacking boxes on the fresh floor until it has dried for a while, and leave space under shelves so air can reach the concrete.")], faqs: [F("Should the new slab be sealed?", "A penetrating sealer can cut down dust and stains. Skip it if flooring will be glued down later, unless the flooring maker approves.")] },
  "/services/concrete-services/concrete-repair-resurfacing": { blocks: [P("Patching spalls and holes", "Spalls are spots where a chunk of the surface has broken away, often around rusted steel or on edges. We cut the edges of the spall square so the patch does not feather out to a thin, weak edge, clean any exposed rebar and coat it, then fill with a repair mortar suited to the depth. Deep holes are filled in layers."), P("Garage and driveway slabs", "Garages see oil drips, hot tires and road salt carried in on cars. Overlays there need to bond well and take wheel loads. Oil soaked into the concrete has to be cleaned out first, or the patch will lift. After resurfacing, a sealer helps keep future drips from soaking in.")], faqs: [] },
  "/services/concrete-services/stamped-concrete": { blocks: [P("Weather and curing", "Fresh stamped concrete is protected from rain for the first hours and kept from drying too fast in summer. In cold weather it is not poured on frozen ground and may be covered to hold heat. The first sealer coat goes on once the surface has cured enough, and furniture and grills wait until the slab can take them."), P("Combining stamped concrete with other materials", "Some owners pair a stamped field with a border of real pavers or a brick edge, or use stamped concrete for the main patio and natural stone for the steps. That mix can look good and keep costs down, but each material moves differently, so joints between them are planned rather than left to chance.")], faqs: [] },
  "/services/sidewalk": { blocks: [P("Shared sidewalks between houses", "On attached blocks a single flag can straddle two properties, and a crack rarely respects the line. When neighbors both have work to do, doing it together can mean one setup and a cleaner joint at the property line. We can quote each owner separately for their portion.")], faqs: [] },
  "/services/pavers-patios": { blocks: [P("Laying pavers over old concrete", "If an old slab is sound and pitched the right way, pavers can sometimes go on top, set in a thin bed with drainage holes cored through the slab. This saves demolition but raises the surface, which can bring the patio too close to a door threshold. Cracked or sunken slabs are better removed."), P("Choosing a contractor's base depth", "Ask how deep the base will be and what it is made of. Patios for foot traffic need less than driveways, and soft or wet soil needs more. A quote that skips this detail is hard to compare with one that spells it out.")], faqs: [] },
};
for (const [p, x] of Object.entries(THIRD)) {
  const t = addMasonryOutdoor[p];
  if (t) { t.blocks.push(...x.blocks); t.faqs.push(...x.faqs); }
}

const FOURTH: Record<string, [string, string][]> = {
  "/services/masonry-work/landmark-facade-restoration": [["Can I choose a new paint color for my door and ironwork?", "Often, though colors on landmark buildings may be reviewed. Historically suitable colors tend to move through review more easily than bright modern ones."]],
  "/services/sidewalk": [["Who removes the old concrete?", "We break out and haul the old flags as part of the job, and sweep the area clean once the forms come off."]],
  "/services/masonry-work/cornice-repair": [["Can birds be kept out after repair?", "Yes. Sealing openings and adding discreet screening at gaps where the cornice meets the wall usually stops nesting without changing the look."]],
  "/services/masonry-work/chimney-relining": [["Does relining make a chimney stronger?", "Not structurally. A liner protects the masonry from exhaust, but loose brick or a leaning stack still needs masonry repair."]],
  "/services/masonry-work/decks": [["Can a deck connect to a patio below?", "Yes. Stairs can land on the patio, with a footing under the bottom so the stairs do not settle separately from the deck."], ["Why do deck boards cup?", "Boards that dry faster on top than underneath can curl at the edges. Good airflow under the deck and proper fastening reduce it."]],
  "/services/masonry-work/fences": [["Can a fence be stained right after it goes up?", "New pressure-treated wood is often too wet to take stain. Waiting until water soaks in instead of beading gives a better result."], ["Do you build gates for driveways?", "Yes, swinging or sliding, sized for the opening with posts and hardware heavy enough to carry the weight."]],
  "/services/masonry-work/yard-drainage": [["Can a drain run under my patio?", "Yes. Pipes can pass under paving, ideally laid before the patio is built so nothing has to be torn up later."], ["What does a dry well look like once finished?", "Usually nothing more than a small grate or cap in the lawn or gravel. The chamber is buried below."]],
  "/services/masonry-work/pergolas": [["Do pergola posts need concrete footings?", "In most yards, yes. Footings below the frost line keep the posts from heaving and hold the frame against wind."]],
  "/services/masonry-work/backyard-renovation": [["Can artificial turf work in a small yard?", "It can, over a draining stone base. It gets hot in direct sun and needs occasional rinsing, especially with pets."], ["Do you remove old sheds?", "Yes, including dismantling, hauling away and breaking out any concrete pad under the shed."]],
  "/services/sidewalk/curb-repair": [["Can the curb be poured on a different day from the sidewalk?", "It can, but pouring both together lets us tie them properly and set slopes once, which usually gives a cleaner result."], ["What is the gutter flag?", "The strip of concrete or roadway right along the curb where water runs. It is often repaired along with the curb."]],
  "/services/sidewalk/bluestone-sidewalk": [["Can bluestone be cleaned?", "Yes. Scrubbing with water and a mild detergent removes most grime. Pressure washing is kept gentle so it does not erode the surface."], ["Are bluestone joints filled with mortar?", "On sand-set walks they are usually filled with sand or stone dust, which lets flags be lifted later without breaking them."]],
  "/services/sidewalk/cellar-doors-vaults": [["Can a sidewalk door get a new finish without replacing it?", "If the leaves are flat and sound, an abrasive coating or welded tread plate can restore grip. Warped doors are better replaced."], ["Are spring-assisted doors available?", "Yes. Springs make heavy leaves easier and safer to open, and should be checked during routine maintenance."]],
  "/services/concrete-services/basement-floor": [["How thick is a new basement floor?", "It depends on the use and what is under it. We spell out the thickness and base in the estimate so it is clear."]],
  "/services/concrete-services/concrete-repair-resurfacing": [["Can old steps be resurfaced instead of rebuilt?", "If the steps are solid and only the surface is worn, yes. Steps that move, or have hollow sounding spots, need deeper repair first."], ["Is a resurfaced slab slippery?", "Not if it gets a broom or textured finish. Smooth finishes are kept for indoor or covered areas."], ["Can you resurface around a drain?", "Yes. We protect the drain while working and feather the overlay so water still flows into it."]],
  "/services/concrete-services/stamped-concrete": [["Can stamped concrete go on steps?", "Yes. Treads and risers can be stamped to match the patio, with the nosing formed so it stays crisp."], ["Does stamped concrete heave in winter?", "A slab on a draining stone base with proper joints moves very little. Heaving usually traces back to wet, poorly drained soil."], ["Is resealing a job I can do myself?", "Many owners do. Clean the surface well, let it dry for a full day, and roll on thin coats in mild, dry weather."]],
  "/services/pavers-patios": [["Can pavers handle a hot tub?", "Usually, if the base is built for the weight. We set a thicker base under the tub area and check the maker's requirements."], ["What color joint sand should I use?", "Sand comes in gray, tan and darker shades. Pick one close to the paver color so the joints blend."], ["Will pavers fade?", "Some fading in strong sun is normal over the years. Sealing can slow it, and higher-quality pavers hold color better."]],
};
for (const [p, qa] of Object.entries(FOURTH)) {
  addMasonryOutdoor[p]?.faqs.push(...qa.map(([q, a]) => F(q, a)));
}
addMasonryOutdoor["/services/masonry-work/backyard-renovation"]?.faqs.push(F("Can a yard be made easier for an older parent to use?", "Yes. Wider paths, fewer steps, handrails, even paving without lips and good lighting at night all help."));
addMasonryOutdoor["/services/masonry-work/pergolas"]?.faqs.push(F("Will a pergola block light to my kitchen?", "An open rafter frame casts light, moving shade. Spacing rafters wider or keeping the frame off the house wall lets more daylight in."));
