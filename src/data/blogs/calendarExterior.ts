import { BlogPost } from "../blogsData";
import { blogAuthor, a, CAL_DATE, CAL_DATE_FMT } from "./_shared";

const base = {
  publishDate: CAL_DATE,
  editDate: CAL_DATE,
  formattedDate: CAL_DATE_FMT,
  formattedEditDate: CAL_DATE_FMT,
  author: blogAuthor,
};

// Week 45
export const tpoVsEpdmPost: BlogPost = {
  ...base,
  category: "Roofing",
  categorySlug: "roofing-services",
  slug: "tpo-vs-epdm-vs-torch-down",
  title: "TPO vs EPDM vs Torch-Down: Flat Roofs in NYC",
  seoTitle: "TPO vs EPDM vs Torch-Down: Flat Roofs in NYC",
  metaDescription: "TPO, EPDM and torch-down (modified bitumen) compared for NYC flat roofs: how each is installed, strengths, weak points and which buildings suit each.",
  readTime: "8 min read",
  primaryKeyword: "tpo vs epdm",
  supportingKeywords: ["torch down roof nyc", "modified bitumen vs tpo", "best flat roof nyc", "epdm rubber roof", "flat roof replacement nyc"],
  featuredImage: "/assets/tporoofingmega.jpg",
  imageAlt: "White TPO membrane installed on a flat roof in New York City",
  excerpt: "Most NYC flat roofs are TPO, EPDM or torch-down modified bitumen. Each has a place. Here is how they compare and how to choose.",
  keyTakeaways: [
    { label: "TPO", text: "White, heat-welded seams; reflective, which suits NYC's cool-roof expectations." },
    { label: "EPDM", text: "Rubber membrane with glued or taped seams; flexible and simple to repair." },
    { label: "Torch-Down", text: "Layered modified bitumen, tough underfoot; torches need certified operators." },
    { label: "Details Decide", text: "Flashing, drains and parapet terminations matter more than the brand of membrane." },
  ],
  ctaBox: { badge: "Flat Roofing", title: "Choosing a Flat Roof?", description: "We look at your roof, drains, parapets and how the roof is used, then recommend a system in writing.", buttonText: "Get a Flat Roof Estimate", buttonHref: "/services/roofing-services/flat-roofing" },
  tableOfContents: [
    { id: "tpo", title: "1. TPO" },
    { id: "epdm", title: "2. EPDM" },
    { id: "torch-down", title: "3. Torch-Down (Modified Bitumen)" },
    { id: "comparison", title: "4. Side-by-Side Comparison" },
    { id: "nyc-factors", title: "5. NYC Factors: Cool Roofs, Fire Safety, Access" },
    { id: "choosing", title: "6. How to Choose" },
    { id: "faqs", title: "7. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "tpo", title: "TPO", paragraphs: [
      `TPO (thermoplastic polyolefin) is a single-ply membrane, usually white, with seams welded together with hot air. Welded seams are strong when done well, and the white surface reflects heat. See ${a("/services/roofing-services/tpo-roofing", "TPO roofing")}.`,
    ] },
    { id: "epdm", title: "EPDM", paragraphs: [
      "EPDM is a synthetic rubber membrane, traditionally black, with seams joined by adhesive or tape. It stays flexible in cold weather and is straightforward to patch. Seams are the usual weak point as they age.",
    ] },
    { id: "torch-down", title: "Torch-Down (Modified Bitumen)", paragraphs: [
      "Modified bitumen is asphalt-based sheet roofing applied in layers, often torched down. It is tough and tolerates foot traffic, which suits roofs with equipment or regular access. Torch work carries fire risk, and in NYC torch-applied roofing requires workers with an FDNY Certificate of Fitness.",
    ] },
    { id: "comparison", title: "Side-by-Side Comparison", paragraphs: [], table: { headers: ["", "TPO", "EPDM", "Torch-down"], rows: [
      ["Seams", "Heat-welded", "Glued or taped", "Torched laps"],
      ["Surface color", "Usually white", "Usually black", "Granulated or coated"],
      ["Foot traffic", "Good", "Fair", "Very good"],
      ["Repairs", "Weld-on patches", "Easy patching", "Torched or cold patches"],
      ["Fire risk during install", "Low", "Low", "Higher (open flame)"],
    ] } },
    { id: "nyc-factors", title: "NYC Factors: Cool Roofs, Fire Safety, Access", paragraphs: [
      "NYC's energy code expects reflective (cool) roof surfaces on most low-slope roofs, which favors white membranes or reflective coatings. Rooftop access through stairwells or hatches, tight parapets, and neighbors' buildings all affect which system and method are practical. Ask your roofer which code requirements apply to your roof.",
    ] },
    { id: "choosing", title: "How to Choose", paragraphs: [
      `Choose based on how the roof is used, drainage, the existing roof, and the installer's experience with that system. A well-detailed roof of any type outperforms a poorly installed premium one. For leaks on an existing roof, read ${a("/blog/flat-roof-repair-nyc-guide", "flat roof repair in NYC")}.`,
    ] },
  ],
  faqs: [
    { question: "Is TPO better than EPDM?", answer: "Neither is better everywhere. TPO's welded seams and white surface suit many NYC roofs; EPDM is flexible and easy to repair." },
    { question: "Is torch-down roofing allowed in NYC?", answer: "Yes, but torch work requires workers holding an FDNY Certificate of Fitness and careful fire safety." },
    { question: "Can a new roof go over the old one?", answer: "Sometimes, depending on the condition and the number of existing layers. A roofer should check before quoting." },
  ],
  relatedServices: [
    { title: "Flat Roofing", href: "/services/roofing-services/flat-roofing", badge: "Service" },
    { title: "TPO Roofing", href: "/services/roofing-services/tpo-roofing", badge: "Service" },
    { title: "Roof Replacement", href: "/services/roofing-services/roof-replacement", badge: "Service" },
  ],
};

// Week 48
export const treeRootSidewalkPost: BlogPost = {
  ...base,
  category: "Violations & Compliance",
  categorySlug: "concrete-services",
  slug: "tree-root-sidewalk-damage-nyc",
  title: "Tree Roots Broke My Sidewalk: Who Fixes It in NYC?",
  seoTitle: "Tree Roots Broke My Sidewalk: Who Fixes It in NYC?",
  metaDescription: "City street tree roots lifted your sidewalk? Who pays, when the City will not issue a violation, the NYC Parks Trees & Sidewalks program, and your options.",
  readTime: "5 min read",
  primaryKeyword: "nyc sidewalk repair due to tree roots",
  supportingKeywords: ["trees and sidewalks program nyc", "tree root sidewalk damage", "who fixes sidewalk tree roots nyc", "sidewalk violation tree"],
  featuredImage: "/assets/stock/blog-tree-root-sidewalk-damage-nyc.jpg",
  imageAlt: "Sidewalk flags lifted by street tree roots in front of an NYC house",
  excerpt: "If a City street tree lifted your sidewalk, you may not have to pay. Here is when the City covers it and what to do if your notice includes other defects.",
  keyTakeaways: [
    { label: "Small Homes", text: "The City does not issue violations for City-tree root damage at one- to three-family homes." },
    { label: "Trees & Sidewalks", text: "NYC Parks repairs root-damaged sidewalks through this program, worst locations first." },
    { label: "Mixed Notices", text: "If a notice includes non-root defects, those flags are still yours to fix." },
    { label: "Do Not Cut Roots", text: "Street trees are City property; get approval before any work near them." },
  ],
  ctaBox: { badge: "Sidewalk Repair", title: "Flags Not Covered by the City?", description: "We price the flags that are yours to fix and plan the work around the tree.", buttonText: "Get a Sidewalk Estimate", buttonHref: "/services/concrete-services/sidewalk-repair" },
  tableOfContents: [
    { id: "who-pays", title: "1. Who Pays for Tree Root Damage?" },
    { id: "program", title: "2. The Trees & Sidewalks Program" },
    { id: "mixed", title: "3. When Your Notice Includes Other Defects" },
    { id: "larger-buildings", title: "4. Larger Buildings" },
    { id: "working-near-trees", title: "5. Working Near Street Trees" },
    { id: "faqs", title: "6. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "who-pays", title: "Who Pays for Tree Root Damage?", paragraphs: [
      `In general, the adjacent property owner is responsible for the sidewalk. The main exception: the City does not issue violations for damage caused by City street-tree roots at one- to three-family homes. See ${a("/blog/nyc-sidewalk-violation-guide", "NYC sidewalk violation: who pays")}.`,
    ] },
    { id: "program", title: "The Trees & Sidewalks Program", paragraphs: [
      "NYC Parks runs the Trees & Sidewalks program, which repairs sidewalks damaged by street-tree roots at eligible homes. Repairs are prioritized by severity, so the worst locations go first. Request an inspection through 311 or NYC Parks and check current eligibility rules.",
    ] },
    { id: "mixed", title: "When Your Notice Includes Other Defects", paragraphs: [
      "A notice can list flags damaged by roots alongside flags with other defects. Ask DOT which flags are yours. The non-root defects still need to be repaired by the owner.",
    ] },
    { id: "larger-buildings", title: "Larger Buildings", paragraphs: [
      "Buildings with more than three families are generally responsible for sidewalk repairs even where roots contributed. The repair should be planned around the tree.",
    ] },
    { id: "working-near-trees", title: "Working Near Street Trees", paragraphs: [
      "Street trees belong to the City, and cutting or damaging roots without permission can bring penalties. A contractor should plan the repair to protect the tree and follow NYC Parks requirements.",
    ], callout: { type: "warning", title: "Get approval first", text: "Check NYC Parks requirements before any work near a street tree." } },
  ],
  faqs: [
    { question: "Will the City fix my sidewalk for free?", answer: "If City-tree roots caused the damage at an eligible one- to three-family home, the Trees & Sidewalks program may repair it." },
    { question: "How long does the program take?", answer: "Repairs are prioritized by severity, so timing varies." },
    { question: "Can I cut the roots myself?", answer: "No. Street trees are City property; follow NYC Parks rules." },
  ],
  relatedServices: [
    { title: "Sidewalk Repair", href: "/services/concrete-services/sidewalk-repair", badge: "Service" },
    { title: "Sidewalk Violation Removal", href: "/services/concrete-services/sidewalk-violation-removal", badge: "Service" },
  ],
};

// Week 49
export const paversVsConcretePost: BlogPost = {
  ...base,
  category: "Patios & Outdoor",
  categorySlug: "masonry-work",
  slug: "pavers-vs-concrete-patio",
  title: "Pavers vs Concrete Patio: Cost and Lifespan in NYC",
  seoTitle: "Pavers vs Concrete Patio: Cost and Lifespan in NYC",
  metaDescription: "Pavers vs poured concrete for an NYC patio: upfront cost, durability, repairs, drainage, looks and what suits small rowhouse yards.",
  readTime: "6 min read",
  primaryKeyword: "pavers vs concrete patio",
  supportingKeywords: ["paver patio nyc", "concrete patio nyc", "bluestone patio", "backyard patio queens", "patio installation nyc"],
  featuredImage: "/assets/stock/blog-pavers-vs-concrete-patio.jpg",
  imageAlt: "Paver patio next to a poured concrete slab in an NYC backyard",
  excerpt: "Pavers cost more up front but can be lifted and relaid. Concrete costs less but cracks are harder to hide. Here is how to choose for an NYC yard.",
  keyTakeaways: [
    { label: "Upfront Cost", text: "Poured concrete usually costs less to install than pavers." },
    { label: "Repairs", text: "Pavers can be lifted and relaid; concrete cracks are hard to hide." },
    { label: "Base Matters", text: "Both fail early on a thin or poorly compacted base." },
    { label: "Drainage", text: "Slope water away from the house and off neighbors' yards." },
  ],
  ctaBox: { badge: "Patios & Pavers", title: "Planning a Patio?", description: "Send yard photos and measurements. We plan the base, drainage and access and price both options.", buttonText: "Get a Patio Estimate", buttonHref: "/services/masonry-work/patios" },
  tableOfContents: [
    { id: "cost", title: "1. Upfront Cost" },
    { id: "durability", title: "2. Durability and Cracking" },
    { id: "repairs", title: "3. Repairs" },
    { id: "drainage", title: "4. Drainage" },
    { id: "small-yards", title: "5. Small Yards and Rowhouse Access" },
    { id: "comparison", title: "6. Side-by-Side Comparison" },
    { id: "faqs", title: "7. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "cost", title: "Upfront Cost", paragraphs: [
      "Poured concrete is usually cheaper to install per square foot than pavers, because pavers are set one by one. Natural stone such as bluestone costs more again. Excavation, base work and access often move the price more than the surface material.",
    ] },
    { id: "durability", title: "Durability and Cracking", paragraphs: [
      "Concrete slabs crack as the ground moves and through freeze-thaw cycles; control joints help direct the cracks. Pavers flex with small movement because each unit is separate, so they rarely crack across the patio.",
    ] },
    { id: "repairs", title: "Repairs", paragraphs: [
      "Settled or stained pavers can be lifted and relaid with the same units. Concrete repairs usually show, and bad cracking means replacing whole sections.",
    ] },
    { id: "drainage", title: "Drainage", paragraphs: [
      "Either surface must be sloped so water runs away from the house and does not end up in a neighbor's yard. Pavers can be laid as a permeable system in some yards, letting water soak through the joints.",
    ] },
    { id: "small-yards", title: "Small Yards and Rowhouse Access", paragraphs: [
      "Many NYC yards can only be reached through the house or a narrow alley. Pavers can be carried in by hand; concrete may need to be pumped or wheeled in. Plan access before choosing.",
    ] },
    { id: "comparison", title: "Side-by-Side Comparison", paragraphs: [
      `Read more on our ${a("/services/masonry-work/patios", "paver patio installation")} and ${a("/services/concrete-services/backyard-concrete", "backyard concrete")} pages.`,
    ], table: { headers: ["", "Pavers", "Poured concrete"], rows: [
      ["Upfront cost", "Higher", "Lower"],
      ["Cracking", "Rare; units move individually", "Common over time"],
      ["Repairs", "Lift and relay", "Patch or replace sections"],
      ["Looks", "Many colors, patterns, stone", "Plain, stamped or colored"],
      ["Access in tight yards", "Easier, carried in", "May need pumping"],
    ] } },
  ],
  faqs: [
    { question: "Which lasts longer, pavers or concrete?", answer: "Both can last a long time on a proper base. Pavers are easier to keep looking good because sections can be relaid." },
    { question: "Do pavers need maintenance?", answer: "Occasional joint sand top-up, weed control and cleaning." },
    { question: "Do I need a permit for a patio in NYC?", answer: "It depends on the property and scope. Check before work starts." },
  ],
  relatedServices: [
    { title: "Patio Installation", href: "/services/masonry-work/patios", badge: "Service" },
    { title: "Backyard Concrete", href: "/services/concrete-services/backyard-concrete", badge: "Service" },
    { title: "Retaining Walls", href: "/services/masonry-work/retaining-walls", badge: "Service" },
  ],
};
