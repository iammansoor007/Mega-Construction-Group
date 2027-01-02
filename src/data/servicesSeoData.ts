import { pageCopy } from "./pageCopy";

export interface ServiceSeoEntry {
  path: string; // e.g. "/services/roofing-services" or "/services/roofing-services/roof-replacement"
  category: string;
  subCategorySlug?: string;
  primaryKeyword: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
}

/**
 * Canonical SEO metadata mapping for all 52 /services/... pages
 * as defined in the Section C Indexing Fix Plan.
 * Titles are absolute (no brand repetition).
 */
export const servicesSeoMap: Record<string, ServiceSeoEntry> = {
  // ─── 7 HUB PAGES ──────────────────────────────────────────────────────────
  "/services/roofing-services": {
    path: "/services/roofing-services",
    category: "roofing-services",
    primaryKeyword: "roofing contractor bronx ny",
    seoTitle: "Roofing Contractor NYC | Repair, Replacement & Flat Roofs",
    metaDescription: "Roofing contractor in NYC. Roof replacement, installation, leak repair, flat roofing, TPO and shingles. Licensed. Free estimate!",
    h1: "Roofing Contractor Services in NYC",
  },
  "/services/masonry-work": {
    path: "/services/masonry-work",
    category: "masonry-work",
    primaryKeyword: "masonry contractor nyc",
    seoTitle: "Masonry Contractor NYC | Brick, Facade & Parapet Restoration",
    metaDescription: "Masonry contractor in NYC for masonry repair and restoration: brick pointing, facades, parapets, lintels and chimneys in all 5 boroughs. Written estimate.",
    h1: "Masonry Contractors in NYC: Brick, Facade and Parapet Work",
  },
  "/services/home-renovation": {
    path: "/services/home-renovation",
    category: "home-renovation",
    primaryKeyword: "renovation contractor bronx ny",
    seoTitle: "Home Renovation Contractor NYC | Kitchen, Bath, Basement",
    metaDescription: "Home renovation contractor in NYC. Kitchen, bathroom, basement and apartment renovation. Licensed. Free estimate!",
    h1: "Home Renovation Contractor Services in NYC",
  },
  "/services/concrete-services": {
    path: "/services/concrete-services",
    category: "concrete-services",
    primaryKeyword: "concrete services bronx ny",
    seoTitle: "Concrete Contractor NYC | Sidewalk, Driveway, Slabs",
    metaDescription: "Concrete contractor in NYC. Sidewalk repair and replacement, driveways, slabs and foundation work. Licensed. Free estimate!",
    h1: "Concrete Contractor Services in NYC",
  },
  "/services/stucco": {
    path: "/services/stucco",
    category: "stucco",
    primaryKeyword: "stucco contractor nyc",
    seoTitle: "Stucco Contractor NYC | Stucco & EIFS Repair, Installation",
    metaDescription: "Stucco contractor in NYC for cement stucco and EIFS: crack and hollow-spot repair, new three-coat walls and color-matched finishes in all five boroughs.",
    h1: "Stucco Contractor in NYC",
  },
  "/services/custom-home-building": {
    path: "/services/custom-home-building",
    category: "custom-home-building",
    primaryKeyword: "luxury home construction nyc",
    seoTitle: "Luxury Home Construction NYC | Custom Home Builders",
    metaDescription: "Custom and luxury home construction in NYC. Design-build, project management, luxury finishes and smart homes. Free consult!",
    h1: "Custom and Luxury Home Construction in NYC",
  },
  "/services/emergency-service": {
    path: "/services/emergency-service",
    category: "emergency-service",
    primaryKeyword: "emergency contractor nyc",
    seoTitle: "Emergency Contractor NYC | 24/7 Repair and Restoration",
    metaDescription: "24/7 emergency contractor in NYC. Fire and water damage restoration, board-up and rapid repairs. Call anytime!",
    h1: "24/7 Emergency Contractor Services in NYC",
  },

  // ─── ROOFING SERVICES (7 + 1 pages) ─────────────────────────────────────────
  "/services/roofing-services/roof-replacement": {
    path: "/services/roofing-services/roof-replacement",
    category: "roofing-services",
    subCategorySlug: "roof-replacement",
    primaryKeyword: "roof replacement nyc",
    seoTitle: "Roof Replacement NYC | Flat Roof Replacement & Shingle Roofs",
    metaDescription: "Roof replacement and flat roof replacement in NYC and the Bronx: tear-off, new insulation and membrane, or a new shingle roof on a pitched house, with permits handled.",
    h1: "Roof Replacement in NYC and the Bronx",
  },
  "/services/roofing-services/roof-installation": {
    path: "/services/roofing-services/roof-installation",
    category: "roofing-services",
    subCategorySlug: "roof-installation",
    primaryKeyword: "roof installation bronx ny",
    seoTitle: "Roof Installation Bronx NY | New Roof Installation Experts",
    metaDescription: "Professional new roof installation in the Bronx NY. All roof types. Licensed and insured. Free estimate!",
    h1: "Expert New Roof Installation Services in the Bronx NY",
  },
  "/services/roofing-services/roof-leakage-repair": {
    path: "/services/roofing-services/roof-leakage-repair",
    category: "roofing-services",
    subCategorySlug: "roof-leakage-repair",
    primaryKeyword: "roof repair nyc",
    seoTitle: "Roof Repair NYC | Roof Leak Repair, Flashing & Flat Roofs",
    metaDescription: "Roof repair in NYC: we trace leaks to flashing, seams, drains or parapets and fix the cause, not just the stain, on flat and pitched roofs citywide.",
    h1: "Roof Repair and Roof Leak Repair in NYC",
  },
  "/services/roofing-services/roof-inspection": {
    path: "/services/roofing-services/roof-inspection",
    category: "roofing-services",
    subCategorySlug: "roof-inspection",
    primaryKeyword: "roof inspection bronx ny",
    seoTitle: "Roof Inspection Bronx NY | Licensed Roof Inspector",
    metaDescription: "Professional roof inspections in the Bronx NY. Reports for insurance and building records. Book today!",
    h1: "Professional Roof Inspection Services in the Bronx NY",
  },
  "/services/roofing-services/flat-roofing": {
    path: "/services/roofing-services/flat-roofing",
    category: "roofing-services",
    subCategorySlug: "flat-roofing",
    primaryKeyword: "flat roof repair nyc",
    seoTitle: "Flat Roof Repair NYC | Flat Roofing Company & Installation",
    metaDescription: "Flat roof repair and installation in NYC from a flat roofing company that works in TPO, EPDM and modified bitumen on houses and buildings. Free estimate.",
    h1: "Flat Roof Repair and Installation in NYC",
  },
  "/services/roofing-services/shingle-roofing": {
    path: "/services/roofing-services/shingle-roofing",
    category: "roofing-services",
    subCategorySlug: "shingle-roofing",
    primaryKeyword: "shingle roof repair nyc",
    seoTitle: "Shingle Roof Repair & Replacement NYC | Asphalt Shingles",
    metaDescription: "Shingle roof repair and replacement in NYC: missing or lifted shingles, valleys, step flashing and full tear-offs with 3-tab or architectural shingles.",
    h1: "Shingle Roof Repair and Replacement in NYC",
  },
  "/services/roofing-services/tpo-roofing": {
    path: "/services/roofing-services/tpo-roofing",
    category: "roofing-services",
    subCategorySlug: "tpo-roofing",
    primaryKeyword: "tpo roofing nyc",
    seoTitle: "TPO Roofing NYC | White Single-Ply Membrane Installation",
    metaDescription: "TPO roofing in NYC: white single-ply membrane with hot-air welded seams, tapered insulation and flashed parapets for rowhouses and commercial roofs.",
    h1: "TPO Roofing in NYC: White Single-Ply Membrane Roofs",
  },
  "/services/roofing-services/roof-waterproofing": {
    path: "/services/roofing-services/roof-waterproofing",
    category: "roofing-services",
    subCategorySlug: "roof-waterproofing",
    primaryKeyword: "roof waterproofing nyc",
    seoTitle: "Roof Waterproofing NYC | Membranes and Coatings",
    metaDescription: "Roof waterproofing in NYC. Membranes, coatings, flashing and drainage details to stop leaks. Licensed. Free estimate!",
    h1: "Roof Waterproofing Services in NYC",
  },

  // ─── MASONRY SERVICES (12 pages) ───────────────────────────────────────────
  "/services/masonry-work/chimney-caps-rebuilds": {
    path: "/services/masonry-work/chimney-caps-rebuilds",
    category: "masonry-work",
    subCategorySlug: "chimney-caps-rebuilds",
    primaryKeyword: "chimney rebuild nyc",
    seoTitle: "Chimney Rebuild NYC | Caps, Crowns and Repointing",
    metaDescription: "Chimney rebuilds in NYC: new caps and crowns, repointing, and partial or full stack rebuilds on brownstones, rowhouses and apartment buildings.",
    h1: "Chimney Rebuilds, Caps and Crowns in NYC",
  },
  "/services/masonry-work/brick-grinding-pointing": {
    path: "/services/masonry-work/brick-grinding-pointing",
    category: "masonry-work",
    subCategorySlug: "brick-grinding-pointing",
    primaryKeyword: "brick pointing bronx ny",
    seoTitle: "Brick Pointing Contractor Bronx NY | Tuckpointing",
    metaDescription: "Brick pointing contractor in the Bronx NY. Tuckpointing and repointing for residential and commercial buildings. Licensed. Free estimate!",
    h1: "Brick Pointing and Tuckpointing Contractor in the Bronx NY",
  },
  "/services/masonry-work/facade-restoration": {
    path: "/services/masonry-work/facade-restoration",
    category: "masonry-work",
    subCategorySlug: "facade-restoration",
    primaryKeyword: "facade restoration nyc",
    seoTitle: "Facade Restoration NYC | Facade & Building Exterior Repair",
    metaDescription: "Facade restoration in NYC: brick, stone and terra cotta repair, repointing, lintels and FISP repair work for brownstones, co-ops and commercial buildings.",
    h1: "Facade Restoration and Building Exterior Restoration in NYC",
  },
  "/services/masonry-work/lintel-replacement": {
    path: "/services/masonry-work/lintel-replacement",
    category: "masonry-work",
    subCategorySlug: "lintel-replacement",
    primaryKeyword: "lintel repair bronx ny",
    seoTitle: "Lintel Repair Bronx NY | Masonry and Brick Lintels",
    metaDescription: "Expert lintel repair and replacement in the Bronx NY. Steel, concrete and brick lintels. Prevent structural damage. Free quote!",
    h1: "Lintel Repair and Replacement Services in the Bronx NY",
  },
  "/services/masonry-work/parapet-wall": {
    path: "/services/masonry-work/parapet-wall",
    category: "masonry-work",
    subCategorySlug: "parapet-wall",
    primaryKeyword: "parapet wall repair nyc",
    seoTitle: "Parapet Wall Repair NYC | Contractors for Rebuilds & Coping",
    metaDescription: "Parapet wall repair in NYC: repointing, coping stone replacement, counterflashing, and partial or full rebuilds of leaning or unsafe parapets.",
    h1: "Parapet Wall Repair, Rebuilds and Coping in NYC",
  },
  "/services/masonry-work/brick-replacement": {
    path: "/services/masonry-work/brick-replacement",
    category: "masonry-work",
    subCategorySlug: "brick-replacement",
    primaryKeyword: "brick repair bronx ny",
    seoTitle: "Brick Repair Bronx NY | Brick Replacement and Masonry",
    metaDescription: "Professional brick repair and replacement in the Bronx NY. Spalled, cracked and damaged bricks. Color matched. Free quote!",
    h1: "Brick Repair and Replacement Services in the Bronx NY",
  },
  "/services/masonry-work/retaining-walls": {
    path: "/services/masonry-work/retaining-walls",
    category: "masonry-work",
    subCategorySlug: "retaining-walls",
    primaryKeyword: "retaining wall contractor bronx ny",
    seoTitle: "Retaining Wall Contractor Bronx NY | Install and Repair",
    metaDescription: "Expert retaining wall installation and repair in the Bronx NY. Stone, concrete and masonry. Licensed. Free estimate!",
    h1: "Retaining Wall Installation and Repair in the Bronx NY",
  },
  "/services/masonry-work/patios": {
    path: "/services/masonry-work/patios",
    category: "masonry-work",
    subCategorySlug: "patios",
    primaryKeyword: "patio installation bronx ny",
    seoTitle: "Patio Installation Bronx NY | Custom Outdoor Construction",
    metaDescription: "Custom patio and outdoor installation in the Bronx NY. Stone, concrete, pavers and brick. Free estimate!",
    h1: "Custom Patio Installation in the Bronx NY",
  },
  "/services/masonry-work/steps-repair-construction": {
    path: "/services/masonry-work/steps-repair-construction",
    category: "masonry-work",
    subCategorySlug: "steps-repair-construction",
    primaryKeyword: "stoop repair nyc",
    seoTitle: "Stoop Repair NYC | Brownstone Stoops and Concrete Steps",
    metaDescription: "Stoop repair in NYC: brownstone stoop restoration, concrete and masonry step repair, new treads and railings for houses and rowhouses. Free estimate.",
    h1: "Stoop Repair in NYC: Brownstone Stoops, Concrete and Masonry Steps",
  },
  "/services/masonry-work/window-caulking": {
    path: "/services/masonry-work/window-caulking",
    category: "masonry-work",
    subCategorySlug: "window-caulking",
    primaryKeyword: "caulking contractor nyc",
    seoTitle: "Caulking Contractor NYC | Window and Facade Sealants",
    metaDescription: "Caulking contractor in NYC: window perimeter caulking, facade joint sealants and AC sleeve sealing to stop window leaks and drafts on brick buildings.",
    h1: "Caulking Contractor in NYC: Window and Facade Sealing",
  },
  "/services/masonry-work/fire-escape-painting": {
    path: "/services/masonry-work/fire-escape-painting",
    category: "masonry-work",
    subCategorySlug: "fire-escape-painting",
    primaryKeyword: "fire escape painting nyc",
    seoTitle: "Fire Escape Painting NYC | Rust Treatment and Repair",
    metaDescription: "Professional fire escape painting and maintenance in NYC. Rust treatment and restoration. All boroughs. Free quote!",
    h1: "Fire Escape Painting and Maintenance Services in NYC",
  },
  "/services/masonry-work/waterproofing": {
    path: "/services/masonry-work/waterproofing",
    category: "masonry-work",
    subCategorySlug: "waterproofing",
    primaryKeyword: "masonry waterproofing nyc",
    seoTitle: "Masonry Waterproofing NYC | Brick, Stone and Rubble Walls",
    metaDescription: "Masonry waterproofing in NYC: repointing, breathable repellents and flashing repairs for brick and stone walls, rubble foundations and vaults under stoops.",
    h1: "Masonry Waterproofing in NYC for Brick and Stone Walls",
  },
  "/services/masonry-work/reconstruction-rebuilds": {
    path: "/services/masonry-work/reconstruction-rebuilds",
    category: "masonry-work",
    subCategorySlug: "reconstruction-rebuilds",
    primaryKeyword: "commercial renovation bronx ny",
    seoTitle: "Commercial Renovation Bronx NY | Building Reconstruction",
    metaDescription: "Expert commercial building renovation in the Bronx NY. Full gut renovations, structural work and reconstruction. Free quote!",
    h1: "Commercial Building Renovation and Reconstruction in the Bronx NY",
  },

  // ─── CONCRETE SERVICES (8 pages) ───────────────────────────────────────────
  "/services/concrete-services/sidewalk-repair": {
    path: "/services/concrete-services/sidewalk-repair",
    category: "concrete-services",
    subCategorySlug: "sidewalk-repair",
    primaryKeyword: "sidewalk repair nyc",
    seoTitle: "Sidewalk Repair NYC | Bronx-Based Sidewalk Contractors",
    metaDescription: "Sidewalk repair in NYC: cracked and raised flags, trip hazards and tree-root damage replaced to DOT specs under permit. Bronx-based, all five boroughs.",
    h1: "Sidewalk Repair in NYC: Flags, Trip Hazards and Tree Roots",
  },
  "/services/concrete-services/sidewalk-replacement": {
    path: "/services/concrete-services/sidewalk-replacement",
    category: "concrete-services",
    subCategorySlug: "sidewalk-replacement",
    primaryKeyword: "sidewalk replacement bronx ny",
    seoTitle: "Sidewalk Replacement Bronx NY | Concrete Installation",
    metaDescription: "Professional sidewalk replacement and installation in the Bronx NY. Durable concrete. Licensed. Free quote!",
    h1: "Sidewalk Replacement and Installation in the Bronx NY",
  },
  "/services/concrete-services/driveway-replacement": {
    path: "/services/concrete-services/driveway-replacement",
    category: "concrete-services",
    subCategorySlug: "driveway-replacement",
    primaryKeyword: "concrete driveway nyc",
    seoTitle: "Concrete Driveway NYC | Replacement and Installation",
    metaDescription: "Concrete driveway replacement, repair and installation in NYC: tear-out, new base, rebar and joints for houses in the Bronx, Queens and Staten Island.",
    h1: "Concrete Driveway Replacement and Repair in NYC",
  },
  "/services/concrete-services/sidewalk-violation-removal": {
    path: "/services/concrete-services/sidewalk-violation-removal",
    category: "concrete-services",
    subCategorySlug: "sidewalk-violation-removal",
    primaryKeyword: "sidewalk violation bronx ny",
    seoTitle: "Sidewalk Violation Bronx NY | DOT Violations Cleared",
    metaDescription: "Remove your Bronx sidewalk violation fast. Licensed contractors repair and clear DOT violations. Free estimate!",
    h1: "Sidewalk Violation Removal Services in the Bronx NY",
  },
  "/services/concrete-services/dot-violation-removal": {
    path: "/services/concrete-services/dot-violation-removal",
    category: "concrete-services",
    subCategorySlug: "dot-violation-removal",
    primaryKeyword: "nyc dot sidewalk violation",
    seoTitle: "NYC DOT Sidewalk Violation | Notice, Inspection & Dismissal",
    metaDescription: "NYC DOT sidewalk violation help: reading the notice and defect codes, the permit, the reinspection and getting the violation dismissed on city records.",
    h1: "NYC DOT Sidewalk Violation: Notice, Reinspection and Dismissal",
  },
  "/services/concrete-services/dob-violation-removal": {
    path: "/services/concrete-services/dob-violation-removal",
    category: "concrete-services",
    subCategorySlug: "dob-violation-removal",
    primaryKeyword: "dob violations brooklyn ny",
    seoTitle: "DOB Violations Brooklyn NY | Building Violation Removal",
    metaDescription: "Clear your Brooklyn DOB violations fast. Expert removal, ECB clearance and code compliance. Licensed. Call now!",
    h1: "DOB Violation Removal and Building Compliance in Brooklyn NY",
  },
  "/services/concrete-services/foundation-work": {
    path: "/services/concrete-services/foundation-work",
    category: "concrete-services",
    subCategorySlug: "foundation-work",
    primaryKeyword: "foundation repair nyc",
    seoTitle: "Foundation Repair NYC | Underpinning & Structural Repair",
    metaDescription: "Foundation repair in NYC and Brooklyn: cracks, settlement, concrete underpinning and new footings, built to an engineer's design. Book a site visit.",
    h1: "Foundation Repair and Underpinning in NYC",
  },
  "/services/concrete-services/backyard-concrete": {
    path: "/services/concrete-services/backyard-concrete",
    category: "concrete-services",
    subCategorySlug: "backyard-concrete",
    primaryKeyword: "concrete contractor bronx",
    seoTitle: "Concrete Contractor Bronx NY | Backyard Patios & Slabs",
    metaDescription: "Concrete contractor in the Bronx for backyard patios, slabs and walkways, poured with the right pitch, base and joints for small city yards across NYC.",
    h1: "Concrete Contractor in the Bronx: Backyard Patios, Slabs and Walkways",
  },

  // ─── RENOVATION SERVICES (4 pages) ─────────────────────────────────────────
  "/services/home-renovation/kitchen-renovation": {
    path: "/services/home-renovation/kitchen-renovation",
    category: "home-renovation",
    subCategorySlug: "kitchen-renovation",
    primaryKeyword: "kitchen renovation bronx ny",
    seoTitle: "Kitchen Renovation NYC | Kitchen Remodeling in the Bronx",
    metaDescription: "Kitchen remodeling and renovation in the Bronx NY. Full gut remodels, custom cabinets and countertops. Licensed. Free design consult!",
    h1: "Kitchen Remodeling and Renovation in the Bronx NY",
  },
  "/services/home-renovation/bathroom-renovation": {
    path: "/services/home-renovation/bathroom-renovation",
    category: "home-renovation",
    subCategorySlug: "bathroom-renovation",
    primaryKeyword: "bathroom renovation nyc",
    seoTitle: "Bathroom Renovation NYC | Bathroom Remodeling in the Bronx",
    metaDescription: "Bathroom renovation in NYC and the Bronx: gut remodels, shower waterproofing, tile, vanities and small bathroom layouts for co-ops, condos and houses.",
    h1: "Bathroom Renovation and Remodeling in NYC",
  },
  "/services/home-renovation/basement-renovation": {
    path: "/services/home-renovation/basement-renovation",
    category: "home-renovation",
    subCategorySlug: "basement-renovation",
    primaryKeyword: "basement finishing bronx ny",
    seoTitle: "Basement Finishing Bronx NY | Renovation and Remodeling",
    metaDescription: "Transform your Bronx basement. Finishing, remodeling and waterproofing. Create livable space. Licensed. Free estimate!",
    h1: "Basement Finishing and Renovation in the Bronx NY",
  },
  "/services/home-renovation/interior-remodeling": {
    path: "/services/home-renovation/interior-remodeling",
    category: "home-renovation",
    subCategorySlug: "interior-remodeling",
    primaryKeyword: "interior remodeling nyc",
    seoTitle: "Interior Remodeling NYC | Interior Renovation Contractor",
    metaDescription: "Interior remodeling in NYC: wall removal, plaster, finish carpentry, floors and layout changes in pre-war homes and co-ops, with DOB filings where needed.",
    h1: "Interior Remodeling Contractor in NYC",
  },

  // ─── STUCCO SERVICES (5 pages) ─────────────────────────────────────────────
  "/services/stucco/stucco-repair": {
    path: "/services/stucco/stucco-repair",
    category: "stucco",
    subCategorySlug: "stucco-repair",
    primaryKeyword: "stucco repair brooklyn ny",
    seoTitle: "Stucco Repair Brooklyn NY | Exterior Stucco Contractors",
    metaDescription: "Expert stucco repair and restoration in Brooklyn NY. Cracks, patches and water damage. Color matched. Free estimate!",
    h1: "Stucco Repair Services in Brooklyn NY",
  },
  "/services/stucco/traditional-stucco": {
    path: "/services/stucco/traditional-stucco",
    category: "stucco",
    subCategorySlug: "traditional-stucco",
    primaryKeyword: "stucco installation nyc",
    seoTitle: "Stucco Installation NYC | Traditional Three-Coat Stucco",
    metaDescription: "Stucco installation in NYC and Brooklyn: traditional three-coat Portland cement stucco over lath or masonry, cured right, for houses and small buildings.",
    h1: "Traditional Stucco Installation in NYC",
  },
  "/services/stucco/color-matching": {
    path: "/services/stucco/color-matching",
    category: "stucco",
    subCategorySlug: "color-matching",
    primaryKeyword: "stucco restoration brooklyn ny",
    seoTitle: "Stucco Restoration Brooklyn NY | Color Matching",
    metaDescription: "Expert stucco restoration and color matching in Brooklyn NY. Smooth repairs and texture matching. Free estimate!",
    h1: "Stucco Restoration and Color Matching in Brooklyn NY",
  },
  "/services/stucco/eifs-systems": {
    path: "/services/stucco/eifs-systems",
    category: "stucco",
    subCategorySlug: "eifs-systems",
    primaryKeyword: "eifs contractor nyc",
    seoTitle: "EIFS Contractor NYC | Synthetic Stucco & Dryvit",
    metaDescription: "EIFS contractor in NYC: Dryvit and other synthetic stucco systems installed, repaired and re-coated, with drainage EIFS details that keep walls dry.",
    h1: "EIFS Contractor in NYC: Dryvit and Exterior Insulation Systems",
  },
  "/services/stucco/californian-stucco": {
    path: "/services/stucco/californian-stucco",
    category: "stucco",
    subCategorySlug: "californian-stucco",
    primaryKeyword: "smooth stucco brooklyn ny",
    seoTitle: "Smooth Stucco Brooklyn NY | California Stucco Finish",
    metaDescription: "Expert smooth and California stucco finishes in Brooklyn NY. Skip trowel and modern exterior styles. Free quote!",
    h1: "Smooth and California Stucco Finishes in Brooklyn NY",
  },

  // ─── CUSTOM HOME BUILDING (4 pages) ────────────────────────────────────────
  "/services/custom-home-building/design-build": {
    path: "/services/custom-home-building/design-build",
    category: "custom-home-building",
    subCategorySlug: "design-build",
    primaryKeyword: "design build contractor nyc",
    seoTitle: "Design-Build Contractor NYC | Plans, Permits & Construction",
    metaDescription: "Design-build in NYC: one contract covers design, DOB filings and construction for additions, gut renovations and new homes. Book a consultation.",
    h1: "Design-Build Contractor in NYC",
  },
  "/services/custom-home-building/luxury-finishes": {
    path: "/services/custom-home-building/luxury-finishes",
    category: "custom-home-building",
    subCategorySlug: "luxury-finishes",
    primaryKeyword: "luxury home renovation nyc",
    seoTitle: "Luxury Home Renovation NYC | High-End Renovation Contractors",
    metaDescription: "Luxury home renovation in NYC: kitchens, baths, stone, millwork and full gut work in co-ops, condos and townhouses. Book a site visit and written scope.",
    h1: "Luxury Home Renovation Contractors in NYC",
  },
  "/services/custom-home-building/project-management": {
    path: "/services/custom-home-building/project-management",
    category: "custom-home-building",
    subCategorySlug: "project-management",
    primaryKeyword: "construction company bronx ny",
    seoTitle: "Luxury Home Project Management NYC | Construction Manager",
    metaDescription: "Construction project management for luxury NYC homes: budgets, schedules, trades, permits and board approvals managed from start to finish.",
    h1: "Luxury Home Project Management in NYC",
  },
  "/services/custom-home-building/smart-homes": {
    path: "/services/custom-home-building/smart-homes",
    category: "custom-home-building",
    subCategorySlug: "smart-homes",
    primaryKeyword: "home automation brooklyn ny",
    seoTitle: "Smart Home Installation NYC | Home Automation Contractor",
    metaDescription: "Smart home installation in NYC: lighting, climate, security, shades and networking wired in during renovation or added to finished homes.",
    h1: "Smart Home and Home Automation Services in Brooklyn NY",
  },

  // ─── EMERGENCY SERVICES (4 pages) ──────────────────────────────────────────
  "/services/emergency-service/rapid-deployment": {
    path: "/services/emergency-service/rapid-deployment",
    category: "emergency-service",
    subCategorySlug: "rapid-deployment",
    primaryKeyword: "water damage restoration bronx ny",
    seoTitle: "Water Damage Restoration Bronx NY | Emergency Repair",
    metaDescription: "24/7 water damage restoration and emergency building repair in the Bronx NY. Rapid deployment. Call for immediate help!",
    h1: "Water Damage Restoration and Emergency Repair in the Bronx NY",
  },
  "/services/emergency-service/safety-assessment": {
    path: "/services/emergency-service/safety-assessment",
    category: "emergency-service",
    subCategorySlug: "safety-assessment",
    primaryKeyword: "local law 11 brooklyn ny",
    seoTitle: "Local Law 11 Brooklyn NY | Facade Repairs and Safety",
    metaDescription: "Local Law 11 (FISP) facade repairs and building safety work in Brooklyn NY. Fix unsafe conditions fast. Free estimate!",
    h1: "Local Law 11 Facade Repairs and Building Safety in Brooklyn NY",
  },
  "/services/emergency-service/board-up-service": {
    path: "/services/emergency-service/board-up-service",
    category: "emergency-service",
    subCategorySlug: "board-up-service",
    primaryKeyword: "emergency board up bronx ny",
    seoTitle: "Emergency Board-Up Bronx NY | 24-Hour Property Protection",
    metaDescription: "24/7 emergency board-up service in the Bronx NY. Storm, fire and break-in damage. Fast response. Call now!",
    h1: "24-Hour Emergency Board-Up Services in the Bronx NY",
  },
  "/services/emergency-service/emergency-24-7": {
    path: "/services/emergency-service/emergency-24-7",
    category: "emergency-service",
    subCategorySlug: "emergency-24-7",
    primaryKeyword: "emergency building repairs nyc",
    seoTitle: "Emergency Building Repairs NYC | 24/7 Board-Up and Shoring",
    metaDescription: "Emergency building repairs in NYC: board-up, shoring, tarps, storm damage and unsafe facades made safe, then repaired with permits. Call (914) 804-3000.",
    h1: "24/7 Emergency Building Repairs in NYC",
  },
};

export const BASE_CANONICAL_DOMAIN = "https://www.megacontractingnyc.com";

export function getServiceCategorySeo(categoryId: string): ServiceSeoEntry {
  const path = `/services/${categoryId}`;
  if (servicesSeoMap[path]) {
    return servicesSeoMap[path];
  }
  return {
    path,
    category: categoryId,
    primaryKeyword: `${categoryId.replace(/-/g, " ")} contractor NYC`,
    seoTitle: `${categoryId.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())} Services NYC`,
    metaDescription: `Professional ${categoryId.replace(/-/g, " ")} solutions in NYC. Licensed NYC contractor. Free estimate!`,
    h1: `${categoryId.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())} Services in NYC`,
  };
}

export function getServiceDetailSeo(categoryId: string, slug: string): ServiceSeoEntry {
  const path = `/services/${categoryId}/${slug}`;
  const copy = pageCopy[path];
  if (servicesSeoMap[path]) {
    // Strategy batch-1 copy (NYC-wide targeting) overrides the older borough-targeted metadata.
    return copy
      ? { ...servicesSeoMap[path], primaryKeyword: copy.primaryKeyword, seoTitle: copy.seoTitle, metaDescription: copy.metaDescription, h1: copy.h1 }
      : servicesSeoMap[path];
  }
  return {
    path,
    category: categoryId,
    subCategorySlug: slug,
    primaryKeyword: `${slug.replace(/-/g, " ")} NYC`,
    seoTitle: `${slug.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())} NYC | Licensed Contractors`,
    metaDescription: `Expert ${slug.replace(/-/g, " ")} in NYC. Licensed, insured, residential and commercial contractor. Free estimate!`,
    h1: `${slug.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())} Services in NYC`,
  };
}
