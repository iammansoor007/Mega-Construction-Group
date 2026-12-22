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
    seoTitle: "Roofing Contractor NYC | Flat, Shingle and Commercial Roofs",
    metaDescription: "Roofing contractor in NYC. Roof replacement, installation, leak repair, flat roofing, TPO and shingles. Licensed. Free estimate!",
    h1: "Roofing Contractor Services in NYC",
  },
  "/services/masonry-work": {
    path: "/services/masonry-work",
    category: "masonry-work",
    primaryKeyword: "masonry contractor new york",
    seoTitle: "Masonry Contractor New York City | Brick, Facade, Parapet",
    metaDescription: "Masonry contractor in New York City: brick pointing, facade restoration, parapet walls, lintels and chimneys in all 5 boroughs. Get a written estimate.",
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
    primaryKeyword: "stucco services brooklyn ny",
    seoTitle: "Stucco Services Brooklyn NY | Repair and Installation",
    metaDescription: "Stucco repair, installation, restoration and EIFS in Brooklyn NY. Color matched finishes. Licensed. Free estimate!",
    h1: "Stucco Services in Brooklyn NY",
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
    seoTitle: "Roof Replacement NYC & Bronx | Flat and Pitched Roofs",
    metaDescription: "Roof replacement in NYC and the Bronx: full tear-off, deck repair, insulation and a new flat or shingle roof, with permits handled. Get a written estimate.",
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
    primaryKeyword: "roof leak repair nyc",
    seoTitle: "Roof Leak Repair NYC | Find and Fix the Source of the Leak",
    metaDescription: "Roof leak repair in NYC: we trace the leak to flashing, seams, drains or parapets and fix the cause, not just the stain. Flat and pitched roofs.",
    h1: "Emergency Roof Repair and Roof Leak Repair in NYC",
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
    primaryKeyword: "flat roofing company nyc",
    seoTitle: "Flat Roofing Company NYC | Flat Roof Installation & Repair",
    metaDescription: "Flat roofing company in NYC: TPO, EPDM and modified bitumen roof installation, repair and replacement for houses and buildings. Get a written estimate.",
    h1: "Flat Roofing Company in NYC: Installation and Repair",
  },
  "/services/roofing-services/shingle-roofing": {
    path: "/services/roofing-services/shingle-roofing",
    category: "roofing-services",
    subCategorySlug: "shingle-roofing",
    primaryKeyword: "shingle roofing bronx ny",
    seoTitle: "Shingle Roofing Bronx NY | Asphalt and Residential Roofs",
    metaDescription: "Expert shingle roofing in the Bronx NY. Asphalt and architectural shingles. Licensed. Free quote!",
    h1: "Shingle Roofing Services in the Bronx NY",
  },
  "/services/roofing-services/tpo-roofing": {
    path: "/services/roofing-services/tpo-roofing",
    category: "roofing-services",
    subCategorySlug: "tpo-roofing",
    primaryKeyword: "flat roof contractor bronx ny",
    seoTitle: "Flat Roof Repair NYC | Flat Roof Contractor, TPO & EPDM",
    metaDescription: "Flat roof repair and replacement in NYC and the Bronx: leaking seams, blisters, drains and flashing on TPO, EPDM and torch-down roofs. Written estimate.",
    h1: "Flat Roof and TPO Roofing Services in the Bronx NY",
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
    primaryKeyword: "chimney repair bronx ny",
    seoTitle: "Chimney Repair Bronx NY | Licensed Masonry Contractors",
    metaDescription: "Expert chimney repair in the Bronx NY. Repointing, crown repair, flashing and full rebuilds. Licensed. Free inspection!",
    h1: "Professional Chimney Repair Services in the Bronx NY",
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
    seoTitle: "Facade Restoration NYC | Building Exterior Repair Experts",
    metaDescription: "Professional facade restoration in NYC. Brownstones, commercial buildings and facade repairs. Licensed masonry. Free quote!",
    h1: "Facade Restoration and Repair Services in NYC",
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
    primaryKeyword: "parapet repair bronx ny",
    seoTitle: "Parapet Wall Contractors NYC | Repair, Rebuild, Coping",
    metaDescription: "Parapet wall contractors in NYC: repointing, coping and flashing repair, partial and full rebuilds, and fixes for unsafe parapet conditions. Written estimate.",
    h1: "Parapet Wall Repair and Restoration in NYC",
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
    primaryKeyword: "stoop repair brooklyn ny",
    seoTitle: "Stoop Repair Brooklyn NY | Concrete and Masonry Steps",
    metaDescription: "Expert stoop and step repair in Brooklyn NY. Concrete, brick and bluestone. Brownstone stoops and exterior stairs. Free estimate!",
    h1: "Stoop and Step Repair Services in Brooklyn NY",
  },
  "/services/masonry-work/window-caulking": {
    path: "/services/masonry-work/window-caulking",
    category: "masonry-work",
    subCategorySlug: "window-caulking",
    primaryKeyword: "window caulking bronx ny",
    seoTitle: "Window Caulking Bronx NY | Caulking and Sealing",
    metaDescription: "Expert window caulking and sealing in the Bronx NY. Stop leaks, drafts and water damage. Licensed. Free estimate!",
    h1: "Window Caulking and Sealing Services in the Bronx NY",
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
    primaryKeyword: "basement waterproofing bronx ny",
    seoTitle: "Basement Waterproofing Bronx NY | Waterproofing Contractor",
    metaDescription: "Professional basement and exterior waterproofing in the Bronx NY. Prevent water damage. Licensed. Free estimate!",
    h1: "Waterproofing Services in the Bronx NY",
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
    primaryKeyword: "sidewalk repair bronx ny",
    seoTitle: "Sidewalk Repair Bronx NY | Sidewalk Contractors",
    metaDescription: "Professional sidewalk repair in the Bronx NY. Fix cracks, trip hazards and violations fast. Licensed and insured. Free estimate!",
    h1: "Expert Sidewalk Repair Services in the Bronx NY",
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
    primaryKeyword: "driveway paving bronx ny",
    seoTitle: "Driveway Paving Bronx NY | Replacement and Installation",
    metaDescription: "Expert driveway paving and replacement in the Bronx NY. Concrete, asphalt and stamped. Licensed. Free quote!",
    h1: "Driveway Paving and Replacement Services in the Bronx NY",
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
    seoTitle: "NYC DOT Sidewalk Violation Removal | Repair Orders",
    metaDescription: "Remove your NYC DOT sidewalk violation fast. Licensed contractors clear repair orders in all boroughs. Free estimate!",
    h1: "DOT Sidewalk Violation Removal in NYC",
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
    primaryKeyword: "concrete contractor bronx ny",
    seoTitle: "Concrete Contractor Bronx NY | Backyard and Outdoor",
    metaDescription: "Expert outdoor and backyard concrete in the Bronx NY. Slabs, patios, stamped and decorative. Licensed. Free estimate!",
    h1: "Concrete Contractor and Backyard Services in the Bronx NY",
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
    primaryKeyword: "bathroom renovation bronx ny",
    seoTitle: "Bathroom Renovation Bronx NY | Licensed Remodeling",
    metaDescription: "Expert bathroom renovation in the Bronx NY. Full gut remodels, tile, vanities and custom showers. Licensed. Free estimate!",
    h1: "Bathroom Renovation and Remodeling in the Bronx NY",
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
    primaryKeyword: "apartment renovation bronx ny",
    seoTitle: "Apartment Renovation NYC | Interior Remodeling Contractor",
    metaDescription: "Apartment renovation in NYC: full gut renovations, kitchens, bathrooms and open floor plans. Licensed contractor. Free estimate!",
    h1: "Apartment Renovation and Interior Remodeling in NYC",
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
    primaryKeyword: "stucco contractor brooklyn ny",
    seoTitle: "Stucco Contractor Brooklyn NY | Traditional Stucco",
    metaDescription: "Expert traditional stucco installation in Brooklyn NY. Three-coat cement systems and historic restoration. Free quote!",
    h1: "Traditional Stucco Installation in Brooklyn NY",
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
    primaryKeyword: "eifs contractor brooklyn ny",
    seoTitle: "EIFS Contractor Brooklyn NY | Exterior Insulation",
    metaDescription: "Professional EIFS installation in Brooklyn NY. Synthetic stucco and energy-efficient exterior insulation. Free estimate!",
    h1: "EIFS Exterior Insulation and Finish Systems in Brooklyn NY",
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
    primaryKeyword: "emergency contractor nyc",
    seoTitle: "Emergency Contractor NYC 24/7 | Board-Up, Shoring, Leaks",
    metaDescription: "24/7 emergency contractor in NYC: board-up, shoring, roof tarps, leaks and unsafe facades made safe, then repaired with permits. Call (914) 804-3000.",
    h1: "24/7 Emergency Contractor in NYC",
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
