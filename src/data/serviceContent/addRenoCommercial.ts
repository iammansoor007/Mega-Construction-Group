import type { CopyBlock } from "../pageCopy";

const P = (h2: string, ...paragraphs: string[]): CopyBlock => ({ h2, paragraphs });
const L = (h2: string, items: [string, string][], ...paragraphs: string[]): CopyBlock => ({
  h2,
  paragraphs: paragraphs.length ? paragraphs : undefined,
  list: items.map(([label, text]) => ({ label, text })),
});
const Q = (question: string, answer: string) => ({ question, answer });

const HR = "/services/home-renovation";
type Add = { blocks: CopyBlock[]; faqs: { question: string; answer: string }[] };

// Extra sections appended to existing pages, keyed by page path.
const BASE: Record<string, Add> = {
  [`${HR}/flooring`]: {
    blocks: [
      P("Reading the subfloor before anything gets ordered",
        "Pull up a corner of carpet in a 1920s apartment and you might find strip oak nailed over diagonal plank sheathing, or a layer of linoleum glued to a skim of leveling compound somebody poured in the seventies. Each one changes the plan. Diagonal sheathing in decent shape can take new hardwood after we renail the loose boards and sand the high seams. Old sheet goods with black mastic underneath get sampled first, since some of those adhesives contained asbestos and nobody should be grinding them before a lab says otherwise.",
        "We check flatness with a long straightedge, not by eye. Most wood and click-vinyl makers publish a flatness tolerance over a set distance, and if the floor dips more than that, the warranty on the product can be at risk. Fixing a dip might mean feather-finishing with patch, sistering a sagging joist from below, or in a frame house, planing down a crowned joist. That work is invisible later, which is why it gets skipped by crews in a hurry."),
      P("Moisture, radiators and the long Manhattan winter",
        "Steam heat dries out apartments hard from November to March, and solid hardwood shrinks with it. Gaps that show up in February and close again in August are normal seasonal movement, not a bad install. We let wood acclimate in the room where it will live, and we take moisture readings of both the boards and the subfloor before nailing. On concrete, such as a basement slab or a newer condo deck, a moisture test tells us whether we need a vapor barrier or whether engineered or vinyl plank makes more sense than solid wood.",
        "Floors that run under radiators need attention too. Pipes come up through the floor, and new boards have to be notched and fitted around them with room for the pipe to move as it heats. Escutcheon plates cover the cut. If a radiator has to come off for the floor to go under it, that is a plumber's disconnect, and in a co-op the building's super usually has to drain the riser or at least know the date."),
      L("Floor transitions people forget to plan", [
        ["Bathroom saddles", "A tile floor often sits higher than the wood next to it, so the saddle height is decided before either floor goes in."],
        ["Kitchen to living room", "When one room gets new plank and the next keeps old oak, the joint needs a reducer or a deliberate border, not a raw seam."],
        ["Entry doors", "Raising a floor even a quarter inch can make an apartment door drag; we check the swing and trim the door bottom if needed."],
        ["Closets", "Running the new floor into closets costs more material but avoids a patchwork line the next time furniture moves."],
      ]),
    ],
    faqs: [
      Q("Can you install flooring while the kitchen cabinets stay in place?", "Usually yes. Most floating and nail-down floors can be run up to the cabinet toe kick and finished with a shoe molding. If you plan to replace cabinets in a year or two, it is better to floor the whole room first so the new cabinets sit on the finished floor."),
      Q("Why do my new wood floors have small gaps in winter?", "Radiator and forced-air heat pull moisture out of the wood, and boards shrink across their width. Small seasonal gaps that close again in humid months are normal for solid wood. A humidifier in the heating season reduces the movement."),
      Q("Do you remove the old floor or go over it?", "It depends on height, condition and what the old layer is made of. We look at door clearances, transitions and any suspect adhesives before deciding. Going over an old floor saves demolition but adds height and can hide problems."),
    ],
  },

  [`${HR}/tile-installation`]: {
    blocks: [
      P("Layout decides how a tile job looks",
        "Two bathrooms with identical tile can look completely different because of where the cuts land. Before setting a piece, we snap reference lines and dry-lay a row along the most visible wall, usually the one you see from the doorway. The goal is to avoid a thin sliver of tile at the tub edge or at the door saddle. Sometimes that means starting from the center of the room, sometimes from the face of the tub, and sometimes splitting the difference so both ends get a cut of reasonable size.",
        "Old walls make this harder. Prewar bathrooms are rarely square, and a wall that leans half an inch over its height will show as a tapering grout line in the corner. We check plumb and square early and decide whether to flatten the wall with new board or to hide the error in the corner cut. Large-format tile, the two-foot slabs people like now, exposes every hump in a substrate, so walls for those get more prep time than walls for small subway tile."),
      L("Small details that separate a good tile job from an average one", [
        ["Movement joints", "Tile needs soft joints at changes of plane and at perimeters. A corner filled with hard grout tends to crack; flexible sealant there is the usual practice."],
        ["Niche placement", "A shampoo niche has to land between studs and line up with the grout pattern. We frame and waterproof it as part of the shower, not as an afterthought."],
        ["Slope to drain", "A shower floor needs a steady pitch to the drain. Linear drains let you use larger tile on the floor because the slope only runs in one direction."],
        ["Lippage", "Edges of adjacent tiles should sit flush. Leveling clips help with large tile, and so does checking the back-buttering on every piece."],
        ["Trim pieces", "Bullnose, metal edge profiles or mitered corners finish an exposed edge. The choice is made before ordering, since matching trim is not made for every tile."],
      ]),
      P("Kitchens, floors and entry halls",
        "Not every tile job is wet. Kitchen backsplashes are mostly about layout around outlets and the window, and about how the tile ends where the cabinets stop. Outlet boxes often need extension rings so covers sit flat on the tile face. For floors, the main question is deflection: a springy wood floor will crack tile and grout over time. In frame houses we sometimes add a layer of plywood or an uncoupling membrane, and on bad spans we stiffen the joists from below before setting anything.",
        "Entry halls in old buildings sometimes have original mosaic tile, the small hexagon or basketweave patterns. Patching those is slow work. We save loose pieces, source close matches where possible, and set them by hand. A perfect color match is not always possible on century-old tile, and we say so up front."),
      P("Ordering, lots and overage",
        "Tile is made in production runs, and the shade can shift slightly from one run to the next. We ask for everything from a single lot and order extra to cover cuts, breakage and a few spares you keep in the basement for future repairs. Diagonal and herringbone layouts waste more material than straight lay, so the overage goes up with them. Keeping a box of leftover tile labeled with the product name and lot number saves a lot of trouble when a cracked piece needs to be replaced years later."),
    ],
    faqs: [
      Q("Can large-format tile go on an old bathroom wall?", "It can, but the wall usually needs to be flattened or replaced with new backer board first. Large tile does not bend over high spots, so any unevenness shows as lippage at the edges."),
      Q("Why does tile need a gap at the edges of the room?", "Buildings move with temperature and moisture. A small gap at perimeters and changes of plane, filled with flexible sealant, lets the tile field move without cracking."),
      Q("Should I keep leftover tile?", "Yes. Keep at least a few pieces labeled with the product name and lot number. Matching tile later is hard because shades vary between production runs and lines get discontinued."),
      Q("Can you repair a few cracked tiles without redoing the floor?", "Often, if you have spares or a close match can be found. We cut out the grout, remove the broken piece without disturbing its neighbors, and set a new one. If the cracks came from a soft floor below, the cause has to be fixed too."),
    ],
  },

  [`${HR}/carpentry`]: {
    blocks: [
      P("Wood that has been in the building for a century",
        "Lumber in a prewar house was cut to different sizes than what the yard sells now. A 2x10 joist from 1910 can actually measure two by ten inches, while a new one is an inch and a half by nine and a quarter. When we sister a joist or patch a stud wall, we shim or rip new stock so it lines up with the old faces. Otherwise the plaster or drywall that goes over it will show a ridge.",
        "Old-growth wood is also harder and denser than most of what is sold today. Screws snap if they are driven without a pilot hole, and old trim splits when it is pried off carelessly. When we remove casings or baseboard to reuse them, we number the back of each piece, pull the nails through from the back with nippers, and stack them flat so they do not warp before reinstalling."),
      L("Carpentry that comes up inside co-op and condo apartments", [
        ["Closet rebuilds", "Turning a shallow coat closet into usable storage with a proper rod, shelf and a solid-core door."],
        ["Pocket doors", "Useful in tight hallways, but they need a framed pocket inside the wall, which means opening the wall and checking for pipes and wires first."],
        ["Window seats and stools", "Rebuilding the interior window stool and apron after new windows go in, sized to the new frame depth."],
        ["Kitchen filler and scribe work", "Cabinets rarely meet an old wall cleanly; scribed fillers and end panels close the gap."],
        ["Bookshelves in alcoves", "Prewar living rooms often have alcoves beside a chimney breast that suit fixed shelving."],
      ]),
      P("Finish carpentry and the order of trades",
        "Finish carpentry comes late, after the drywall is taped and primed and after the floor is down, because base and casings sit on and against those surfaces. Installing base before the floor means either a gap later or cutting the base in place. We like the painter to prime trim before it goes up and touch up nail holes and caulk joints after, which gives a cleaner result than painting raw wood on the wall.",
        "Doors are hung once the floor height is fixed, so the bottom clearance is right for any rug or saddle. In buildings with fire-rated apartment entry doors, the entry door is a separate matter; changing it usually needs a rated assembly and the building's approval."),
    ],
    faqs: [
      Q("Can you reuse my original baseboard and door casings?", "In most cases, yes. We remove them carefully, label the pieces, and reinstall after the walls and floors are done. Split or missing sections can be patched with new wood milled to the same profile."),
      Q("Do you build custom shelving on site or in a shop?", "Simple shelving and built-ins are often built on site so they can be fitted to the walls. Larger cabinetry with drawers and doors is usually better built in a shop and installed. We decide based on the piece."),
      Q("Will a new pocket door fit in my wall?", "That depends on what is inside the wall. We check for pipes, wiring, ducts and whether the wall is bearing. A non-bearing wall without services is the easiest case."),
    ],
  },

  [`${HR}/demolition`]: {
    blocks: [
      P("Demolition inside a building full of neighbors",
        "Pulling out a kitchen in a ten-story co-op is a different job from clearing a vacant house. Debris goes down in the freight elevator, during the hours the building allows, in bags or carts small enough for the car. We book the elevator ahead with the super or the managing agent, pad the cab, and cover the hallway floor from the apartment door to the elevator. Most buildings set weekday work hours in the alteration agreement, and loud work like chipping tile or cutting masonry is often restricted to a narrower window inside those hours.",
        "Dust control matters as much as noise. We seal the apartment door with a zipper wall or plastic and tape, cover return air grilles, and run a negative-air machine with a HEPA filter where the scope calls for it. In a building with central air or a shared exhaust shaft, a bathroom fan left running during demolition can push dust into other apartments."),
      L("Things we shut off or confirm before demolition starts", [
        ["Gas", "If a stove or a gas pipe is coming out, the line is capped by a licensed plumber. In many buildings that involves the super and sometimes the utility."],
        ["Electrical circuits", "Circuits feeding the work area are turned off and tested. Old apartments may have circuits that run through several rooms, so testing matters."],
        ["Water", "Risers and branch valves are closed and tested before pipes are cut. Old valves sometimes do not hold, which is worth knowing early."],
        ["Sprinklers and alarms", "In buildings with sprinklers or a fire alarm system, the building's fire safety contact is told before any work near heads or detectors."],
        ["Lead and asbestos", "Older paint and some flooring, plaster or pipe insulation get tested first if they will be disturbed."],
      ]),
      P("Hauling it out of the city",
        "Debris has to leave in something. In a house with a driveway or a front yard, a container may fit on private property. On the street, a container usually needs a DOT permit, and the carting company normally handles that. Where a container will not fit, we use smaller trucks that load from the curb and leave the same day.",
        "We separate metal from the rest where we can, since scrap yards take it. Wood, drywall and plaster go together in most cases. Anything that tested positive for asbestos is not ours to remove; that work goes to a licensed abatement contractor with its own filings and air monitoring."),
    ],
    faqs: [
      Q("Can demolition happen on weekends?", "In most apartment buildings, no. Alteration agreements and building rules typically limit work to weekdays. In a private house, city noise rules still apply. We plan the schedule around the strictest rule that applies."),
      Q("Will demolition crack the plaster in my neighbor's apartment?", "Careful demolition rarely does, but old plaster can be fragile. We cut instead of hammering where walls are shared, and we document neighboring conditions before starting when the risk is real."),
      Q("Do you need a container on the street?", "Not always. Small jobs leave in bags by truck. Larger ones use a container, which on a public street typically needs a permit, usually obtained by the carting company."),
    ],
  },

  [`${HR}/home-additions`]: {
    blocks: [
      P("Foundations for an addition on a city lot",
        "An addition is mostly a foundation problem before it is anything else. The new footings have to reach suitable soil and sit next to an old foundation that might be rubble stone or brick. The engineer looks at what is under the existing house, sometimes with a test pit, before deciding on footing depth and whether the new and old structures tie together or stay separate with a joint.",
        "On a tight lot, the excavator may be working within a few feet of a neighbor's wall. Underpinning or protection of the adjoining property may be required, and that brings in its own filings, inspections and often a license agreement with the neighbor. These are the parts of the job that take the longest to arrange, not the framing."),
      L("Decisions an owner makes early that change the whole addition", [
        ["Up or out", "Building over an existing footprint saves the yard but means the existing walls and foundation must carry the new load, which an engineer has to confirm."],
        ["Mechanical systems", "A new room needs heat and cooling. Extending an old steam or hot-water system may not work, and a separate system is common."],
        ["Roof drainage", "A rear extension changes where rain goes. Drains and leaders must be planned so water does not land on the neighbor or against the old wall."],
        ["Matching or contrasting", "Matching old brick or siding exactly is hard. Some owners choose a contrasting material on purpose."],
        ["Phasing", "Owners staying in the house during construction need the old rear wall kept weather-tight until the new space is enclosed."],
      ]),
      P("Where an addition connects to the old house",
        "The joint between old and new is where leaks and cracks show up first. Flashing has to lap correctly where the new roof meets the old wall, and the old wall often needs repointing or rebuilding where the new structure bears on it. We open that wall late in the job, after the new structure is weather-tight, to keep the existing house closed to the weather as long as possible.",
        "Inside, floors rarely line up perfectly. The old floor may have settled an inch over a century while the new one is level. A small ramp or a step at the opening is sometimes the honest answer; reframing the old floor to meet the new one is possible but costs more."),
    ],
    faqs: [
      Q("Do I need a survey for an addition?", "Almost always. The architect needs an accurate survey of the lot and the house to check zoning limits such as yards, height and floor area. An old survey may not be accepted."),
      Q("Can an addition be built in winter?", "Foundation work in freezing weather needs care: concrete has to be protected while it cures and footings cannot go on frozen soil. Many owners plan to start excavation in spring, but winter work is possible with the right precautions."),
      Q("What happens to my yard during an addition?", "Expect it to be a work area. Materials, equipment and sometimes the excavated soil sit there. Plantings near the work usually do not survive; anything you want to keep should be moved or protected before we start."),
    ],
  },

  [`${HR}/structural-repairs`]: {
    blocks: [
      P("Shoring before anything is cut",
        "A beam does not get removed until whatever it carries has another place to go. On a rotten joist end, that might be a couple of adjustable steel posts with a timber header. On a failed bearing wall, it can be a line of shores on each floor down to the basement. The engineer specifies what is needed, and we set it before cutting, then check it as the work goes on because old floors move when load shifts.",
        "Shoring also protects the people working underneath. It takes time to set up and take down, and it is a real part of the price, even though nothing of it is left once the job is done."),
      L("Repairs that turn up often in older NYC houses", [
        ["Notched joists", "Plumbers and electricians of past decades sometimes cut deep notches in joists. Sistering or reinforcing those is a common fix."],
        ["Rotted sill plates", "In frame houses, the wood sill on the foundation can rot where it sits near grade. Replacing it means jacking the wall in sections."],
        ["Lintels over openings", "Rusted steel lintels above windows expand and crack the brick. New or treated lintels with proper flashing stop the cycle."],
        ["Stair stringers", "Stairs that sag or bounce often have cracked or overloaded stringers."],
        ["Chimney breasts removed below", "When an old owner removed a chimney breast on a lower floor but left it above, the upper section may be poorly supported."],
      ]),
      P("Materials for the fix",
        "Not every structural repair calls for steel. Engineers often specify sistered lumber, engineered wood like LVL, or a steel flitch plate bolted between two pieces of wood. Steel beams carry more load in less depth, which helps when headroom is tight, but they are heavy to bring into a rowhouse and often have to come in pieces and be bolted together inside.",
        "Masonry repairs follow a different logic: matching mortar strength to the old brick matters, because hard modern mortar in soft old brick can damage the brick over time. The engineer and the mason should agree on the mix before work starts."),
    ],
    faqs: [
      Q("How do I find a structural engineer?", "Many owners get a referral from their architect or contractor. We work with engineers regularly and can suggest a few, but you hire the engineer directly so their report works for you."),
      Q("Will a structural repair need a DOB permit?", "Many structural repairs do, typically filed by a registered design professional. Some minor work may not. The engineer decides what filing applies, and we do not start structural work that needs a permit until it is issued."),
      Q("Can you add a steel beam to open up a wall?", "Yes, when an engineer designs it. The beam, its posts and the footings below must be sized for the load, and the work usually needs a permit and inspections."),
    ],
  },

  [`${HR}/windows`]: {
    blocks: [
      P("Measuring three times on old openings",
        "Masonry openings in an old building are almost never square or the same size from window to window. We measure each opening width at the top, middle and bottom, and the height on both sides, then order to the smallest dimension with room for shimming and sealant. Ordering every window from one measurement is the fastest way to end up with a unit that does not fit, and custom windows can take weeks to replace.",
        "Before measuring, we usually remove some interior trim on one window to see what the frame looks like inside, whether old weights and pulleys are in the jamb, and whether the old frame is solid enough to take an insert."),
      L("Install day in an apartment", [
        ["Furniture", "We ask that the area near each window be cleared about six feet back."],
        ["Order", "Typically, one window comes out and its replacement goes in before the next one is opened, so the apartment is never left open."],
        ["Weather", "We watch the forecast. Rain or high wind can delay an install, especially on upper floors."],
        ["Interior finish", "New stools, casings or patching around the frame are part of the job, not left for later."],
        ["Building rules", "Co-ops often require a specific window model and color and may ask for the install to be done from inside."],
      ]),
      P("Air sealing makes the difference",
        "A new window with good glass can still leak air if the gap between the frame and the masonry is stuffed with loose insulation and caulked over. We use low-expansion foam or backer rod with sealant so the joint stays sealed as the building moves. Exterior caulk joints at the brick need to be tooled properly; a thin bead smeared over a wide gap fails in a few years.",
        "For rowhouses, the window often sits in a brownstone or brick opening with a stone sill. Water that runs off the window has to clear that sill. Sill pans or flashings under the new frame help keep water out of the wall below."),
    ],
    faqs: [
      Q("Can I replace just one window?", "Yes. Matching the existing windows is the challenge, especially in buildings that require a specific style. We check the building's rules or landmarks status first."),
      Q("Do new windows need to match my neighbors in a landmark district?", "In a historic district, the Landmarks Preservation Commission typically reviews window changes on visible facades and has rules about style, material and profile. Rear windows may be treated differently. We check what applies before ordering."),
      Q("Will the install damage my plaster?", "Some plaster around the frame often cracks when the old frame comes out. We patch it as part of the job. Painting may be separate unless it is in the scope."),
    ],
  },

  [`${HR}/siding`]: {
    blocks: [
      P("Frame houses in Queens, Staten Island and the Bronx",
        "Most siding work in the city is on detached or semi-attached frame houses, many built before the Second World War. A lot of them have been resided two or three times. When we strip a wall, we often find original wood clapboard, then asphalt or asbestos-cement shingles, then aluminum or vinyl on top. Each layer adds weight and hides problems.",
        "Under all that, sheathing boards may have rotted near windows and at the bottom of walls, where water collects. We replace damaged sections before new siding goes on. Old houses rarely had a water-resistive barrier, so we add one; it does a lot to keep water off the framing."),
      L("Siding details that decide how long the job lasts", [
        ["Window and door flashing", "Most siding leaks happen at openings. Head flashing over windows and doors is installed so it sheds water outward."],
        ["Clearance at grade", "Siding should end above the ground and above any roof it meets so it does not wick water."],
        ["Fasteners", "Vinyl is hung loosely so it can expand. Nailing it tight causes buckling in summer."],
        ["Corner and trim boards", "Trim is set first, plumb and straight, so the siding reads clean."],
        ["Penetrations", "Vents, hose bibs and light fixtures get mounting blocks so they do not leak."],
      ]),
      P("Shared walls and attached houses",
        "Semi-attached houses have a party wall on one side and siding on the other three. The siding has to stop cleanly where the house meets the neighbor's, often against a neighbor's own siding. Coordinating with the neighbor helps, since sometimes the flashing has to tuck under their material. In rowhouse blocks with siding on the fronts, color and style may be set by neighborhood character or, in landmark districts, by LPC review."),
    ],
    faqs: [
      Q("How do you handle the old asbestos shingles?", "If the shingles test positive and have to be removed, a licensed abatement contractor handles removal under the applicable rules. We do the siding work after."),
      Q("Can siding be installed in winter?", "Yes, with care. Vinyl becomes more brittle in cold weather and needs careful handling. Some sealants and paints have temperature limits."),
      Q("Will new siding make my house warmer?", "Siding itself adds little insulation, but adding a water-resistive barrier and sealing gaps can reduce drafts. Some owners add rigid insulation under the siding, which changes trim details at windows."),
    ],
  },

  [`${HR}/iron-railings`]: {
    blocks: [
      P("Stoop railings on brownstone blocks",
        "On a brownstone stoop, the railing is usually set into the stone treads or the stone wing walls on either side. Over the years, water gets into the hole where the post enters the stone, the iron rusts, rust expands, and the stone cracks around the post. Pulling the post, cleaning the hole, treating the post end and resetting it in a suitable material is the usual repair.",
        "Old railings were often set in lead or sulfur. Some of that material needs careful handling, and we do not grind or torch near it without knowing what it is."),
      L("What happens in a typical railing repair", [
        ["Inspection", "We test every post for movement and look at welds, rails and pickets."],
        ["Removal", "Damaged sections are cut out or the whole railing is removed to the shop."],
        ["Shop work", "New posts, rails or pickets are welded in to match."],
        ["Finishing", "Iron is cleaned of rust and old paint, primed and painted."],
        ["Reinstallation", "Posts are reset in stone or concrete with a proper anchor."],
      ]),
      P("Railings at the property line and the sidewalk",
        "Areaway railings, the ones that guard the space in front of a basement entrance, often run along the sidewalk. When they rust out or get hit, they can be a hazard. Repairs here sometimes tie into sidewalk work if the curb or concrete at the base needs replacing. In landmark districts, replacing a historic areaway railing with a new design usually requires LPC review; repairing in kind may be simpler to approve."),
    ],
    faqs: [
      Q("Can railings be repaired in place?", "Some can, especially minor welding and painting. Larger repairs are better done in the shop, where welds can be done properly and the iron cleaned fully."),
      Q("How often should iron railings be painted?", "It varies with exposure and how well the last job was done. Inspect them every year and touch up chips before rust spreads."),
      Q("Is a railing required on my stoop?", "Building and safety codes generally require guards and handrails at stairs, depending on the number of risers and height. Rules for older buildings can differ. Your architect or the DOB can confirm what applies."),
    ],
  },

  [`${HR}/apartment-renovation`]: {
    blocks: [
      P("What an apartment renovation looks like week by week",
        "The first week in an apartment is usually protection and demolition: floors covered, doors sealed, debris down in the freight elevator during allowed hours. Then comes rough work, plumbing and electrical inside open walls, and any framing changes. Inspections, if the work was filed, happen before walls close. After that, drywall or plaster, then tile and cabinets, then paint and finish carpentry, then fixtures.",
        "Delays usually come from three places: board or landlord approvals, materials that arrive late or damaged, and surprises inside walls. We plan the order of trades so one trade's delay does not stop everyone, but some steps simply cannot happen out of sequence."),
      L("What co-op and condo buildings usually require before you start", [
        ["Insurance certificates", "Contractors provide certificates naming the building and managing agent as additional insured, in the amounts the building sets."],
        ["Plans and scope", "Drawings and a description of the work, often reviewed by the building's architect or engineer."],
        ["Deposits", "A refundable security deposit against damage to common areas."],
        ["Contractor information", "Licenses, references and proof that the contractor is properly registered."],
        ["Schedule", "Work hours, freight elevator bookings and a timeline."],
      ]),
      P("Rental apartments and landlord work",
        "For rental apartments, the landlord owns the space, and most leases require written approval for any alterations. Rent-stabilized apartments have their own rules about improvements and what the landlord can charge for them. We work with owners renovating between tenants and with tenants who have the landlord's written permission. Either way, the building's rules on hours, insurance and elevator use still apply."),
    ],
    faqs: [
      Q("Will my neighbors be told about the renovation?", "In many co-ops and condos, management notifies neighbors before work starts. We also introduce ourselves to the immediate neighbors on large jobs."),
      Q("Can I order my own materials?", "Yes. We need product information early to plan layouts and confirm lead times. We check items when delivered so damage is caught before install day."),
      Q("What happens if work runs past the end date in the alteration agreement?", "Some buildings charge fees or require extensions. We track the deadline and raise any risk early so you can request more time."),
    ],
  },

  [`${HR}/co-op-condo-renovation`]: {
    blocks: [
      P("The board package from the contractor's side",
        "The alteration agreement is signed by the shareholder or unit owner, but much of what goes in the package comes from the contractor: insurance certificates, license numbers, workers' compensation and disability coverage, a schedule, and often a list of subcontractors. Buildings usually have a specific certificate format, with exact wording for additional insured entities. A certificate that leaves out the managing agent or misspells the building name gets bounced, and that alone can cost a week.",
        "We send the managing agent what they ask for in the form they ask for it, and we keep copies so renewals mid-job do not lapse."),
      L("Questions the building's architect often asks", [
        ["Wet over dry", "Is a bathroom or kitchen moving over a neighbor's living space? Many buildings do not allow it."],
        ["Plumbing changes", "Are new lines tying into building risers, and who shuts the risers?"],
        ["Electrical load", "Does new equipment need more power than the apartment's service provides?"],
        ["Sound", "What underlayment goes under hard floors?"],
        ["Structure", "Are any walls being removed, and are any of them structural or contain building systems?"],
      ]),
      P("Living with the building rules",
        "Every building has its own rules. Some allow work only from nine to five; others start earlier. Many limit how long a renovation may last. Most require the freight elevator, padding, and hallway protection. Some ban certain tools, such as jackhammers, in certain hours. We follow the rules and keep a copy of the alteration agreement on site so the crew can check.",
        "Being a good neighbor is also practical. A building that likes how a contractor works tends to approve that contractor's next job faster."),
    ],
    faqs: [
      Q("What insurance does a contractor need for a co-op job?", "The building sets the requirements. Typically, general liability with the building and managing agent named as additional insured, plus workers' compensation and disability coverage. We review the building's requirements before bidding."),
      Q("Can I hire my own architect?", "Yes, and for most alterations that need a DOB filing, an architect or engineer is required. The building's architect reviews the plans separately."),
      Q("Does the building need to approve finishes?", "Usually not for finishes like paint and cabinets, but changes to windows, plumbing or structure need approval. Some buildings also review flooring for sound."),
    ],
  },

  [`${HR}/gut-renovation`]: {
    blocks: [
      P("Opening the walls tells you the real job",
        "No matter how careful the pre-construction survey, a gut renovation tends to reveal things. Old wiring spliced without boxes. Cast-iron waste pipes with cracks. Galvanized water lines nearly closed by corrosion. Joists notched by past plumbers. Patches of old fire or water damage. We set aside time in the schedule after demolition to walk the space with the architect and, if needed, the engineer to decide what to replace and what to keep.",
        "A contingency in the budget is not padding. On older buildings, it is usually used."),
      L("Systems that typically get replaced in a gut", [
        ["Electrical", "New wiring, panel, outlets and lighting, usually to current code and the building's capacity."],
        ["Plumbing", "New supply and waste lines within the unit, tied to building risers or the house main."],
        ["Heating and cooling", "Radiators reworked or replaced, and new cooling systems added."],
        ["Insulation", "Exterior walls insulated where possible, which changes window and trim details."],
        ["Windows", "Often replaced at the same time to avoid damaging new finishes later."],
      ]),
      P("Order of work in a gut",
        "Demolition, then structural repairs, then rough framing, then rough mechanical work, then inspections, then insulation, then drywall or plaster, then finishes. Skipping ahead causes damage and rework. Inspections are scheduled before walls close; finding out after the fact means opening walls again.",
        "Material lead times matter too. Windows, cabinets, custom millwork and some tile can take weeks or months, so they are ordered early, often during demolition."),
      P("Before the gut: a survey",
        "Before demolition, we recommend testing for asbestos and lead, documenting existing conditions, and, in a house, checking the roof and foundation. A gut renovation is the cheapest time to fix the structure, because the walls are open anyway."),
    ],
    faqs: [
      Q("How much of the budget should be set aside for surprises?", "It depends on the building's age and condition. Owners of older buildings often set aside a meaningful contingency. We discuss it during planning."),
      Q("Can a gut renovation be phased?", "Partly. In houses, some owners gut one floor at a time. In apartments, phasing is harder because building rules limit the overall timeline."),
      Q("Do I need a new electrical service?", "Often, yes, if you're adding air conditioning, electric cooking or other heavy loads. The electrician and building will advise whether the existing service is enough."),
    ],
  },

  [`${HR}/brownstone-renovation`]: {
    blocks: [
      P("How brownstone floors connect",
        "A typical brownstone has a garden level, a parlor floor, and two or three floors above, linked by a central stair. The stair is usually original and part of what makes the house feel the way it does. Renovations that change the stair need engineering and often LPC review if it is visible from the street. Most owners keep it and restore it.",
        "The floors are framed with joists spanning between the party walls, which are masonry and carry the load. That means interior walls are often non-bearing, which gives flexibility for layout. But chimney breasts, the stair and some partitions may carry load, so an engineer should confirm."),
      L("Original details worth looking at before demolition", [
        ["Plaster moldings", "Crown and ceiling medallions can be repaired or recast."],
        ["Pocket doors", "Many parlor floors have original pocket doors, often stuck in the wall."],
        ["Mantels", "Marble and wood mantels can be restored even if the fireplace is not used."],
        ["Shutters", "Interior folding shutters were common and can be reused."],
        ["Floors", "Original wood floors, sometimes with inlaid borders, can often be refinished."],
      ]),
      P("Brownstone exteriors",
        "The front is usually brownstone, a soft sandstone that weathers and flakes. Repairs are made with patching material tinted to match or with new stone. The rear is often brick. In historic districts, exterior work generally needs LPC approval. Stoop, cornice and window work are frequent exterior items, and they are best coordinated with interior work so scaffolding and approvals are shared."),
    ],
    faqs: [
      Q("Can I remove the stoop?", "In historic districts, removing a stoop typically needs LPC approval and is often not allowed. Outside districts, it may need DOB approval. Most owners keep and repair the stoop."),
      Q("Do I need to restore the cornice?", "If it's damaged, repairing it keeps water out and keeps pieces from falling. A loose cornice is a safety risk."),
      Q("Can the garden level be made into a rental?", "Possibly, depending on zoning, the certificate of occupancy and building code requirements. An architect can review the options."),
    ],
  },

  "/services/exterior-renovation": {
    blocks: [
      P("Thinking about the building envelope as one system",
        "Roof, walls, windows and foundation all keep water out, and a failure in one often shows up somewhere else. A leaking parapet stains the ceiling under it; a missing window flashing rots the wall below. When we look at an exterior, we follow water from the top down: roof, parapets and copings, cornice, walls and joints, windows, then the base of the building and the ground around it.",
        "Owners often call about a single symptom. Finding the source may mean looking at more than one element."),
      L("Questions to settle before a large exterior job", [
        ["Access", "Scaffolding, a pipe scaffold, a sidewalk shed, a lift or rope access."],
        ["Permits", "Sidewalk sheds, scaffolds and some exterior work require DOB permits."],
        ["Landmarks", "Historic districts or individual landmarks need LPC review."],
        ["Neighbors", "Access to adjoining roofs or yards may require permission."],
        ["Phasing", "Which work needs to happen now and what can wait."],
      ]),
      P("Seasons and exterior work",
        "Masonry, sealants and paint all have temperature limits. Mortar should not freeze before it cures, and many sealants need dry, mild conditions. We schedule work accordingly and protect it in cold weather when it has to continue. Roofing in winter is possible with the right materials but needs dry days."),
    ],
    faqs: [
      Q("Can you inspect my building's exterior before I commit?", "Yes. We walk the exterior, the roof and accessible areas and tell you what we see. Larger buildings may need a formal inspection by an engineer or architect."),
      Q("Should I do the roof before the walls?", "Generally, yes, if both need work: water comes from above. But priorities depend on what is actually failing."),
      Q("Do exterior jobs need a sidewalk shed?", "Not always. Sheds are typically required when work over a sidewalk creates a falling-object risk or when the building has unsafe facade conditions."),
    ],
  },

  "/services/commercial": {
    blocks: [
      P("Paperwork that comes before a commercial job",
        "Commercial clients usually ask for more paperwork than residential ones. Insurance certificates are standard, with specific limits and additional insureds. Some clients ask for safety plans, site-specific safety training records, or proof of licensing. Bids often have to follow a set format, include alternates, and break out prices by item.",
        "We prepare bid documents in the format requested. When the scope is unclear, we ask questions in writing so every bidder gets the same answer."),
      L("Typical commercial scopes", [
        ["Facade repairs", "Repairs found in Local Law 11 (FISP) inspections."],
        ["Roofs", "Repairs and replacements on flat roofs."],
        ["Common areas", "Lobbies, hallways and stairwells."],
        ["Tenant spaces", "Office and retail interiors."],
        ["Violations", "Work to correct DOB or other agency violations."],
      ]),
      P("Coordination on an occupied commercial property",
        "Most commercial work happens while tenants or residents stay. We schedule noisy work, protect paths through the building, and post notices. In mixed-use buildings, residential and commercial tenants have different needs, and we plan around both."),
    ],
    faqs: [
      Q("Do you work under a construction manager?", "Yes. We can work as a subcontractor to a construction manager or general contractor on larger projects."),
      Q("Do you handle after-hours work?", "When the building and the work allow. After-hours work may require special arrangements and permits."),
      Q("Can you work under a property manager's procedures?", "Yes. We follow the building's procedures for access, insurance, notices and invoicing."),
    ],
  },

  "/services/commercial/building-maintenance": {
    blocks: [
      P("What a maintenance contractor actually does",
        "Building maintenance is mostly prevention. Clean drains, sound flashing and solid mortar joints keep larger problems away. We look for small things: a loose coping stone, a split roof seam, a blocked drain, a cracked sidewalk flag. Fixing them while they are small is cheaper than waiting for the leak or the violation."),
      L("Typical maintenance items", [
        ["Roof drains", "Cleaned and checked."],
        ["Flashing", "Checked at parapets, bulkheads and penetrations."],
        ["Sealant joints", "Inspected around windows and at expansion joints."],
        ["Facade", "Looked at for cracks, loose material and stains."],
        ["Sidewalks", "Checked for trip hazards."],
      ]),
      P("Working with the super and the managing agent",
        "The super knows the building. We meet the super on the first visit and agree on access, keys and how to report problems. Reports go to the managing agent with photos and a short description, and we can mark items as urgent, soon, or monitor."),
    ],
    faqs: [
      Q("Can you do emergency repairs between visits?", "We respond to calls from buildings we maintain as quickly as we can. Timing depends on the problem and our schedule."),
      Q("Do you keep records of past work?", "Yes. We keep photos and notes so the next visit can compare."),
      Q("Can maintenance prevent violations?", "It can reduce the risk by catching issues early, but it does not replace required inspections such as FISP."),
    ],
  },

  "/services/commercial/storefront-renovation": {
    blocks: [
      P("Storefront work while the street keeps moving",
        "Storefronts face the sidewalk, which means pedestrians, deliveries and sometimes a bus stop. Work often needs a sidewalk shed or barricades and may need DOT permits for using the sidewalk. We plan deliveries for off-hours where allowed and keep the entrance open when the store stays open."),
      L("Typical storefront items", [
        ["Glazing", "Glass and frames."],
        ["Entry doors", "Doors, hardware and closers."],
        ["Security gates", "Roll-down gates and housings."],
        ["Signs", "Signs and lighting."],
        ["Facade", "Panels and cladding around the storefront."],
      ]),
      P("Working with landlords",
        "Most leases give the landlord control over storefront changes. Approvals may require drawings, product samples and insurance. We prepare what is needed so the landlord can approve quickly."),
    ],
    faqs: [
      Q("Can the storefront be replaced in one day?", "Small parts, like a door, sometimes. A full storefront usually takes longer."),
      Q("Do you remove old signs?", "Yes, and we patch the facade behind them."),
      Q("Can you add a ramp?", "Sometimes. Space on the sidewalk is limited, and work on public property needs approval."),
    ],
  },

  "/services/commercial/office-renovation": {
    blocks: [
      P("Office renovations in occupied buildings",
        "Office work often happens on one floor while tenants work above and below. Noise, odors and elevator use are the main concerns. Many buildings require loud work after hours and restrict elevator use for deliveries."),
      L("Typical office items", [
        ["Partitions", "New walls and doors."],
        ["Ceilings", "Ceiling grids and tiles."],
        ["Lighting", "Lights and switches."],
        ["Finishes", "Paint, flooring and millwork."],
        ["Kitchens", "Pantries and break rooms."],
      ]),
      P("Close-out",
        "At the end of a job, buildings want sign-offs, as-built drawings and warranties. We collect these during the job so close-out is quick."),
    ],
    faqs: [
      Q("Can you work at night?", "When the building allows and the work requires it."),
      Q("Do you coordinate with IT vendors?", "Yes, we schedule around cabling and equipment installs."),
      Q("Can you reuse furniture?", "Yes, we can work around existing furniture or coordinate moving it."),
    ],
  },

  "/services/emergency-service/fire-damage-restoration": {
    blocks: [
      P("After the fire: securing the building",
        "Once the fire department releases the building, the first job is to make it safe and weather-tight. That can mean boarding windows, tarping the roof, shoring damaged structure and shutting off utilities. Water from firefighting can be as damaging as the fire, so drying starts early."),
      L("Typical fire repair items", [
        ["Structure", "Charred joists and beams."],
        ["Roof", "Burned or vented roof sections."],
        ["Walls", "Smoke-damaged plaster and drywall."],
        ["Systems", "Wiring and plumbing."],
        ["Finishes", "Floors, doors and trim."],
      ]),
      P("Documenting for the claim",
        "We photograph damage before removing it and keep records for the adjuster. Removing damaged material before the adjuster has seen it can complicate a claim, so we coordinate timing."),
    ],
    faqs: [
      Q("Can smoke smell be removed?", "Often, through cleaning and sealing. Some materials need to be replaced."),
      Q("Do you board up after fires?", "Yes, as part of securing the property."),
      Q("Will the building need inspections after a fire?", "Often, yes, depending on the extent of damage and any permits needed for repairs."),
    ],
  },

  "/services/emergency-service/water-damage-restoration": {
    blocks: [
      P("Finding the source",
        "Water travels. A stain on a ceiling may come from a pipe two rooms away or a roof leak several floors up. We trace the source before repairing finishes, because fixing a ceiling without stopping the leak just means fixing it again."),
      L("Typical water damage items", [
        ["Ceilings", "Plaster and drywall."],
        ["Walls", "Wet insulation and drywall."],
        ["Floors", "Wood floors and subfloors."],
        ["Cabinets", "Kitchen and bath cabinets."],
        ["Electrical", "Wet wiring and devices."],
      ]),
      P("Drying",
        "Materials have to dry before they are closed up. We use moisture meters to check, and fans and dehumidifiers to speed drying. Closing up wet material can lead to mold."),
    ],
    faqs: [
      Q("Can wood floors be saved after a leak?", "Sometimes, if dried quickly. Cupped boards may flatten as they dry."),
      Q("Do you fix the leak too?", "We fix building leaks within our trades and coordinate plumbers for pipe repairs."),
      Q("Should I file an insurance claim?", "That depends on your policy and the damage. We provide documentation for your claim."),
    ],
  },
};


// Second round of sections, merged into BASE at the bottom of this file.
const MORE: Record<string, Add> = {
  [`${HR}/tile-installation`]: {
    blocks: [
      P("Grout color and cleaning after the set",
        "Grout color changes the whole look. A white grout with white tile reads as one surface; a charcoal joint draws every line on the wall. Cement grout gets sealed after it cures, and that sealer wears and needs renewing now and then. Haze left on the tile face comes off with a damp sponge the same day, or with a mild haze remover later. Acid cleaners and marble do not mix, so natural stone gets a stone-safe product only."),
    ],
    faqs: [],
  },
  [`${HR}/carpentry`]: {
    blocks: [
      P("Hardware is part of the carpentry",
        "Old doors often have mortise locks set deep into the stile, and a modern tubular latch will not drop into that pocket. We rebuild the old mortise lock, fit a new mortise set, or fill the cavity with a glued block and bore for a new latch. Heavy solid doors get at least one longer hinge screw that bites the stud behind the jamb, which stops the slow sag that makes a door rub at the top corner."),
    ],
    faqs: [],
  },
  [`${HR}/demolition`]: {
    blocks: [],
    faqs: [
      Q("Do you take down walls before the architect has finished drawings?", "Only walls already shown as non-bearing and approved for removal. If a wall's role is uncertain, it stays until the engineer has looked. A small inspection hole cut first is a cheap way to answer the question."),
      Q("What do you leave behind when demolition ends?", "A broom-clean shell with services capped and labeled, protection still in place, and photos of what we found inside the walls. Those photos help the architect and the trades who come next."),
    ],
  },
  [`${HR}/home-additions`]: {
    blocks: [
      P("Utility work that hides inside an addition budget",
        "A rear extension often lands right on top of the house sewer, a yard drain or the gas service. Rerouting a sewer line around a new footing is plumbing work that may need its own filing, and nobody knows its exact path until the yard is dug. Electrical demand climbs too. A new kitchen or a heat pump can push an old 60- or 100-amp service past its limit, and a service upgrade runs on the utility's calendar, not ours.",
        "We ask the architect to show these items on the drawings early so the price carries them instead of surfacing later as change orders."),
    ],
    faqs: [
      Q("Will the addition need its own heating?", "Often. Stretching an old steam system into a new room rarely works well, so many owners add a ductless heat pump or a separate hot-water zone. The mechanical engineer or HVAC contractor sizes it."),
    ],
  },
  [`${HR}/structural-repairs`]: {
    blocks: [
      P("Living in the house while the structure gets fixed",
        "Most homeowners stay put during joist or lintel work. We fence off the work zone, keep a clear path to the exits and hang plastic to keep dust in one area. Shoring posts sometimes stand in a hallway or kitchen for a few weeks. Annoying, but safe. You get told each morning which rooms are off limits, and the shores stay until the engineer agrees the new members are carrying the load."),
    ],
    faqs: [
      Q("Can structural work be done in stages to spread out the cost?", "Sometimes. An engineer can rank repairs by urgency so the most serious come first. Phasing can mean opening finished areas twice, which has a cost of its own."),
    ],
  },
  [`${HR}/windows`]: {
    blocks: [
      P("Glass choices for street noise and sun",
        "Double glazing helps with heat loss, but an avenue full of buses usually needs more. Laminated glass, and panes of unequal thickness in the same unit, cut more sound than two identical panes. Low-e coatings keep summer heat out of south and west rooms. Each upgrade adds weight and cost, so we often put the heavier glass only on the loud or sunny side of the apartment."),
      P("Old weight pockets and drafts",
        "Double-hung windows from the first half of the last century usually ran on sash weights hanging in hollow pockets inside the jamb. Put an insert into that frame and the empty pockets stay behind as cold, leaky voids. We open them, pull the weights and pack the space with insulation before the new unit goes in. Small step. You notice it next to the radiator in January."),
    ],
    faqs: [],
  },
  [`${HR}/siding`]: {
    blocks: [
      P("Gutters, leaders and the bottom course",
        "Siding fails from the bottom far more often than the top. Gutters that overflow, leaders that dump against the foundation, and garden soil heaped against the wall keep the lowest boards wet for months. When we reside, we look at the gutters too, and often reset or extend leaders so water lands away from the house. A starter strip and a clean drip edge at the base let the wall shed water instead of wicking it upward."),
      L("A siding job, roughly in order", [
        ["Setup", "Ladders or scaffold go up, plantings and the neighbor's side get covered, and stripping starts on the first wall."],
        ["Strip and look", "Old layers come off one wall at a time, so the house is never fully open overnight."],
        ["Repair", "Rotted sheathing and trim are replaced and the weather barrier is lapped shingle-style."],
        ["Trim and flashing", "Window heads, corners and penetrations get flashed and trimmed."],
        ["Siding", "Courses go up from the bottom, checked for level on every wall."],
        ["Cleanup", "A magnetic sweep for nails, debris hauled, gutters rehung."],
      ]),
      P("Color and fading",
        "Darker vinyl absorbs more heat and can distort on a south wall unless the product is rated for dark colors. Fiber cement comes factory-finished or primed for paint; factory finishes tend to outlast site paint. Either way, look at a real sample held against the house in daylight. A two-inch chip under showroom lights tells you very little about a whole wall."),
    ],
    faqs: [
      Q("Can you side just one wall?", "Yes, when one wall has failed and the rest is sound. Matching older siding is hard because it fades, so some owners redo a full elevation to get a clean break at a corner."),
    ],
  },
  [`${HR}/iron-railings`]: {
    blocks: [
      P("Painting that lasts on exterior iron",
        "Paint is only as good as the surface under it. Loose rust and flaking layers come off with wire wheels on site or by blasting in the shop. Old railings often carry lead paint, so removal is done with methods that contain the dust and chips. Primer goes on the same day the metal is cleaned, before fresh rust can start, followed by finish coats made for exterior metal. Black is the usual color on brownstone blocks, and in historic districts precedent may already settle the question.",
        "Touch-ups matter more than a full repaint every year. A chip at the foot of a post, left open through one winter, is where most failures begin."),
      L("Signs a railing needs attention now", [
        ["Movement", "A post that rocks when you lean on it."],
        ["Cracked stone", "Hairline cracks fanning out from a post hole."],
        ["Rust stains", "Orange streaks running down the stoop or the wall below."],
        ["Missing pieces", "Gaps where pickets or scrolls fell off, sometimes wide enough for a small child."],
        ["Swelling", "Rust bulging at joints or where posts enter stone."],
      ]),
      P("New railings where none existed",
        "Owners sometimes want a handrail on a stoop or stair that never had one, often for a parent who is getting older. A plain steel handrail can be made to sit beside the existing stone or iron. Anchors go into sound stone or new concrete, never into a cracked edge. On a landmarked building where the rail will show from the street, we check with LPC on what is acceptable before anything is fabricated."),
    ],
    faqs: [
      Q("Do you make railings from scratch?", "We fabricate simple steel railings and work with ornamental shops for cast pieces and complex patterns. Lead time depends on the design and the shop's schedule."),
    ],
  },
  [`${HR}/apartment-renovation`]: {
    blocks: [
      P("Kitchens and baths in a prewar layout",
        "Where risers and waste stacks run decides how far a kitchen or bathroom can move. A sink can usually slide a few feet along a wall. A toilet moved well away from the stack needs enough pitch on its waste line, and that can mean raising the floor. Plenty of co-ops refuse to let a kitchen or bath sit over a neighbor's bedroom. We check those limits with the architect before anyone falls in love with a layout.",
        "Ventilation is the quieter constraint. Kitchens in older buildings often have no duct to the outside, so a recirculating hood is the only practical choice unless the building permits a new penetration. Bathroom exhaust usually ties into an existing shaft that may need cleaning or a stronger fan."),
      L("Choices that set the budget", [
        ["Layout", "Leaving plumbing where it is saves more than any finish decision."],
        ["Walls", "Patching old plaster versus stripping to studs and hanging drywall."],
        ["Electrical", "New circuits for appliances and air conditioners."],
        ["Finishes", "Cabinets, counters, tile and fixtures cover an enormous price range."],
        ["Windows", "Swapping them during the job avoids nicking new finishes later."],
      ]),
      P("Keeping the apartment livable",
        "Some owners stay through smaller jobs. A working toilet and somewhere to cook are the minimum, so we order the work to keep one of each going as long as we can. During a kitchen job, a utility sink and a microwave set up in another room help a lot. Zipper doors in plastic dust walls separate the work area, and the crew sweeps and vacuums before leaving every day."),
      P("Sign-off and the building's close-out",
        "When the work is done, the building wants proof: DOB sign-offs if the job was filed, plumbing and electrical paperwork, and sometimes a walkthrough by its own architect. The security deposit comes back after that. We collect the documents as we go so the close-out does not stretch on for months."),
    ],
    faqs: [
      Q("Can I renovate one room now and the rest later?", "Yes. Phased work is common, but each phase goes back through the building's approval process, and later work may disturb rooms already finished. Planning wiring and plumbing for the whole apartment at the start helps."),
    ],
  },
  [`${HR}/co-op-condo-renovation`]: {
    blocks: [
      P("A rough timeline from application to close-out",
        "Board review times swing widely. Paint and new floors might clear in days; a full renovation that moves plumbing can take weeks or more, especially when the building's architect sends comments back. Where a DOB filing is needed, it runs alongside once drawings are close to final. Work starts only with both the board approval and any required permit in hand.",
        "At the end, the building inspects, collects sign-offs and releases the deposit. Missing paperwork is the usual reason deposits sit with a managing agent for months."),
      L("What we bring to the first building meeting", [
        ["Certificates", "Insurance in the building's format, with the right additional insureds named exactly."],
        ["Licenses", "Our home improvement contractor license and any trade licenses involved."],
        ["Schedule", "A realistic duration with milestones the super can plan around."],
        ["Protection plan", "How hallways, the elevator cab and the apartment door get covered."],
        ["Contacts", "A site supervisor's cell number for the super and management."],
      ]),
      P("Condo differences in practice",
        "Condo boards generally have fewer approval powers than co-op boards, since the owner holds real property, but the declaration and bylaws still give them a say over common elements, structure, plumbing and sometimes windows. Many condos keep alteration rules nearly as detailed as any co-op's. We read the building's own documents rather than assume."),
      P("Sound complaints and how to avoid them",
        "Hard floors and relocated kitchens cause most post-renovation complaints. The building may set a minimum underlayment or ask for a sound test. Isolating the floor from the slab, hanging new ceilings on resilient channels, and sealing gaps around pipes all help. Footsteps bother neighbors more than anything else, so the floor assembly deserves the most care."),
    ],
    faqs: [
      Q("Can work start while the DOB permit is pending?", "Not work the permit covers. Some buildings allow preparation, like ordering materials or protecting the hallway, before the permit is issued. We check with management first."),
    ],
  },
  [`${HR}/gut-renovation`]: {
    blocks: [
      P("Leveling floors once the shell is open",
        "Old floors are rarely level. With walls and ceilings stripped, a gut is the best chance to fix sag and slope. Joists can be sistered, high ones planed, or a self-leveling compound poured over a new subfloor. The right answer depends on how much slope there is and how the floor meets doors and stairs. A floor can look flat and still hide a dip that shows the day a long countertop goes on top of it."),
      L("What to settle before demolition", [
        ["Layout", "Final room positions, especially kitchen and baths."],
        ["Systems", "Heating, cooling and electrical capacity."],
        ["Windows", "Replace now, or plan for later."],
        ["Salvage", "Doors, trim, mantels, hardware and floors worth keeping."],
        ["Budget", "Contingency, and what gets cut first if costs rise."],
      ]),
      P("Who is on the team",
        "A gut usually brings an architect for the drawings and DOB filing, an engineer for structural or mechanical work, the general contractor, and licensed plumbers and electricians. Bigger jobs add an expediter and an HVAC designer. You make the decisions; the architect and contractor keep things moving and report back. A weekly site meeting stops questions from piling up."),
      P("Living elsewhere during the work",
        "A gut almost always means moving out. No kitchen, no bathroom for long stretches, and dust every day. Most owners rent nearby or stay with family. Leave a cushion before the move-back date, because final inspections and punch-list items tend to run longer than anyone hopes."),
    ],
    faqs: [
      Q("Can I reuse my old radiators?", "Often. Cast-iron radiators can be removed, flushed, repainted and reinstalled. Pipes and valves may need replacing, and the heating contractor confirms the system suits the new layout."),
    ],
  },
  [`${HR}/brownstone-renovation`]: {
    blocks: [
      P("Mechanical systems in a narrow house",
        "Brownstones are long and narrow, with little room for ducts. Many owners go with ductless mini-splits or small high-velocity duct systems that tuck into closets and soffits. Original steam or hot-water heat may be kept and upgraded. Plumbing stacks usually run near the rear or center, and bathrooms tend to stack over one another to keep runs short. The electric service often needs an upgrade for modern loads.",
        "Plan these before walls close. Ducts and pipes need space, and finding it after new plaster is up means cutting into finished work."),
      L("Steps in a typical brownstone renovation", [
        ["Survey", "Record existing conditions; test for lead and asbestos."],
        ["Design", "Architect draws the job and handles LPC and DOB filings."],
        ["Demolition", "Selective removal, protecting the details you are keeping."],
        ["Structure", "Joist, wall and foundation repairs."],
        ["Systems", "Plumbing, heat, electrical and cooling."],
        ["Finishes", "Plaster, millwork, floors, paint."],
      ]),
      P("The garden level",
        "Garden floors often come with low ceilings, damp walls and tired plumbing. Waterproofing the front and rear walls, improving drainage and, in some houses, lowering the floor can turn it into real living space. Lowering a floor is structural work that may need underpinning, engineering and permits."),
      P("Working beside the neighbors",
        "Party walls are shared. Repairs touching the wall, or roof work near the property line, may need the neighbor's permission and sometimes a formal access agreement. A heads-up on the schedule and some plywood over their skylight go a long way."),
    ],
    faqs: [
      Q("Can a brownstone be insulated?", "Yes, with care. Masonry walls need to dry out, so insulation and vapor control are chosen to avoid trapping moisture. An architect or energy consultant can advise on the assembly."),
    ],
  },
  "/services/exterior-renovation": {
    blocks: [
      P("Walls, joints and the materials under them",
        "Brick, brownstone, stucco, siding and metal panels each fail in their own way. Brick depends on sound mortar joints. Stone spalls and needs patching or dutchman repairs. Stucco cracks and loses its bond to the wall. Siding leaks at openings. Sealant joints at windows and between dissimilar materials dry out and split after some years. One building can have four of these going on at once."),
      L("Order of trades on an exterior", [
        ["Roof", "Water stops at the top first."],
        ["Parapets and copings", "Then the top of the walls."],
        ["Masonry", "Pointing, patching, stone repair."],
        ["Windows", "Repair or replacement, with flashing."],
        ["Sealants", "Joints at windows and between materials."],
        ["Coatings", "Last, once the surface is sound."],
      ]),
      P("Front, rear and side elevations",
        "The street front gets the attention. Rear walls are often in worse shape precisely because nobody looks at them. Side walls on corner lots and detached houses take the full force of wind-driven rain. A complete exterior job covers all of them, even when the work is split across seasons."),
      P("Scaffolding and access",
        "On taller buildings, access can be a large slice of the cost. Pipe scaffold, suspended scaffold, sidewalk sheds and boom lifts each fit different jobs, depending on height, scope and the street. Running several trades under one scaffold beats paying to put it up twice."),
      P("Keeping the building usable",
        "People still need to get in and out. Entrances stay open under overhead protection, noisy work happens in daytime hours, and notices go up before work moves onto each elevation."),
    ],
    faqs: [
      Q("Can windows be replaced as part of an exterior job?", "Yes, and doing it while the scaffold is already up usually costs less than a separate project later."),
      Q("Does exterior work need a licensed contractor?", "Most of it requires the right licensing and insurance, and some work also needs filings by an architect or engineer."),
    ],
  },
  "/services/commercial": {
    blocks: [
      P("Budgets, bids and capital planning",
        "Boards and owners often plan capital work years out. A facade inspection report, a roof survey or an engineer's condition assessment becomes the basis for a budget. We can price line items from those reports so the board sees a realistic range and can plan reserves or an assessment. Numbers stay estimates until the scope is final and someone has looked at the conditions up close."),
      L("What we ask for when bidding commercial work", [
        ["Drawings or specs", "From the architect or engineer, if they exist."],
        ["Reports", "FISP, roof or condition reports."],
        ["Access", "Whether we can stage on the sidewalk, roof or yard."],
        ["Deadlines", "Dates tied to inspections, violations or leases."],
        ["Insurance", "The building's certificate requirements."],
      ]),
      P("Mixed-use buildings",
        "Lots of city buildings have shops on the ground floor and apartments above. Facade repairs over a storefront need overhead protection for customers; roof work affects the top-floor tenants. We plan around both groups."),
      P("Reports and communication",
        "Managers and boards want to know what happened this week. We send short updates with photos and flag anything unexpected. When hidden conditions turn up, we lay out the options and price them before going further."),
      P("Closing out a commercial job",
        "Close-out covers sign-offs, manufacturer warranties where they apply, and final photos. On facade jobs, the engineer of record usually inspects the finished work and handles any required reports."),
    ],
    faqs: [
      Q("Do you provide written proposals?", "Yes, with scope, exclusions and payment terms spelled out."),
      Q("Can you work with our engineer?", "Yes. We build to the engineer's specifications and coordinate their inspections."),
    ],
  },
  "/services/commercial/building-maintenance": {
    blocks: [
      P("Roofs and drains",
        "Flat roofs here collect leaves, grit and the odd tennis ball. A clogged drain lets water pond, and ponding water finds the weakest seam. Clearing drains and strainers is simple work, but it has to happen on a schedule, especially in fall. While up there, we look at seams, the flashing at bulkheads and penetrations, and the general state of the roof surface."),
      L("Seasonal checks", [
        ["Spring", "Roof after the freeze-thaw months, facade, sidewalks."],
        ["Summer", "Sealants and coatings while the weather allows."],
        ["Fall", "Drains, gutters and leaders before leaves and snow."],
        ["Winter", "Leaks, ice at entrances, heat-related problems."],
      ]),
      P("Facades between FISP cycles",
        "Local Law 11 inspections run on a set cycle, but walls do not wait for it. A loose brick or cracked stone spotted mid-cycle should be dealt with. Notes and photos kept along the way help the next inspector and can shrink the repair list."),
      P("Small repairs before they grow",
        "Typical maintenance jobs: repointing a small patch, resealing one window, fixing a roof seam, resetting a loose coping stone. Small work that heads off big work. We price these one at a time or under a maintenance agreement."),
      P("Sidewalks around the building",
        "City rules generally put sidewalk upkeep on the adjoining property owner. Lifted flags and cracks lead to violations or injuries. We check the sidewalk on routine visits and can repair it when needed."),
    ],
    faqs: [
      Q("Do you provide reports with photos?", "Yes. Each visit gets a short report with photos and recommended actions."),
      Q("Do you maintain small buildings?", "Yes, from four-story walk-ups to larger multifamily buildings."),
    ],
  },
  "/services/commercial/storefront-renovation": {
    blocks: [
      P("What a storefront is made of",
        "Older storefronts often have wood frames, cast-iron columns and transom windows. Newer ones run aluminum framing with tempered or laminated glass. Above it, there is usually a steel beam carrying the wall overhead. Changes that touch that beam need an engineer."),
      L("Steps in a storefront renovation", [
        ["Survey", "Measurements, existing conditions, approvals needed."],
        ["Design", "Drawings and product selections."],
        ["Approvals", "Landlord, DOB and LPC as required."],
        ["Fabrication", "Frames, glass and doors ordered."],
        ["Installation", "Old front out, new front in."],
        ["Finishing", "Sealants, signs, gates."],
      ]),
      P("Security gates",
        "Roll-down gates are everywhere in the city. Local rules have pushed new installs toward open-mesh gates that let light and views through. Replacing a gate can involve electrical work for a motor and changes to the hood above the storefront."),
      P("Accessibility",
        "An altered entrance generally has to meet accessibility requirements. That can mean leveling the threshold, widening the door or adding a ramp. Sidewalk space is tight, so the ramp often ends up inside the store."),
      P("Timing for retail",
        "A closed store loses money every day. We prepare as much as possible before the old front comes out and, where the rules allow, work nights or weekends to shorten the shutdown."),
    ],
    faqs: [
      Q("Can glass be replaced quickly after a break?", "Broken glass is boarded first, then replaced once new glass is cut. Lead time depends on size and type."),
      Q("Do you repair cast-iron storefronts?", "We repair and paint cast iron and bring in specialists for missing castings."),
    ],
  },
  "/services/commercial/office-renovation": {
    blocks: [
      P("The tenant manual",
        "Office buildings usually hand out a tenant manual covering work hours, insurance, contractor approval, loading dock use and elevators. Some require their own subcontractors for fire alarm, sprinkler or electrical work tied to building systems. We read the manual before pricing, not after."),
      L("Steps in an office renovation", [
        ["Planning", "Layout, scope, budget."],
        ["Design", "Architect prepares drawings and filings."],
        ["Approvals", "Landlord and DOB as required."],
        ["Construction", "Demolition, framing, systems, finishes."],
        ["Inspections", "DOB and building sign-offs."],
        ["Move-in", "Furniture, IT, final punch list."],
      ]),
      P("Building-wide systems",
        "Fire alarm, sprinkler and HVAC in office towers are usually building-wide. Changes inside your suite get coordinated with the building engineer. Relocating sprinkler heads, adding smoke detectors and rebalancing air are routine parts of office work."),
      P("Small office projects",
        "Not every job is a full build-out. Fresh paint, new carpet tile, a couple of new walls or an updated pantry come up all the time. Smaller jobs may skip DOB filings but still follow the building's rules."),
      P("Keeping staff working",
        "When staff stay, we phase the work to keep part of the floor usable, seal off work zones and push loud tasks to after hours. The office manager gets the schedule ahead of time."),
      P("Restoration at lease end",
        "Many leases require tenants to restore the space when they leave. We can strip out tenant improvements and return the suite to the condition the lease spells out."),
    ],
    faqs: [
      Q("Who approves the office drawings?", "Usually the landlord's architect or engineer reviews them, and DOB reviews any filing that needs a permit."),
      Q("Can you install new flooring over a weekend?", "For smaller areas, often yes, if the building allows weekend work."),
    ],
  },
  "/services/emergency-service/fire-damage-restoration": {
    blocks: [
      P("Smoke, soot and the rest of the building",
        "Smoke moves through ducts, shafts and the gaps around pipes. Apartments floors away from the fire can end up with soot on walls and inside closets. Soot needs the right cleaning method; a wet rag just smears it. Porous materials such as ceiling tile and insulation are usually replaced rather than cleaned."),
      L("Steps after a fire", [
        ["Secure", "Board up, tarp, shore."],
        ["Assess", "Engineer reviews the structure where needed."],
        ["Document", "Photos for the insurer."],
        ["Clean out", "Remove damaged material."],
        ["Rebuild", "Structure, systems, finishes."],
        ["Sign off", "Inspections done, permits closed."],
      ]),
      P("Structure after a fire",
        "Fire weakens wood and steel. Charred joists may need sistering or replacement, and steel that got very hot can lose strength. An engineer evaluates and specifies the fix."),
      P("Working with insurers and adjusters",
        "We prepare estimates in the detail adjusters expect, record hidden damage as walls open, and send updates. Some owners hire a public adjuster; we work with them as well."),
      P("Odors",
        "Smoke smell can hang on. Cleaning, sealing surfaces with an odor-blocking primer, and replacing the worst materials usually take care of it. Contents cleaning goes to specialty companies."),
    ],
    faqs: [
      Q("Can I go back in after a fire?", "Only once the fire department and, where needed, DOB say it is safe. Any vacate order has to be lifted first."),
      Q("Do you replace windows after a fire?", "Yes, as part of the rebuild."),
    ],
  },
  "/services/emergency-service/water-damage-restoration": {
    blocks: [
      P("Common sources in NYC buildings",
        "Frozen pipes in January, overflowing tubs, burst washing-machine hoses, roof leaks and backed-up drains are the usual suspects. In apartment buildings, one unit's leak often damages several below it. Pinning down the source matters both for the repair and for the insurance claim."),
      L("Steps after a leak", [
        ["Stop", "Shut the water or fix the leak."],
        ["Remove", "Standing water and soaked material."],
        ["Dry", "Fans and dehumidifiers."],
        ["Check", "Moisture readings before closing up."],
        ["Rebuild", "Walls, ceilings, floors."],
      ]),
      P("Mold",
        "Material that stays wet can start growing mold within days. Fast drying and pulling out wet porous material help prevent it. Larger mold problems in multifamily buildings may fall under city rules on assessment and remediation by licensed professionals."),
      P("Ceilings after a leak",
        "Wet plaster ceilings sag and can fall. If one is bulging, stay out from under it. We open it to let the water out and take down loose material, then repair once everything is dry."),
      P("Insurance",
        "Many policies cover sudden water damage but not slow, long-running leaks. We document the damage and its source for the claim."),
    ],
    faqs: [
      Q("How do you know when walls are dry?", "Moisture meters compare readings against dry areas of the same material. We close up only when readings are back to normal."),
      Q("Can water damage affect electrical wiring?", "Yes. Wet wiring and devices should be checked by an electrician before power is restored."),
    ],
  },
};

for (const [p, x] of Object.entries(MORE)) {
  const b = BASE[p];
  if (b) { b.blocks.push(...x.blocks); b.faqs.push(...x.faqs); }
}

export const addRenoCommercial: Record<string, Add> = BASE;

// Third round of sections for the pages still under 1,200 words.
const THIRD: Record<string, Add> = {
  [`${HR}/tile-installation`]: {
    blocks: [],
    faqs: [Q("Do you seal natural stone tile?", "Yes. Marble, limestone and slate get a penetrating sealer before grouting and again after, since grout can stain porous stone. The sealer slows staining; it does not make stone stain-proof.")],
  },
  [`${HR}/home-additions`]: {
    blocks: [],
    faqs: [Q("Is a rear yard extension easier than going up a floor?", "Not always. Going back uses yard area that zoning may protect, while going up puts more load on old walls. The architect's zoning analysis and the engineer's look at the foundation usually decide it.")],
  },
  [`${HR}/structural-repairs`]: {
    blocks: [],
    faqs: [Q("Should I buy a house with known structural problems?", "Plenty of people do, at the right price. Get an engineer's report before closing so you know the scope, and get repair pricing based on that report rather than a guess.")],
  },
  [`${HR}/windows`]: {
    blocks: [P("Rental buildings and window work",
      "Landlords replacing windows in occupied units have to schedule access with each tenant and give notice. Guards go back in where the building's rules and the city's window guard law call for them, and we leave each apartment with its guards in place on install day, not a week later. Older units may have lead paint on sills and trim, so disturbance is handled with lead-safe practices.")],
    faqs: [],
  },
  [`${HR}/siding`]: {
    blocks: [P("Wood shingles and clapboard on older houses",
      "Some owners strip vinyl and find the original cedar shingles or clapboard in surprisingly good shape. Restoring wood is possible: replace the rotted pieces, scrape and prime, then paint or stain. It takes more upkeep than vinyl, and painting every several years is part of the deal. On a house in a historic district, wood may be the only material LPC will accept for the front. Houses in coastal parts of Queens, Brooklyn and Staten Island deal with salt air and wind, which shortens the life of fasteners and some finishes, so stainless or hot-dipped nails are worth the extra cost there.")],
    faqs: [],
  },
  [`${HR}/iron-railings`]: {
    blocks: [P("Fire escapes are a separate matter",
      "People sometimes lump fire escapes in with railings because both are painted iron. They are not the same. Fire escapes are part of a building's means of egress, they are subject to inspection under the city's facade rules, and structural repairs on them typically involve an engineer. We can do railing work on a stoop in a week; fire escape repairs follow a different path with filings.")],
    faqs: [],
  },
  [`${HR}/apartment-renovation`]: {
    blocks: [P("Air conditioning in an older apartment",
      "Through-wall sleeves, window units and ductless splits are the usual choices. A new sleeve means cutting masonry and needs building approval, and sometimes a permit. Ductless systems need a spot for the outdoor unit, which many co-ops restrict to the roof or a specific wall, and a line set run back to the apartment. Electrical capacity often decides how many units the apartment can run at once.")],
    faqs: [],
  },
  [`${HR}/co-op-condo-renovation`]: {
    blocks: [],
    faqs: [Q("What happens if the building's architect rejects our plans?", "They usually send comments rather than a flat no. Your architect revises the drawings to address them and resubmits. A round or two of comments is common on bigger jobs, so we leave room for it in the schedule.")],
  },
  [`${HR}/gut-renovation`]: {
    blocks: [P("Gutting a house versus an apartment",
      "In a house, you control the roof, the facade, the boiler and the sewer line, so a gut can fix all of it at once. In an apartment, the building owns the risers, the structure and the windows' outside face, and its rules set the hours and the deadline. A house gut is bigger but more flexible; an apartment gut is smaller but squeezed by a board's timeline and the freight elevator schedule.",
      "Either way, the sequence matters more than speed. Rough-in inspections before insulation, insulation before board, and paint after the dust stops."),
    ],
    faqs: [Q("Is it cheaper to gut or to renovate room by room?", "Per square foot, a gut usually costs less than doing the same work in pieces, because demolition, protection and inspections happen once. Room-by-room spreads payments but repeats setup and can damage finished areas.")],
  },
  [`${HR}/brownstone-renovation`]: {
    blocks: [P("Roofs, skylights and the top floor",
      "Brownstone roofs are usually low-slope, hidden behind the cornice, with a bulkhead or hatch and sometimes an old laylight over the stair. A renovation is a good moment to replace a tired roof, reflash the skylight and check the parapets on the party walls. Water coming in at the top floor often traces back to the cornice or a skylight curb rather than the roof field itself. Adding insulation at the roof, above or below the deck, helps the top floor a lot in summer.")],
    faqs: [
      Q("How long does a full brownstone renovation take?", "It varies with scope, approvals and what turns up behind the walls. LPC and DOB review alone can take months before work starts. We set a schedule once drawings and approvals are clear."),
      Q("Should the facade be done at the same time as the interior?", "If both need work, sharing a single scaffold and approval process saves money. Some owners split them for budget reasons."),
    ],
  },
  "/services/exterior-renovation": {
    blocks: [P("Exterior work on different building types",
      "A frame house in Staten Island, a brick rowhouse in the Bronx and a six-story walk-up in Washington Heights need different things. Frame houses are mostly about siding, roofing, gutters and windows. Rowhouses center on pointing, parapets, cornices and stoops. Larger walk-ups bring in FISP cycles, sidewalk sheds and fire escapes. We price each based on what the building actually is."),
      P("Phasing a large exterior over several years",
        "Not every owner can fund a whole exterior in one season. A practical order: fix whatever lets water in, then whatever could fall, then whatever just looks worn. An engineer or architect can help rank items. Phasing costs more in total because access gets set up more than once, but it can keep a building safe and dry while money is raised.")],
    faqs: [Q("Will exterior work disturb tenants inside?", "Some. Drilling and grinding are loud, and windows may need to stay closed on work days. We post notices ahead of time and tell tenants which elevation we are on.")],
  },
  "/services/commercial": {
    blocks: [P("Violations and deadlines",
      "Commercial owners often call because a violation or an inspection report has started a clock. DOB violations, ECB/OATH hearings, HPD orders in residential buildings and FISP unsafe conditions all carry dates. We schedule the work against those dates and give the owner's expediter or attorney the documents they need to show the work was done. We cannot promise how an agency will rule, but we can make sure the physical work is complete and photographed."),
      P("Retail, office and residential under one roof",
        "Work in a building with shops, offices and apartments has three sets of rules. Retail tenants care about the entrance and signage. Office tenants care about noise during business hours. Residents care about noise early and late, and about the elevator. A good plan sets loud work for midday, keeps the storefront entrances open and books the elevator around the busy times."),
      L("Owners and managers we work for", [
        ["Co-op and condo boards", "Usually through the managing agent, with the board approving contracts."],
        ["Private landlords", "Owners of walk-ups and mixed-use buildings."],
        ["Commercial tenants", "Build-outs and repairs under their lease."],
        ["Institutions", "Churches and nonprofits with older buildings."],
      ])],
    faqs: [Q("Do you help with violation dismissal?", "We do the corrective work and provide photos, invoices and any certifications. Filing for dismissal is usually handled by the owner, an expediter or the design professional, depending on the violation.")],
  },
  "/services/commercial/building-maintenance": {
    blocks: [P("Why the super's notes matter",
      "The super sees things we would never catch on a quarterly visit: which drain backs up in a storm, which apartment always calls about a leak in March, where ice forms on the front steps. We ask for that history on day one. A leak that shows up only in wind-driven rain from the east is a different repair than one that shows up every time it rains."),
      L("Records worth keeping for every building", [
        ["Roof", "Age, type, warranty, and the dates of repairs."],
        ["Facade", "Past FISP reports and the repairs done after them."],
        ["Violations", "Open and closed, with the work that cleared them."],
        ["Contractors", "Who did what, and when."],
        ["Photos", "Dated, by location, so changes are obvious."],
      ]),
      P("Budgeting for maintenance",
        "A maintenance budget does not need to be large to be useful. Setting aside money each year for drains, sealants, small masonry repairs and roof patches is far cheaper than paying for water damage inside apartments. Boards that review maintenance reports each year tend to see fewer emergencies.")],
    faqs: [Q("Can maintenance visits be scheduled around tenants?", "Yes. Most of the work is on the roof or exterior. When we need access to an apartment, the managing agent or super arranges it with notice.")],
  },
  "/services/commercial/storefront-renovation": {
    blocks: [P("Signs and the facade above",
      "Old signs leave holes, rusted brackets and stains when they come down. Patching the facade before a new sign goes up keeps water from getting behind it. Illuminated signs need power, which means an electrician and a clean penetration through the wall. Many signs need a DOB permit filed by a licensed sign hanger, and landmarked buildings typically need LPC approval for signage as well."),
      P("Before you sign the lease",
        "Retail tenants often take a space before anyone looks closely at the storefront. It is worth having a contractor walk it first. A rotted wood front, a failing steel beam over the opening or a gate that does not meet current rules can turn into big costs. The lease should be clear about who pays for storefront work, the landlord or the tenant."),
      L("Questions to settle with the landlord early", [
        ["Who pays", "Storefront replacement, gates and signs."],
        ["Design control", "What the landlord must approve."],
        ["Schedule", "When work can happen and how long."],
        ["Restoration", "What has to be removed at lease end."],
      ])],
    faqs: [Q("Do storefronts need a permit?", "Many storefront replacements need a DOB filing, especially when structure or egress changes. Landmarked buildings also need LPC approval. The architect confirms what applies.")],
  },
  "/services/commercial/office-renovation": {
    blocks: [P("Pricing an office job",
      "Office prices move with a few things: how much demolition is needed, whether ceilings and lighting are replaced, how many new walls and doors, what the building requires for after-hours work and union labor, and the finishes chosen. A building that demands union trades or its own approved subcontractors costs more than one that does not. We price from drawings when we have them and from a walkthrough when we do not, and we list what is excluded so the comparison with other bids is fair."),
      P("Moving in on time",
        "Office projects usually have a hard date: a lease starting, a lease ending somewhere else, or a team that needs desks. We build the schedule backward from that date, order long-lead items early, and keep a punch list moving during the last weeks rather than leaving it for the end. Furniture and IT vendors get access as soon as rooms are ready."),
      L("What to have ready before the first meeting", [
        ["Floor plan", "Even a rough one."],
        ["Headcount", "Desks, offices, meeting rooms."],
        ["Lease", "Work letter and alteration clauses."],
        ["Date", "When you need to move in."],
      ])],
    faqs: [Q("Do you work in union buildings?", "Some buildings require union labor for certain trades. We tell you upfront if a building's requirements affect who can do the work and how it is priced.")],
  },
  "/services/emergency-service/fire-damage-restoration": {
    blocks: [P("Apartments next to the fire",
      "In a multifamily building, the unit that burned is only part of the job. Units above get smoke and heat; units below get water from the hoses. Hallways need cleaning and sometimes new finishes. Each affected owner or tenant may have a separate insurer, which slows things down. We keep a clear record for each unit so the costs are assigned correctly."),
      P("Electrical and gas after a fire",
        "Utilities are usually shut off by the fire department or utility after a fire. Restoring them needs a licensed electrician and plumber, and for gas, the utility and often a DOB inspection. Wiring exposed to heat is usually replaced, not tested and reused."),
      L("What owners should do in the first days", [
        ["Call the insurer", "Report the claim and get an adjuster assigned."],
        ["Secure the property", "Board-up and tarps to prevent more damage."],
        ["Document", "Photos before anything is moved."],
        ["Keep receipts", "For hotels, meals and emergency work."],
      ])],
    faqs: [Q("Do I need a permit to rebuild after a fire?", "Usually, for structural, electrical and plumbing work. An architect or engineer files the work with DOB. Cosmetic repairs may not need a permit.")],
  },
  "/services/emergency-service/water-damage-restoration": {
    blocks: [P("Upstairs, downstairs and who pays",
      "In a co-op or condo, a leak from one unit into another raises the question of who pays. It depends on where the leak started, what the proprietary lease or bylaws say, and each owner's insurance. A pipe inside your wall may be your responsibility; a riser may be the building's. We document the source and the damage so the insurers and the managing agent can sort it out."),
      P("Basements and garden floors",
        "Basements flood from heavy rain, sewer backups or groundwater. The fix depends on the source: backwater valves for sewer backups, drains and sump pumps for groundwater, regrading and leader extensions for surface water. Finishes in basements should be chosen to survive getting wet, since it may happen again."),
      L("What to do in the first hour", [
        ["Shut the water", "Find the valve for the fixture or the apartment."],
        ["Cut power", "To wet areas, if it is safe."],
        ["Call the super", "In an apartment, so the building can act."],
        ["Photograph", "Before cleanup starts."],
      ])],
    faqs: [Q("Can I stay in my apartment during drying?", "Usually, yes, though fans and dehumidifiers are noisy. If a ceiling is unsafe or there is sewage involved, staying out of that area is wiser.")],
  },
};

for (const [p, x] of Object.entries(THIRD)) {
  const b = BASE[p];
  if (b) { b.blocks.push(...x.blocks); b.faqs.push(...x.faqs); }
}

// Fourth round: closing the gap to 1,200 words on the remaining pages.
const FOURTH: Record<string, Add> = {
  [`${HR}/siding`]: { blocks: [], faqs: [Q("Do you haul away the old siding?", "Yes, unless testing shows asbestos-cement shingles, which go out with the abatement contractor under their own disposal rules. Aluminum is separated and sent for scrap.")] },
  [`${HR}/iron-railings`]: { blocks: [], faqs: [Q("Can a wobbly post be fixed without removing the whole railing?", "Often. We cut the post free at its base, clean out the old socket, and reset just that post. If the rails above are rusted through at the same spot, that section comes off for shop repair.")] },
  [`${HR}/apartment-renovation`]: { blocks: [], faqs: [
    Q("What should I do before the crew arrives on day one?", "Clear out the rooms being worked on, pack fragile items in rooms nearby, and confirm with the super that the freight elevator and hallway protection are booked. Take photos of the hallway and your neighbors' doors as a baseline."),
  ] },
  [`${HR}/co-op-condo-renovation`]: { blocks: [], faqs: [Q("Does the building charge fees beyond the deposit?", "Many do: an application or processing fee, the cost of their architect's review, and sometimes elevator or overtime charges for the super. The alteration agreement lists them, so read it before budgeting.")] },
  [`${HR}/gut-renovation`]: { blocks: [], faqs: [
    Q("What paperwork should I keep after a gut renovation?", "Approved drawings, permits and sign-offs, equipment manuals and warranties, the electrician's and plumber's certifications, and photos of open walls before they were closed. The photos alone save hours the next time someone needs to find a pipe."),
  ] },
  [`${HR}/brownstone-renovation`]: { blocks: [], faqs: [
    Q("Can original plaster be kept during a renovation?", "Often, where it is still bonded to the lath. Loose sections get reattached with plaster washers or adhesive, and cracks are cut out and filled. Where plaster has to come off for wiring or plumbing, we patch with new plaster or blueboard and veneer so the surface still reads as old work."),
  ] },
  "/services/exterior-renovation": { blocks: [], faqs: [
    Q("Can you match the old mortar color?", "We make test panels with different sand and pigment mixes and let them cure before choosing, since mortar dries lighter than it looks wet. Matching hundred-year-old mortar is close work, not exact."),
  ] },
  "/services/commercial": { blocks: [P("Sidewalk sheds and the cost of waiting",
    "A shed put up for a facade condition stays until the condition is fixed, and the rent on it runs every month. Owners sometimes leave a shed up for years because repairs keep getting pushed. Getting the repair scoped and funded is usually cheaper than paying for the shed indefinitely, and the street looks better for it.")], faqs: [] },
  "/services/commercial/building-maintenance": { blocks: [P("Heating season prep",
    "Before the boiler fires in October, roof work near the chimney and flue should be done, since crews cannot safely work around an active flue. We also look at the chimney cap, the liner exit and any loose brick at the top of the stack, which is a frequent source of falling debris over a yard.")], faqs: [] },
  "/services/commercial/storefront-renovation": { blocks: [
    P("Glass types for a storefront",
      "Tempered glass breaks into small pieces and is common in doors. Laminated glass holds together when cracked, which helps with break-ins and keeps the opening closed until it can be replaced. Insulated units cut heat loss and condensation for stores that are heated and cooled. Low-iron glass looks clearer for displays. The choice affects price, weight and lead time, and safety glazing is required in many locations by code."),
    P("After-hours deliveries and street permits",
      "Large panes of glass come on a truck with an A-frame rack and need a crew to carry them in. On busy streets, deliveries may be easier early in the morning. Using the curb or the street for a truck, crane or container may need a DOT permit. We plan the delivery date around the install so glass does not sit on the sidewalk."),
  ], faqs: [Q("How long does a new storefront take to fabricate?", "It depends on the system and glass. Standard aluminum frames move faster than custom work, and special glass adds time. We give a lead time with the proposal and confirm it when ordering.")] },
  "/services/commercial/office-renovation": { blocks: [
    P("Ceilings and what sits above them",
      "Above an office ceiling there is usually a mix of ducts, sprinkler pipes, cabling and old abandoned wire. When we replace a ceiling, we often pull out abandoned cable, which many buildings require anyway. New partitions that go up to the deck need fire-stopping where pipes and cables pass through. Partitions that stop at the ceiling are cheaper but let sound pass over them, which matters for private offices and conference rooms."),
    P("Bathrooms and pantries",
      "Adding a pantry sink or a new bathroom depends on where the building's plumbing risers are. A sink far from a riser may need a pump. Bathrooms that serve the public or employees generally have to meet accessibility rules, which sets their size."),
  ], faqs: [] },
  "/services/emergency-service/fire-damage-restoration": { blocks: [
    P("Salvage versus replacement",
      "Not everything in a burned apartment is lost. Masonry walls, steel beams and some wood framing can often be cleaned and sealed. Plaster with light smoke staining can sometimes be cleaned and painted with a sealing primer. Materials that absorbed smoke or heat, like insulation, carpet and some ceilings, generally get replaced. Wood floors that got wet from firefighting may cup; whether they can be saved depends on how quickly they were dried. The adjuster and the contractor go through the space together to agree on what stays."),
    P("Temporary repairs",
      "Between the fire and the rebuild there can be weeks or months. Temporary roofs, boarded windows and shored floors need to hold up that long. We check temporary work after storms and keep the building secured against weather and trespassers."),
  ], faqs: [] },
  "/services/emergency-service/water-damage-restoration": { blocks: [
    P("What can be saved",
      "Plaster on wood lath often survives a leak if it is dried and still bonded; plaster on metal lath may rust from inside. Drywall that got soaked usually gets cut out to a line above the wet mark. Hardwood floors can flatten after drying, though some boards stay cupped and need sanding or replacing. Cabinets made of particleboard swell and rarely recover. Insulation inside walls stays wet for a long time and is usually removed."),
    P("Preventing the next leak",
      "After the repair, it is worth looking at what caused it. Braided hoses on washers, leak sensors under sinks, insulated pipes on exterior walls and a check of the roof drains each fall prevent a lot of repeat calls. In co-ops, the building may require shutoff valves or sensors after a leak."),
  ], faqs: [Q("Do you work with mold remediation companies?", "Yes. When mold growth is beyond what normal cleanup handles, a licensed assessor and remediator take over that part, and we rebuild after they clear the area.")] },
};

for (const [p, x] of Object.entries(FOURTH)) {
  const b = BASE[p];
  if (b) { b.blocks.push(...x.blocks); b.faqs.push(...x.faqs); }
}

// Fifth round: one more question on the pages just under target.
const FIFTH: Record<string, Add["faqs"]> = {
  [`${HR}/apartment-renovation`]: [Q("Who talks to the super during the job?", "Our site supervisor does, every day. You should not have to relay messages about elevator times, water shutoffs or deliveries; that is part of running the job.")],
  [`${HR}/gut-renovation`]: [Q("Can you salvage old doors and hardware before demolition?", "Yes. Tell us what you want kept before the crew starts. We tag each item, remove it by hand, and store it on site or with you until the finish stage, when old doors get stripped, refit and rehung.")],
  [`${HR}/brownstone-renovation`]: [Q("Do original windows have to be replaced?", "Not always. Old wood sash can be repaired, reglazed and weatherstripped, and in historic districts repair is often the easier path with LPC. Where windows are past saving, replacements matched to the original profile are the usual route.")],
  "/services/exterior-renovation": [Q("How do I know which exterior problem to fix first?", "Start with anything that lets water in or could fall. Leaks damage the inside of the building, and loose material is a safety risk to people below. Cosmetic items, like faded paint or stained stone, can usually wait a season.")],
  "/services/commercial": [Q("Do you give a schedule with the bid?", "Yes, an outline schedule with the main phases and any lead times we know about. It gets firmed up once the contract is signed and permits are in hand, since agency timing is outside our control.")],
  "/services/commercial/building-maintenance": [Q("What does a first visit to a new building involve?", "A walk of the roof, the facade from the ground and any accessible setbacks, the sidewalk, and the cellar if leaks show there. We take photos, list what we see by urgency, and send it to the manager within a few days.")],
  "/services/commercial/office-renovation": [Q("Can you work from our existing furniture plan?", "Yes. If you already have a furniture layout, we plan walls, power and data around it. Changes to desk locations late in the job tend to move outlets and data drops, so locking the layout early saves money.")],
  "/services/emergency-service/fire-damage-restoration": [Q("Can the rebuild include upgrades the insurance does not cover?", "Yes. Owners often use the rebuild to change a layout or upgrade finishes. We separate the insured scope from the owner's upgrades on paper, so the adjuster sees only what the claim covers and you see what you are paying for directly.")],
  "/services/emergency-service/water-damage-restoration": [Q("Should I wait for the adjuster before removing wet material?", "Take thorough photos and call the insurer first, but do not let wet drywall or carpet sit for days. Most policies expect owners to limit further damage. Keep a sample of removed material if the adjuster asks.")],
};

for (const [p, f] of Object.entries(FIFTH)) BASE[p]?.faqs.push(...f);
