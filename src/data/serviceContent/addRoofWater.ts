import type { CopyBlock } from "../pageCopy";

type Extra = { blocks: CopyBlock[]; faqs: { question: string; answer: string }[] };
const b = (h2: string, paragraphs: string[], list?: [string, string][]): CopyBlock => ({
  h2,
  paragraphs,
  ...(list ? { list: list.map(([label, text]) => ({ label, text })) } : {}),
});
const f = (question: string, answer: string) => ({ question, answer });
const R = "/services/roofing-services";
const WP = "/services/waterproofing";

// Extra sections appended to existing pages, keyed by page path.
export const addRoofWater: Record<string, Extra> = {
  [`${R}/epdm-roofing`]: {
    blocks: [
      b("Pipe boots, drains and the little leaks on rubber", [
        "Most calls we get about an EPDM roof that is only a few years old trace back to a penetration, not the field sheet. A plumbing vent with a dried-out rubber boot, a gas line strapped to a wooden block that has rotted, a drain clamping ring with one bolt missing. The membrane around these is fine; the detail failed.",
        "On a drain we pull the clamping ring, clean the bowl flange, set new sealant and torque the ring back evenly. A cracked cast-iron bowl is a different job, and sometimes it means a plumber has to come in before we close the roof again.",
      ]),
      b("Tenants, landlords and who owns the roof", [
        "In a two-family or a small mixed-use building, the person upstairs usually reports the leak and the owner pays for it. We will talk to the tenant to get timing and location, but scope and price go to the owner. If the building has a management company, we send photos straight to them so nobody has to relay what the roofer said.",
      ]),
    ],
    faqs: [
      f("Why does my rubber roof leak only at the drain?", "The clamping ring that holds the membrane into the drain bowl loosens or its sealant ages out. Water then runs under the sheet at the one spot where it collects most. Resetting the ring is usually a short repair."),
      f("Is it fine to put a ladder or planters on EPDM?", "Sharp ladder feet and heavy pots will cut or crush rubber over time. A walkway pad or a scrap of protection board under anything that sits on the roof costs little and saves a patch later."),
    ],
  },
  [`${R}/torch-down-roofing`]: {
    blocks: [
      b("Laps, seams and what an inspector looks for", [
        "A good torch-down seam shows a thin, even bead of melted bitumen squeezed out along the lap. No bead usually means the roofer moved too fast and the sheets are only stuck in spots. Too much bead, with scorched granules beside it, means the sheet was overheated. Both show up years later as an open seam you can lift with a trowel.",
        "When we check someone else's work, we probe end laps and T-joints first, where three sheets meet. Those corners take the most skill to torch and fail first on a rushed job.",
      ]),
      b("Torch work near wood and old cornices", [
        "Many Brooklyn and Harlem rowhouses still have wood cornices and wood nailers at the roof edge. Open flame near dry wood that has not seen paint in thirty years needs care. At those edges we often switch to a self-adhered base or cold-applied method and torch only in the open field.",
      ]),
    ],
    faqs: [
      f("Why is my torch-down roof soft in the summer?", "Modified bitumen softens in heat by design and firms up again as it cools. It should not stay tacky or show footprints. If it does, the cap sheet may be overheated, thin or close to the end of its life."),
      f("Can a fire watch be needed for torch-down work?", "Hot work on NYC roofs is regulated by the Fire Department, and a fire watch after torching is standard practice. We ask about requirements for your building before the job is scheduled and follow what the permit or the work calls for."),
    ],
  },
  [`${R}/roof-coating`]: {
    blocks: [
      b("Core samples and moisture before any coat goes down", [
        "A coating seals in whatever is under it. If the insulation below the membrane is soaked, the water stays trapped and keeps rotting the deck while the roof looks new from above. So before we quote a coating we cut a few small test cores, usually near drains and low spots, and look at the layers. Wet board means those areas get cut out and replaced first, or the roof is not a coating candidate at all.",
        "The cores get patched the same day. You see photos of each one with the layer count, so the recommendation is not just our word.",
      ]),
      b("Primer, reinforcing fabric and the seams people skip", [
        "Coatings fail at transitions far more than in the open field. Seams on old mod-bit, the joint where the roof meets a parapet, the edge metal at the front of the building. At those spots we embed polyester fabric in a first pass of coating so the joint has something to bridge with, then build the full thickness over it.",
        "Primer depends on the substrate. Some aged bitumen roofs bleed oils through white acrylic and turn it brown within a season; a bleed-blocking primer stops that. Silicone over old silicone needs a clean, washed surface, while acrylic over silicone generally does not stick. We test a small adhesion patch when the history of the roof is unclear.",
      ]),
      b("Weather windows for coating in New York", [
        "Water-based acrylics need dry hours after application and temperatures well above freezing overnight. A sudden summer thunderstorm an hour after rolling can wash fresh acrylic into the drain. We watch the forecast closely and would rather move a coating day than gamble on it. Spring and early fall usually give the most reliable stretches, with mid-summer workable on cooler mornings.",
      ]),
      b("What a coating will not fix", [
        "It will not pull a sagging deck back to level, add slope where ponding has been sitting for years, or repair a parapet wall that leaks from the brick side. It also does not replace counterflashing that has pulled out of the mortar joint. Those items are fixed before coating or the leak comes back under a new, bright roof.",
      ], [
        ["Deck sag", "Needs framing or deck repair first."],
        ["Chronic ponding", "Needs tapered fill or added drains, not just more coating."],
        ["Masonry leaks", "Need pointing or coping work at the wall itself."],
      ]),
    ],
    faqs: [
      f("Do you take core samples before coating?", "Yes, on most roofs. A few small cuts tell us whether the insulation is dry. Coating over wet material traps the moisture, so this step decides whether a coating is a sensible option."),
      f("Why did my white roof turn brown?", "Oils in old asphalt or bitumen can migrate up through some acrylic coatings. A primer made to block bleed-through is used on those substrates to stop the staining."),
      f("Can rooftop units stay in place during coating?", "Usually yes. We coat around the curbs and supports, lifting or shimming equipment only where the curb flashing needs work. Plan on the unit being off while we work right beside it."),
    ],
  },
  [`${R}/slate-roof-repair`]: {
    blocks: [
      b("Nail sickness and why slate slips", [
        "Plenty of old slate in Brooklyn and the Bronx is still sound stone hung on rusted iron nails. When the nails corrode through, slates slide down one by one and end up in the gutter or the yard. Roofers call this nail sickness. The fix for a scattered few is a slate hook or copper bib and strap; when hundreds are slipping, the honest answer is often stripping and relaying the same slate on copper nails.",
      ]),
      b("Sheathing, felt and what is under the stone", [
        "On houses from the late 1800s, slate often sits on wide boards or open battens with no felt at all. That works as long as each slate overlaps correctly. When we open an area we check the boards for rot near eaves and valleys and replace them in matching thickness so the new courses lie in plane with the old ones.",
        "We avoid laying modern synthetic underlayment just in patches; mixed layers can hold water at the transition. On a full relay, the underlayment choice gets talked through before the roof is opened.",
      ]),
      b("Snow, ice and slate", [
        "Sliding snow can tear gutters off a slate roof, and ice dams at the eave can push water back under the bottom courses. Snow guards set in rows above the eave hold the snow in place until it melts. On walkways and entrances below a steep slate face, guards are more about safety than about the roof.",
      ]),
      b("Small repairs we do during the same visit", [
        "When the ladders and roof brackets are already up, it pays to clear the list in one trip.",
      ], [
        ["Ridge", "Reset loose ridge slates or re-bed a ridge cap."],
        ["Valleys", "Patch pinholes in copper valleys or note where a valley needs replacement."],
        ["Gutters", "Clean out slate shards and debris from hung gutters."],
        ["Vents", "Reseal pipe and vent penetrations through the slate field."],
      ]),
    ],
    faqs: [
      f("What is a slate hook?", "A small stainless or copper hook nailed between the slates below. The replacement slate slides up and rests on it. It is a common way to fix a single slate without disturbing the courses above."),
      f("Why are slates landing in my yard?", "In most cases the nails holding them have rusted through. Stone that is still hard can usually be put back with hooks or straps, but widespread slipping points to a relay."),
      f("Do slate roofs need snow guards?", "On steep faces over doors, sidewalks or a lower roof, they help. Guards keep snow from sliding off in one sheet, which protects gutters and anyone below."),
    ],
  },
  [`${R}/skylights`]: {
    blocks: [
      b("Condensation, venting and cold glass", [
        "A skylight is the coldest surface in many top-floor rooms. Warm air from cooking, showers and radiators hits that glass in January and turns to water that drips onto the floor. People call it a leak, and it looks like one. The clues: drips only on cold mornings, frost on the inside face, water collecting on the inner frame rather than at the ceiling joint.",
        "Better glazing helps, and so does moving air. A bathroom fan that actually vents outside, or a skylight that opens, does more than any sealant on the outside.",
      ]),
      b("Wire glass, polycarbonate and old domes", [
        "Older walk-ups often have wire-glass skylights over the stair or acrylic domes that have yellowed and crazed. Wire glass cracks from thermal stress, and the rusting wire inside can split it. Yellowed domes turn brittle; a hard hailstorm or a dropped tool goes right through. We generally recommend replacing both rather than resealing them.",
      ]),
      b("Light wells, shafts and the ceiling finish", [
        "Between the roof and the room below there is a shaft, sometimes a few inches deep, sometimes three or four feet through a cockloft. Its walls are often bare plaster or old board that stains with every condensation event. When we replace a skylight we look at the shaft as part of the job: insulation on the shaft walls cuts condensation, and new drywall with a paintable finish gives a clean edge at the ceiling.",
        "If the opening is getting larger, the shaft changes size too, and that sometimes means headers in the roof framing. We point that out early because it moves the job from roofing into carpentry.",
      ]),
      b("Security on rooftop skylights", [
        "Skylights on attached roofs are reachable from the neighbors' roofs. Older buildings sometimes have iron bars under the glass for this reason. If bars are present we keep them or reinstall them, and on new units we can talk about security grilles or laminated glazing. Bars cannot block the hatch, though; required roof access stays clear.",
      ]),
    ],
    faqs: [
      f("Why does my skylight drip only on cold mornings?", "That is usually condensation forming on the cold glass, not rain getting in. Better venting in the room and better glazing are the fix, not roof sealant."),
      f("Should a cracked wire-glass skylight be replaced?", "Yes. Wire glass that has cracked tends to keep cracking, and the embedded wire rusts. A new unit with modern glazing is the lasting fix."),
      f("Can bars be added under a skylight?", "Often they can. We keep any required roof exit clear and check with the building's other rules before adding security bars."),
    ],
  },
  [`${R}/gutters`]: {
    blocks: [
      b("Hangers, spacing and gutters that pull off", [
        "A gutter full of wet leaves and ice is heavy. When hangers are spaced too far apart or nailed only into rotted fascia, the front edge drops, the water spills over the face, and the gutter eventually peels away from the house. Hidden hangers screwed into solid wood at close spacing are what keep it straight. Where the fascia is soft, the wood comes out first.",
      ]),
      b("Downspout sizing and the corner that always overflows", [
        "Inside corners and the end farthest from the leader overflow first in a hard rain. On long runs, a second outlet often beats a bigger gutter. Larger downspouts move more water and clog less with maple seeds. When we see the same corner spilling every storm, we check the outlet size and the pitch before replacing anything.",
      ]),
      b("Splash blocks, yard drains and leader connections", [
        "Where leaders drop into a cast-iron or clay pipe in the ground, a crack below grade can send water straight into the cellar wall. We check by running a hose into the leader and watching for water inside. A cracked underground leader belongs to a plumber or a drainage contractor, but finding it is often the end of a mystery basement leak.",
        "Where a leader discharges at grade, a splash block or extension should carry the water away from the foundation. Water dumping at the base of the wall is one of the cheapest leaks to stop.",
      ]),
      b("Gutters on multi-family and mixed-use buildings", [
        "Larger buildings in Queens and the Bronx often have built-in box gutters behind a parapet or cornice, lined with metal or membrane. When those liners leak, water runs into the wall cavity, not onto the sidewalk. Relining a box gutter is closer to roofing than to gutter hanging, and we scope it that way, with access usually from the roof side.",
      ]),
      b("Before you call", [
        "A few details help us price a gutter job by phone.",
      ], [
        ["Height", "Number of stories and whether there is a yard, driveway or only a sidewalk below."],
        ["Length", "Rough length of each run, or photos of every side."],
        ["Material", "Aluminum, copper, galvanized or built-in box gutter."],
        ["Symptom", "Overflow, sag, leaks at seams, or water in the basement."],
      ]),
    ],
    faqs: [
      f("Why is my gutter pulling away from the house?", "Usually the hangers are too far apart or fastened into rotted fascia. Replacing the bad wood and adding hangers at closer spacing fixes it."),
      f("What is a box gutter?", "A gutter built into the roof edge or behind a cornice and lined with metal or membrane. Leaks there run into the wall, so a lining failure is serious."),
      f("Can a gutter leak cause a basement leak?", "Yes. Overflowing gutters and cracked underground leaders dump water at the foundation. Fixing the drainage up top is often cheaper than waterproofing the cellar."),
    ],
  },
  [`${R}/roof-flashing-repair`]: {
    blocks: [
      b("Step flashing on pitched roofs and dormers", [
        "Where a sloped roof meets a sidewall, like a dormer cheek in Staten Island or a frame house in Queens, flashing comes in small L-shaped pieces woven in with each course of shingles. Each piece laps the one below. When a previous roofer swaps that for one long strip with caulk on top, water rides along the strip and finds the top edge. We open the courses, lay in individual steps, and cover them with counterflashing or siding.",
      ]),
      b("Edge metal and drip edge", [
        "The metal at the front and rear edge of a flat roof holds the membrane down against wind and directs water off the building without running down the wall. Loose edge metal lets wind get under the roof sheet, which is how sections get peeled back in a nor'easter. We refasten or replace the edge, strip it in with membrane, and check the joints between lengths.",
      ]),
      b("Cricket and saddle details", [
        "Behind a wide chimney or a bulkhead on a sloped roof, water and snow pile up against the uphill face. A small peaked structure called a cricket or saddle splits that flow and sends it around. Many older roofs never had one. Building a cricket is carpentry and flashing together, and it often ends a leak that patching never did.",
      ]),
      b("Telling flashing leaks from masonry leaks", [
        "Water that appears at the top of an interior wall under a parapet can come through the flashing or through the brick above it. Flashing leaks tend to follow rain at the roof level. Brick leaks show up after wind-driven rain against the face of the wall, and the wall stays damp longer. A water test with a hose, done in sections and from the bottom up, separates the two.",
        "If the brick is the source, the fix is pointing or a coping repair, and new flashing alone will not stop it.",
      ]),
      b("Flashing and solar arrays", [
        "Solar mounts on flat NYC roofs either rest on ballast or get attached through the roof. Attached mounts need their own flashed bases, and every one is a potential leak point years from now. If panels are planned, the best time to update flashing at walls and curbs is before the array goes on, since working under panels is slow and sometimes means removing them.",
      ]),
    ],
    faqs: [
      f("What is step flashing?", "Small bent pieces of metal laid with each shingle course where a pitched roof meets a wall. Each piece overlaps the next, so water always runs onto the roof below."),
      f("Can loose edge metal cause a roof blow-off?", "It can let wind get under the membrane at the edge. Refastening edge metal is a small job compared with replacing a torn roof section."),
      f("Should flashing be redone before solar goes in?", "It is a good time to do it. Work under an installed array is harder and may require removing panels."),
    ],
  },
  [`${R}/roof-deck`]: {
    blocks: [
      b("Loads, framing and the engineer's role", [
        "A roof in an older NYC building was framed for snow and a roofer walking on it, not for a crowd, planters full of wet soil and a dozen people at a party. Before a deck is designed, someone qualified needs to look at the joists, their span and their condition. That often means opening a ceiling or the cockloft. On many projects a registered engineer or architect prepares drawings, and the framing may need sistering or new beams.",
        "We build what the drawings show. We do not size framing ourselves for a deck that people will stand on.",
      ]),
      b("Waterproofing below a deck", [
        "The roof under a deck is now hard to reach, so it should be in its best condition the day the deck goes on. On a roof with only a few years left, replace it first. Under pedestal systems we add protection board so the pedestals do not dent or cut the membrane, and we leave a clear path to every drain so it can be cleaned without taking the deck apart.",
      ]),
      b("Planters, green areas and irrigation", [
        "Big planters hold water and weight. They also hide the roof beneath them. Free-standing planters on feet, with a drained base, let water move and let us see the roof. Built-in planter beds need a root barrier and their own drainage layer, and irrigation lines should never be fastened through the roof membrane.",
      ]),
      b("Wind and loose furniture", [
        "Roofs on taller buildings and along the waterfront see strong gusts. Light chairs, umbrellas and loose pavers can go over a parapet. Pedestal pavers may need clips or a heavier unit near the edges, and furniture policy belongs in a co-op or condo's house rules. We mention it because it comes up in nearly every building.",
      ]),
      b("Steps from idea to first use", [
        "A typical order on a rowhouse or small multifamily deck.",
      ], [
        ["Survey", "Measure the roof, look at framing, check existing roof condition."],
        ["Design", "Drawings and filings handled through the design professional."],
        ["Roof", "Repair or replace the membrane and flashing as needed."],
        ["Structure", "Framing work, sleepers or pedestals, railing posts."],
        ["Surface", "Pavers or boards, railings, any lighting by a licensed electrician."],
      ]),
    ],
    faqs: [
      f("Does my roof need an engineer before adding a deck?", "In most cases a design professional reviews the structure and prepares any drawings needed. Older roof framing was not built for the loads a deck carries."),
      f("Can planters sit directly on the roof?", "It is better to raise them on feet with a drained base. That keeps water moving and lets the roof under them be checked."),
      f("Should the roof be replaced before the deck goes on?", "If the roof is near the end of its life, yes. Reaching it later means removing part of the deck."),
    ],
  },
  [`${R}/emergency-roof-repair`]: {
    blocks: [
      b("Tarps, temporary patches and what holds overnight", [
        "On a flat roof, a blue tarp is rarely the right temporary fix. Wind gets under it, and weighted with bricks it can blow off the building and onto a car or a neighbor's skylight. What usually holds better is a patch: roof cement and fabric over a split, a strip of peel-and-stick membrane over an open seam, or a cut-and-bond patch over a blister that tore. On pitched roofs, a tarp fastened under battens and lapped over the ridge can work, but it has to be secured so the wind cannot catch the edge.",
        "Temporary means temporary. A patch done in the rain on a wet surface may hold for weeks, not years, and we tell you how long we think it will last.",
      ]),
      b("Wind damage on flat roofs", [
        "After a strong storm we see a few patterns over and over. Edge metal lifted at the front of the building. Membrane peeled back from the parapet. Cap flashing torn off a bulkhead. A section of roof that ballooned up and came down loose. The first step is to get the loose material weighted or fastened so the next gust does not finish the job, then to dry in the opening.",
        "Pieces that blew onto a lower roof or into a yard get collected if we can safely reach them. Loose metal on a neighbor's roof is something we flag to you so the owners can be told.",
      ]),
      b("Ponding and blocked drains in a downpour", [
        "A roof drain clogged with leaves, a tennis ball or a plastic bag can turn a flat roof into a pool within an hour of heavy rain. Water then rises above flashing heights and pours in at the walls. Clearing the drain stops the emergency. If the strainer basket is missing, a new one goes on the list. Scuppers through the parapet should be kept clear the same way, and an overflow scupper is worth discussing if the roof has only one drain.",
      ]),
      b("Ice dams and winter emergencies", [
        "On pitched roofs in Staten Island and eastern Queens, ice building at the eaves backs water up under shingles and into exterior walls. Chipping ice with a hammer damages the roof. We clear a channel with care, sometimes with calcium chloride in a sock laid across the dam, and come back after the thaw to look at ventilation and insulation, which are usually the real cause.",
        "On flat roofs, winter leaks often show up during a melt rather than a storm. Snow piled against a bulkhead sits there for days and finds every weak spot in the flashing.",
      ]),
      b("Fallen trees and debris strikes", [
        "A limb through a roof is structural first. If framing is broken, we shore what we can reach and dry in the opening, but the permanent repair may need a carpenter or an engineer before roofing can be finished. For trees on city property, the Parks Department has its own process; private trees are the owner's responsibility. We are a roofing contractor, so tree removal itself is outside our work.",
      ]),
      b("Photos and notes for your claim", [
        "Adjusters want to see what happened before anything was changed. Before we patch, we photograph the damage, the inside stains, and anything that blew off. After the temporary repair, we photograph it again. You get those photos with a short written note describing what we found and what we did, which is the record most carriers ask for.",
      ], [
        ["Before", "Wide shots and close-ups of the damage."],
        ["During", "The temporary repair being made."],
        ["After", "The roof dried in, plus interior conditions."],
        ["Note", "Date, cause as we observed it, and next steps."],
      ]),
      b("Calling us out in an emergency", [
        "Tell us the address, which floor has water, whether ceilings are bulging, and how you get to the roof: hatch, bulkhead door or ladder from a neighbor. If a ceiling is sagging with water, keep people out from under it, and if water is near light fixtures or outlets, shut that circuit off at the panel if you can do so safely. Utility emergencies, such as gas or a ceiling collapse, go to 911 first.",
      ]),
    ],
    faqs: [
      f("Is a tarp a good emergency fix on a flat roof?", "Usually not. Wind gets under tarps on flat roofs and can carry them off. A membrane or roof cement patch over the damaged spot generally holds better until the permanent repair."),
      f("What should I do if my ceiling is bulging with water?", "Keep people away from under it and shut off any electrical circuit near the wet area if you can do so safely. A collapse risk is a 911 call. Then call a roofer to stop the water at the source."),
      f("Can you remove ice dams?", "We clear a channel to let water drain without hammering the roof, then look at the attic ventilation and insulation once the weather breaks, since those usually cause the dam."),
      f("Will you take photos for my insurance company?", "Yes. We photograph the damage before and after the temporary repair and give you a dated note of what we found."),
    ],
  },
  [`${R}/commercial-roofing`]: {
    blocks: [
      b("Roofs over stores, garages and warehouses", [
        "Commercial roofs across Queens, Brooklyn and the Bronx come in many forms. One-story retail strips with long, low parapets. Garages with concrete decks and wide expansion joints. Older warehouses with bowstring trusses and roofs of plank under many layers of asphalt. Each fails in its own way. A garage deck under traffic needs a traffic-rated system; a warehouse roof needs drains sized for a large area; a retail strip needs flashing at every storefront sign bracket and exhaust fan.",
      ]),
      b("Restaurants, exhaust and grease", [
        "Kitchen exhaust fans throw grease onto the roof. Grease breaks down many membranes, especially rubber, and leaves a slick, soft patch around the fan. A grease containment box or pad under the fan keeps it off the roof, and the area gets a membrane that tolerates it. Coordinating the fan shutdown with the restaurant is part of scheduling; we work around service hours.",
      ]),
      b("Working on occupied commercial buildings", [
        "Stores stay open, offices keep running, and tenants want to know when the noise starts. We plan the job in sections so only part of the roof is open at once, and each section is dried in at the end of the day. Interior protection goes up under areas where we expect debris or dust through gaps in the deck. Loading through the street side may need a sidewalk shed or a DOT permit, which is arranged before the crane or hoist shows up.",
        "Rooftop units and gas lines often need a mechanical contractor to disconnect and reset them. We coordinate that so the roof under each unit is not left as an afterthought.",
      ]),
      b("Tapered insulation and drainage", [
        "Many flat commercial roofs are close to dead level, which means water sits for days. A tapered insulation system sloped toward the drains moves it off. It also adds insulation value, and the energy code may require a certain amount of insulation when a roof is replaced. Your architect or engineer can confirm what applies to your building; we build the taper to their layout or to a manufacturer's taper plan.",
      ]),
      b("Paperwork and the people involved", [
        "Commercial work usually involves more parties than a house. Property managers, owners' reps, roof consultants, tenants' facility staff. We send the same set of documents to everyone who needs them so nothing gets lost.",
      ], [
        ["Before work", "Scope, schedule by section, insurance certificates the building requires."],
        ["During", "Daily notes and photos of each completed section."],
        ["After", "Closeout photos, material data sheets, and any manufacturer paperwork."],
      ]),
      b("Repair or recover on a large roof", [
        "On a roof covering thousands of square feet, the choice is rarely all or nothing. Sections with wet insulation can be cut out and replaced while dry areas stay. A recover over the existing roof is possible only if the code limit on roof layers allows it and the existing roof is dry and attached. An infrared or core survey gives the map for that decision and often saves tearing off roof that still works.",
      ]),
      b("Planned maintenance on commercial roofs", [
        "Two visits a year, typically spring and fall, catch most problems while they are still small: cleared drains, resealed pitch pockets, loose edge metal refastened, debris from contractors removed. Many commercial roof leaks start after another trade has been on the roof, like an HVAC tech who left screws on the membrane or cut a new line through it. A walk after that kind of work is worth it.",
      ]),
    ],
    faqs: [
      f("Can a restaurant stay open while the roof is replaced?", "In most cases, yes. We plan sections around service hours, coordinate exhaust fan shutdowns, and dry in each section at the end of the day."),
      f("Why does the roof around our kitchen fan keep failing?", "Grease from the exhaust breaks down many roofing materials. A grease containment pad and a resistant membrane in that area usually solve it."),
      f("Can only part of a commercial roof be replaced?", "Often. A moisture survey shows which areas are wet. Those can be replaced while dry sections are repaired and kept."),
      f("Do other trades damage commercial roofs?", "It happens often. Mechanical and electrical work on the roof can leave cuts and debris. A quick roof check after such work catches the damage early."),
    ],
  },
  [WP]: {
    blocks: [
      b("Positive side, negative side", [
        "Waterproofers talk about the positive side, where the water comes from, and the negative side, where you live. A membrane on the positive side keeps water out of the wall or slab altogether. A coating on the negative side holds water inside the masonry and tries to keep it from reaching the room. Positive-side work lasts longer and protects the structure, but on attached buildings with no yard, the outside of a foundation wall can be under a neighbor's house or a city sidewalk. That is why interior systems are so common in the city, and why we always explain which side a proposal is working from.",
      ]),
      b("Hydrostatic pressure and why it matters", [
        "Groundwater pushes. When the water table rises after weeks of rain, it presses against the cellar floor and the lower part of the walls. A thin coating painted on the inside cannot resist that pressure for long, and it peels or bubbles. The answers are to relieve the pressure with drainage, to block it with a membrane on the outside, or to use a cement-based system built to bond into the masonry. Which applies depends on where the water stands and how high it gets.",
      ]),
      b("Waterproofing during a gut renovation", [
        "The cheapest time to waterproof is when walls are open. During a renovation, the plaster is already off, the floors may be up, and the cellar slab may be getting replaced. Interior drainage can go in under a new slab, the foundation walls can be treated before the new finish, and exterior areaways can be dug while the yard is torn up. Waiting until the drywall is painted means cutting it back out.",
        "If you are planning work with an architect, raise waterproofing in the first meeting. It affects the cellar ceiling height, the slab detail and sometimes the plumbing layout.",
      ]),
      b("Products we commonly use", [
        "Materials depend on the surface and where the water is coming from. A short list of the families we work with most.",
      ], [
        ["Crystalline coatings", "Cement-based products that react with moisture in concrete; used on the inside of concrete walls and slabs."],
        ["Sheet membranes", "Self-adhered or torch-applied sheets for foundations, decks and roofs."],
        ["Liquid membranes", "Fluid-applied coatings for terraces, planters and irregular details."],
        ["Breathable repellents", "Penetrating treatments for masonry facades that shed rain but let vapor out."],
        ["Hydraulic cement", "Fast-setting plugs for active leaks at cracks and pipe entries."],
      ]),
      b("Moisture readings and documentation", [
        "We take moisture meter readings at the problem area and at a dry reference spot before and after work, and photograph the meter display in place. On a slab we may tape a plastic sheet down for a day or two to see whether moisture is coming up from below or condensing from the air. That record is useful if the leak returns or the building is sold, because it shows what was found and what was done.",
      ]),
      b("Building managers and multiple leaks", [
        "In apartment buildings, leaks show up in several units at once and in different forms. A stain in 4B, mold in a closet in 2A, wet plaster in the lobby. We start by mapping every report on one floor plan. Patterns appear quickly: stains in a vertical stack usually point to one wall or one riser, while scattered stains on the top floor point to the roof. That map tells us where to test first.",
      ]),
    ],
    faqs: [
      f("What is the difference between positive-side and negative-side waterproofing?", "Positive-side work goes on the face where water arrives, like the outside of a foundation. Negative-side work goes on the interior face. Positive side is usually better but not always reachable on attached city buildings."),
      f("Can waterproofing be done during my renovation?", "That is the best time. Open walls and floors make drainage and coatings easier and avoid tearing out finished work later."),
      f("Do you take moisture readings?", "Yes. We record readings at the wet area and a dry reference spot before and after the work, with photos."),
    ],
  },
  [`${WP}/basement-waterproofing`]: {
    blocks: [
      b("Cove joints and the line of water at the floor", [
        "The most common basement leak in a newer house is at the cove joint, where the floor slab meets the wall. Concrete for the wall and slab is poured at different times, so a seam exists there. When the ground outside is saturated, water comes up through that seam and spreads in a thin line along the base of the wall. It often looks like a puddle that appeared from nowhere. Interior drainage at the perimeter collects it before it reaches the floor surface.",
      ]),
      b("Pipe entries, window wells and other weak spots", [
        "Water and sewer pipes come through the foundation wall at the street side. The gap around the pipe is often packed with old oakum or mortar that has crumbled. Basement windows sit in wells that fill with leaves and then with rain. Both are point leaks with a specific fix: sealing the pipe penetration from the inside or the outside, and clearing, draining or covering the well. These are cheap compared with a full system and should always be fixed first.",
      ]),
      b("Efflorescence, mold and humidity", [
        "White crusty salt on a basement wall is efflorescence. It means water moved through the masonry and evaporated, leaving minerals behind. It does not mean the wall is failing, but it does mean water is getting in. Mold on stored boxes, a musty smell and condensation on cold pipes in summer point to high humidity, which can exist without any leak. A hygrometer in the basement for a couple of weeks tells you which problem you have.",
        "For humidity, a dehumidifier with a hose to a drain, sealed duct joints and closed windows in humid weather help. For water through walls, drainage and sealing do.",
      ]),
      b("Finishing a basement after waterproofing", [
        "Once the walls are dry, people want to finish the space. A few habits keep it dry: leave a gap behind framing, use moisture-resistant board low on the walls, avoid carpet laid directly on the slab, and leave access to the sump and cleanouts. Whether a cellar can legally be used as living space depends on ceiling height, egress and other rules; that question belongs with an architect before you build.",
      ], [
        ["Framing", "Keep wood off the slab with a sill gasket or treated plate."],
        ["Board", "Moisture-resistant board near the floor."],
        ["Floor", "Tile or vinyl over the slab rather than carpet."],
        ["Access", "Panels at sump pits, cleanouts and valves."],
      ]),
      b("Power outages and sump backup", [
        "A sump pump does nothing during a blackout, which is often when the heaviest storms hit. Battery backup pumps or a water-powered backup (where the building's water pressure allows) cover those hours. A high-water alarm is a small add-on that tells you the pump is losing. For a finished basement, a backup is worth serious consideration.",
      ]),
    ],
    faqs: [
      f("Why does water show up where the floor meets the wall?", "That seam, called the cove joint, is a natural weak spot. Water under pressure from saturated soil comes through it. Perimeter drainage inside is a common fix."),
      f("Is white powder on my basement wall a problem?", "It is efflorescence, salt left behind when water evaporates from masonry. It shows water is moving through the wall, so it is worth finding the source."),
      f("Do sump pumps need backup power?", "If the basement is finished or stores valuables, a battery or water-powered backup and a high-water alarm are worth having, since storms often bring power outages."),
      f("Can I finish my basement after waterproofing?", "Usually, with moisture-aware materials. Whether it can be used as legal living space is a separate question for an architect."),
    ],
  },
  [`${WP}/leak-detection`]: {
    blocks: [
      b("Water tests done the slow way", [
        "A hose test finds leaks only if it is done patiently and in order. We start at the bottom of the suspect area and work up, wetting one section at a time for a set period while someone watches inside. Starting high and soaking everything at once tells you only that water gets in somewhere. Going section by section, a test can show the exact window corner, the one joint in a coping, or the single pipe boot that lets water through.",
        "On a tall wall this can take most of a day, and it needs dry weather beforehand so the inside surfaces are dry enough to show new water.",
      ]),
      b("Thermal cameras and what they really show", [
        "An infrared camera shows temperature differences, not water. Wet materials often read cooler because evaporation cools them, so a damp spot inside a wall can show up as a darker patch. But cold air leaks, missing insulation and plumbing lines show up too. We use the camera to decide where to look next and confirm with a moisture meter or a small inspection hole before calling something a leak.",
      ]),
      b("Plumbing, roof or wall", [
        "Before any test, it helps to rule out plumbing. A leak that happens on sunny days is almost never weather-related. Shutting off a bathroom above and watching the stain, or reading the water meter with every fixture off, can show a pressurized leak quickly. If plumbing is the cause, you need a plumber, and we tell you so.",
      ], [
        ["Rain only", "Roof, flashing, wall, window or below-grade source."],
        ["Every day", "Supply plumbing, or a drain used every day."],
        ["After showers", "Shower pan, tub drain or tile joints upstairs."],
        ["Cold mornings", "Condensation, often at windows, skylights or cold pipes."],
      ]),
      b("Leaks in co-op and condo buildings", [
        "In shared buildings, the source of a leak and the damaged apartment are often owned by different people. The building, the unit above and the affected owner may all have a stake. We document what we find and who the source appears to belong to, with photos, and send it to whoever hired us. Questions about who pays belong to the proprietary lease, condo bylaws or the insurance carriers, not to the contractor.",
      ]),
      b("A report you can act on", [
        "At the end of an investigation, you get a short report with marked photos showing the path of the water, what we tested, what was ruled out and what repair we recommend. If more than one source turned up, each one is listed separately. That report is useful even if another contractor does the repair.",
      ]),
    ],
    faqs: [
      f("Can a thermal camera see a leak through the wall?", "It shows temperature differences that often point to wet material, but it is not proof by itself. We confirm with a moisture meter or a small inspection hole."),
      f("How do I know if my leak is plumbing or rain?", "If it appears without rain, especially after someone upstairs uses water, plumbing is the likely cause. Rain-only leaks point to the building envelope."),
      f("Will I get a written report?", "Yes. Photos marked with the water path, what was tested and ruled out, and the repair we recommend."),
    ],
  },
  [`${WP}/terrace-balcony-waterproofing`]: {
    blocks: [
      b("Door thresholds and the step you trip over", [
        "The most common terrace leak we find is at the door. The membrane must turn up behind the door frame and under the sill, but often the terrace was built up with tile and mortar until the finished surface sits level with the threshold. Water then flows straight under the door in a heavy rain. A proper fix sometimes means lowering the terrace surface near the door or adding a trench drain in front of it. A raised threshold is a nuisance; a flooded living room is worse.",
      ]),
      b("Tile over mortar beds", [
        "Many older terraces have tile laid in a thick mortar bed directly on the membrane. The mortar soaks up water and holds it on the membrane for days, freezes in winter, and pushes the tile up. Cracked grout lines let more water in each season. Replacing that with pavers on pedestals, or tile on a properly drained setting system, lets water reach the drain quickly.",
      ]),
      b("Balconies on prewar and postwar buildings", [
        "Projecting balconies on postwar apartment buildings are usually concrete slabs cantilevered from the floor inside. When water gets into the slab, the reinforcing steel rusts and expands, cracking the concrete from inside and sometimes dropping pieces. Under the city's facade inspection rules, balconies on buildings over six stories are part of the periodic inspections, and the inspector may call for repairs. Waterproofing the top of the slab after the concrete is repaired slows that cycle down.",
        "Prewar balconies are often stone or terra cotta on iron brackets. Those are masonry and steel repairs first, waterproofing second.",
      ]),
      b("Railing posts and anchors", [
        "Every railing post set into a terrace is a hole in the membrane. Posts set in a pocket of grout with no flashing let water run down the post into the slab. Side-mounted posts, fastened to the edge rather than through the top, avoid the problem. Where posts must come through the deck, they get a flashing sleeve tied into the membrane.",
      ]),
      b("Small checks between bigger repairs", [
        "Owners can catch problems early with a few easy habits.",
      ], [
        ["Drains", "Keep strainers clear of leaves and soil, especially in autumn."],
        ["Ponding", "Note where water stays a day after rain."],
        ["Grout", "Watch for open joints and loose tiles."],
        ["Below", "Check the ceiling under the terrace for stains after storms."],
      ]),
    ],
    faqs: [
      f("Why does water come in under my terrace door?", "Usually the terrace surface is built up too close to the threshold, or the membrane does not turn up under the door sill. Lowering the surface near the door or adding a drain there often fixes it."),
      f("Should I replace tile on mortar with pavers?", "On many terraces, yes. Pavers on pedestals drain freely and are easier to lift for repairs than tile set in a mortar bed."),
      f("Are balconies part of facade inspections?", "On buildings covered by the city's facade inspection program, balconies are among the items inspected. Your inspector can say exactly what applies to your building."),
    ],
  },
  [`${WP}/foundation-waterproofing`]: {
    blocks: [
      b("Crack injection in poured concrete", [
        "Poured concrete foundations, common in houses built after the war in Queens and Staten Island, crack as they shrink and settle. A thin vertical crack that leaks in heavy rain is one of the more fixable problems in waterproofing. From the inside, we set ports along the crack, seal the surface and inject a polyurethane resin under low pressure. The resin foams in contact with water and fills the crack through the wall's thickness.",
        "Cracks that are wide, stepped or keep moving are a structural question first. We point those out and suggest an engineer look before anything is sealed.",
      ]),
      b("Drainage board, filter fabric and backfill", [
        "When a foundation is dug out from the outside, the membrane is only one part of the work. A dimpled drainage board goes over it to give water a path down to the footing drain and to protect the membrane from stones in the backfill. Filter fabric keeps soil from clogging the drain. The backfill itself should be free-draining material near the wall, and the final grade should slope away from the house.",
        "Skipping any of these layers is how a new exterior membrane ends up leaking a few years later.",
      ]),
      b("Footing drains and where they go", [
        "A footing drain is a perforated pipe laid alongside the base of the foundation in gravel. It collects water before it builds pressure against the wall. The water then has to go somewhere: a sump pit, a dry well, or a legal connection where the building's plumbing allows. Older city houses rarely have footing drains, and adding one is part of most full exterior jobs. Where the drain discharges is decided with the plumber and must comply with city rules.",
      ]),
      b("Underpinning, excavation and neighbors", [
        "Digging near a foundation, especially on attached buildings, can affect neighbors' foundations. Deeper excavations may require permits, engineering and notice to adjoining owners under the city's rules. We stay with shallow work we are equipped for and bring in the right professionals when a job approaches that line. If a basement is being lowered, that is an underpinning project, not waterproofing.",
      ]),
      b("Signs a foundation needs more than waterproofing", [
        "Water is one problem; movement is another. These point to structure.",
      ], [
        ["Stair-step cracks", "In block or brick walls, often from settlement."],
        ["Bowing walls", "Inward bulge from soil pressure."],
        ["Sticking doors", "Upstairs doors and windows that suddenly bind."],
        ["Gaps at sills", "Openings between the foundation and the framing above."],
      ]),
    ],
    faqs: [
      f("Can a cracked concrete foundation be sealed from inside?", "Narrow, stable cracks often can, by injecting polyurethane resin that fills the crack through the wall. Wide or moving cracks should be looked at by an engineer first."),
      f("What is a footing drain?", "A perforated pipe in gravel along the base of the foundation that collects groundwater and carries it to a sump or other approved outlet."),
      f("Does digging along my foundation affect my neighbor?", "It can, especially on attached houses. Deeper excavation may need engineering, permits and notice to adjoining owners."),
    ],
  },
  [`${WP}/exterior-wall-waterproofing`]: {
    blocks: [
      b("Parapets, copings and the top of the wall", [
        "Water that enters at the top of a wall can travel down a story or more before it shows inside. Parapets take rain from both sides and from above. Coping stones with open joints, cracked coping caps, and parapets with no through-wall flashing under the coping all send water down into the masonry. Fixing the top of the wall is often what finally stops a stain on the top-floor ceiling or the wall below.",
      ]),
      b("Windows, lintels and sills", [
        "In brick buildings, the steel lintels over windows rust and swell, cracking the brick around them and letting water in. Stone sills crack or lose their drip groove, so water runs back toward the wall instead of falling clear. Caulk joints between window frames and masonry dry out and split. Each of these is a specific repair: lintel replacement with flashing, sill patching or replacement, and new sealant joints with backer rod.",
      ]),
      b("Stucco and brick veneer on frame houses", [
        "Frame houses in Queens and Staten Island often have brick veneer or stucco over wood. Behind the veneer there should be a drainage gap and weep holes at the bottom; behind stucco, a weather barrier. When those details are missing or blocked, water reaches the sheathing and rots it, often with no sign outside. Soft spots, bulges or stains at the bottom of a wall are reasons to open a small test area.",
      ]),
      b("Painted brick and trapped moisture", [
        "Paint or elastomeric coatings over old soft brick can trap water inside. The face of the brick then spalls off in winter as trapped moisture freezes. On buildings that have been painted many times, stripping is sometimes the answer, and sometimes a breathable mineral paint is a better choice for the next coat. We test a small area before recommending one or the other.",
      ]),
      b("A typical day on a wall job", [
        "Wall work depends on access. Low walls go from ladders; higher work needs a scaffold, a pipe scaffold with netting, or a hanging scaffold, and the street side may need a sidewalk shed with permits.",
      ], [
        ["Morning", "Set up access and protection, cover windows and plants."],
        ["Prep", "Cut out failed sealant, rake joints, clean surfaces."],
        ["Repair", "Point, patch, replace lintels or sills as scoped."],
        ["Treatment", "Apply repellent or coating once repairs cure, in dry weather."],
      ]),
    ],
    faqs: [
      f("Can a leak on the top floor come from the parapet?", "Often. Open coping joints and missing flashing under the coping let water into the wall, and it can run down before it shows inside."),
      f("Why is brick cracking above my window?", "The steel lintel above many windows rusts and expands, cracking the brick. Replacing the lintel with new flashing is the usual fix."),
      f("Is painting brick bad for it?", "Some coatings trap moisture in soft brick, which can cause spalling in freezing weather. Breathable products or stripping may be better options."),
    ],
  },
  ["/services/chimney"]: {
    blocks: [
      b("Crowns, caps and the top course", [
        "Most chimney leaks start at the top. The crown is the concrete or mortar slab around the flue at the top of the chimney. Old crowns were often just a mortar wash that cracks within a few winters, letting water down into the brick. A new crown, cast with an overhang and a drip edge, sheds water clear of the brick faces. A metal cap over the flue keeps rain, birds and debris out of the flue itself.",
      ]),
      b("Flue liners and boiler venting", [
        "Many NYC chimneys were built for coal or oil and now vent a gas boiler or water heater. Gas exhaust is cooler and wetter, and acidic condensate can attack old clay tile liners and mortar. Crumbling liners can block the flue. When equipment changes, the chimney should be checked and may need a new stainless liner sized for the appliance. Liner work is done with the boiler installer or a licensed plumber, depending on the job.",
        "If you smell exhaust in the house or see soot around a boiler, call your gas utility or a licensed plumber first.",
      ]),
      b("Shared chimneys on attached buildings", [
        "On rowhouses, chimneys often sit on the party wall and serve both houses. Repairing your half while the neighbor's half is crumbling rarely works, because water and loose brick do not respect property lines. We try to talk with both owners and quote the whole stack, with the cost split worked out between neighbors. When that is not possible, we document the condition of the other side.",
      ]),
      b("Spalling brick and leaning stacks", [
        "Chimneys take weather on all four sides and get heat from inside. Brick faces pop off, mortar washes out and, over time, a stack may lean. Leaning chimneys are a falling hazard and should be looked at soon. Repairs range from repointing and replacing a few bricks to taking the stack down to the roof line and rebuilding.",
      ], [
        ["Repoint", "For washed-out joints with sound brick."],
        ["Partial rebuild", "For loose brick at the top courses."],
        ["Full rebuild", "For leaning stacks or widely failed brick."],
        ["Removal", "For unused chimneys, with the roof patched over the old opening."],
      ]),
      b("Working on chimneys safely", [
        "Chimney work happens at the roof edge and above it. We use roof anchors, harnesses and, where needed, a small scaffold around the stack. Debris from rebuilding is lowered rather than dropped, and the roof below is covered with boards or tarps to protect the membrane. On landmarked buildings, rebuilt chimneys may need to match the original in brick and detail, so it is worth checking with the Landmarks Preservation Commission before work starts.",
      ]),
    ],
    faqs: [
      f("What is a chimney crown?", "The cap of concrete or mortar around the flue at the top of the chimney. A well-built crown with an overhang sheds water away from the brick."),
      f("Does switching to a gas boiler affect my chimney?", "It can. Gas exhaust produces acidic condensate that can damage old liners. A new liner sized for the appliance is often recommended, coordinated with the boiler installer."),
      f("Can I repair only my half of a shared chimney?", "You can, but it often does not stop the problem. Repairing the whole stack, with costs split between neighbors, usually works better."),
      f("Is a leaning chimney dangerous?", "It can be. A leaning stack may drop brick onto the roof, street or yard and should be inspected promptly."),
    ],
  },
};

// Second round of sections, merged into the entries above.
const more: Record<string, Extra> = {
  [`${R}/commercial-roofing`]: {
    blocks: [
      b("Roof access, hatches and ladders on commercial buildings", [
        "On a lot of one- and two-story commercial buildings, the only way up is a fixed ladder in a back room or a hatch over a storage closet. Getting materials up that way is slow, so loading usually happens from the street or the rear lot with a hoist or a boom. Tenants lose use of that back room for a day or two while we work through it. We agree on that with the manager before the start date, along with where the dumpster sits and whether parking spaces need to be blocked.",
        "Hatches themselves wear out. A rusted hatch curb leaks like any other curb, and a hatch with a broken spring is a hazard for whoever opens it next.",
      ]),
    ],
    faqs: [
      f("How do materials get onto a roof with only a hatch?", "Usually from outside, with a hoist or boom truck from the street or a rear lot. The hatch is used for people, not pallets."),
    ],
  },
  [WP]: {
    blocks: [
      b("Seasons and timing", [
        "Most exterior sealers and liquid membranes need dry surfaces and temperatures above a product's stated minimum. Interior crack injection and drainage can go on all year. We sequence jobs so outside work lands in spring through fall and interior work fills the cold months.",
      ]),
    ],
    faqs: [],
  },
  [`${WP}/basement-waterproofing`]: {
    blocks: [
      b("Old coal chutes, vault spaces and sidewalk cellars", [
        "Many Brooklyn and Manhattan rowhouses have a vault under the front stoop or sidewalk, once used for coal. Those vaults sit right under pavement that cracks and lets rain straight through. The old coal chute opening, bricked or boarded decades ago, is often the wettest spot in the cellar. Sealing the vault ceiling from below rarely lasts; the lasting fix usually involves the paving above, and work under a public sidewalk can involve city permits. We tell you which part of the problem is inside the building and which part lives under the sidewalk.",
      ]),
    ],
    faqs: [
      f("Why is the front of my cellar always the wettest?", "Often there is a vault or old coal chute under the stoop or sidewalk. Rain through cracked paving above reaches it first."),
    ],
  },
  [`${WP}/leak-detection`]: {
    blocks: [
      b("Leaks that travel", [
        "Water follows the path of least resistance, not gravity alone. It runs along the top of a beam, wicks across a plaster ceiling, or drops down inside a wall cavity and shows up two rooms away. A stain on the third floor can start at a cracked sill on the fourth. That is why we start at the stain and trace backward along framing and pipes, opening small holes where we need to, instead of guessing from outside.",
        "In masonry buildings the brick itself acts like a sponge. Water soaked into a parapet during a storm can keep showing up inside for days after the rain stops, which confuses many owners into thinking the leak is plumbing.",
      ]),
      b("When we bring a second trade", [
        "Some leaks need two people looking at once. A plumber pressure-testing a riser while we watch the wall, or an HVAC tech shutting down a unit so we can check its condensate line on the roof. We arrange that visit together so you are not paying for separate trips that each find half the answer.",
      ]),
    ],
    faqs: [
      f("Why does my wall keep leaking days after the rain?", "Brick and stone absorb water and release it slowly. A wall soaked in a storm can stay wet inside long after the weather clears."),
    ],
  },
  [`${WP}/terrace-balcony-waterproofing`]: {
    blocks: [
      b("Planters, hot tubs and heavy furniture", [
        "Terraces become gardens, and gardens weigh a lot. Large planters filled with wet soil, outdoor kitchens and hot tubs add load the slab may not have been designed for. Before adding anything heavy, an engineer should confirm the slab can carry it. On the waterproofing side, planters set directly on tile keep that spot wet for years. We prefer planters raised on feet so water runs out and air moves under them, and we never anchor irrigation lines through the membrane.",
      ]),
      b("Working above occupied apartments", [
        "Terrace work in a co-op or condo almost always happens above someone's living room. We cover the area below the work with plastic where possible, keep debris in bags, and run noisy demolition during the hours the building allows. Materials often come up the service elevator, so we book times with the super. If a flood test is part of the scope, the downstairs neighbor should know about it so any drip is reported right away.",
      ]),
    ],
    faqs: [
      f("Can I put a hot tub on my terrace?", "Only after an engineer confirms the structure can carry it. The waterproofing under it also needs to be planned for the load and for access."),
    ],
  },
  [`${WP}/foundation-waterproofing`]: {
    blocks: [
      b("Grading, downspouts and the ground near the house", [
        "Before paying for a foundation system, look at the yard. A patio that tilts toward the house, a flower bed piled against the siding, or a downspout that empties at the corner of the foundation can account for most of the water. Regrading so the ground falls away from the wall and extending leaders well past the foundation cost very little and sometimes stop the leak by themselves. On a narrow rowhouse yard the room to regrade is limited, but even a small fall away from the wall helps.",
      ]),
    ],
    faqs: [
      f("Can fixing my yard grading stop basement leaks?", "Sometimes. Ground sloping toward the house and leaders emptying at the foundation feed water to the wall. Correcting both is cheap and worth doing first."),
    ],
  },
  [`${WP}/exterior-wall-waterproofing`]: {
    blocks: [
      b("Through-wall flashing and weep holes", [
        "Masonry walls need a way to drain water that gets in. In cavity walls, through-wall flashing at floor lines, over windows and at the base sends water back out through weep holes. On many buildings those weeps were mortared shut or never built. When we open a wall at a lintel or a shelf angle, we install flashing with end dams and leave open weeps, so water that gets past the face has a way out.",
      ]),
      b("Wind-driven rain on exposed walls", [
        "Walls facing open lots, rail cuts, parks or the water take far more rain than walls in a row. A side wall exposed after a neighboring building was demolished is a classic case: it was never built to be an exterior wall, and it starts leaking within a season. Those walls often need repointing, a breathable coating or even a cladding system, and the choice depends on the brick and how much water hits it.",
      ]),
    ],
    faqs: [
      f("Why did my side wall start leaking after the building next door came down?", "That wall was built as a party wall, not an exterior face. Exposed to weather for the first time, it often needs pointing and a protective treatment."),
    ],
  },
  ["/services/chimney"]: {
    blocks: [
      b("Chimney flashing and the roof joint", [
        "Where the chimney meets the roof, flashing has to move with both. On flat roofs we run the membrane up the stack and cover it with counterflashing set into a mortar joint cut into the brick. On pitched roofs, step flashing goes in with each course and a cricket behind wide stacks splits the water. Sealant smeared over the joint looks like a repair but breaks down within a season or two.",
      ]),
    ],
    faqs: [],
  },
};
for (const [p, x] of Object.entries(more)) {
  addRoofWater[p].blocks.push(...x.blocks);
  addRoofWater[p].faqs.push(...x.faqs);
}

const more2: Record<string, Extra> = {
  [WP]: { blocks: [], faqs: [
    f("Which trades handle which leak?", "Roof and flashing leaks go to a roofer, wall leaks to a mason or waterproofer, and supply or drain leaks to a licensed plumber. We do the envelope work and say plainly when the source belongs to someone else."),
  ] },
  [`${WP}/basement-waterproofing`]: { blocks: [], faqs: [
    f("Should I keep stored items on the basement floor?", "Better not. Shelving that holds boxes a few inches off the slab, plastic bins instead of cardboard, and a gap between storage and the walls keep belongings dry while a leak is being sorted out."),
    f("Can a French drain be added to a finished basement?", "Yes, but the floor along the walls has to be cut out, so finishes near the perimeter come out and go back afterward. Planning it before finishing saves that work."),
  ] },
  [`${WP}/leak-detection`]: { blocks: [], faqs: [
    f("What can I do before you arrive?", "Keep a log of dates, weather and where water appeared, and photograph stains with a ruler or coin for scale. Move valuables away and leave the stains unpainted so we can read them."),
    f("Does a leak test need anyone home?", "Yes. Someone has to watch the inside while we wet the outside, and we need access to every room the stain touches."),
    f("Do you cut holes to find leaks?", "Only small ones, and only where meters and tests point. We patch them or leave them for your painter, depending on what you prefer."),
  ] },
  [`${WP}/terrace-balcony-waterproofing`]: { blocks: [], faqs: [
    f("How long does a terrace membrane take to cure?", "It varies by product and weather. Some liquid systems are walkable within a day, others need longer before tile or pavers go back on. We follow the maker's cure times."),
    f("Can terrace work happen in winter?", "Demolition and inspection can. Most membranes and sealants need dry surfaces and mild temperatures, so the waterproofing layer itself is usually scheduled for warmer months."),
  ] },
  [`${WP}/foundation-waterproofing`]: { blocks: [], faqs: [
    f("How deep do you dig for exterior waterproofing?", "Down to the footing where it can be reached safely, so the membrane and drain cover the full wall. Depth depends on the house; deeper digs may need shoring and engineering."),
    f("Will my plantings survive an excavation?", "Shrubs right against the wall usually have to come out. We can set aside plants you want to keep, but replanting is up to you or a landscaper."),
  ] },
  [`${WP}/exterior-wall-waterproofing`]: { blocks: [], faqs: [
    f("How do I know if water is coming through brick or mortar?", "Spray a section of wall with a hose and watch inside. Wet mortar joints darken faster and dry slower than sound brick. A test patch tells us whether pointing or a treatment is the right step."),
    f("Can you work on walls from a neighbor's yard?", "Only with the neighbor's permission. If access is refused, city rules provide a process for license to enter, usually arranged by the owner or their attorney."),
  ] },
  ["/services/chimney"]: { blocks: [], faqs: [
    f("What does a chimney cap do?", "It covers the flue opening to keep out rain, snow, birds and leaves. A cap with mesh sides also keeps animals out. It does not replace a sound crown."),
    f("Can a chimney be shortened instead of rebuilt?", "Sometimes, if it no longer vents anything or if the appliance it serves can be vented another way. Active flues must keep the height required for safe venting, so that decision involves the heating contractor."),
    f("How long does a chimney rebuild take?", "It depends on the height, access and the weather, since mortar needs time to cure. We give you a schedule after seeing the stack."),
  ] },
};
for (const [p, x] of Object.entries(more2)) {
  addRoofWater[p].blocks.push(...x.blocks);
  addRoofWater[p].faqs.push(...x.faqs);
}
