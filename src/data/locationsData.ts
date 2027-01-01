export interface BoroughSection {
  heading: string;
  paragraphs: string[];
  links?: { text: string; href: string }[];
}

export interface BoroughNeighborhoodNote {
  name: string;
  /** Link to an existing /locations/{borough}/{neighborhood} page, when one exists. */
  href?: string;
  note: string;
}

/** Badge, headline and description for one SectionHeader on a borough page. `highlight` is appended to `headline` in red. */
export interface BoroughSectionLabel {
  badge: string;
  headline: string;
  highlight: string;
  description: string;
}

/**
 * Per-borough wording for the parts of the page that used to be shared template copy
 * (hero labels, section headers, link columns, closing CTA). Each borough has its own text
 * so the five pages do not repeat each other.
 */
export interface BoroughPageText {
  /** Shown after the license number in the hero badge. */
  heroTag: string;
  /** Hero estimate button text. */
  estimateCta: string;
  /** Label above the neighborhood chips in the hero. */
  neighborhoodsLead: string;
  considerations: BoroughSectionLabel;
  services: BoroughSectionLabel;
  neighborhoods: BoroughSectionLabel;
  faq: BoroughSectionLabel;
  /** Hand-written link columns. Keep every target; anchor text and order differ per borough on purpose. */
  linkColumns: { heading: string; links: { text: string; href: string }[] }[];
  cta: {
    eyebrow: string;
    heading: string;
    /** {name}, {address} and {license} come from src/config/business.ts; {emergency} is replaced by `emergency` only when business.emergency247 is true. */
    body: string;
    emergency: string;
    button: string;
  };
}

export interface BoroughData {
  slug: string;
  boroughName: string;
  title: string;
  metaDesc: string;
  h1: string;
  intro: string;
  /** Short summary used on the /locations index card. */
  summary: string;
  neighborhoods: string[];
  /** Long-form borough copy: housing stock, common problems, most requested services, landmark/flood/DOT rules. */
  sections: BoroughSection[];
  neighborhoodNotes: BoroughNeighborhoodNote[];
  localBuildingConsiderations: {
    title: string;
    description: string;
  }[];
  primaryServices: {
    title: string;
    description: string;
    href: string;
  }[];
  /** Only real, owner-confirmed projects belong here. Left empty until the owner supplies them. */
  recentProjects: {
    title: string;
    location: string;
    scope: string;
    href: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  pageText: BoroughPageText;
  image: string;
}

export const locationsData: Record<string, BoroughData> = {
  "bronx": {
    slug: "bronx",
    boroughName: "The Bronx",
    title: "General Contractor Bronx | Mega Contracting NY Group",
    metaDesc: "Bronx contractor based at 3044 Radcliff Ave: brick pointing, flat roofs, parapets, Local Law 11 repairs and DOT sidewalk work across the borough.",
    h1: "Licensed NYC General Contractor Serving The Bronx",
    intro: "This is our home borough: the office sits at 3044 Radcliff Ave in the northeast Bronx. Bronx jobs run from prewar apartment buildings along the Grand Concourse to brick one- and two-family houses in Throgs Neck, Pelham Bay and Morris Park, and stone houses on the Riverdale hills. We handle exterior repair, roofing, masonry, sidewalks, waterproofing and interior renovation across the borough.",
    summary: "Home borough for our office. Prewar walk-ups and Art Deco apartment houses on the Concourse side, brick rows and frame homes toward the Sound, stone houses in Riverdale. Typical calls: repointing, flat roofs, parapets, DOT sidewalk notices and FISP repairs.",
    neighborhoods: [
      "Riverdale", "Throgs Neck", "Morris Park", "Williamsbridge", "Baychester",
      "Pelham Bay", "City Island", "Country Club", "Woodlawn", "Grand Concourse",
      "Kingsbridge", "Soundview", "Fordham", "Norwood"
    ],
    sections: [
      {
        heading: "Bronx buildings we work on, from Concourse walk-ups to Riverdale stone houses",
        paragraphs: [
          "Most of the South and West Bronx was built up in the first decades of the twentieth century, after the subway lines reached the borough. That left long rows of five- and six-story walk-ups and larger elevator apartment buildings in Mott Haven, Highbridge, Morrisania, Fordham, Kingsbridge and along the Grand Concourse, where many buildings carry Art Deco brick and terra cotta detail. These are solid masonry buildings: brick facades, steel lintels over the windows, parapets at the roofline and flat roofs that drain to interior leaders.",
          "East of the Bronx River the pattern changes. Throgs Neck, Pelham Bay, Morris Park, Williamsbridge and Baychester are mostly one- to three-family houses: brick rowhouses, some in long attached rows and some semi-detached, free-standing frame houses clad in siding or stucco, and small mixed-use buildings with stores on the ground floor along the commercial avenues. Riverdale and Fieldston in the northwest add large stone, brick and Tudor-style houses on steep lots, next to mid-century co-op towers. City Island has older wood-frame houses close to the water.",
          "Each of these building types fails in its own way, so the first visit is about identifying how the wall is built (solid brick, brick veneer over a frame, stucco on block or on wood) before anyone prices a repair."
        ]
      },
      {
        heading: "Why Bronx parapets, lintels and flat roofs give out first",
        paragraphs: [
          "On the prewar apartment buildings the recurring problems sit at the top of the wall and around the openings. Parapets take weather on both faces and crack or lean. Coping stones loosen. Steel lintels rust, swell and crack the brick above windows. Old repairs made with hard cement mortar pull away from softer brick. The flat roofs on these buildings often hold water around clogged drains, and the flashing where the roof meets the parapet is one of the most common leak sources we find.",
          "Many of these buildings are rentals, so the same problems also arrive as paperwork: HPD violations for leaks and damaged plaster inside apartments, DOB or OATH (ECB) violations for facade and parapet conditions, and, on anything over six stories, a Local Law 11 (FISP) report that classifies the facade as safe, SWARMP (safe for now, with repairs due before the next cycle) or unsafe.",
          "The one- and two-family houses farther east have a shorter but steady list: front stoops and steps with crumbling concrete, sidewalks cracked or lifted enough to draw a DOT notice, flat roofs over rear extensions that leak at the seams, stucco cracking on frame houses, and water in basements after heavy rain."
        ]
      },
      {
        heading: "What Bronx owners hire us for most: pointing, roofs, sidewalks and Local Law 11",
        paragraphs: [
          "Brick pointing and masonry repair come first, because open mortar joints and cracked lintels are what let water into the walls of the older buildings. Roofing is next: most Bronx apartment buildings and many house extensions have flat roofs, and those need flashing repairs, drain work or a full replacement every couple of decades.",
          "Sidewalk work is a steady third. New York City makes owners responsible for the sidewalk along their building, and a DOT violation or a trip-and-fall claim usually prompts the call. Local Law 11 repairs come from owners and managers of the larger buildings on the Concourse and in the West Bronx once their engineer files a report. Waterproofing, painting and stucco round out the list, mostly on houses."
        ],
        links: [
          { text: "Roofing in the Bronx", href: "/services/roofing-services/roofing-bronx" },
          { text: "Brick pointing in the Bronx", href: "/services/masonry-work/brick-pointing-bronx" },
          { text: "Masonry in the Bronx", href: "/services/masonry-work/masonry-bronx" },
          { text: "Sidewalk contractor in the Bronx", href: "/services/sidewalk/sidewalk-bronx" },
          { text: "Local Law 11 repairs in the Bronx", href: "/services/violations/local-law-11-bronx" },
          { text: "Waterproofing in the Bronx", href: "/services/waterproofing/waterproofing-bronx" },
          { text: "Stucco in the Bronx", href: "/services/stucco/stucco-bronx" },
          { text: "Painting in the Bronx", href: "/services/painting/painting-bronx" },
          { text: "Paver patios in the Bronx", href: "/services/masonry-work/pavers-patios-bronx" }
        ]
      },
      {
        heading: "Bronx historic districts, flood zones and street permits",
        paragraphs: [
          "Several parts of the Bronx are designated historic districts, among them the Grand Concourse, Mott Haven, Longwood and Fieldston historic districts, plus individually landmarked buildings. Changing the exterior of a landmarked Bronx building usually takes an LPC permit first, and the Commission's staff look at details such as mortar color, brick, windows and railings. We check the address on the LPC map before pricing work that changes how a facade looks.",
          "The Bronx has a long shoreline on the East River, Long Island Sound and the Hutchinson and Bronx rivers. Parts of City Island, Throgs Neck, Edgewater Park, Soundview and Hunts Point fall in FEMA flood zones, which can limit how a basement or ground floor is rebuilt and what may be installed under the design flood elevation. The city's online Flood Hazard Mapper shows whether a given lot is affected.",
          "Anything at the curb goes through the Department of Transportation: new sidewalk flags and curbs are poured under a DOT permit and built to DOT's standards. Tree-root damage in front of a one-, two- or three-family home is a separate case, because the Parks Department's Trees & Sidewalks program takes on those repairs rather than DOT citing the owner. Sidewalk sheds, containers on the street and work that blocks part of the sidewalk can each need their own DOB or DOT permit, and we include those in the scope when they apply."
        ]
      }
    ],
    neighborhoodNotes: [
      { name: "Riverdale", href: "/locations/bronx/riverdale", note: "Stone and Tudor houses on steep lots and co-op buildings along the parkway: retaining walls, slate roofs, drainage and facade work." },
      { name: "Throgs Neck", href: "/locations/bronx/throgs-neck", note: "Waterfront brick and frame houses on the peninsula: flood-aware basement work, stoops, roofs and sidewalks." },
      { name: "Morris Park", href: "/locations/bronx/morris-park", note: "Attached and semi-detached brick houses near Morris Park Avenue: front steps, rear flat roofs and brick pointing." },
      { name: "Williamsbridge and Baychester", href: "/locations/bronx/williamsbridge-baychester", note: "Early-1900s frame houses and small apartment buildings off White Plains Road: roofing, siding, stucco and sidewalks." },
      { name: "Pelham Bay", note: "Rowhouses and semi-detached brick homes near the bay and the park: brick pointing, flat roofs and front steps." },
      { name: "City Island", note: "Older wood-frame houses close to the water: siding, roofs and basement work planned around flood elevations." },
      { name: "Grand Concourse", note: "Prewar Art Deco apartment buildings, many inside the historic district: parapets, lintels, facade work and FISP repairs." },
      { name: "Kingsbridge and Fordham", note: "Walk-ups and elevator buildings: parapets, flat roofs, fire escapes and brick repair." },
      { name: "Norwood and Woodlawn", note: "A mix of apartment buildings and one- and two-family houses: roofing, masonry and sidewalk work." },
      { name: "Soundview", note: "Houses and apartment complexes near the Bronx River and the Sound: waterproofing, sidewalks and masonry." },
      { name: "Country Club", note: "Detached houses on larger lots near Eastchester Bay: patios, retaining walls, roofs and drainage." }
    ],
    localBuildingConsiderations: [
      {
        title: "Prewar Masonry & Freeze-Thaw Damage",
        description: "Water that gets into open mortar joints freezes and expands each winter, loosening brick on parapets and upper walls first. Repointing uses a mortar softer than the brick, matched to the original where the building calls for it."
      },
      {
        title: "Flat Roof Ponding & Drainage",
        description: "Older Bronx roofs often lack enough slope to the drains, and cast-iron leaders clog. Fixing it can mean tapered insulation to add pitch, new drains and new flashing at the parapets, not just a new membrane."
      },
      {
        title: "NYC DOT Sidewalk Violations",
        description: "The sidewalk along a property is the owner's to maintain. We pull the DOT permit, replace the squares named in the violation to DOT specifications and hand over the paperwork used to clear it."
      }
    ],
    primaryServices: [
      { title: "Roofing Contractor Bronx", description: "Flat roof repair and replacement, leak tracing, shingle roofs and flashing.", href: "/services/roofing-services" },
      { title: "Masonry & Brick Pointing", description: "Repointing, facade repair, lintels and parapet rebuilding.", href: "/services/masonry-work" },
      { title: "Chimney Repair Bronx", description: "Chimney rebuilds, crowns, caps and flashing.", href: "/services/masonry-work/chimney-caps-rebuilds" },
      { title: "DOT Sidewalk Violation Removal", description: "DOT permit, concrete replacement and the paperwork to clear the notice.", href: "/services/concrete-services/dot-violation-removal" },
      { title: "Bronx Home Renovation", description: "Kitchens, bathrooms and basements in houses and apartments.", href: "/services/home-renovation" }
    ],
    recentProjects: [],
    faqs: [
      {
        question: "Where is Mega Contracting NY Group located in the Bronx?",
        answer: "In the northeast of the borough, at 3044 Radcliff Ave, Bronx, NY 10469. We take jobs across the whole Bronx, from Riverdale and Kingsbridge in the west to Throgs Neck and City Island in the east."
      },
      {
        question: "Can you take care of DOB permits for a Bronx job?",
        answer: "Yes. When a job needs a DOB permit, we coordinate the filing with the licensed architect or engineer of record, schedule the required inspections and close out the permit when the work is done. Many repairs, such as most repointing and roof recovering, do not need a full DOB filing; we tell you which applies before work starts."
      },
      {
        question: "How does clearing a DOT sidewalk violation work in the Bronx?",
        answer: "We look at the violation and the flagged squares, pull a DOT sidewalk permit, remove and re-pour the defective sections to DOT specifications, and give you the documents needed to request the dismissal inspection. Timing depends on permit processing and weather, so we give you a schedule once we have seen the sidewalk."
      },
      {
        question: "My building is in the Grand Concourse Historic District. What changes?",
        answer: "Exterior work that changes the look of a landmarked building, such as replacing windows, rebuilding a parapet or repointing large areas, generally needs a Landmarks Preservation Commission permit first. LPC reviews materials and details, so mortar color, brick and window profiles are matched to what is there. Plan for that review in the schedule."
      },
      {
        question: "Is my Bronx building covered by Local Law 11?",
        answer: "It is if the building is more than six stories tall. DOB runs the rule as its Facade Inspection & Safety Program (FISP): an engineer or architect acting as the inspector files the report, and we carry out the repairs it lists. Local Law 49, passed in 2025, lets DOB set the length of the inspection cycle by rule from October 2026, so confirm your building's filing window with DOB or your inspector."
      },
      {
        question: "A street tree lifted the sidewalk in front of my house. Do I have to pay to fix it?",
        answer: "For one-, two- and three-family homes, sidewalk damage caused by City street tree roots is handled by NYC Parks through its Trees & Sidewalks program, and DOT does not cite the owner for that damage. Damage not caused by a tree, or on larger buildings, is the owner's responsibility."
      }
    ],
    pageText: {
      heroTag: "Based in the Bronx",
      estimateCta: "Book a Bronx Site Visit",
      neighborhoodsLead: "Where in the Bronx we work:",
      considerations: {
        badge: "Before We Price It",
        headline: "Three Conditions Behind Most",
        highlight: "Bronx Repairs",
        description: "Freeze-thaw damage in old masonry, roofs that hold water, and the city's sidewalk rules shape the scope of a large share of Bronx jobs."
      },
      services: {
        badge: "Bronx Services",
        headline: "Start With the Trade",
        highlight: "Your Building Needs",
        description: "Pick the card closest to the problem; each one opens a page that walks through the work and what changes the cost."
      },
      neighborhoods: {
        badge: "Bronx Neighborhoods",
        headline: "Block by Block in",
        highlight: "The Bronx",
        description: "Building types change quickly between the Concourse, the East Bronx and Riverdale. Underlined names have a full neighborhood page."
      },
      faq: {
        badge: "Bronx FAQ",
        headline: "Questions Bronx Owners",
        highlight: "Ask Before Hiring",
        description: "Our office location, DOB filings, DOT sidewalk notices, the Grand Concourse district, FISP and street-tree damage."
      },
      linkColumns: [
        {
          heading: "Citywide pages Bronx owners use",
          links: [
            { text: "Violation removal: HPD, DOB, OATH", href: "/services/violations" },
            { text: "Local Law 11 facade work", href: "/services/violations/local-law-11" },
            { text: "Sidewalk contractor", href: "/services/sidewalk" },
            { text: "Waterproofing", href: "/services/waterproofing" },
            { text: "Painting", href: "/services/painting" },
            { text: "Apartment renovation", href: "/services/home-renovation/apartment-renovation" },
            { text: "Commercial and mixed-use work", href: "/services/commercial" },
            { text: "Brownstone restoration", href: "/brownstone-restoration" }
          ]
        },
        {
          heading: "Landlords, managers and boards",
          links: [
            { text: "Rental building owners", href: "/landlords" },
            { text: "Property management firms", href: "/property-managers" },
            { text: "Co-op boards", href: "/co-op-condo-boards" },
            { text: "Book a free estimate", href: "/free-estimate" }
          ]
        },
        {
          heading: "Other boroughs",
          links: [
            { text: "Manhattan", href: "/locations/manhattan" },
            { text: "Queens", href: "/locations/queens" },
            { text: "Brooklyn", href: "/locations/brooklyn" },
            { text: "Staten Island", href: "/locations/staten-island" },
            { text: "Every borough we serve", href: "/locations" },
            { text: "Full list of services", href: "/services" },
            { text: "About the company", href: "/about" }
          ]
        },
        {
          heading: "Read before you call",
          links: [
            { text: "Look up violations on your building", href: "/blog/nyc-violation-lookup" },
            { text: "Clearing a DOB violation", href: "/blog/how-to-remove-a-dob-violation" },
            { text: "DOT sidewalk notices explained", href: "/blog/nyc-sidewalk-violation-guide" },
            { text: "Tracing a wall leak", href: "/blog/why-is-my-wall-leaking" },
            { text: "Verifying a contractor's license", href: "/blog/how-to-check-a-contractor-license-nyc" }
          ]
        }
      ],
      cta: {
        eyebrow: "Our Home Borough",
        heading: "Bronx Jobs, Run From a Bronx Office",
        body: "{name} works out of {address} under {license}, with liability insurance{emergency}. To set up a visit, send the address, a few photos and any HPD, DOB or DOT paperwork you have received.",
        emergency: " and 24/7 emergency dispatch",
        button: "Book the Visit"
      }
    },
    image: "/assets/service-photos/locations-bronx-r1.webp"
  },

  "brooklyn": {
    slug: "brooklyn",
    boroughName: "Brooklyn",
    title: "General Contractor Brooklyn | Mega Contracting NY Group",
    metaDesc: "Brooklyn contractor for brownstones and rowhouses: facade and stoop repair, brick pointing, flat roofs, waterproofing and sidewalks, in landmark areas too.",
    h1: "Licensed Brooklyn General Contractor & Brownstone Restoration",
    intro: "Brooklyn has more nineteenth-century rowhouses than any other borough, and much of our Brooklyn work is on them: brownstone and brick facades, stoops, cornices and the flat roofs behind them. Farther south we work on attached brick two-family houses with garages under the front room, and in North Brooklyn on frame houses, walk-ups and converted lofts.",
    summary: "Nineteenth-century rowhouses from Brooklyn Heights to Bed-Stuy, frame houses up in Bushwick and Greenpoint, garage-under two-families toward the bays. Owners mostly call about brownstone fronts, stoops, rowhouse roofs, wet basements and sidewalks.",
    neighborhoods: [
      "Park Slope", "Brooklyn Heights", "Bedford-Stuyvesant", "Bay Ridge", "Bushwick",
      "Bensonhurst", "Sheepshead Bay", "Canarsie", "Carroll Gardens", "Cobble Hill",
      "Crown Heights", "Greenpoint", "Williamsburg", "Flatbush"
    ],
    sections: [
      {
        heading: "Brooklyn's building types: brownstone rows, frame houses and garage-under two-families",
        paragraphs: [
          "Brownstone Brooklyn runs in a wide arc from Brooklyn Heights, Cobble Hill and Carroll Gardens through Park Slope, Fort Greene and Clinton Hill to Bedford-Stuyvesant and Crown Heights. These are mostly rowhouses built in the second half of the 1800s, three or four stories over a raised basement, with a brownstone, brick or limestone front, a stoop to the parlor floor, a cornice at the top and a nearly flat roof that drains to the back.",
          "North Brooklyn is different. Bushwick, Williamsburg and Greenpoint have many wood-frame rowhouses, some now covered in vinyl siding, aluminum or stucco, alongside brick tenements and factory and warehouse buildings converted to apartments. Bay Ridge and Sunset Park have long blocks of early-twentieth-century limestone and brick rowhouses. Flatbush has detached Victorian frame houses in Ditmas Park and Prospect Park South, plus prewar apartment buildings along the main avenues.",
          "Southern Brooklyn (Bensonhurst, Gravesend, Marine Park, Canarsie, Sheepshead Bay) is mostly brick two-family houses, attached or in semi-detached pairs, many with a garage tucked under the front room and a flat roof. Prewar elevator buildings line Ocean Parkway and Eastern Parkway."
        ]
      },
      {
        heading: "What wears out first on a Brooklyn rowhouse",
        paragraphs: [
          "Brownstone is a sandstone that was often set with its layers facing out, so water gets behind the face and the stone peels off in sheets. Earlier repairs with cement patch often trap more water and fail along the edges. On the same houses we see wood and sheet-metal cornices that have rotted or rusted, stoops whose stone or concrete treads have cracked and whose iron railings have rusted into the masonry, and rear brick walls that have never been repointed.",
          "Rowhouses share party walls, so roof leaks are often at the joint with the neighbor's roof or at the parapet between houses. Getting the flashing right at those lines matters more than the membrane on the rest of the roof.",
          "In southern Brooklyn the problems are water from both directions: tired flat roofs and failed flashing above, and below-grade garages and basements that take on water in heavy rain or, closer to the bays, from high tides and storm surge. Sidewalk violations, cracked driveways and front-yard paving come up on almost every block. Larger apartment buildings deal with Local Law 11 reports, and rental buildings with HPD violations."
        ]
      },
      {
        heading: "Why Brooklyn owners call: facades and stoops first, then roofs and basements",
        paragraphs: [
          "Brownstone restoration and brick pointing lead the list, because the facade is what fails first on a nineteenth-century rowhouse and what neighbors and buyers notice. Roofing is close behind, mostly flat roofs on rowhouses and attached houses where the leak is at a party wall, skylight or rear parapet.",
          "Waterproofing comes up most in southern Brooklyn and in the low-lying blocks near Gowanus and Red Hook, where basements and garages sit close to the water table. Sidewalk work follows DOT violations and the start of a sale. Stucco and painting are common on the frame houses of North Brooklyn, and paver patios and front-yard paving on the attached houses farther south."
        ],
        links: [
          { text: "Brownstone restoration in Brooklyn", href: "/services/masonry-work/brownstone-restoration-brooklyn" },
          { text: "Brick pointing in Brooklyn", href: "/services/masonry-work/brick-pointing-brooklyn" },
          { text: "Masonry in Brooklyn", href: "/services/masonry-work/masonry-brooklyn" },
          { text: "Roofing in Brooklyn", href: "/services/roofing-services/roofing-brooklyn" },
          { text: "Waterproofing in Brooklyn", href: "/services/waterproofing/waterproofing-brooklyn" },
          { text: "Sidewalk contractor in Brooklyn", href: "/services/sidewalk/sidewalk-brooklyn" },
          { text: "Local Law 11 repairs in Brooklyn", href: "/services/violations/local-law-11-brooklyn" },
          { text: "Stucco in Brooklyn", href: "/services/stucco/stucco-brooklyn" },
          { text: "Painting in Brooklyn", href: "/services/painting/painting-brooklyn" },
          { text: "Paver patios in Brooklyn", href: "/services/masonry-work/pavers-patios-brooklyn" }
        ]
      },
      {
        heading: "Brooklyn landmark districts, Sandy flood zones and sidewalk permits",
        paragraphs: [
          "Brooklyn Heights was the first historic district New York City designated, and Brooklyn now has many more, including Park Slope, Cobble Hill, Carroll Gardens, Fort Greene, Clinton Hill, Stuyvesant Heights, Prospect Lefferts Gardens, Crown Heights North and Ditmas Park, along with individual landmarks. On a landmarked house, facade, stoop, cornice, window and visible rooftop work generally has to be permitted by the Landmarks Preservation Commission before it begins. Commission staff review the materials, color and tooling of patches and new stone, so we plan the mockups and submittals into the schedule.",
          "Hurricane Sandy's surge in October 2012 flooded the low ground along the harbor, the Gowanus Canal, Coney Island Creek and Jamaica Bay, including parts of Red Hook, Coney Island, Sheepshead Bay, Gerritsen Beach, Manhattan Beach and Canarsie. FEMA maps many of those lots as flood zones, and that controls how a basement or ground floor there can be rebuilt. Look up a specific address on NYC's Flood Hazard Mapper to see its zone.",
          "Sidewalk and curb replacement in Brooklyn is done under a DOT permit, to DOT's concrete specifications. When the damage comes from a street tree's roots in front of a one-, two- or three-family house, it falls to NYC Parks and its Trees & Sidewalks program instead of the owner. Scaffolding over a sidewalk, a container at the curb or a sidewalk shed for facade work can each need their own permit; we list them in the estimate when they apply."
        ]
      }
    ],
    neighborhoodNotes: [
      { name: "Park Slope", href: "/locations/brooklyn/park-slope", note: "Brownstone, brick and Romanesque rowhouses, much of it in the historic district: facades, stoops, cornices and flat roofs." },
      { name: "Bedford-Stuyvesant", href: "/locations/brooklyn/bedford-stuyvesant", note: "Long blocks of nineteenth-century brownstone, brick and limestone rowhouses, many landmarked and family-owned." },
      { name: "Bay Ridge", href: "/locations/brooklyn/bay-ridge", note: "Limestone rowhouses on the side streets and larger houses on Shore Road: stone repair, roofs and waterproofing." },
      { name: "Bushwick", href: "/locations/brooklyn/bushwick", note: "Frame rowhouses under siding or stucco, brick tenements and converted lofts: stucco, siding, roofs and pointing." },
      { name: "Bensonhurst", href: "/locations/brooklyn/bensonhurst", note: "Attached and semi-detached brick two- and three-family houses: stoops, flat roofs, pointing and front-yard paving." },
      { name: "Canarsie, Flatlands and Marine Park", href: "/locations/brooklyn/canarsie-flatlands-marine-park", note: "Attached brick homes with garages under, close to Jamaica Bay: roofs, garage and basement waterproofing." },
      { name: "Sheepshead Bay", href: "/locations/brooklyn/sheepshead-bay", note: "Houses and walk-ups around the inlet, exposed to salt air and flooding: roofs, siding, stucco and flood-zone repairs." },
      { name: "Brooklyn Heights, Cobble Hill and Carroll Gardens", note: "Landmarked rowhouses: brownstone repair, stoops, cornices and LPC-reviewed facade work." },
      { name: "Crown Heights and Flatbush", note: "Rowhouses, detached Victorians and prewar apartment buildings: facades, roofs and FISP work on the larger buildings." },
      { name: "Williamsburg and Greenpoint", note: "Frame houses, brick tenements and converted industrial buildings: siding, stucco, roofs and masonry." }
    ],
    localBuildingConsiderations: [
      {
        title: "Brownstone & Sandstone Deterioration",
        description: "Water behind the face of brownstone makes it peel in layers. We cut back loose stone, pin larger repairs where needed and rebuild the face with a restoration mortar that matches the color and texture of the original."
      },
      {
        title: "Landmarks Preservation Commission (LPC) Review",
        description: "Exterior work in Brooklyn's historic districts generally needs LPC approval. Patch color, mortar joints, stone tooling and cornice profiles are matched to the existing building and reviewed before the work is done."
      },
      {
        title: "Party Walls & Roof Transitions",
        description: "Rowhouse roofs meet the neighbor's roof at the party wall. Flashing and counter-flashing at that line, and at the rear parapet, decide whether water stays out of both houses."
      }
    ],
    primaryServices: [
      { title: "Brownstone Facade Restoration", description: "Brownstone patching, pinning and resurfacing, with LPC submittals where required.", href: "/services/masonry-work/facade-restoration" },
      { title: "Stoop & Entry Stair Repair", description: "Stoop rebuilding, tread and riser repair, and iron railing restoration.", href: "/services/masonry-work/steps-repair-construction" },
      { title: "Brooklyn Flat Roofing", description: "Rowhouse flat roofs, flashing at party walls, and skylight replacement.", href: "/services/roofing-services/flat-roofing" },
      { title: "FISP Facade Repairs, Brooklyn", description: "The repairs a Local Law 11 report lists for Brooklyn buildings over six stories.", href: "/services/violations/local-law-11" },
      { title: "Interior Renovation", description: "Kitchens, bathrooms and full-floor renovations in rowhouses and apartments.", href: "/services/home-renovation" }
    ],
    recentProjects: [],
    faqs: [
      {
        question: "Do you work in Brooklyn historic districts?",
        answer: "Yes. Before exterior work on a landmarked house we prepare what the Landmarks Preservation Commission needs to review, such as photos, material samples and repair details, and we match mortar color, joint profile and stone texture to the existing facade."
      },
      {
        question: "How long does a brownstone stoop restoration take?",
        answer: "It depends on how much of the stoop is sound, whether the structure under the treads needs rebuilding, whether LPC review is required, and the weather, since stone patching needs temperatures above freezing. You get a schedule once the stoop has been opened up and inspected."
      },
      {
        question: "Why does my rowhouse roof leak near the neighbor's house?",
        answer: "The joint between two rowhouse roofs, at the party wall, is a common leak point. Flashing there can be torn, buried under coats of roof coating or never properly lapped. The repair is usually new flashing and counter-flashing at that line, sometimes coordinated with the neighbor."
      },
      {
        question: "Is my Brooklyn basement in a flood zone?",
        answer: "Search the address on the Flood Hazard Mapper the city publishes online. Parts of Red Hook, Coney Island, Sheepshead Bay, Gerritsen Beach and Canarsie, among others, sit in FEMA flood zones. The zone limits which materials can be used below the flood elevation and can affect insurance, so it is worth knowing before a basement renovation."
      },
      {
        question: "Do I need a permit to repair my Brooklyn sidewalk?",
        answer: "Yes. Sidewalk replacement anywhere in the five boroughs needs a DOT permit, and the new concrete has to match DOT specifications. We pull the permit as part of the job."
      }
    ],
    pageText: {
      heroTag: "Brownstone and rowhouse work",
      estimateCta: "Get a Brooklyn Quote",
      neighborhoodsLead: "Brooklyn neighborhoods on our schedule:",
      considerations: {
        badge: "Rowhouse Realities",
        headline: "What Every Brooklyn",
        highlight: "Rowhouse Job Plans For",
        description: "Soft brownstone, Landmarks review and shared party-wall roofs come up again and again on Brooklyn rowhouses."
      },
      services: {
        badge: "Core Brooklyn Work",
        headline: "Trades Brooklyn Owners",
        highlight: "Hire Us For",
        description: "These are the jobs rowhouse owners book most. Each linked page describes the method, the sequence and the cost drivers."
      },
      neighborhoods: {
        badge: "Neighborhood Notes",
        headline: "Brooklyn, From the Heights",
        highlight: "to the Bay",
        description: "A short note on the housing and typical repairs in each area; underlined names open a dedicated page."
      },
      faq: {
        badge: "Brooklyn FAQ",
        headline: "Brownstone, Roof and",
        highlight: "Basement Questions",
        description: "What changes in a historic district, stoop timelines, party-wall leaks, flood zones and sidewalk permits."
      },
      linkColumns: [
        {
          heading: "More services for Brooklyn owners",
          links: [
            { text: "Brownstone restoration", href: "/brownstone-restoration" },
            { text: "Waterproofing", href: "/services/waterproofing" },
            { text: "Local Law 11 repairs", href: "/services/violations/local-law-11" },
            { text: "Violation removal", href: "/services/violations" },
            { text: "Sidewalk work", href: "/services/sidewalk" },
            { text: "Exterior painting", href: "/services/painting" },
            { text: "Floor-through and apartment renovation", href: "/services/home-renovation/apartment-renovation" },
            { text: "Commercial contractor", href: "/services/commercial" }
          ]
        },
        {
          heading: "If you manage or rent out property",
          links: [
            { text: "Landlords", href: "/landlords" },
            { text: "Property managers", href: "/property-managers" },
            { text: "Condo and co-op boards", href: "/co-op-condo-boards" },
            { text: "Free estimate", href: "/free-estimate" }
          ]
        },
        {
          heading: "Neighboring boroughs",
          links: [
            { text: "Queens", href: "/locations/queens" },
            { text: "Staten Island", href: "/locations/staten-island" },
            { text: "Manhattan", href: "/locations/manhattan" },
            { text: "The Bronx", href: "/locations/bronx" },
            { text: "All NYC service areas", href: "/locations" },
            { text: "All services", href: "/services" },
            { text: "About us", href: "/about" }
          ]
        },
        {
          heading: "Guides",
          links: [
            { text: "Why is my wall leaking?", href: "/blog/why-is-my-wall-leaking" },
            { text: "NYC sidewalk violation guide", href: "/blog/nyc-sidewalk-violation-guide" },
            { text: "How to look up violations", href: "/blog/nyc-violation-lookup" },
            { text: "How to remove a DOB violation", href: "/blog/how-to-remove-a-dob-violation" },
            { text: "How to check a contractor's license", href: "/blog/how-to-check-a-contractor-license-nyc" }
          ]
        }
      ],
      cta: {
        eyebrow: "Brooklyn Estimates",
        heading: "Facade, Stoop or Roof Trouble in Brooklyn?",
        body: "Tell us the block and what you see on the front, the roof or in the basement; photos help. If the house is in a historic district, say so, since Landmarks review changes the schedule. We hold {license} and carry insurance{emergency}.",
        emergency: ", with a 24/7 emergency number",
        button: "Start My Estimate"
      }
    },
    image: "/assets/service-photos/locations-brooklyn-r1.webp"
  },

  "manhattan": {
    slug: "manhattan",
    boroughName: "Manhattan",
    title: "General Contractor Manhattan | Mega Contracting NY Group",
    metaDesc: "Manhattan contractor for prewar co-ops, townhouses and walk-ups: Local Law 11 facade repairs, roofs and terraces, brownstone work and apartment renovation.",
    h1: "Licensed Manhattan General Contractor & Commercial Construction",
    intro: "Most Manhattan work happens inside a tight set of rules: co-op and condo alteration agreements, Local Law 11 facade cycles, landmark districts, sidewalk shed permits and limited working hours. We repair facades, roofs and terraces, restore townhouse fronts, and renovate apartments, and we plan each job around the building's requirements from the start.",
    summary: "Co-op and rental apartment houses from before the war, side-street townhouses, tenement walk-ups and SoHo cast-iron lofts. The work is mostly FISP facade repair, roof and terrace leaks, townhouse fronts and apartment renovations run under board rules.",
    neighborhoods: [
      "Harlem", "Upper West Side", "Upper East Side", "Washington Heights", "Inwood",
      "Midtown Manhattan", "Hell's Kitchen", "Chelsea", "Flatiron", "Greenwich Village",
      "East Village", "SoHo", "Tribeca", "Financial District"
    ],
    sections: [
      {
        heading: "Manhattan's building mix: prewar co-ops, townhouses, tenements and lofts",
        paragraphs: [
          "Manhattan's residential buildings fall into a few broad groups. Prewar elevator apartment buildings, many of them now co-ops, line the avenues of the Upper West Side and Upper East Side, Riverside Drive, Central Park West and much of Washington Heights and Inwood. They are steel or concrete frames clad in brick, limestone and terra cotta, with setback terraces, parapets and water tanks on the roof.",
          "Nineteenth-century rowhouses survive on the side streets of the Upper West Side, the Upper East Side, Harlem, Chelsea and Greenwich Village: brownstone, brick and limestone fronts with stoops and cornices, many split into apartments. Five- and six-story tenement walk-ups fill much of the Lower East Side, East Village and Hell's Kitchen. SoHo and Tribeca have cast-iron and masonry loft buildings converted to residential use, and Midtown, the Financial District and the newer waterfront areas add postwar towers and commercial buildings."
        ]
      },
      {
        heading: "FISP findings, terrace leaks and tenement violations in Manhattan",
        paragraphs: [
          "Manhattan has more buildings taller than six stories than any other borough, so Local Law 11 drives a large share of exterior work. FISP reports commonly call for repairs to cracked or displaced brick, rusted steel behind masonry, loose terra cotta, parapets, balcony and terrace railings, and window lintels. Until an unsafe condition is fixed, the building usually has to keep a sidewalk shed up, which is why owners want repairs scheduled quickly once a report is filed.",
          "Roofs and terraces are the other big source of leaks. Setback terraces sit directly over apartments, so failed waterproofing under pavers or at door saddles shows up as ceiling damage below. Rooftop bulkheads, water tank dunnage and old parapets add more joints to keep sealed.",
          "On townhouses the issues match brownstone Brooklyn: peeling brownstone, rotted cornices, stoops and unrepointed rear walls. On tenements, it is parapets, fire escapes, flat roofs and the HPD and DOB violations that come with older rental buildings."
        ]
      },
      {
        heading: "What Manhattan boards and townhouse owners hire us to do",
        paragraphs: [
          "FISP repairs and facade masonry come first, because they are tied to a filing deadline and a sidewalk shed that costs the building money every month it stays up. Roofing and terrace waterproofing follow, because a leak into a co-op apartment quickly becomes a dispute between the shareholder and the board.",
          "Townhouse owners in Harlem, the Upper West Side and the Village ask for brownstone restoration, brick pointing and painting. Inside, apartment and co-op renovations are common, and they run on the building's alteration agreement: approved plans, insurance certificates, protection of common areas and work hours set by management."
        ],
        links: [
          { text: "Local Law 11 repairs in Manhattan", href: "/services/violations/local-law-11-manhattan" },
          { text: "Masonry in Manhattan", href: "/services/masonry-work/masonry-manhattan" },
          { text: "Brick pointing in Manhattan", href: "/services/masonry-work/brick-pointing-manhattan" },
          { text: "Brownstone restoration in Manhattan", href: "/services/masonry-work/brownstone-restoration-manhattan" },
          { text: "Roofing in Manhattan", href: "/services/roofing-services/roofing-manhattan" },
          { text: "Waterproofing in Manhattan", href: "/services/waterproofing/waterproofing-manhattan" },
          { text: "Painting in Manhattan", href: "/services/painting/painting-manhattan" },
          { text: "Sidewalk contractor in Manhattan", href: "/services/sidewalk/sidewalk-manhattan" },
          { text: "Stucco in Manhattan", href: "/services/stucco/stucco-manhattan" },
          { text: "Co-op and condo renovation", href: "/services/home-renovation/co-op-condo-renovation" }
        ]
      },
      {
        heading: "Landmarks, sidewalk sheds, after-hours permits and flood zones in Manhattan",
        paragraphs: [
          "Manhattan has the largest number of designated historic districts in the city, among them Greenwich Village, SoHo-Cast Iron, the Tribeca districts, the Upper East Side, the Upper West Side/Central Park West district, Riverside-West End, Mount Morris Park and Hamilton Heights, plus many individual landmarks. Exterior changes, and some visible rooftop work, generally require approval from the Landmarks Preservation Commission, and that review can add weeks to the start date.",
          "Lower Manhattan, Battery Park City, the East Village and Lower East Side along the FDR Drive, and parts of West Chelsea took on water when Hurricane Sandy struck in 2012, and FEMA maps much of that ground as flood zone. That limits what can go in cellars and on ground floors, mechanical equipment included.",
          "Most exterior work touches the street. Sidewalk sheds, pipe scaffolding and hanging scaffolds need DOB permits; containers, hoisting and partial sidewalk or lane closures can need DOT permits; and work outside standard weekday hours generally needs a DOB after-hours variance. Co-ops and condos often add stricter hours of their own. We sort out these permits and schedules before mobilizing."
        ]
      }
    ],
    neighborhoodNotes: [
      { name: "Harlem", href: "/locations/manhattan/harlem", note: "Rowhouses faced in brownstone, brick or limestone, plus prewar apartment buildings: facade restoration, stoops, roofs and Local Law 11 work." },
      { name: "Upper West Side", href: "/locations/manhattan/upper-west-side", note: "Prewar co-ops on the avenues and townhouses on the side streets: FISP repairs, terraces, brownstone work and apartment renovation." },
      { name: "Upper East Side", note: "Co-op and condo buildings and townhouses, much of it landmarked: facade, terrace and roof work under building rules." },
      { name: "Washington Heights and Inwood", note: "Prewar elevator buildings and walk-ups on hilly streets: parapets, brick repair, roofs and facade inspection repairs." },
      { name: "Midtown and Hell's Kitchen", note: "Tenement walk-ups beside commercial buildings: fire escapes, parapets, roofs and storefront facades." },
      { name: "Chelsea and Flatiron", note: "Rowhouses, loft buildings and prewar apartment buildings: masonry, terrace waterproofing and interior renovation." },
      { name: "Greenwich Village and East Village", note: "Landmarked rowhouses and tenements: brick pointing, cornices, roofs and facade work reviewed by LPC." },
      { name: "SoHo and Tribeca", note: "Cast-iron and masonry loft buildings: facade repair, roof and skylight work, and loft renovation." },
      { name: "Financial District", note: "Older office and loft buildings converted to apartments: facade, roofing and interior work in a flood-prone area." }
    ],
    localBuildingConsiderations: [
      {
        title: "Local Law 11 / FISP Compliance",
        description: "Every building over six stories needs a periodic facade inspection by an engineer or architect qualified under the program. We repair the conditions the report lists, from brick and terra cotta to parapets and railings, so the inspector can file the follow-up."
      },
      {
        title: "Sidewalk Sheds, Scaffolding & Street Permits",
        description: "Exterior work over a Manhattan sidewalk needs public protection and permits: sidewalk sheds, pipe or hanging scaffolds, and DOT permits for containers or closures. These are planned into the schedule and price up front."
      },
      {
        title: "Co-op & Condo Alteration Agreements",
        description: "Building management sets the rules: approved plans, insurance certificates, work hours, elevator and hallway protection, and noise limits. We read the agreement before pricing so the estimate reflects it."
      }
    ],
    primaryServices: [
      { title: "Facade Restoration Manhattan", description: "Brick, stone and terra cotta repair, repointing and facade cleaning.", href: "/services/masonry-work/facade-restoration" },
      { title: "Local Law 11 (FISP) Repairs", description: "Parapets, lintels, coping stones and the other repairs listed in a FISP report.", href: "/services/violations/local-law-11" },
      { title: "Commercial Flat Roofing", description: "Flat roofs, setback terraces, bulkheads and flashing.", href: "/services/roofing-services/flat-roofing" },
      { title: "Co-op & Condo Renovation", description: "Apartment renovations run under the building's alteration agreement.", href: "/services/home-renovation/co-op-condo-renovation" }
    ],
    recentProjects: [],
    faqs: [
      {
        question: "Can you meet our co-op's insurance requirements?",
        answer: "Send us the building's alteration agreement and insurance requirements before the estimate. We will confirm in writing whether our coverage meets them and supply certificates naming the parties the building lists, before any work starts."
      },
      {
        question: "Do you handle sidewalk shed and scaffold permits in Manhattan?",
        answer: "Yes. Sidewalk sheds and scaffolds need DOB permits, and some setups also need DOT permits. We coordinate the engineered drawings, the permits and the installer as part of the facade job."
      },
      {
        question: "Our FISP report says SWARMP. What does that mean for us?",
        answer: "SWARMP means the facade is safe now but has conditions that must be repaired before the next inspection cycle. It is the right time to schedule repairs, because a SWARMP condition left alone can be rated unsafe next time, which brings a sidewalk shed and a tighter deadline."
      },
      {
        question: "Can work be done on weekends or after hours in Manhattan?",
        answer: "Work outside standard weekday hours generally needs a DOB after-hours variance, and many co-ops and condos limit work hours further. We plan the schedule around both."
      },
      {
        question: "Our townhouse is in a historic district. Can we still repair the facade?",
        answer: "Yes, though most visible exterior repairs need LPC sign-off before they start. We prepare samples and details for the review, and match materials and color to the existing facade."
      }
    ],
    pageText: {
      heroTag: "Co-op, condo and townhouse work",
      estimateCta: "Request a Manhattan Walkthrough",
      neighborhoodsLead: "Manhattan areas we cover, uptown to downtown:",
      considerations: {
        badge: "Building Rules",
        headline: "The Three Constraints on",
        highlight: "Manhattan Exterior Work",
        description: "Facade inspection cycles, street permits and building management rules set the schedule before any tools come out."
      },
      services: {
        badge: "Manhattan Scopes",
        headline: "Work We Run Most for",
        highlight: "Manhattan Buildings",
        description: "Scopes we take on most often for boards and owners, each with its own page on method, sequence and price factors."
      },
      neighborhoods: {
        badge: "Uptown to Downtown",
        headline: "Manhattan Neighborhoods",
        highlight: "We Work In",
        description: "Housing differs sharply from Inwood to the Financial District. Where a neighborhood has its own page, the name is linked."
      },
      faq: {
        badge: "Manhattan FAQ",
        headline: "Co-op, FISP and",
        highlight: "Permit Questions",
        description: "Insurance for building management, sidewalk sheds, SWARMP ratings, after-hours work and townhouses in historic districts."
      },
      linkColumns: [
        {
          heading: "Other services in Manhattan",
          links: [
            { text: "Local Law 11 repairs", href: "/services/violations/local-law-11" },
            { text: "Facade violation removal", href: "/services/violations" },
            { text: "Townhouse brownstone restoration", href: "/brownstone-restoration" },
            { text: "Terrace and roof waterproofing", href: "/services/waterproofing" },
            { text: "Painting", href: "/services/painting" },
            { text: "Sidewalk repairs", href: "/services/sidewalk" },
            { text: "Commercial buildings", href: "/services/commercial" },
            { text: "Apartment renovation", href: "/services/home-renovation/apartment-renovation" }
          ]
        },
        {
          heading: "For boards, managers and landlords",
          links: [
            { text: "Co-op and condo boards", href: "/co-op-condo-boards" },
            { text: "Managing agents", href: "/property-managers" },
            { text: "Landlords", href: "/landlords" },
            { text: "Free estimate request", href: "/free-estimate" }
          ]
        },
        {
          heading: "The other four boroughs",
          links: [
            { text: "The Bronx", href: "/locations/bronx" },
            { text: "Brooklyn", href: "/locations/brooklyn" },
            { text: "Queens", href: "/locations/queens" },
            { text: "Staten Island", href: "/locations/staten-island" },
            { text: "NYC service areas", href: "/locations" },
            { text: "Services index", href: "/services" },
            { text: "Who we are", href: "/about" }
          ]
        },
        {
          heading: "Guides for Manhattan owners",
          links: [
            { text: "Checking a contractor license in NYC", href: "/blog/how-to-check-a-contractor-license-nyc" },
            { text: "Searching for open violations", href: "/blog/nyc-violation-lookup" },
            { text: "Removing a DOB violation", href: "/blog/how-to-remove-a-dob-violation" },
            { text: "Why walls leak", href: "/blog/why-is-my-wall-leaking" },
            { text: "Sidewalk violation basics", href: "/blog/nyc-sidewalk-violation-guide" }
          ]
        }
      ],
      cta: {
        eyebrow: "Boards, Managers and Owners",
        heading: "Scoping Facade, Roof or Apartment Work in Manhattan",
        body: "Send the building address with the FISP report, the alteration agreement or photos of the leak. We price around the building's rules and the permits the work needs. Insurance certificates on request; {license}{emergency}.",
        emergency: "; emergency calls taken 24/7",
        button: "Request a Walkthrough"
      }
    },
    image: "/assets/service-photos/locations-manhattan-r1.webp"
  },

  "queens": {
    slug: "queens",
    boroughName: "Queens",
    title: "General Contractor Queens | Mega Contracting NY Group",
    metaDesc: "Queens contractor for attached brick homes, frame houses and walk-ups: roofing, stucco, brick pointing, driveways, sidewalks and basement waterproofing.",
    h1: "Licensed Queens General Contractor & Exterior Specialist",
    intro: "Queens is the most varied borough we work in: brick rowhouses in Ridgewood, attached homes with shared driveways in Middle Village, Tudors in Forest Hills and Bayside, frame houses in Jamaica and Queens Village, and bungalows by the water in Howard Beach. We do roofing, stucco, masonry, driveways, sidewalks and waterproofing across the borough.",
    summary: "The widest range of housing in the city: Ridgewood brick rows, Middle Village attached homes, Forest Hills Tudors, frame houses in southeast Queens and bungalows by Jamaica Bay. Calls center on roofs, stucco, repointing, concrete and wet basements.",
    neighborhoods: [
      "Astoria", "Long Island City", "Ridgewood", "Forest Hills", "Flushing",
      "Bayside", "Fresh Meadows", "Jamaica", "Queens Village", "Whitestone",
      "Howard Beach", "Middle Village", "Glendale", "Jackson Heights"
    ],
    sections: [
      {
        heading: "Queens housing, from Ridgewood brick rows to Rockaway bungalows",
        paragraphs: [
          "Western Queens (Astoria, Long Island City, Sunnyside, Woodside and Jackson Heights) mixes two-family brick rowhouses, walk-ups, garden-apartment co-ops from the 1920s and new towers along the waterfront. Ridgewood has long runs of buff and amber brick rowhouses and walk-ups from the early 1900s. Middle Village, Glendale and Maspeth are a mix of brick and frame houses, many attached or semi-detached, often with shared rear driveways.",
          "Moving east, Forest Hills and Rego Park add Tudor houses and prewar apartment buildings, and Flushing, Bayside, Whitestone and Fresh Meadows are mostly detached houses on their own lots, with garden-apartment complexes in between. Jamaica, Queens Village, Hollis and St. Albans are largely detached frame houses with siding, stucco or brick fronts, driveways and backyard garages. In the south, Howard Beach, Broad Channel and the Rockaways have bungalows and raised houses close to Jamaica Bay and the ocean.",
          "Because so many Queens houses stand alone or in pairs, many jobs involve sloped shingle roofs, siding and stucco as well as the flat roofs and brick walls found across the city."
        ]
      },
      {
        heading: "Cracked stucco, roof seams and wet basements: common Queens problems",
        paragraphs: [
          "Stucco is common on Queens houses, and it cracks when the wall behind it moves or when water gets behind it at windows and the bottom edge. Hairline cracks can be patched, but loose or hollow-sounding stucco usually means the lath or the wall behind it is wet and needs opening up. On attached houses we often find a pitched shingle roof at the front meeting a flat roof at the back, and the joint between the two is a frequent leak point.",
          "Driveways and sidewalks take a beating from freeze-thaw, cars and street tree roots, and Queens owners receive many DOT sidewalk notices. Basements take on water through cracked foundation walls, failed floor drains and, in low-lying areas, a high water table. Brick rowhouses in Ridgewood and Western Queens need repointing and parapet work, and the larger apartment buildings carry Local Law 11 and HPD obligations."
        ]
      },
      {
        heading: "Roofing, stucco and concrete: the Queens jobs we do most",
        paragraphs: [
          "Roofing comes first, both pitched shingle roofs on detached houses and flat roofs on attached houses and walk-ups. Stucco repair and replacement is next, then brick pointing and masonry on the brick rowhouses. Concrete work, meaning driveways, sidewalks, steps and patios, is a large share of Queens jobs because so many houses have driveways and front walks of their own.",
          "Basement waterproofing rounds out the list, especially in southeast Queens and near Jamaica Bay, where groundwater and storm flooding are both concerns."
        ],
        links: [
          { text: "Roofing in Queens", href: "/services/roofing-services/roofing-queens" },
          { text: "Stucco in Queens", href: "/services/stucco/stucco-queens" },
          { text: "Brick pointing in Queens", href: "/services/masonry-work/brick-pointing-queens" },
          { text: "Masonry in Queens", href: "/services/masonry-work/masonry-queens" },
          { text: "Sidewalk contractor in Queens", href: "/services/sidewalk/sidewalk-queens" },
          { text: "Paver patios in Queens", href: "/services/masonry-work/pavers-patios-queens" },
          { text: "Waterproofing in Queens", href: "/services/waterproofing/waterproofing-queens" },
          { text: "Painting in Queens", href: "/services/painting/painting-queens" }
        ]
      },
      {
        heading: "Queens landmark districts, curb cuts and Jamaica Bay flood zones",
        paragraphs: [
          "Queens has fewer landmark districts than Manhattan or Brooklyn, but they matter where they exist: the Jackson Heights Historic District, Sunnyside Gardens, the Ridgewood historic districts, Douglaston, Addisleigh Park and Fort Totten among them. In those areas, changes to facades, windows, porches and stoops generally go to the Landmarks Preservation Commission for a permit first. Forest Hills Gardens is a private community with its own design rules on top of city requirements.",
          "Southern Queens took the brunt of Hurricane Sandy in 2012. Howard Beach, Hamilton Beach, Broad Channel and the Rockaway peninsula are largely in FEMA flood zones, and parts of the shoreline in College Point, Whitestone and Long Island City are as well. On those lots the flood zone governs how a basement or ground floor can be rebuilt and which materials are allowed beneath the flood elevation, so look the address up on the city's Flood Hazard Mapper before planning anything below grade.",
          "Every sidewalk job needs a DOT permit and concrete poured to DOT specifications. New or widened curb cuts for a driveway need city approval, and the rules depend on the zoning and lot, so we confirm what is allowed before quoting a new driveway. If roots from a City street tree pushed up the sidewalk at a one-, two- or three-family house, that repair belongs to NYC Parks' Trees & Sidewalks program, not the owner."
        ]
      }
    ],
    neighborhoodNotes: [
      { name: "Ridgewood", href: "/locations/queens/ridgewood", note: "Early-1900s brick rowhouses and walk-ups, much of it landmarked: pointing, cornices, stoops and flat roofs." },
      { name: "Flushing", href: "/locations/queens/flushing", note: "Busy commercial core and quieter streets of detached houses: storefront facades, roofs, stucco and driveways." },
      { name: "Bayside", href: "/locations/queens/bayside", note: "Detached Tudors, colonials and capes on deeper lots: shingle roofs, stucco, patios and driveways." },
      { name: "Fresh Meadows", href: "/locations/queens/fresh-meadows", note: "Postwar houses, many in semi-detached pairs, and garden apartments: roofs, siding, concrete and waterproofing." },
      { name: "Jamaica", href: "/locations/queens/jamaica", note: "Older brick buildings downtown and larger houses in Jamaica Estates: masonry, roofs and basement water." },
      { name: "Queens Village", href: "/locations/queens/queens-village", note: "Houses with their own driveways and garages: roofs, stucco, siding and concrete." },
      { name: "Howard Beach and South Ozone Park", href: "/locations/queens/howard-beach-south-ozone-park", note: "Flood-prone streets by Jamaica Bay and drier blocks to the north: flood-aware basement repair, roofs and stucco." },
      { name: "Astoria and Long Island City", note: "Two-family brick houses, walk-ups and new waterfront buildings: brick pointing, roofs and sidewalks." },
      { name: "Forest Hills", note: "Tudor houses and prewar apartment buildings: slate and shingle roofs, stucco and masonry." },
      { name: "Middle Village and Glendale", note: "Attached brick and frame houses with shared driveways: flat-to-pitched roof transitions, driveways and siding." },
      { name: "Jackson Heights", note: "Garden-apartment co-ops in a historic district: roofs, masonry and LPC-reviewed exterior work." },
      { name: "Whitestone", note: "Detached houses near the water: roofs, patios, retaining walls and drainage." }
    ],
    localBuildingConsiderations: [
      {
        title: "Stucco & EIFS Cladding",
        description: "Queens stucco cracks where water gets behind it at windows and the base of the wall. Cracks are patched and color-matched; loose sections are opened up so the lath and wall behind can be checked before re-coating."
      },
      {
        title: "Flat & Pitched Roof Transitions",
        description: "Many attached Queens houses have a shingle roof in front and a flat roof in back. The joint between the two needs its own flashing detail, and it is where many leaks start."
      },
      {
        title: "Driveway & Sidewalk Concrete",
        description: "Freeze-thaw cycles, salt and parked cars wear concrete down. New slabs are set on a compacted base with the thickness and reinforcement the use calls for, and sidewalks are built to DOT specifications."
      }
    ],
    primaryServices: [
      { title: "Stucco Repair & EIFS", description: "Crack repair, color matching, stucco replacement and EIFS.", href: "/services/stucco/stucco-repair" },
      { title: "Roof Replacement Queens", description: "Pitched shingle and flat roofs, flashing and gutters on Queens houses.", href: "/services/roofing-services" },
      { title: "Concrete Driveways & Sidewalks", description: "DOT sidewalk violations, driveways, steps and patios.", href: "/services/concrete-services" },
      { title: "Basement Waterproofing", description: "Crack sealing, drainage and interior or exterior waterproofing.", href: "/services/masonry-work/waterproofing" }
    ],
    recentProjects: [],
    faqs: [
      {
        question: "How long does a stucco or EIFS job take on a Queens house?",
        answer: "It depends on the size of the house, how much of the old stucco has to come off, what we find behind it and the weather, since stucco and EIFS coats need dry conditions above freezing to cure. The schedule comes after the inspection."
      },
      {
        question: "Do you clear Queens DOT sidewalk violations?",
        answer: "Yes. The permit, the concrete and the paperwork are all part of the job: we rebuild the squares DOT flagged to its standards, then hand you what you need to ask DOT for a dismissal inspection."
      },
      {
        question: "Can I widen my driveway or add a curb cut?",
        answer: "A new or wider curb cut needs city approval, and whether it is allowed depends on the zoning and the lot. We check the rules for your address before quoting the driveway."
      },
      {
        question: "My Queens basement takes on water. Where do you start?",
        answer: "With where the water comes in: through wall cracks, at the floor joint, from a failed drain or from groundwater rising through the slab. The fix differs for each, so we inspect before recommending crack injection, drainage or a full waterproofing system."
      },
      {
        question: "Is my house in a Queens flood zone?",
        answer: "Type the address into the Flood Hazard Mapper on the city's website. Much of Howard Beach, Broad Channel and the Rockaways lies in FEMA flood zones, along with stretches of the northern shoreline, and the zone affects below-grade work and materials."
      }
    ],
    pageText: {
      heroTag: "Houses, rowhouses and walk-ups",
      estimateCta: "Book a Queens Inspection",
      neighborhoodsLead: "Queens neighborhoods, west to east:",
      considerations: {
        badge: "Queens Details",
        headline: "Where Queens Houses",
        highlight: "Usually Leak or Crack",
        description: "Stucco edges, the seam between front and back roofs, and worn driveway concrete account for many Queens calls."
      },
      services: {
        badge: "Queens Services",
        headline: "The Jobs Queens Homeowners",
        highlight: "Book Most",
        description: "Each card links to a page that explains how we do the work and what sets the price on a Queens house."
      },
      neighborhoods: {
        badge: "Across Queens",
        headline: "Queens Neighborhoods and",
        highlight: "Their Typical Repairs",
        description: "From Astoria to Howard Beach, what the houses are like and what they tend to need. Linked names lead to a full page."
      },
      faq: {
        badge: "Queens FAQ",
        headline: "What Queens Homeowners",
        highlight: "Ask Us Most",
        description: "Stucco timing, sidewalk notices, curb cuts, wet basements and flood zones."
      },
      linkColumns: [
        {
          heading: "Also available in Queens",
          links: [
            { text: "Basement and foundation waterproofing", href: "/services/waterproofing" },
            { text: "Sidewalk replacement", href: "/services/sidewalk" },
            { text: "House painting", href: "/services/painting" },
            { text: "Violation repairs", href: "/services/violations" },
            { text: "Local Law 11 work on larger buildings", href: "/services/violations/local-law-11" },
            { text: "Storefront and commercial work", href: "/services/commercial" },
            { text: "Apartment remodeling", href: "/services/home-renovation/apartment-renovation" },
            { text: "Brownstone restoration", href: "/brownstone-restoration" }
          ]
        },
        {
          heading: "Owners and managers",
          links: [
            { text: "Landlords", href: "/landlords" },
            { text: "Garden co-op boards", href: "/co-op-condo-boards" },
            { text: "Property managers", href: "/property-managers" },
            { text: "Book a free estimate", href: "/free-estimate" }
          ]
        },
        {
          heading: "Nearby boroughs",
          links: [
            { text: "Brooklyn", href: "/locations/brooklyn" },
            { text: "The Bronx", href: "/locations/bronx" },
            { text: "Manhattan", href: "/locations/manhattan" },
            { text: "Staten Island", href: "/locations/staten-island" },
            { text: "All five boroughs", href: "/locations" },
            { text: "Every service", href: "/services" },
            { text: "About Mega Contracting", href: "/about" }
          ]
        },
        {
          heading: "Queens homeowner guides",
          links: [
            { text: "Finding why a wall leaks", href: "/blog/why-is-my-wall-leaking" },
            { text: "Handling a DOT sidewalk violation", href: "/blog/nyc-sidewalk-violation-guide" },
            { text: "Violation lookup by address", href: "/blog/nyc-violation-lookup" },
            { text: "Getting a DOB violation cleared", href: "/blog/how-to-remove-a-dob-violation" },
            { text: "Is your contractor licensed?", href: "/blog/how-to-check-a-contractor-license-nyc" }
          ]
        }
      ],
      cta: {
        eyebrow: "Queens Homeowners",
        heading: "Roof, Stucco or Driveway Work in Queens",
        body: "A few photos and the address are enough to set up a visit. For driveways and basements we check curb cut and flood zone rules for the lot before quoting. {license}, fully insured{emergency}.",
        emergency: ", and reachable 24/7 for emergencies",
        button: "Schedule My Visit"
      }
    },
    image: "/assets/service-photos/locations-queens-r1.webp"
  },

  "staten-island": {
    slug: "staten-island",
    boroughName: "Staten Island",
    title: "General Contractor Staten Island | Mega Contracting NY Group",
    metaDesc: "Staten Island contractor for detached and hillside homes: shingle and flat roofs, retaining walls, drainage, stucco and flood-zone basement work.",
    h1: "Licensed Staten Island General Contractor & Roofing Specialists",
    intro: "Staten Island houses are mostly detached and semi-detached, many on hills or near the shore, so the work looks different from the rest of the city: pitched shingle roofs, siding and stucco, retaining walls, driveways and drainage, and basements in flood zones. We handle roofing, masonry, concrete, waterproofing and renovation from St. George to Tottenville.",
    summary: "Detached homes on their own lots, semi-detached pairs, townhouse rows built from the 1960s on, and old frame houses on North Shore hills. Expect shingle roofs, retaining walls, drainage, driveways, stucco and siding, plus flood-zone basements along the East and South Shores.",
    neighborhoods: [
      "St. George", "Stapleton", "Great Kills", "South Beach", "Willowbrook",
      "Tottenville", "New Dorp", "Annadale", "Eltingville", "Todt Hill",
      "West New Brighton", "Castleton Corners", "Dongan Hills", "Travis"
    ],
    sections: [
      {
        heading: "Staten Island houses: North Shore frame homes, South Shore developments, hillside lots",
        paragraphs: [
          "The North Shore is the oldest part of the borough. St. George, Stapleton, Tompkinsville and New Brighton climb steep hills above the harbor, lined with nineteenth-century frame houses, some brick rowhouses and small apartment buildings. Many of these houses have wood clapboard or shingle siding, porches and slate or asphalt roofs.",
          "Most of the rest of Staten Island was built after the Verrazzano-Narrows Bridge opened in 1964. Mid-Island and the South Shore (New Dorp, Great Kills, Eltingville, Annadale, Huguenot and Tottenville) are largely detached houses, semi-detached houses and townhouse rows from the 1960s onward, many with stucco or vinyl fronts, attached garages and pitched shingle roofs. Todt Hill, Emerson Hill and Grymes Hill have larger houses on steep, wooded lots. Along the East Shore, South Beach, Midland Beach and New Dorp Beach include smaller bungalows on low ground near the water."
        ]
      },
      {
        heading: "Wind, slopes and runoff: what goes wrong on Staten Island houses",
        paragraphs: [
          "Pitched shingle roofs make up a larger share of the work here than in other boroughs. Exposed South Shore and hilltop houses take strong wind, so lifted or missing shingles, failed ridge caps and leaks around chimneys and skylights are common after storms. Townhouse rows built in the same decade tend to need roof and siding work at about the same time.",
          "Hills bring water and soil problems. Retaining walls lean or crack when water builds up behind them with no drainage, driveways crack and settle, and runoff from the street or a neighbor's lot ends up in basements and garages. Stucco on the townhouse rows cracks around windows and at the bottom edge where water collects. On the North Shore, the older frame houses need siding, porch and roof repairs, plus attention to the foundations under them."
        ]
      },
      {
        heading: "Shingle roofs, retaining walls and drainage top the Staten Island list",
        paragraphs: [
          "Roof work leads, mostly shingle repairs and replacements on detached and semi-detached houses. Masonry and concrete come next: retaining walls, steps, driveways and paver patios, because most Staten Island houses have yards, slopes and driveways of their own. Waterproofing and drainage follow, both on hillside lots where water runs toward the house and on low-lying East and South Shore lots with high groundwater.",
          "Stucco, siding and painting fill out the list, especially on the townhouse developments. Sidewalk work is less common than in the other boroughs because some Staten Island streets have no sidewalk, but where there is one, the owner is still responsible for it."
        ],
        links: [
          { text: "Roofing on Staten Island", href: "/services/roofing-services/roofing-staten-island" },
          { text: "Masonry on Staten Island", href: "/services/masonry-work/masonry-staten-island" },
          { text: "Paver patios on Staten Island", href: "/services/masonry-work/pavers-patios-staten-island" },
          { text: "Waterproofing on Staten Island", href: "/services/waterproofing/waterproofing-staten-island" },
          { text: "Stucco on Staten Island", href: "/services/stucco/stucco-staten-island" },
          { text: "Painting on Staten Island", href: "/services/painting/painting-staten-island" },
          { text: "Sidewalk contractor on Staten Island", href: "/services/sidewalk/sidewalk-staten-island" },
          { text: "Retaining walls", href: "/services/masonry-work/retaining-walls" }
        ]
      },
      {
        heading: "Flood zones, special zoning districts and landmarks on Staten Island",
        paragraphs: [
          "Hurricane Sandy hit Staten Island's East and South Shores hard in 2012. Midland Beach, New Dorp Beach, Oakwood Beach, South Beach and parts of Great Kills and Tottenville flooded, and many of those blocks are in FEMA flood zones today. There, the zone sets the rules for rebuilding a basement or ground floor, where mechanical equipment can sit and which materials go below the flood elevation. Any address can be checked against the Flood Hazard Mapper that NYC publishes.",
          "Parts of the island's hilly, wooded areas, including sections of Todt Hill, Emerson Hill and Grymes Hill, fall within the Special Natural Area District, and much of the South Shore is in the Special South Richmond Development District. Those zoning districts can add review for grading, retaining walls, tree removal and new paving, so we check whether they apply before planning site work.",
          "The St. George/New Brighton Historic District and a number of individual landmarks on the North Shore need Landmarks Preservation Commission approval for exterior changes. Curb and sidewalk work anywhere on the island is permitted by DOT and has to follow its specifications."
        ]
      }
    ],
    neighborhoodNotes: [
      { name: "St. George and Stapleton", href: "/locations/staten-island/st-george-stapleton", note: "Older frame houses on steep North Shore hills, some landmarked: siding, porches, roofs and foundations." },
      { name: "Great Kills", href: "/locations/staten-island/great-kills", note: "Detached South Shore houses near the harbor: shingle roofs, driveways, patios and flood-aware basement work." },
      { name: "South Beach and Willowbrook", href: "/locations/staten-island/south-beach-willowbrook", note: "Low ground by the boardwalk and higher inland streets: flood-zone repairs in one, roofs and drainage in the other." },
      { name: "Tottenville", note: "The southern tip, with older houses and newer developments near the water: roofs, siding and drainage." },
      { name: "New Dorp and Dongan Hills", note: "Houses on the blocks off Hylan Boulevard: roofs, stucco, driveways and basements." },
      { name: "Annadale and Eltingville", note: "Post-1960s detached houses and townhouse rows: shingle roofs, stucco, decks and patios." },
      { name: "Todt Hill", note: "Large houses on steep, wooded lots: retaining walls, drainage, slate and shingle roofs." },
      { name: "West New Brighton and Castleton Corners", note: "Older frame and brick houses on the North Shore: siding, roofs, masonry and porches." },
      { name: "Travis", note: "Detached houses on the West Shore: roofs, driveways, siding and drainage." }
    ],
    localBuildingConsiderations: [
      {
        title: "Wind on Exposed Shore & Hilltop Houses",
        description: "Shingle roofs facing open water or on high ground see strong wind. Starter strips, nailing and ridge caps installed to the manufacturer's high-wind instructions keep shingles from lifting."
      },
      {
        title: "Hillside Drainage & Retaining Walls",
        description: "Retaining walls fail when water builds up behind them. A lasting wall needs drainage stone, filter fabric and weep holes or a drain pipe behind it, and a footing sized to the height."
      },
      {
        title: "Groundwater & Foundation Waterproofing",
        description: "Low-lying lots near the shore have high groundwater. Basement work there usually combines exterior or interior waterproofing with drainage, and follows flood-zone rules where they apply."
      }
    ],
    primaryServices: [
      { title: "Shingle & Flat Roofing", description: "Repairs and tear-offs on shingle roofs, plus flat sections, flashing and gutters.", href: "/services/roofing-services" },
      { title: "Retaining Wall Construction", description: "Poured concrete, block and stone retaining walls with drainage behind them.", href: "/services/masonry-work/retaining-walls" },
      { title: "Foundation Repair & Waterproofing", description: "Foundation crack repair, drainage and basement waterproofing.", href: "/services/masonry-work/waterproofing" },
      { title: "Staten Island Renovations & Additions", description: "Kitchens, bathrooms, basements and additions.", href: "/services/home-renovation" }
    ],
    recentProjects: [],
    faqs: [
      {
        question: "What kind of shingles hold up best on Staten Island?",
        answer: "Architectural asphalt shingles installed to the manufacturer's high-wind instructions work well for most houses. On very exposed lots we discuss wind-rated products and installation details during the estimate. Your local building code and the manufacturer's instructions set the minimum."
      },
      {
        question: "Do you build retaining walls on Staten Island?",
        answer: "Yes, in poured concrete, block or stone, with drainage built in behind the wall. A tall wall, or one that supports a driveway or the lot next door, can require a design by an engineer and a DOB permit, and parts of the island sit in special zoning districts that add their own review."
      },
      {
        question: "My house is in a flood zone. Can I finish my basement?",
        answer: "It depends on the flood zone and the building. Work below the flood elevation is limited in what it can include and which materials it can use. Look the address up on the city's flood map first, and we will plan the scope around the rules that apply."
      },
      {
        question: "Water runs off the hill into my garage. What fixes that?",
        answer: "Usually a combination of grading, a trench or yard drain to catch water before it reaches the house, and sealing the garage slab and walls. We look at where the water comes from first, since the street, a neighbor's lot and your own roof can all be sources."
      }
    ],
    pageText: {
      heroTag: "Detached, hillside and shoreline homes",
      estimateCta: "Book a Staten Island Appointment",
      neighborhoodsLead: "Staten Island, North Shore to South Shore:",
      considerations: {
        badge: "Island Conditions",
        headline: "Wind, Slopes and",
        highlight: "Groundwater on Staten Island",
        description: "Exposed roofs, hillside lots and low ground near the shore each change how a Staten Island job is built."
      },
      services: {
        badge: "Island Services",
        headline: "Roofs, Walls and",
        highlight: "Water Control",
        description: "Open a card for the process and the main cost factors on that kind of Staten Island job."
      },
      neighborhoods: {
        badge: "Shore to Shore",
        headline: "Staten Island Areas",
        highlight: "and Their Housing",
        description: "North Shore, Mid-Island and South Shore houses age differently. Follow a linked name for that neighborhood's page."
      },
      faq: {
        badge: "Staten Island FAQ",
        headline: "Staten Island",
        highlight: "Homeowner Questions",
        description: "Shingles for windy lots, retaining walls, basements in flood zones and runoff into garages."
      },
      linkColumns: [
        {
          heading: "More Staten Island services",
          links: [
            { text: "Waterproofing and drainage", href: "/services/waterproofing" },
            { text: "Sidewalk and curb work", href: "/services/sidewalk" },
            { text: "Exterior painting", href: "/services/painting" },
            { text: "Violation removal", href: "/services/violations" },
            { text: "Local Law 11 repairs", href: "/services/violations/local-law-11" },
            { text: "Commercial contractor", href: "/services/commercial" },
            { text: "Apartment renovation", href: "/services/home-renovation/apartment-renovation" },
            { text: "Brownstone restoration", href: "/brownstone-restoration" }
          ]
        },
        {
          heading: "Rental and condo owners",
          links: [
            { text: "Two-family landlords", href: "/landlords" },
            { text: "Townhouse condo boards", href: "/co-op-condo-boards" },
            { text: "Property managers", href: "/property-managers" },
            { text: "Free estimate", href: "/free-estimate" }
          ]
        },
        {
          heading: "Across the harbor",
          links: [
            { text: "Brooklyn", href: "/locations/brooklyn" },
            { text: "Manhattan", href: "/locations/manhattan" },
            { text: "Queens", href: "/locations/queens" },
            { text: "The Bronx", href: "/locations/bronx" },
            { text: "All service areas", href: "/locations" },
            { text: "Services", href: "/services" },
            { text: "About", href: "/about" }
          ]
        },
        {
          heading: "Island owner guides",
          links: [
            { text: "Sidewalk violations in NYC", href: "/blog/nyc-sidewalk-violation-guide" },
            { text: "Why a wall leaks", href: "/blog/why-is-my-wall-leaking" },
            { text: "Look up a violation", href: "/blog/nyc-violation-lookup" },
            { text: "Remove a DOB violation", href: "/blog/how-to-remove-a-dob-violation" },
            { text: "License check for contractors", href: "/blog/how-to-check-a-contractor-license-nyc" }
          ]
        }
      ],
      cta: {
        eyebrow: "Staten Island Homes",
        heading: "Roof, Retaining Wall or Drainage Work on Staten Island",
        body: "Photos of the roof, the wall or the spot where water collects help us plan the visit. If the lot is in a flood zone or a special zoning district, we check those rules first. {license}, insured{emergency}.",
        emergency: ", emergency service 24/7",
        button: "Ask for a Quote"
      }
    },
    image: "/assets/service-photos/locations-staten-island-r1.webp"
  }
};
