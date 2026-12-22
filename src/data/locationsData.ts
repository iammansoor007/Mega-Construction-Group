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
  image: string;
}

export const locationsData: Record<string, BoroughData> = {
  "bronx": {
    slug: "bronx",
    boroughName: "The Bronx",
    title: "General Contractor Bronx | Mega Contracting NY Group",
    metaDesc: "Bronx contractor based at 3044 Radcliff Ave: brick pointing, flat roofs, parapets, Local Law 11 repairs and DOT sidewalk work across the borough.",
    h1: "Licensed NYC General Contractor Serving The Bronx",
    intro: "Our office is at 3044 Radcliff Ave in the northeast Bronx, so this is our home borough. Bronx jobs run from prewar apartment buildings along the Grand Concourse to brick one- and two-family houses in Throgs Neck, Pelham Bay and Morris Park, and stone houses on the Riverdale hills. We handle exterior repair, roofing, masonry, sidewalks, waterproofing and interior renovation across the borough.",
    summary: "Our home borough. Prewar walk-ups and elevator buildings in the South and West Bronx, brick and frame houses in the East Bronx, and hillside stone houses in Riverdale. Most calls are for brick pointing, flat roofs, parapets, sidewalks and Local Law 11 repairs.",
    neighborhoods: [
      "Riverdale", "Throgs Neck", "Morris Park", "Williamsbridge", "Baychester",
      "Pelham Bay", "City Island", "Country Club", "Woodlawn", "Grand Concourse",
      "Kingsbridge", "Soundview", "Fordham", "Norwood"
    ],
    sections: [
      {
        heading: "Bronx housing stock: what we usually work on",
        paragraphs: [
          "Most of the South and West Bronx was built up in the first decades of the twentieth century, after the subway lines reached the borough. That left long rows of five- and six-story walk-ups and larger elevator apartment buildings in Mott Haven, Highbridge, Morrisania, Fordham, Kingsbridge and along the Grand Concourse, where many buildings carry Art Deco brick and terra cotta detail. These are solid masonry buildings: brick facades, steel lintels over the windows, parapets at the roofline and flat roofs that drain to interior leaders.",
          "East of the Bronx River the pattern changes. Throgs Neck, Pelham Bay, Morris Park, Williamsbridge and Baychester are mostly one- to three-family houses: attached and semi-detached brick rowhouses, detached frame houses with siding or stucco, and small mixed-use buildings with stores on the ground floor along the commercial avenues. Riverdale and Fieldston in the northwest add large stone, brick and Tudor-style houses on steep lots, next to mid-century co-op towers. City Island has older wood-frame houses close to the water.",
          "Each of these building types fails in its own way, so the first visit is about identifying how the wall is built (solid brick, brick veneer over a frame, stucco on block or on wood) before anyone prices a repair."
        ]
      },
      {
        heading: "Common exterior and compliance problems in the Bronx",
        paragraphs: [
          "On the prewar apartment buildings the recurring problems sit at the top of the wall and around the openings. Parapets take weather on both faces and crack or lean. Coping stones loosen. Steel lintels rust, swell and crack the brick above windows. Old repairs made with hard cement mortar pull away from softer brick. The flat roofs on these buildings often hold water around clogged drains, and the flashing where the roof meets the parapet is one of the most common leak sources we find.",
          "Many of these buildings are rentals, so the same problems also arrive as paperwork: HPD violations for leaks and damaged plaster inside apartments, DOB or OATH (ECB) violations for facade and parapet conditions, and, on buildings taller than six stories, Local Law 11 (FISP) reports that rate the facade safe, safe with a repair and maintenance program (SWARMP), or unsafe.",
          "On houses in the East Bronx the list is shorter but steady: front stoops and steps with crumbling concrete, sidewalks cracked or lifted enough to draw a DOT notice, flat roofs over rear extensions that leak at the seams, stucco cracking on frame houses, and water in basements after heavy rain."
        ]
      },
      {
        heading: "The services Bronx owners ask for most, and why",
        paragraphs: [
          "Brick pointing and masonry repair come first, because open mortar joints and cracked lintels are what let water into the walls of the older buildings. Roofing is next: most Bronx apartment buildings and many house extensions have flat roofs, and those need flashing repairs, drain work or a full replacement every couple of decades.",
          "Sidewalk work is a steady third. New York City makes the property owner responsible for the sidewalk in front of the building, and a DOT violation or a trip-and-fall claim usually prompts the call. Local Law 11 repairs come from owners and managers of the larger buildings on the Concourse and in the West Bronx once their engineer files a report. Waterproofing, painting and stucco round out the list, mostly on houses."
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
        heading: "Landmarks, flood zones and DOT rules in the Bronx",
        paragraphs: [
          "Several parts of the Bronx are designated historic districts, among them the Grand Concourse, Mott Haven, Longwood and Fieldston historic districts, plus individually landmarked buildings. Exterior work on a landmarked property generally needs a Landmarks Preservation Commission permit before it starts, and LPC staff look at details such as mortar color, brick, windows and railings. We check the address on the LPC map before pricing work that changes how a facade looks.",
          "The Bronx has a long shoreline on the East River, Long Island Sound and the Hutchinson and Bronx rivers. Parts of City Island, Throgs Neck, Edgewater Park, Soundview and Hunts Point fall in FEMA flood zones, which can affect how a basement or ground floor is rebuilt and which materials go below the flood elevation. The NYC Flood Hazard Mapper shows whether a given lot is affected.",
          "Street-side work involves the Department of Transportation. Sidewalk and curb work needs a DOT permit and has to meet DOT specifications. When the roots of a City street tree lift the sidewalk in front of a one-, two- or three-family house, NYC Parks handles that damage through its Trees & Sidewalks program instead of citing the owner. Sidewalk sheds, containers on the street and work that blocks part of the sidewalk can each need their own DOB or DOT permit, and we include those in the scope when they apply."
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
      { name: "Grand Concourse", note: "Prewar Art Deco apartment buildings, many inside the historic district: parapets, lintels, facade and Local Law 11 repairs." },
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
        description: "Owners are responsible for the sidewalk in front of their property. We pull the DOT permit, replace the flagged squares to DOT specifications and provide the paperwork you need to clear the violation."
      }
    ],
    primaryServices: [
      { title: "Roofing Contractor Bronx", description: "Flat roof repair and replacement, leak tracing, shingle roofs and flashing.", href: "/services/roofing-services" },
      { title: "Masonry & Brick Pointing", description: "Repointing, facade repair, lintels and parapet rebuilding.", href: "/services/masonry-work" },
      { title: "Chimney Repair Bronx", description: "Chimney rebuilds, crowns, caps and flashing.", href: "/services/masonry-work/chimney-caps-rebuilds" },
      { title: "DOT Sidewalk Violation Removal", description: "DOT permit, concrete replacement and the paperwork to clear the notice.", href: "/services/concrete-services/dot-violation-removal" },
      { title: "Home Renovation", description: "Kitchens, bathrooms and basements in houses and apartments.", href: "/services/home-renovation" }
    ],
    recentProjects: [],
    faqs: [
      {
        question: "Where is Mega Contracting NY Group located in the Bronx?",
        answer: "Our office is at 3044 Radcliff Ave, Bronx, NY 10469, in the northeast Bronx. We work across the whole borough, from Riverdale and Kingsbridge to Throgs Neck and City Island."
      },
      {
        question: "Do you handle NYC Department of Buildings (DOB) permits in the Bronx?",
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
        question: "Does Local Law 11 apply to my Bronx building?",
        answer: "Local Law 11 (the Facade Inspection Safety Program) applies to buildings taller than six stories. A qualified exterior wall inspector files the report; we carry out the repairs it calls for. Local Law 49 of 2025 lets DOB set the inspection cycle by rule starting in October 2026, so confirm your building's filing window with DOB or your inspector."
      },
      {
        question: "A street tree lifted the sidewalk in front of my house. Do I have to pay to fix it?",
        answer: "For one-, two- and three-family homes, sidewalk damage caused by City street tree roots is handled by NYC Parks through its Trees & Sidewalks program, and DOT does not cite the owner for that damage. Damage not caused by a tree, or on larger buildings, is the owner's responsibility."
      }
    ],
    image: "/assets/stock/loc-bronx.jpg"
  },

  "brooklyn": {
    slug: "brooklyn",
    boroughName: "Brooklyn",
    title: "General Contractor Brooklyn | Mega Contracting NY Group",
    metaDesc: "Brooklyn contractor for brownstones and rowhouses: facade and stoop repair, brick pointing, flat roofs, waterproofing and sidewalks, in landmark areas too.",
    h1: "Licensed Brooklyn General Contractor & Brownstone Restoration",
    intro: "Brooklyn has more nineteenth-century rowhouses than any other borough, and much of our Brooklyn work is on them: brownstone and brick facades, stoops, cornices and the flat roofs behind them. Farther south we work on attached brick two-family houses with garages under the front room, and in North Brooklyn on frame houses, walk-ups and converted lofts.",
    summary: "Brownstone, brick and limestone rowhouses from Brooklyn Heights to Bed-Stuy, frame houses in Bushwick and Greenpoint, and attached brick homes in southern Brooklyn. Most calls are for facades, stoops, flat roofs, waterproofing and sidewalks.",
    neighborhoods: [
      "Park Slope", "Brooklyn Heights", "Bedford-Stuyvesant", "Bay Ridge", "Bushwick",
      "Bensonhurst", "Sheepshead Bay", "Canarsie", "Carroll Gardens", "Cobble Hill",
      "Crown Heights", "Greenpoint", "Williamsburg", "Flatbush"
    ],
    sections: [
      {
        heading: "Brooklyn housing stock: what we usually work on",
        paragraphs: [
          "Brownstone Brooklyn runs in a wide arc from Brooklyn Heights, Cobble Hill and Carroll Gardens through Park Slope, Fort Greene and Clinton Hill to Bedford-Stuyvesant and Crown Heights. These are mostly rowhouses built in the second half of the 1800s, three or four stories over a raised basement, with a brownstone, brick or limestone front, a stoop to the parlor floor, a cornice at the top and a nearly flat roof that drains to the back.",
          "North Brooklyn is different. Bushwick, Williamsburg and Greenpoint have many wood-frame rowhouses, some now covered in vinyl siding, aluminum or stucco, alongside brick tenements and factory and warehouse buildings converted to apartments. Bay Ridge and Sunset Park have long blocks of early-twentieth-century limestone and brick rowhouses. Flatbush has detached Victorian frame houses in Ditmas Park and Prospect Park South, plus prewar apartment buildings along the main avenues.",
          "Southern Brooklyn (Bensonhurst, Gravesend, Marine Park, Canarsie, Sheepshead Bay) is mostly attached and semi-detached brick houses, many two-family, many with a garage built under the front room and a flat roof. Prewar elevator buildings line Ocean Parkway and Eastern Parkway."
        ]
      },
      {
        heading: "Common exterior and compliance problems in Brooklyn",
        paragraphs: [
          "Brownstone is a sandstone that was often set with its layers facing out, so water gets behind the face and the stone peels off in sheets. Earlier repairs with cement patch often trap more water and fail along the edges. On the same houses we see wood and sheet-metal cornices that have rotted or rusted, stoops whose stone or concrete treads have cracked and whose iron railings have rusted into the masonry, and rear brick walls that have never been repointed.",
          "Rowhouses share party walls, so roof leaks are often at the joint with the neighbor's roof or at the parapet between houses. Getting the flashing right at those lines matters more than the membrane on the rest of the roof.",
          "In southern Brooklyn the problems are water from both directions: tired flat roofs and failed flashing above, and below-grade garages and basements that take on water in heavy rain or, closer to the bays, from high tides and storm surge. Sidewalk violations, cracked driveways and front-yard paving come up on almost every block. Larger apartment buildings deal with Local Law 11 reports, and rental buildings with HPD violations."
        ]
      },
      {
        heading: "The services Brooklyn owners ask for most, and why",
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
        heading: "Landmarks, flood zones and DOT rules in Brooklyn",
        paragraphs: [
          "Brooklyn Heights was the first historic district New York City designated, and Brooklyn now has many more, including Park Slope, Cobble Hill, Carroll Gardens, Fort Greene, Clinton Hill, Stuyvesant Heights, Prospect Lefferts Gardens, Crown Heights North and Ditmas Park, along with individual landmarks. On a landmarked house, facade, stoop, cornice, window and visible rooftop work generally needs a Landmarks Preservation Commission permit before it starts. LPC staff review the materials, color and tooling of patches and new stone, so we plan the mockups and submittals into the schedule.",
          "Low-lying parts of Brooklyn along the harbor, Gowanus Canal, Coney Island Creek and Jamaica Bay flooded during Hurricane Sandy in 2012, including parts of Red Hook, Coney Island, Sheepshead Bay, Gerritsen Beach, Manhattan Beach and Canarsie. Many of those lots are in FEMA flood zones, which affects how basements and ground floors may be rebuilt. The NYC Flood Hazard Mapper shows the zone for a specific address.",
          "Sidewalk and curb work needs a DOT permit and must meet DOT specifications. When City street tree roots have damaged the sidewalk in front of a one-, two- or three-family house, NYC Parks handles that through its Trees & Sidewalks program. Scaffolding over a sidewalk, a container at the curb or a sidewalk shed for facade work can each need their own permit; we list them in the estimate when they apply."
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
      { name: "Crown Heights and Flatbush", note: "Rowhouses, detached Victorians and prewar apartment buildings: facades, roofs and Local Law 11 repairs on the larger buildings." },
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
      { title: "Local Law 11 (FISP) Repairs", description: "Facade repairs called for in a FISP report on buildings taller than six stories.", href: "/services/violations/local-law-11" },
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
        answer: "It depends on how much of the stoop is sound, whether the structure under the treads needs rebuilding, whether LPC review is required, and the weather, since stone patching needs temperatures above freezing. We give you a schedule after we have opened up and inspected the stoop."
      },
      {
        question: "Why does my rowhouse roof leak near the neighbor's house?",
        answer: "The joint between two rowhouse roofs, at the party wall, is a common leak point. Flashing there can be torn, buried under coats of roof coating or never properly lapped. The repair is usually new flashing and counter-flashing at that line, sometimes coordinated with the neighbor."
      },
      {
        question: "Is my Brooklyn basement in a flood zone?",
        answer: "Check the address on the NYC Flood Hazard Mapper. Parts of Red Hook, Coney Island, Sheepshead Bay, Gerritsen Beach and Canarsie, among others, are in FEMA flood zones. That affects what materials can go below the flood elevation and can affect insurance, so it is worth knowing before a basement renovation."
      },
      {
        question: "Do I need a permit to repair my Brooklyn sidewalk?",
        answer: "Yes. Sidewalk work in New York City needs a DOT permit, and the new concrete must meet DOT specifications. We pull the permit as part of the job."
      }
    ],
    image: "/assets/stock/loc-brooklyn.jpg"
  },

  "manhattan": {
    slug: "manhattan",
    boroughName: "Manhattan",
    title: "General Contractor Manhattan | Mega Contracting NY Group",
    metaDesc: "Manhattan contractor for prewar co-ops, townhouses and walk-ups: Local Law 11 facade repairs, roofs and terraces, brownstone work and apartment renovation.",
    h1: "Licensed Manhattan General Contractor & Commercial Construction",
    intro: "Most Manhattan work happens inside a tight set of rules: co-op and condo alteration agreements, Local Law 11 facade cycles, landmark districts, sidewalk shed permits and limited working hours. We repair facades, roofs and terraces, restore townhouse fronts, and renovate apartments, and we plan each job around the building's requirements from the start.",
    summary: "Prewar co-ops and rentals, nineteenth-century townhouses, tenement walk-ups and cast-iron lofts. Most calls are for Local Law 11 facade repairs, roofs and terraces, brownstone work and apartment renovation inside co-op and condo rules.",
    neighborhoods: [
      "Harlem", "Upper West Side", "Upper East Side", "Washington Heights", "Inwood",
      "Midtown Manhattan", "Hell's Kitchen", "Chelsea", "Flatiron", "Greenwich Village",
      "East Village", "SoHo", "Tribeca", "Financial District"
    ],
    sections: [
      {
        heading: "Manhattan housing stock: what we usually work on",
        paragraphs: [
          "Manhattan's residential buildings fall into a few broad groups. Prewar elevator apartment buildings, many of them now co-ops, line the avenues of the Upper West Side and Upper East Side, Riverside Drive, Central Park West and much of Washington Heights and Inwood. They are steel or concrete frames clad in brick, limestone and terra cotta, with setback terraces, parapets and water tanks on the roof.",
          "Nineteenth-century rowhouses survive on the side streets of the Upper West Side, the Upper East Side, Harlem, Chelsea and Greenwich Village: brownstone, brick and limestone fronts with stoops and cornices, many split into apartments. Five- and six-story tenement walk-ups fill much of the Lower East Side, East Village and Hell's Kitchen. SoHo and Tribeca have cast-iron and masonry loft buildings converted to residential use, and Midtown, the Financial District and the newer waterfront areas add postwar towers and commercial buildings."
        ]
      },
      {
        heading: "Common exterior and compliance problems in Manhattan",
        paragraphs: [
          "Manhattan has more buildings taller than six stories than any other borough, so Local Law 11 drives a large share of exterior work. FISP reports commonly call for repairs to cracked or displaced brick, rusted steel behind masonry, loose terra cotta, parapets, balcony and terrace railings, and window lintels. Until an unsafe condition is fixed, the building usually has to keep a sidewalk shed up, which is why owners want repairs scheduled quickly once a report is filed.",
          "Roofs and terraces are the other big source of leaks. Setback terraces sit directly over apartments, so failed waterproofing under pavers or at door saddles shows up as ceiling damage below. Rooftop bulkheads, water tank dunnage and old parapets add more joints to keep sealed.",
          "On townhouses the issues match brownstone Brooklyn: peeling brownstone, rotted cornices, stoops and unrepointed rear walls. On tenements, it is parapets, fire escapes, flat roofs and the HPD and DOB violations that come with older rental buildings."
        ]
      },
      {
        heading: "The services Manhattan owners and boards ask for most, and why",
        paragraphs: [
          "Local Law 11 repairs and facade masonry come first, because they are tied to a filing deadline and a sidewalk shed that costs the building money every month it stays up. Roofing and terrace waterproofing follow, because a leak into a co-op apartment quickly becomes a dispute between the shareholder and the board.",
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
        heading: "Landmarks, flood zones, DOT and building rules in Manhattan",
        paragraphs: [
          "Manhattan has the largest number of designated historic districts in the city, among them Greenwich Village, SoHo-Cast Iron, the Tribeca districts, the Upper East Side, the Upper West Side/Central Park West district, Riverside-West End, Mount Morris Park and Hamilton Heights, plus many individual landmarks. Exterior changes, and some visible rooftop work, generally need a Landmarks Preservation Commission permit, which can add weeks to the start date.",
          "Lower Manhattan, Battery Park City, the East Village and Lower East Side along the FDR Drive, and parts of West Chelsea flooded during Hurricane Sandy in 2012, and many of those blocks are in FEMA flood zones. That affects work in cellars and on ground floors, including where mechanical equipment can go.",
          "Most exterior work touches the street. Sidewalk sheds, pipe scaffolding and hanging scaffolds need DOB permits; containers, hoisting and partial sidewalk or lane closures can need DOT permits; and work outside standard weekday hours generally needs a DOB after-hours variance. Co-ops and condos often add stricter hours of their own. We sort out these permits and schedules before mobilizing."
        ]
      }
    ],
    neighborhoodNotes: [
      { name: "Harlem", href: "/locations/manhattan/harlem", note: "Brownstone, brick and limestone rowhouses and prewar apartment buildings: facade restoration, stoops, roofs and Local Law 11 work." },
      { name: "Upper West Side", href: "/locations/manhattan/upper-west-side", note: "Prewar co-ops on the avenues and townhouses on the side streets: FISP repairs, terraces, brownstone work and apartment renovation." },
      { name: "Upper East Side", note: "Co-op and condo buildings and townhouses, much of it landmarked: facade, terrace and roof work under building rules." },
      { name: "Washington Heights and Inwood", note: "Prewar elevator buildings and walk-ups on hilly streets: parapets, brick repair, roofs and Local Law 11 repairs." },
      { name: "Midtown and Hell's Kitchen", note: "Tenement walk-ups beside commercial buildings: fire escapes, parapets, roofs and storefront facades." },
      { name: "Chelsea and Flatiron", note: "Rowhouses, loft buildings and prewar apartment buildings: masonry, terrace waterproofing and interior renovation." },
      { name: "Greenwich Village and East Village", note: "Landmarked rowhouses and tenements: brick pointing, cornices, roofs and LPC-reviewed facade work." },
      { name: "SoHo and Tribeca", note: "Cast-iron and masonry loft buildings: facade repair, roof and skylight work, and loft renovation." },
      { name: "Financial District", note: "Older office and loft buildings converted to apartments: facade, roofing and interior work in a flood-prone area." }
    ],
    localBuildingConsiderations: [
      {
        title: "Local Law 11 / FISP Compliance",
        description: "Buildings taller than six stories need periodic facade inspections by a qualified exterior wall inspector. We repair the conditions the report lists, from brick and terra cotta to parapets and railings, so the inspector can file the follow-up."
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
        answer: "Yes, but most visible exterior repairs need a Landmarks Preservation Commission permit first. We prepare samples and details for the review, and match materials and color to the existing facade."
      }
    ],
    image: "/assets/stock/loc-manhattan.jpg"
  },

  "queens": {
    slug: "queens",
    boroughName: "Queens",
    title: "General Contractor Queens | Mega Contracting NY Group",
    metaDesc: "Queens contractor for attached brick homes, frame houses and walk-ups: roofing, stucco, brick pointing, driveways, sidewalks and basement waterproofing.",
    h1: "Licensed Queens General Contractor & Exterior Specialist",
    intro: "Queens is the most varied borough we work in: brick rowhouses in Ridgewood, attached homes with shared driveways in Middle Village, Tudors in Forest Hills and Bayside, frame houses in Jamaica and Queens Village, and bungalows by the water in Howard Beach. We do roofing, stucco, masonry, driveways, sidewalks and waterproofing across the borough.",
    summary: "Attached brick homes, detached frame houses, garden apartments and walk-ups, from Astoria to the Rockaways. Most calls are for roofs, stucco and siding, brick pointing, driveways and sidewalks, and basement water.",
    neighborhoods: [
      "Astoria", "Long Island City", "Ridgewood", "Forest Hills", "Flushing",
      "Bayside", "Fresh Meadows", "Jamaica", "Queens Village", "Whitestone",
      "Howard Beach", "Middle Village", "Glendale", "Jackson Heights"
    ],
    sections: [
      {
        heading: "Queens housing stock: what we usually work on",
        paragraphs: [
          "Western Queens (Astoria, Long Island City, Sunnyside, Woodside and Jackson Heights) mixes two-family brick rowhouses, walk-ups, garden-apartment co-ops from the 1920s and new towers along the waterfront. Ridgewood has long runs of buff and amber brick rowhouses and walk-ups from the early 1900s. Middle Village, Glendale and Maspeth are attached and semi-detached brick and frame houses, often with shared rear driveways.",
          "Moving east, Forest Hills and Rego Park add Tudor houses and prewar apartment buildings, and Flushing, Bayside, Whitestone and Fresh Meadows are mostly detached houses on their own lots, with garden-apartment complexes in between. Jamaica, Queens Village, Hollis and St. Albans are largely detached frame houses with siding, stucco or brick fronts, driveways and backyard garages. In the south, Howard Beach, Broad Channel and the Rockaways have bungalows and raised houses close to Jamaica Bay and the ocean.",
          "Because Queens has so many detached and semi-detached houses, many jobs involve pitched shingle roofs, siding and stucco as well as the flat roofs and brick walls found across the city."
        ]
      },
      {
        heading: "Common exterior and compliance problems in Queens",
        paragraphs: [
          "Stucco is common on Queens houses, and it cracks when the wall behind it moves or when water gets behind it at windows and the bottom edge. Hairline cracks can be patched, but loose or hollow-sounding stucco usually means the lath or the wall behind it is wet and needs opening up. On attached houses we often find a pitched shingle roof at the front meeting a flat roof at the back, and the joint between the two is a frequent leak point.",
          "Driveways and sidewalks take a beating from freeze-thaw, cars and street tree roots, and Queens owners receive many DOT sidewalk notices. Basements take on water through cracked foundation walls, failed floor drains and, in low-lying areas, a high water table. Brick rowhouses in Ridgewood and Western Queens need repointing and parapet work, and the larger apartment buildings carry Local Law 11 and HPD obligations."
        ]
      },
      {
        heading: "The services Queens owners ask for most, and why",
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
        heading: "Landmarks, flood zones and DOT rules in Queens",
        paragraphs: [
          "Queens has fewer landmark districts than Manhattan or Brooklyn, but they matter where they exist: the Jackson Heights Historic District, Sunnyside Gardens, the Ridgewood historic districts, Douglaston, Addisleigh Park and Fort Totten among them. In those areas, changes to facades, windows, porches and stoops generally need a Landmarks Preservation Commission permit. Forest Hills Gardens is a private community with its own design rules on top of city requirements.",
          "Southern Queens took the brunt of Hurricane Sandy in 2012. Howard Beach, Hamilton Beach, Broad Channel and the Rockaway peninsula are largely in FEMA flood zones, and parts of the shoreline in College Point, Whitestone and Long Island City are as well. Flood zone status affects how basements and ground floors may be rebuilt and what materials can go below the flood elevation. Check an address on the NYC Flood Hazard Mapper before planning below-grade work.",
          "Sidewalk work needs a DOT permit and has to meet DOT specifications. New or widened curb cuts for a driveway need city approval, and the rules depend on the zoning and lot, so we confirm what is allowed before quoting a new driveway. When a City street tree has lifted the sidewalk in front of a one-, two- or three-family house, NYC Parks handles that through its Trees & Sidewalks program."
        ]
      }
    ],
    neighborhoodNotes: [
      { name: "Ridgewood", href: "/locations/queens/ridgewood", note: "Early-1900s brick rowhouses and walk-ups, much of it landmarked: pointing, cornices, stoops and flat roofs." },
      { name: "Flushing", href: "/locations/queens/flushing", note: "Busy commercial core and quieter streets of detached houses: storefront facades, roofs, stucco and driveways." },
      { name: "Bayside", href: "/locations/queens/bayside", note: "Detached Tudors, colonials and capes on deeper lots: shingle roofs, stucco, patios and driveways." },
      { name: "Fresh Meadows", href: "/locations/queens/fresh-meadows", note: "Postwar detached and semi-detached houses and garden apartments: roofs, siding, concrete and waterproofing." },
      { name: "Jamaica", href: "/locations/queens/jamaica", note: "Older brick buildings downtown and larger houses in Jamaica Estates: masonry, roofs and basement water." },
      { name: "Queens Village", href: "/locations/queens/queens-village", note: "Detached and semi-detached houses with driveways and garages: roofs, stucco, siding and concrete." },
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
      { title: "Roof Replacement Queens", description: "Shingle roofs, flat roofs, flashing and gutters.", href: "/services/roofing-services" },
      { title: "Concrete Driveways & Sidewalks", description: "DOT sidewalk violations, driveways, steps and patios.", href: "/services/concrete-services" },
      { title: "Basement Waterproofing", description: "Crack sealing, drainage and interior or exterior waterproofing.", href: "/services/masonry-work/waterproofing" }
    ],
    recentProjects: [],
    faqs: [
      {
        question: "How long does a stucco or EIFS job take on a Queens house?",
        answer: "It depends on the size of the house, how much of the old stucco has to come off, what we find behind it and the weather, since stucco and EIFS coats need dry conditions above freezing to cure. We give you a schedule after the inspection."
      },
      {
        question: "Do you clear Queens DOT sidewalk violations?",
        answer: "Yes. We pull the DOT permit, replace the flagged sections to DOT specifications and give you the documents needed to request the dismissal inspection."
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
        answer: "Check the address on the NYC Flood Hazard Mapper. Much of Howard Beach, Broad Channel and the Rockaways is in FEMA flood zones, along with parts of the northern shoreline. That affects below-grade work and materials."
      }
    ],
    image: "/assets/stock/loc-queens.jpg"
  },

  "staten-island": {
    slug: "staten-island",
    boroughName: "Staten Island",
    title: "General Contractor Staten Island | Mega Contracting NY Group",
    metaDesc: "Staten Island contractor for detached and hillside homes: shingle and flat roofs, retaining walls, drainage, stucco and flood-zone basement work.",
    h1: "Licensed Staten Island General Contractor & Roofing Specialists",
    intro: "Staten Island houses are mostly detached and semi-detached, many on hills or near the shore, so the work looks different from the rest of the city: pitched shingle roofs, siding and stucco, retaining walls, driveways and drainage, and basements in flood zones. We handle roofing, masonry, concrete, waterproofing and renovation from St. George to Tottenville.",
    summary: "Detached and semi-detached houses, townhouse rows and older frame houses on the North Shore. Most calls are for shingle roofs, retaining walls, drainage, driveways, stucco and siding, and flood-zone basement work on the East and South Shores.",
    neighborhoods: [
      "St. George", "Stapleton", "Great Kills", "South Beach", "Willowbrook",
      "Tottenville", "New Dorp", "Annadale", "Eltingville", "Todt Hill",
      "West New Brighton", "Castleton Corners", "Dongan Hills", "Travis"
    ],
    sections: [
      {
        heading: "Staten Island housing stock: what we usually work on",
        paragraphs: [
          "The North Shore is the oldest part of the borough. St. George, Stapleton, Tompkinsville and New Brighton climb steep hills above the harbor, lined with nineteenth-century frame houses, some brick rowhouses and small apartment buildings. Many of these houses have wood clapboard or shingle siding, porches and slate or asphalt roofs.",
          "Most of the rest of Staten Island was built after the Verrazzano-Narrows Bridge opened in 1964. Mid-Island and the South Shore (New Dorp, Great Kills, Eltingville, Annadale, Huguenot and Tottenville) are largely detached houses, semi-detached houses and townhouse rows from the 1960s onward, many with stucco or vinyl fronts, attached garages and pitched shingle roofs. Todt Hill, Emerson Hill and Grymes Hill have larger houses on steep, wooded lots. Along the East Shore, South Beach, Midland Beach and New Dorp Beach include smaller bungalows on low ground near the water."
        ]
      },
      {
        heading: "Common exterior and compliance problems on Staten Island",
        paragraphs: [
          "Pitched shingle roofs make up a larger share of the work here than in other boroughs. Exposed South Shore and hilltop houses take strong wind, so lifted or missing shingles, failed ridge caps and leaks around chimneys and skylights are common after storms. Townhouse rows built in the same decade tend to need roof and siding work at about the same time.",
          "Hills bring water and soil problems. Retaining walls lean or crack when water builds up behind them with no drainage, driveways crack and settle, and runoff from the street or a neighbor's lot ends up in basements and garages. Stucco on the townhouse rows cracks around windows and at the bottom edge where water collects. On the North Shore, the older frame houses need siding, porch and roof repairs, plus attention to the foundations under them."
        ]
      },
      {
        heading: "The services Staten Island owners ask for most, and why",
        paragraphs: [
          "Roofing comes first, mostly shingle roof repairs and replacements on detached and semi-detached houses. Masonry and concrete come next: retaining walls, steps, driveways and paver patios, because most Staten Island houses have yards, slopes and driveways of their own. Waterproofing and drainage follow, both on hillside lots where water runs toward the house and on low-lying East and South Shore lots with high groundwater.",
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
        heading: "Landmarks, flood zones, natural areas and DOT rules on Staten Island",
        paragraphs: [
          "Hurricane Sandy hit Staten Island's East and South Shores hard in 2012. Midland Beach, New Dorp Beach, Oakwood Beach, South Beach and parts of Great Kills and Tottenville flooded, and many of those blocks are in FEMA flood zones today. Flood zone status affects how basements and ground floors may be rebuilt, where mechanical equipment can go and what materials are used below the flood elevation. The NYC Flood Hazard Mapper shows the zone for a specific address.",
          "Parts of the island's hilly, wooded areas, including sections of Todt Hill, Emerson Hill and Grymes Hill, fall within the Special Natural Area District, and much of the South Shore is in the Special South Richmond Development District. Those zoning districts can add review for grading, retaining walls, tree removal and new paving, so we check whether they apply before planning site work.",
          "The St. George/New Brighton Historic District and a number of individual landmarks on the North Shore need Landmarks Preservation Commission approval for exterior changes. Sidewalk and curb work anywhere on the island needs a DOT permit and must meet DOT specifications."
        ]
      }
    ],
    neighborhoodNotes: [
      { name: "St. George and Stapleton", href: "/locations/staten-island/st-george-stapleton", note: "Older frame houses on steep North Shore hills, some landmarked: siding, porches, roofs and foundations." },
      { name: "Great Kills", href: "/locations/staten-island/great-kills", note: "Detached South Shore houses near the harbor: shingle roofs, driveways, patios and flood-aware basement work." },
      { name: "South Beach and Willowbrook", href: "/locations/staten-island/south-beach-willowbrook", note: "Low ground by the boardwalk and higher inland streets: flood-zone repairs in one, roofs and drainage in the other." },
      { name: "Tottenville", note: "The southern tip, with older houses and newer developments near the water: roofs, siding and drainage." },
      { name: "New Dorp and Dongan Hills", note: "Detached and semi-detached houses near Hylan Boulevard: roofs, stucco, driveways and basements." },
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
      { title: "Shingle & Flat Roofing", description: "Shingle roof repair and replacement, flat roofs, flashing and gutters.", href: "/services/roofing-services" },
      { title: "Retaining Wall Construction", description: "Poured concrete, block and stone retaining walls with drainage behind them.", href: "/services/masonry-work/retaining-walls" },
      { title: "Foundation Repair & Waterproofing", description: "Foundation crack repair, drainage and basement waterproofing.", href: "/services/masonry-work/waterproofing" },
      { title: "Home Renovation", description: "Kitchens, bathrooms, basements and additions.", href: "/services/home-renovation" }
    ],
    recentProjects: [],
    faqs: [
      {
        question: "What kind of shingles hold up best on Staten Island?",
        answer: "Architectural asphalt shingles installed to the manufacturer's high-wind instructions work well for most houses. On very exposed lots we discuss wind-rated products and installation details during the estimate. Your local building code and the manufacturer's instructions set the minimum."
      },
      {
        question: "Do you build retaining walls on Staten Island?",
        answer: "Yes. We build poured concrete, block and stone retaining walls with drainage behind them. Taller walls, or walls holding up a driveway or a neighbor's yard, may need an engineer's design and a DOB permit, and some areas fall within special zoning districts that add review."
      },
      {
        question: "My house is in a flood zone. Can I finish my basement?",
        answer: "It depends on the flood zone and the building. Work below the flood elevation is limited in what it can include and which materials it can use. Check the address on the NYC Flood Hazard Mapper, and we will plan the scope around the rules that apply."
      },
      {
        question: "Water runs off the hill into my garage. What fixes that?",
        answer: "Usually a combination of grading, a trench or yard drain to catch water before it reaches the house, and sealing the garage slab and walls. We look at where the water comes from first, since the street, a neighbor's lot and your own roof can all be sources."
      }
    ],
    image: "/assets/stock/loc-staten-island.jpg"
  }
};
