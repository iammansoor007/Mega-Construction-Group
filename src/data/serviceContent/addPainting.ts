import type { CopyBlock } from "../pageCopy";

// Extra sections appended to existing pages, keyed by page path.
export const addPainting: Record<string, { blocks: CopyBlock[]; faqs: { question: string; answer: string }[] }> = {
  "/services/painting": {
    blocks: [
      {
        h2: "Picking the right painting page for your job",
        paragraphs: [
          "Most calls start with a vague request: the place needs paint. Walk around and the job usually turns out to be three or four trades sharing one schedule. A bedroom ceiling with a brown ring is a plaster job first. A kitchen with tired oak doors is a cabinet job. A building lobby is a commercial job with a managing agent, a super and a notice taped to the mailroom wall.",
          "Sorting that out early saves a second visit. Tell us what bothers you about the space, send a few phone photos taken in daylight, and say whether you own, rent, or manage the building. That last part changes the paperwork more than the paint.",
        ],
      },
      {
        h2: "Walls we see over and over in New York",
        list: [
          { label: "The airshaft bedroom.", text: "North light, cool shadows, old calcimine overhead. Usually needs the ceiling washed or sealed before anything new will stick." },
          { label: "The rental that was painted every lease.", text: "Ten coats of builder flat, drips on the outlet covers, doors that no longer close because the edges are thick with paint." },
          { label: "The renovated brownstone floor.", text: "Fresh drywall next to century-old plaster. The two surfaces take primer differently and show it at every joint." },
          { label: "The co-op hallway door.", text: "Owned by the building on one side, by you on the other. Color on the corridor face is usually the board's call." },
        ],
      },
      {
        h2: "Paint chemistry in plain terms",
        paragraphs: [
          "Latex, which painters also call acrylic or waterborne, dries fast, stays flexible and cleans up with water. Alkyd, the modern replacement for oil, levels out smoother and grabs better on glossy trim, but it yellows over time in dark rooms and smells while it cures. On a typical apartment we use acrylic on walls and ceilings and choose between a waterborne enamel or an alkyd for doors and trim depending on what is already there.",
          "A quick test tells us what we are painting over. Rub a cotton ball with denatured alcohol on a hidden spot of trim. If color comes off, the old coat is latex. If nothing happens, it is oil, and it gets a scuff sand and a bonding primer before a waterborne finish goes on.",
        ],
      },
      {
        h2: "Before the crew shows up",
        steps: [
          { label: "Clear the small stuff.", text: "Pictures, lamps, books on wall shelves. We handle the heavy furniture if it is in the scope." },
          { label: "Pick colors with samples on the wall.", text: "A chip under store lighting looks nothing like the same color on a shaded wall in January." },
          { label: "Tell the super.", text: "In most buildings the super wants to know when contractors are coming and where materials will sit." },
          { label: "Plan for pets and kids.", text: "Wet trim and open cans do not mix with curious dogs. A closed room for the day solves most of it." },
        ],
      },
      {
        h2: "Questions that shape the estimate",
        paragraphs: [
          "Ceiling height matters more than square footage in prewar rooms, where ten-foot ceilings and deep crown moldings add ladder time and cutting. Color changes matter: going from deep red to off-white can take a primer and two finish coats. Doors are counted separately because each one has two faces, edges, a frame and often a stack of old paint to cut down.",
          "We price what we can see. Hidden problems, like plaster that turns out to be loose once the scraper is under it, get pointed out and discussed before extra work starts, not tacked onto the final bill.",
        ],
      },
    ],
    faqs: [
      { question: "Do you paint the inside of closets?", answer: "If you want them done. Closets are often skipped to save money, but in a rental turnover they usually get a coat along with the room." },
      { question: "Can you match a color from an old wall?", answer: "Yes. A small chip cut from a hidden spot can be scanned at most paint stores, then we compare a brushed sample on the wall before rolling it out." },
      { question: "What if I only want touch-ups?", answer: "Touch-ups on flat paint blend fairly well. On eggshell or satin, spot repairs often flash, so we may suggest repainting the full wall corner to corner." },
    ],
  },

  "/services/painting/interior-painting": {
    blocks: [
      {
        h2: "Ceilings get their own plan",
        paragraphs: [
          "A ceiling is the surface most people forget until it is peeling. In older apartments the culprit is often calcimine, a chalky, water-based coating used generations ago that never bonds to anything put over it. Latex shrinks as it dries, pulls on the chalk, and lets go in curls. The fix is washing the calcimine off with warm water, which is messy, or locking it down with an oil-based sealing primer made for the purpose.",
          "Ceilings over kitchens collect a thin grease film that also repels paint. A degreaser wash and a rinse come first. Flat ceiling paint hides roller marks and the slight waviness of old plaster, which is why we rarely suggest anything shinier overhead.",
        ],
      },
      {
        h2: "Trim, doors and windows",
        paragraphs: [
          "Woodwork takes the most hours per square foot in any room. Baseboards in prewar units can be eight or ten inches tall with a cap molding, and door casings carry decades of drips. We scrape the ridges, sand edges smooth, fill dents with a hard-setting filler, and caulk gaps between trim and wall so the paint line reads straight.",
          "Doors that stick are often just overpainted. Planing or sanding the edge, then sealing it, lets them close again. Windows are painted shut more often than not; cutting the sash free and painting with the window opened slightly keeps them working. Old sashes and sills in pre-1978 buildings are friction surfaces where lead dust is a known concern, so that prep is done wet and cleaned with a HEPA vacuum.",
        ],
      },
      {
        h2: "Color decisions that hold up",
        list: [
          { label: "One white for trim throughout.", text: "It ties rooms together and makes touch-ups simple years later." },
          { label: "Ceilings a shade lighter than walls.", text: "Pure white overhead can look blue in north light. A touch of the wall color softens it." },
          { label: "Darker colors in small rooms are fine.", text: "A deep green powder room feels intentional. It needs a tinted primer so coverage is even." },
          { label: "Write down every color code.", text: "We leave a list with brand, name, sheen and room so the next repair matches." },
        ],
      },
      {
        h2: "Living in the apartment while we paint",
        paragraphs: [
          "Low-VOC paint has made occupied jobs far easier. There is still some smell on day one, so windows open a crack and a box fan pointed outward helps. We keep one path through the apartment clear, cap open cans at lunch, and roll up drop cloths each evening so the kitchen and bathroom stay usable.",
          "A bedroom painted in the morning is generally ready to sleep in that night once windows have been open for a few hours. Furniture can go back against the wall the next day; pushing a dresser against fresh paint the same afternoon leaves marks.",
        ],
      },
      {
        h2: "When the walls need more than paint",
        paragraphs: [
          "A wall that looks like a relief map under a raking light will look the same after two coats. Spot patching, a partial skim, or a full skim coat changes that. We point out which walls are in that shape during the walk-through so the choice is yours before the job is priced. Cracks that move with the seasons get mesh tape under the compound, and a crack that runs on a diagonal from a door corner is noted in case it points to settling worth watching.",
        ],
      },
    ],
    faqs: [
      { question: "Why is my ceiling paint peeling in strips?", answer: "In older buildings it is often calcimine under the newer paint. It has to be washed off or sealed with a primer made for it before repainting." },
      { question: "Can you free windows that are painted shut?", answer: "Usually. We cut the paint line, ease the sash, and repaint it so it still opens. Badly damaged sashes may need a window carpenter." },
      { question: "Do you paint the radiator pipes too?", answer: "Yes, with a heat-resistant product, when the heat is off or low enough to work safely." },
    ],
  },

  "/services/painting/apartment-painting": {
    blocks: [
      {
        h2: "Planning around a building, not just a unit",
        paragraphs: [
          "The apartment is the easy part. The building decides when we start, how long the elevator is ours, and where the trash goes. Some co-ops ask for an alteration agreement even for paint; most just want a certificate of insurance listing the corporation and the managing agent, sent days ahead. Weekday hours are typical, often something like nine to five, with no work on weekends or holidays. Every building sets its own window, so we ask for the house rules in writing.",
          "We also want the super's cell number. A ten-second call about a freight elevator or a basement slop sink is worth more than an email thread.",
        ],
      },
      {
        h2: "A one-bedroom, start to finish",
        steps: [
          { label: "Day one.", text: "Protection down, outlet covers off, furniture centered and wrapped. Patching starts in the bedroom so it dries while we move to the living room." },
          { label: "Day two.", text: "Second round of compound, sanding with dust control, spot primer on repairs and stains. Ceilings get their coats." },
          { label: "Day three.", text: "Walls get finish coats. Kitchen and bath are done when you are out, so you have them back by evening." },
          { label: "Final day.", text: "Doors and trim, covers back on, furniture returned, a walk with a flashlight, and touch-ups." },
        ],
        paragraphs: [
          "That is a typical rhythm, not a promise. A unit with heavy plaster damage or many doors takes longer; a recent paint job in good shape can go faster.",
        ],
      },
      {
        h2: "Turnover work for owners and managers",
        paragraphs: [
          "Vacant units let us move quickly: no furniture, no one sleeping there, and everything can be sprayed or rolled in a single pass. Owners usually want the same neutral color and sheen in every unit so touch-ups between tenants stay simple. We keep a record per address and line.",
          "Turnover is also when lead rules tend to apply in older rentals. In many pre-1960 buildings, and some later ones, Local Law 1 sets out what has to happen to painted surfaces before a new tenant moves in, including doors and windows that rub. Owners should confirm their own obligations with HPD guidance; we do the work with lead-safe practices and certified renovators where required.",
        ],
      },
      {
        h2: "Things renters should check first",
        list: [
          { label: "Get the landlord's okay in writing.", text: "Many leases allow painting only with permission, and some require returning walls to the original color." },
          { label: "Know what was on the walls.", text: "If the building is old and you are not sure about lead, ask the landlord before anyone sands." },
          { label: "Keep colors light if you will repaint at move-out.", text: "Covering a dark accent wall can take a primer plus two coats." },
        ],
      },
      {
        h2: "Small details that make a unit look finished",
        paragraphs: [
          "New outlet and switch plates cost little and change how a fresh room reads. So does cutting the paint line cleanly where wall meets ceiling, especially where old crown molding is missing. Painted-over hinges and door hardware get cleaned or replaced instead of coated again. Smoke detector heads, intercom panels and thermostats get masked, never painted.",
        ],
      },
    ],
    faqs: [
      { question: "Can you work on Saturdays?", answer: "Only if the building allows it. Many co-ops and condos limit contractor work to weekdays." },
      { question: "Will you paint the hallway side of my apartment door?", answer: "Only with the building's approval. The corridor face is usually common property and painted to the building's color." },
      { question: "Do I need to be home while you paint?", answer: "No. Many clients leave a key with the doorman or super. We send photos at the end of each day if you want them." },
    ],
  },

  "/services/painting/plaster-repair": {
    blocks: [
      {
        h2: "Reading a cracked wall",
        paragraphs: [
          "Cracks tell you something if you look at their shape. A fine web across a ceiling, like a dry riverbed, is usually the finish coat crazing and is mostly cosmetic. A long straight crack along a ceiling often follows a lath joint or a beam below. A diagonal crack leaving the top corner of a door frame shows the wall has moved at some point, often long ago.",
          "Press near the crack with a flat palm. If the plaster flexes or you hear a hollow, crunchy sound, the keys behind it have let go. Filling that crack without reattaching the plaster guarantees it comes back.",
        ],
      },
      {
        h2: "Materials, and why they are not interchangeable",
        list: [
          { label: "Setting-type compound.", text: "Sold by working time, often 20, 45 or 90 minutes. It hardens chemically, shrinks little, and is our base for most repairs." },
          { label: "Premixed joint compound.", text: "Easy to sand and fine for final skim passes, but too soft and shrinky for deep fills." },
          { label: "Gypsum base coat plaster.", text: "Used to rebuild larger areas to the original thickness before a finish coat." },
          { label: "Lime putty and finish plaster.", text: "For ornamental work and for matching the hard, smooth surface of old walls." },
          { label: "Bonding agent.", text: "Brushed on old surfaces so fresh material grips instead of curling off at the edges." },
        ],
      },
      {
        h2: "Plaster against brick",
        paragraphs: [
          "Exterior walls in row houses and walk-ups are often plaster laid straight onto brick, no lath. Those walls rarely sag. Their problem is water. When pointing outside fails or a parapet leaks, moisture carries salts through the brick, and the plaster blisters, powders and loses its paint. You can patch it beautifully and it will bubble again by the next spring.",
          "We look outside before quoting that kind of repair. If the masonry needs work, the honest advice is to fix it first, let the wall dry over a season if possible, then rebuild the plaster with materials that tolerate a little moisture.",
        ],
      },
      {
        h2: "Moldings, medallions and cornices",
        paragraphs: [
          "Brownstone parlor floors and old West Side apartments carry plaster details that would be costly to buy today. A damaged run of cornice can be repaired in place: a sheet-metal knife is cut to the profile, and new plaster is run along the wall with it until the shape matches. Missing pieces of a ceiling medallion can be cast from a mold taken off the surviving part.",
          "Paint buildup is the other enemy of these details. Fifty years of coats soften every sharp edge. Careful stripping before repainting brings the profile back, and in older buildings that stripping is done with lead-safe methods.",
        ],
      },
      {
        h2: "What a repaired wall should look like",
        paragraphs: [
          "Under paint, a good repair disappears. Hold a flashlight flat to the wall and the patch should not show as a halo or ridge. The edges should be feathered wide, sometimes two feet past the damage, so light passes over without a step. It should feel as hard as the plaster beside it. Primer goes on before finish paint because patches absorb paint differently from the old wall.",
        ],
      },
    ],
    faqs: [
      { question: "My wall is bubbling near a window. Is that plaster or paint?", answer: "Often both, caused by water. Check the window caulk and the brick outside. Repairing the plaster before the leak is fixed is wasted money." },
      { question: "Can you save a ceiling medallion?", answer: "Usually. Cracked or missing parts can be repaired or cast from the original, and built-up paint removed so the detail shows again." },
      { question: "How dusty is plaster repair?", answer: "Cutting out loose plaster makes dust. We use plastic containment, HEPA vacuums and wet cleanup, especially where old paint may contain lead." },
    ],
  },

  "/services/painting/exterior-painting": {
    blocks: [
      {
        h2: "Weather windows in New York",
        paragraphs: [
          "Most exterior paints list a minimum surface temperature on the can, often around 35 to 50 degrees depending on the product. The air reading on your phone is not the wall. A north wall in April can sit colder than the forecast all day, and a south wall in August can be too hot to hold wet paint. We watch dew point too. Paint rolled at four in the afternoon in October can catch the evening dew before it skins over, which leaves a dull, streaky surface.",
          "Rain the night before is another delay. Wood and stucco need to dry out before priming. Pushing a schedule here is the usual reason paint fails in the first two years.",
        ],
      },
      {
        h2: "Wood details on older frame houses",
        list: [
          { label: "Window sills.", text: "Flat surfaces hold water. Soft spots get dug out and filled with epoxy or replaced with a new piece." },
          { label: "Porch columns and rails.", text: "Rot tends to start at the base where water sits. Lifting the column and sealing its end grain helps." },
          { label: "Fascia and soffits.", text: "Peeling here often means a gutter overflows. Fix the gutter or it peels again." },
          { label: "Clapboard ends.", text: "End grain soaks water. Each cut end gets primed before it is nailed back." },
        ],
      },
      {
        h2: "Coatings for stucco and painted masonry",
        paragraphs: [
          "Masonry and stucco breathe. A coating that seals them like a plastic bag can trap water, which then pushes paint off from behind or freezes in the surface. For those walls we use masonry primers and finish coats made to let vapor pass, such as acrylic masonry paints or mineral silicate systems where the existing surface allows it.",
          "Elastomeric coatings bridge hairline cracks and shed rain well, which makes them useful on some stucco. They are less vapor-open than standard acrylics, so they are a choice made wall by wall, not a default.",
        ],
      },
      {
        h2: "Iron railings and fences",
        paragraphs: [
          "Railings fail where they meet stone. Water runs down the post, sits at the base, and rust swells the iron until it cracks the stoop around it. Painting cannot fix that, but sealing the joint and keeping the coating intact slows it down. We knock off flaking scale with a wire wheel, spot-prime every bright patch of steel the same day so it cannot flash rust, and follow with two enamel coats. Black is the usual color, and it shows every missed spot.",
        ],
      },
      {
        h2: "Neighbors, sidewalks and access",
        paragraphs: [
          "Row-house fronts sit on the sidewalk, so drop cloths, ladders and pedestrians share the same three feet. Taller fronts may need a pipe scaffold or a supported scaffold, and sidewalk work can require DOT or DOB filings depending on setup. Attached houses also mean paint drift onto the neighbor's brick. We mask the shared edges, give neighbors a heads-up, and keep sprayers away from windy days.",
        ],
      },
    ],
    faqs: [
      { question: "Can you paint in late fall?", answer: "Sometimes, with a product rated for lower temperatures and work stopped early in the day. Once nights get near freezing, we usually wait for spring." },
      { question: "Why does my porch paint fail every year?", answer: "Usually trapped moisture, a floor paint not made for foot traffic, or paint on wood that was not dry. We check all three before repainting." },
      { question: "Can stucco be painted with regular house paint?", answer: "It is better to use a masonry coating that lets vapor out. Ordinary paint can trap moisture in stucco." },
    ],
  },

  "/services/painting/commercial-painting": {
    blocks: [
      {
        h2: "Residential buildings versus offices",
        paragraphs: [
          "Apartment buildings are lived in around the clock. Someone is always coming home, leaving with a stroller, or walking a dog. We stage one floor at a time, keep one stairwell open, and put up signs in more than one language when the building asks. Elevator cabs get pads; mail areas stay reachable.",
          "Offices are the opposite. They empty at night. Work often runs evenings so desks are back in use at nine, with paint dry and the odor gone. That means planning a night crew, a building engineer to unlock doors, and a log of which suite was done when.",
        ],
      },
      {
        h2: "Storefronts and street-level work",
        paragraphs: [
          "A storefront is advertising. The color sits next to signs and awnings, and a chipped door frame or rusted roll-down gate looks bad to people walking by. Exterior storefront paint usually means a metal primer on frames, a durable exterior enamel, and timing that keeps the shop open. Gates are prepped with a wire brush and painted when rolled up, early in the morning or after close.",
          "Some neighborhoods sit inside historic districts, where storefront changes may need Landmarks review. Repainting in a matching color is often treated differently from a new color or new signage, but the store owner should check with the Landmarks Preservation Commission before changing anything visible from the street.",
        ],
      },
      {
        h2: "Back-of-house rooms",
        list: [
          { label: "Boiler rooms.", text: "Heat, soot and humidity. Surfaces get cleaned hard and painted with coatings rated for the conditions." },
          { label: "Laundry rooms.", text: "Lint and steam. Washable, mildew-resistant finishes and a check of the dryer venting." },
          { label: "Trash and compactor rooms.", text: "Scrubbable epoxy or high-performance coatings hold up to regular hosing." },
          { label: "Basement corridors.", text: "Often damp concrete or block. Masonry primer and a breathable finish, and any active leak dealt with first." },
        ],
      },
      {
        h2: "Keeping a repaint consistent across years",
        paragraphs: [
          "Buildings drift. One floor gets painted after a leak, another after a fire alarm upgrade, and five years later there are three shades of beige. We keep a finish schedule for each property: brand, product, color code and sheen for walls, doors, trim and railings. When a single corridor needs work, it matches the rest. Managers like having this in the building file, and it makes the next bid faster.",
        ],
      },
      {
        h2: "Inspections and violations",
        paragraphs: [
          "HPD inspectors write up peeling paint in apartments and public halls, and in older buildings it can be treated as a potential lead hazard where children live. Repainting a hallway after a violation is not just cosmetic; the work may need lead-safe practices and dust clearance before the owner certifies correction. We coordinate prep and documentation with the owner, and the owner files with the city.",
        ],
      },
    ],
    faqs: [
      { question: "Can you paint a roll-down security gate?", answer: "Yes, typically early morning or after hours. Rust is removed and a metal primer applied before the finish coats." },
      { question: "Do you keep color records for our buildings?", answer: "Yes. We leave a finish schedule listing products, colors and sheens by area so later work matches." },
      { question: "Can you correct an HPD peeling-paint violation?", answer: "We can do the repair and painting with lead-safe methods where needed. Certifying the correction with HPD is done by the owner or agent." },
    ],
  },

  "/services/painting/cabinet-painting": {
    blocks: [
      {
        h2: "Why kitchens are hard on paint",
        paragraphs: [
          "Every kitchen surface gets touched with greasy hands, splashed with water and banged by pots. The cabinet just to the right of the range takes cooking vapor all day. The sink base swells if a drain drips. Doors near the dishwasher get a puff of steam every night. Paint has to bond well enough to survive that, which is why the cleaning step takes longer than people expect.",
          "Grease is invisible but deadly to adhesion. We wash with a degreaser made for pre-paint cleaning, rinse, and wash again on the boxes around the stove. Then the gloss gets knocked down with a fine sanding pad so primer has something to hold.",
        ],
      },
      {
        h2: "Grain, filler and the look you want",
        paragraphs: [
          "Oak has deep open grain. Paint it and the grain shows through as a texture, which some people like. If you want a smooth, modern look, the grain has to be filled first with a grain filler or several coats of high-build primer sanded back. That adds a day or two and is the single biggest choice in an oak cabinet job.",
          "Maple, birch and painted MDF are tighter and come out smooth with a normal primer. Cherry can bleed reddish tannin through light paint, so it gets a stain-blocking primer.",
        ],
      },
      {
        h2: "Spray, brush or both",
        list: [
          { label: "Doors and drawer fronts.", text: "Sprayed flat on racks for the smoothest finish. In apartments, that usually means taking them to a shop or setting up a ventilated spray area." },
          { label: "Face frames and boxes.", text: "Brushed and rolled in place with a fine foam roller and a good brush. Some enamels level well enough that brush marks mostly flatten out." },
          { label: "Interior shelves.", text: "Often left as is. If they are painted, the kitchen is out longer because shelves need to cure before dishes go back." },
        ],
      },
      {
        h2: "Hardware and hinges",
        paragraphs: [
          "Old cabinets often have exposed hinges, which can be cleaned and reused, or swapped for concealed European hinges if the door and box allow the bore. Pulls are an easy place to change the look. If new pulls use a different spacing, old holes are filled with a hard filler, sanded flush and primed so they disappear under paint. A drilling template keeps every pull at the same height.",
        ],
      },
      {
        h2: "Living without a kitchen for a few days",
        paragraphs: [
          "Plan to empty the cabinets into boxes. Keep a coffee maker, a few plates and a microwave in another room. The sink usually stays usable once the boxes have dried, and the range can often be used carefully once the nearby boxes are past their first day. Doors come back last, after the finish has hardened enough to handle. The first few weeks, close doors gently and skip sticky tape on painted surfaces.",
        ],
      },
    ],
    faqs: [
      { question: "Will I see wood grain through the paint?", answer: "On oak, yes, unless the grain is filled first. Maple, birch and MDF paint out smooth." },
      { question: "Can you paint the island a different color?", answer: "Yes. A darker island with lighter perimeter cabinets is common and costs little more." },
      { question: "Can you change to hidden hinges?", answer: "Sometimes. It depends on the door thickness and cabinet style. We check before promising it." },
    ],
  },

  "/services/painting/drywall": {
    blocks: [
      {
        h2: "Small holes, medium holes, big holes",
        paragraphs: [
          "A nail hole takes a swipe of compound. A doorknob hole needs a patch, either a self-adhesive mesh or a piece of board on backing strips, then three thin coats feathered wide. Bigger damage, like a section cut out for a plumber, gets the opening squared up, wood blocking screwed in behind, a new piece of board, and tape on every seam.",
          "The mistake we see most is one thick coat of compound. It shrinks, cracks, and leaves a bump. Thin coats with drying time between them take longer and look right.",
        ],
      },
      {
        h2: "Drywall in prewar apartments",
        paragraphs: [
          "Renovations in old buildings often mix new drywall with old plaster. A new wall against plaster rarely lines up flat because plaster walls are thicker, often by a quarter inch or more. Shimming the studs or choosing a thicker board brings the faces even so the transition does not show. At the joint where board meets plaster, we use setting compound and mesh because the two materials move differently.",
          "Ceilings are another prewar issue. Some owners cover cracked plaster ceilings with thin board screwed through into the joists. That can work, but the screws need to find framing, not just lath, and fixtures and smoke detectors have to be extended to the new surface.",
        ],
      },
      {
        h2: "Corners, edges and beads",
        list: [
          { label: "Outside corners.", text: "Metal or paper-faced bead protects corners from impact. Paper-faced bead resists cracking better in our experience." },
          { label: "Inside corners.", text: "Paper tape folded in the corner, one side finished at a time." },
          { label: "Where board meets tile or a tub.", text: "A small gap and flexible caulk instead of compound, so movement does not crack the joint." },
          { label: "Soffits and boxes around pipes.", text: "Framed square first. A crooked box looks crooked no matter how well it is taped." },
        ],
      },
      {
        h2: "Mold and wet board",
        paragraphs: [
          "Wet gypsum loses strength and grows mold on its paper face. After a leak, we cut board back past the stained area and check the studs and insulation behind. If they are wet, they dry before anything closes up. Larger mold areas in NYC buildings can fall under Local Law 55 and its assessment and remediation rules in some rentals, which is something owners should confirm before work is scheduled. Small, clean replacements of wet board are part of a normal repair.",
        ],
      },
      {
        h2: "Sanding without coating the apartment",
        paragraphs: [
          "Joint compound dust is fine and drifts everywhere. We close off the room with plastic and zipper doors, cover returns and vents, and sand with tools connected to a HEPA vacuum where we can. Wet sponging works for light touch-ups. At the end, surfaces get vacuumed and wiped, not just swept, because sweeping lifts the dust back into the air.",
        ],
      },
    ],
    faqs: [
      { question: "Why does my new wall not line up with the old plaster?", answer: "Plaster walls are usually thicker than standard drywall. The framing gets shimmed or a thicker board used so the faces meet flat." },
      { question: "Can you just patch a small water-stained spot?", answer: "If the board is dry and firm, it can be sealed with a stain-blocking primer and painted. Soft or moldy board is cut out and replaced." },
      { question: "Do you texture ceilings?", answer: "We can match existing textures on repairs, though most NYC apartments have smooth ceilings and we usually keep them that way." },
    ],
  },

  "/services/painting/wallpaper-installation": {
    blocks: [
      {
        h2: "Measuring and ordering paper",
        paragraphs: [
          "Most mistakes happen before the first strip goes up. Rolls vary in width and length by maker, and the pattern repeat decides how much of each roll ends up as scrap. We measure each wall at its tallest point, add extra for trimming top and bottom, then count strips per roll based on the repeat. Doors and windows do not save as much paper as people think, since the pattern still has to carry over and under them.",
          "Order everything at once from one run. A second order weeks later can come from a different dye lot, and the difference often shows between strips once the wall is lit.",
        ],
      },
      {
        h2: "Pasting methods",
        list: [
          { label: "Paste-the-wall.", text: "Non-woven papers. Paste rolls onto the wall and dry strips are hung straight from the roll." },
          { label: "Paste-the-paper and book.", text: "Traditional and many vinyl papers. Pasted strips are folded and left to relax so they do not expand on the wall and bubble." },
          { label: "Pre-pasted.", text: "Activated with water. Convenient, though we often add a thin coat of paste for better grip on old walls." },
          { label: "Specialty goods.", text: "Grasscloth, silk and metallic papers follow the maker's instructions closely; some stain if paste touches the face." },
        ],
      },
      {
        h2: "Rooms with odd shapes",
        paragraphs: [
          "Old apartments are rarely square. Walls lean, ceilings slope toward a window, and corners can be out of plumb by half an inch over the height of a room. We hang from a plumb line, never from a corner, and wrap only a small amount around inside corners so the next strip can be reset true. Slanted ceilings in top-floor rooms get the pattern laid out so the break line falls where the eye goes least.",
          "Around radiators, the paper is trimmed behind pipes or the radiator is lowered if the heat contractor can do it. Outlet covers come off and the paper runs over the opening, then is cut out cleanly.",
        ],
      },
    ],
    faqs: [
      { question: "Can you hang wallpaper on a ceiling?", answer: "Yes. It takes extra hands and careful layout, and lighter non-woven papers are easier to work overhead." },
      { question: "How long before I can hang pictures on new wallpaper?", answer: "Give the paste a few days to dry fully, longer in humid rooms." },
    ],
  },

  "/services/painting/power-washing": {
    blocks: [
      {
        h2: "Pressure, flow and heat",
        paragraphs: [
          "Machines are sold by PSI, but flow in gallons per minute does more of the cleaning. More water at moderate pressure rinses dirt away instead of carving into the surface. Heat matters too. Hot water breaks down oil and gum far faster than cold, which is why commercial sidewalk work is often done with a heated unit while a backyard deck never needs one.",
          "Nozzle choice is the last piece. A narrow zero-degree tip can cut wood and etch concrete. Wider fan tips and rotary surface cleaners spread the force out. Most of our work happens at the gentle end of what the machine can do.",
        ],
      },
      {
        h2: "Soft washing for siding and painted surfaces",
        paragraphs: [
          "Soft washing applies a cleaning solution at low pressure, lets it work for a few minutes, then rinses. It suits vinyl siding, painted wood, stucco and roofs where force would do harm. Green algae on the shady side of a house usually comes off this way without the paint lifting. Windows are rinsed afterward so solution does not dry and spot the glass.",
          "If a painted surface is chalky or peeling, washing will remove some loose paint. On older buildings that paint may contain lead, and blasting it into the yard or the street is exactly what lead-safe rules aim to avoid. In those cases the washing is gentler, paint chips are collected, and repainting is planned as its own lead-safe job.",
        ],
      },
      {
        h2: "Graffiti",
        paragraphs: [
          "Graffiti on smooth painted metal often comes off with a solvent and a light rinse. Spray paint on porous brick soaks in, so it takes a graffiti remover matched to the paint, dwell time, and a careful rinse, sometimes in several passes. Some shadow can remain on soft stone. Where removal would damage the surface, painting over in a matched color is the realistic answer. Anti-graffiti coatings can make the next cleanup faster, though they change how some masonry breathes, so they need a careful choice.",
        ],
      },
      {
        h2: "Seasonal timing",
        list: [
          { label: "Early spring.", text: "Clearing winter salt from stoops and walks once nights stay above freezing." },
          { label: "Late spring.", text: "Decks and fences, so wood can dry before staining in warm, dry weeks." },
          { label: "Summer.", text: "Storefront and restaurant sidewalks, when spills and gum build up fastest." },
          { label: "Fall.", text: "Siding and patios before leaves and cold weather, and prep for any exterior paint work next season." },
        ],
        paragraphs: [
          "We do not wash when freezing temperatures are expected, since water left in joints and on walks can turn to ice.",
        ],
      },
    ],
    faqs: [
      { question: "Is soft washing safe for my plants?", answer: "Plants are wet down before and rinsed after, and solutions are diluted for the surface. Sensitive beds can be covered." },
      { question: "Can you clean a stoop?", answer: "Concrete and cast stone stoops, yes. Brownstone stoops get a gentle, low-pressure approach because the stone is soft." },
    ],
  },
};

const more: Record<string, CopyBlock> = {
  "/services/painting": {
    h2: "What a finished job leaves behind",
    paragraphs: [
      "Clean switch plates, straight cut lines at the ceiling, no paint on the hinges, and a labeled quart of every color left in your closet. That last part sounds minor until a mover gouges the hallway two years later and the touch-up takes five minutes instead of a trip to the store with a chip in an envelope.",
    ],
  },
  "/services/painting/interior-painting": {
    h2: "Stairs, railings and halls inside a house",
    paragraphs: [
      "Townhouse stairwells are the tallest walls most owners have, sometimes three floors of continuous plaster. They need a plank across the stairs or a small scaffold, not a stepladder balanced on a tread. Banisters and balusters are sanded by hand and brushed one at a time, which is slow, so we price them separately.",
    ],
  },
  "/services/painting/apartment-painting": {
    h2: "Kitchens and bathrooms in a small apartment",
    paragraphs: [
      "In a galley kitchen the wall space is mostly the strip above the backsplash and the soffit over the cabinets. It is small but greasy, so it gets degreased and painted in satin or a scrubbable eggshell. The range hood and the wall behind the fridge are often never painted at all, and we ask before pulling appliances out.",
      "Bathrooms in older buildings frequently lack a working fan, or have one ducted into a shaft that no longer draws. Paint peels over the tub within a year when that happens. A mildew-resistant finish helps, but if the ceiling keeps failing, tell the managing agent about the vent. We will point it out in writing so it is on record.",
      "Tiny rooms are slower per square foot than big ones. A bathroom has more cutting in around tile, mirrors and pipes than open wall, so do not judge a quote by floor area.",
    ],
  },
  "/services/painting/plaster-repair": {
    h2: "Skim coating a whole room",
    paragraphs: [
      "Sometimes a room has so many patches, old wallpaper ghosts and ridges that fixing spots one at a time would never look even. A full skim gives the walls a new face. Our crew rolls on a thin coat of compound, pulls it tight with a wide knife or trowel, and repeats once it sets, usually two or three passes. Each layer is a fraction of an eighth of an inch.",
      "The room is unusable for the days that takes, and the sanding at the end is the dustiest part, so containment goes up before the first coat. After that, a primer made for new compound seals the surface so the finish paint goes on evenly. The result looks close to new drywall while keeping the hard plaster behind it, along with the sound control old walls give between apartments.",
    ],
  },
  "/services/painting/exterior-painting": {
    h2: "Choosing colors for the outside",
    paragraphs: [
      "Outdoor color looks lighter and brighter than the swatch, because daylight is far stronger than any room light. Most people who pick an exterior color indoors end up wishing they had gone a step darker. Paint a two-foot sample on the sunny side and the shaded side and check it at different hours.",
      "Dark colors absorb heat. On vinyl siding that can warp panels unless the paint is formulated for it. On wood, deep colors fade faster on south walls. In historic districts, house color itself is generally not regulated the way materials are, but anything that changes the facade should be checked with the Landmarks Preservation Commission first.",
      "Keep a record of the product and color, and order a little extra. Touching up a sill or a door in the same paint two years later keeps the house looking cared for without a full repaint.",
    ],
  },
  "/services/painting/commercial-painting": {
    h2: "Floors, lines and doors in service areas",
    paragraphs: [
      "Commercial work is not only walls. Basement and garage floors in apartment buildings take hand trucks and bins, so plain paint wears through fast. Concrete is cleaned, etched or ground so a coating can bond, then coated with an epoxy or a urethane floor system. Moisture coming up through old slabs can lift those coatings, so a simple moisture check comes before the product is chosen.",
      "Steel doors to stairwells and boiler rooms get scuffed and rusted at the bottom edge. We sand the rust, prime with a metal primer, and finish in a hard enamel. Fire-rated doors keep their labels visible and are never painted in a way that interferes with closers or latches. Stair nosings and safety striping are repainted to match what the building already uses.",
      "Superintendents usually know which spots get hit every week. Asking them before choosing finishes saves a repeat visit.",
    ],
  },
  "/services/painting/cabinet-painting": {
    h2: "Bathroom vanities, built-ins and other cabinetry",
    paragraphs: [
      "The same process works beyond the kitchen. Bathroom vanities are small but sit in steam, so the finish needs to be fully cured before the room gets daily showers again. A vanity with a swollen bottom panel from a leak should be repaired or replaced first; paint will not hide water damage on particleboard.",
      "Built-in bookcases and window seats in prewar living rooms are common candidates. Many were stained dark decades ago or painted over in a hurry. Shelves get the toughest enamel we can use, since books dragged across a soft finish leave marks. Glass-front doors get their panes masked or removed, and leaded glass is protected with extra care.",
      "Laundry room and mudroom cabinets take wet coats, boots and detergent spills. Lighter colors show scuffs less than you might expect, and a satin sheen cleans up easier than flat or matte.",
    ],
  },
  "/services/painting/drywall": {
    h2: "Soundproofing a shared wall",
    paragraphs: [
      "Neighbor noise is one of the most common reasons apartment owners call about drywall. A single layer of board on studs passes voices easily. Adding mass helps: a second layer of board, sometimes with a damping compound between the layers, or a new wall on resilient channel or sound clips so the board is not screwed straight to the old framing. Insulation in the cavity absorbs some of the sound that does get in.",
      "Leaks matter more than people think. Gaps at the floor, back-to-back outlets and openings around pipes let sound through regardless of how heavy the wall is. Sealing the perimeter with acoustic caulk and using putty pads behind outlet boxes closes those paths.",
      "Results depend on where the noise comes from. Footsteps from upstairs travel through the structure, not the wall, and are much harder to fix. In co-ops and condos, any work on a shared wall usually goes through the building's alteration process, so check with your managing agent before planning a wall upgrade.",
    ],
  },
  "/services/painting/wallpaper-installation": {
    h2: "Taking care of a papered room",
    paragraphs: [
      "New paper needs a few days to settle. Seams can look slightly open at first and close up as the paste dries. Keep the room at a normal temperature during that time and avoid running a space heater aimed at the wall. Small bubbles that remain after a week are often air or excess paste and can be fixed with a syringe of adhesive and a soft roller.",
      "Furniture rubbing against a papered wall polishes or tears it over time. Chair rail, a small gap, or felt bumpers on chairs help. Save a few leftover pieces flat and labeled; a damaged area can be patched with a cut from the same lot.",
    ],
  },
  "/services/painting/power-washing": {
    h2: "Sealing after the wash",
    paragraphs: [
      "Clean concrete and pavers absorb oil and water more readily than dirty ones. A penetrating sealer applied after a full drying day helps spills bead up and slows staining on driveways and restaurant fronts. Paver joints that lost sand during washing get re-sanded, sometimes with polymeric sand that hardens and resists weeds. Wood decks get a stain or sealer once moisture readings say they are ready. Skipping this step means the surface starts going gray again within a season.",
    ],
  },
};
const moreFaq: Record<string, { question: string; answer: string }> = {
  "/services/painting/cabinet-painting": { question: "Can you paint a bathroom vanity?", answer: "Yes, if the box is solid. Swollen particleboard should be replaced first, and the finish needs to cure before heavy steam." },
  "/services/painting/drywall": { question: "Will an extra layer of drywall stop my neighbor's noise?", answer: "It helps with airborne sound like voices and TV. Footstep noise from above travels through the structure and needs a different fix." },
  "/services/painting/commercial-painting": { question: "Can you coat a basement floor?", answer: "Yes. The concrete is cleaned and prepared, moisture is checked, and an epoxy or urethane floor coating is applied." },
  "/services/painting/exterior-painting": { question: "Why does my new color look lighter outside?", answer: "Daylight is much brighter than indoor light. Test large samples on the house before buying gallons." },
  "/services/painting/plaster-repair": { question: "How long does a full skim coat take?", answer: "Several days for a room, since each coat has to set or dry before the next and the last one is sanded." },
  "/services/painting/apartment-painting": { question: "Why does my bathroom ceiling keep peeling?", answer: "Usually poor ventilation. A mildew-resistant paint helps, but a fan that actually vents is the real fix." },
};
for (const [p, b] of Object.entries(more)) addPainting[p]?.blocks.push(b);
for (const [p, f] of Object.entries(moreFaq)) addPainting[p]?.faqs.push(f);

const last: Record<string, CopyBlock> = {
  "/services/painting": {
    h2: "Who does the work",
    paragraphs: [
      "Painting crews here are usually two or three people. One cuts in while another rolls, and on big prep days a third handles patching. We keep the same crew on a job from start to finish when we can, so nobody has to relearn which outlets are dead or which closet holds the leftover paint.",
    ],
  },
  "/services/painting/interior-painting": {
    h2: "Old shellac and varnished woodwork",
    paragraphs: [
      "Some apartments still have original stained trim under a dark, crazed varnish. Painting over it is possible after a deglossing wash, a scuff sand and a shellac-based primer, which also stops old knots and stains from bleeding. If the wood is worth keeping natural, refinishing is a separate job and we say so before anyone opens a can.",
    ],
  },
  "/services/painting/commercial-painting": {
    h2: "Lobby finishes people notice",
    paragraphs: [
      "A lobby gets judged in the few seconds it takes to walk to the elevator. Ceilings with water stains, chipped door frames by the mailboxes and smudged walls next to the buzzer panel are what visitors see. Spot work in those zones between full repaints keeps the space presentable. Decorative finishes, like a painted wainscot line or a contrasting trim color, can make an older lobby feel cared for at modest cost. We mock up any new scheme on a board so the managing agent or board can approve it before work begins.",
    ],
  },
  "/services/painting/cabinet-painting": {
    h2: "Choosing a cabinet color",
    paragraphs: [
      "White and off-white remain the most requested, but pure bright white can look stark next to warm wood floors and butcher block. A soft off-white or a gray with some warmth tends to sit better in older kitchens. Darker colors such as navy and deep green hide fingerprints near handles. Whatever the shade, choose it under the kitchen's own lighting, because under-cabinet LEDs change color more than most people expect. Ask for a sample door, or at least a painted board, before committing to the whole kitchen.",
    ],
  },
  "/services/painting/drywall": {
    h2: "Access panels and future repairs",
    paragraphs: [
      "Plumbing valves, cleanouts and junction boxes need to stay reachable after a wall closes. Instead of burying them, we frame and set a flush access panel that can be painted to match. It is far cheaper than cutting open a finished wall later. In bathrooms, a panel on the back side of a tub wall, often inside a closet, lets a plumber reach the valve without touching tile. Mark the location on your plans or photos before the board goes up.",
    ],
  },
  "/services/painting/plaster-repair": {
    h2: "Patching after electrical work",
    paragraphs: [
      "Rewiring an old apartment leaves channels and holes across plaster walls. Electricians cut what they need; filling it neatly is a different skill. We back larger openings, fill in layers with setting compound and finish to match the surrounding texture.",
    ],
  },
  "/services/painting/exterior-painting": {
    h2: "Gutters, leaders and downspouts",
    paragraphs: [
      "Aluminum gutters and leaders take paint well once cleaned and primed with a product made for metal. Galvanized steel needs a primer for galvanized surfaces, or paint peels in sheets.",
    ],
  },
  "/services/painting/wallpaper-installation": {
    h2: "Paper in rentals",
    paragraphs: [
      "Tenants who want pattern without losing a deposit often choose a non-woven paper that strips dry at move-out. Get the landlord's written permission anyway.",
    ],
  },
  "/services/painting/power-washing": {
    h2: "Dumpster pads and trash areas",
    paragraphs: [
      "Restaurant and building trash areas build up grease and odor fast. Hot water, a degreaser and regular scheduling keep them under control, with wash water directed away from storm drains.",
    ],
  },
  "/services/painting/apartment-painting": {
    h2: "Leftover paint",
    paragraphs: ["We leave labeled leftover paint for touch-ups, and take empty cans with us rather than using building trash."],
  },
};
for (const [p, b] of Object.entries(last)) addPainting[p]?.blocks.push(b);

const lastFaq: Record<string, { question: string; answer: string }[]> = {
  "/services/painting/exterior-painting": [{ question: "Should my front door be glossy?", answer: "A semi-gloss or gloss door looks crisp and wipes clean, but it shows dents and brush marks, so the prep has to be careful." }],
  "/services/painting/commercial-painting": [{ question: "Who picks colors for a co-op lobby?", answer: "Usually the board or a design committee, working with the managing agent. We provide painted sample boards for them to review in the actual light." }],
  "/services/painting/cabinet-painting": [
    { question: "Can you paint just the lower cabinets?", answer: "Yes. Two-tone kitchens with darker lowers and lighter uppers are common, and painting only one set shortens the job." },
    { question: "What about the cabinet sides next to the fridge?", answer: "Exposed end panels are painted with the boxes. Panels hidden behind appliances are usually left alone unless you ask." },
    { question: "Do you touch up chips later?", answer: "We leave a labeled container of the finish so small chips can be filled. Larger damage is best sanded and recoated on that door." },
  ],
  "/services/painting/drywall": [{ question: "Can you add an access panel to an existing wall?", answer: "Yes. The opening is cut, framed and fitted with a flush panel that is painted to blend with the wall." }],
  "/services/painting/wallpaper-installation": [{ question: "Is non-woven paper easier to remove later?", answer: "Generally yes. Most non-woven papers strip off dry in full sheets, leaving little paste behind." }],
  "/services/painting/power-washing": [
    { question: "How often should a restaurant sidewalk be washed?", answer: "It depends on traffic and spills. Busy food businesses often book weekly or biweekly, while quieter storefronts may need it monthly." },
    { question: "Do you seal pavers after washing?", answer: "We can, once they are fully dry and the joints are re-sanded." },
  ],
};
for (const [p, fs] of Object.entries(lastFaq)) addPainting[p]?.faqs.push(...fs);
