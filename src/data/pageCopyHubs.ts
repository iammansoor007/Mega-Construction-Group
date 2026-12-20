import type { PageCopy } from "./pageCopy";
import { servicePages } from "./pageCopyServices";
import { localPages } from "./pageCopyLocal";

/**
 * Strategy P1 trade hubs and service pages that had no existing equivalent (briefs #17, 19, 20, 22, 23, 26, 30,
 * 66, 71, 72, 77, 78, 82, 89, 90, 91, 92, 103). General trade content only: no prices, projects or reviews
 * until the owner supplies real ones. Owner to confirm every service listed here is actually offered.
 */

const S = "/services";
const L = (text: string, href: string) => ({ text, href });

const boroughLinks = [
  L("Brooklyn", "/locations/brooklyn"),
  L("Queens", "/locations/queens"),
  L("The Bronx", "/locations/bronx"),
  L("Manhattan", "/locations/manhattan"),
  L("Staten Island", "/locations/staten-island"),
];

export const hubPages: Record<string, PageCopy & { hub?: boolean; parent?: { name: string; href: string } }> = {
  // ─── TRADE HUBS ───────────────────────────────────────────────────────────
  [`${S}/sidewalk`]: {
    hub: true,
    path: `${S}/sidewalk`,
    seoTitle: "Sidewalk Contractor NYC | Repair, Replacement, Violations",
    metaDescription: "NYC sidewalk contractor: sidewalk repair and replacement, DOT violation removal, curbs and tree-root damage, built to DOT specs in all five boroughs.",
    h1: "Sidewalk Contractor in NYC",
    primaryKeyword: "sidewalk contractor nyc",
    intro: "In New York City the sidewalk in front of your property is yours to maintain. We repair and replace sidewalks to DOT specifications, clear DOT violations, and handle curbs and the work around street trees.",
    blocks: [
      { h2: "Sidewalk services", list: [
        { label: "Sidewalk violation removal:", text: "replacing the flags marked on a DOT notice so the violation can be dismissed." },
        { label: "Sidewalk repair:", text: "replacing cracked, sunken or raised flags before they become a violation or a trip hazard." },
        { label: "Full sidewalk replacement:", text: "when most of the walk has failed." },
        { label: "Curbs and driveway aprons:", text: "repaired with the sidewalk where they are part of the same job." },
      ], links: [
        L("Sidewalk violation removal", `${S}/concrete-services/sidewalk-violation-removal`),
        L("Sidewalk repair", `${S}/concrete-services/sidewalk-repair`),
        L("Sidewalk replacement", `${S}/concrete-services/sidewalk-replacement`),
        L("DOT violation removal", `${S}/concrete-services/dot-violation-removal`),
      ] },
      { h2: "Permits and DOT specifications", paragraphs: ["Sidewalk work in NYC needs a DOT permit, and the new concrete must meet DOT specifications for thickness, finish and joints. Work done without a permit, or not to spec, will not clear a violation."] },
      { h2: "Tree roots", paragraphs: ["The City does not issue violations for City street-tree root damage at one- to three-family homes, and NYC Parks runs a Trees & Sidewalks program for those repairs. Street trees are City property, so any work near one is planned to protect it."], links: [L("Tree roots broke my sidewalk: who fixes it?", "/blog/tree-root-sidewalk-damage-nyc")] },
      { h2: "What moves the price", paragraphs: ["The number of flags, thicker concrete at driveways, curb work, tree-root work and whether a vault or cellar door sits under the walk."] },
      { h2: "Areas served", links: boroughLinks },
    ],
    faqs: [
      { question: "Who is responsible for sidewalk repair in NYC?", answer: "The owner of the adjacent property, with an exception for City-tree root damage at one- to three-family homes." },
      { question: "Is there a fine for a sidewalk violation?", answer: "The notice carries no fine, but after 75 days the City can make the repair and bill you." },
      { question: "Do I need a permit to fix my sidewalk?", answer: "Yes. Sidewalk work requires a DOT permit." },
    ],
    related: [L("NYC sidewalk violation guide", "/blog/nyc-sidewalk-violation-guide"), L("Concrete services", `${S}/concrete-services`), L("Violations hub", `${S}/violations`)],
    checkBeforePublishing: ["DOT permit and specification statements; City-tree rule: NYC DOT / NYC Parks."],
  },

  [`${S}/waterproofing`]: {
    hub: true,
    path: `${S}/waterproofing`,
    seoTitle: "Waterproofing Contractor NYC | Roofs, Walls, Basements",
    metaDescription: "NYC waterproofing contractor: we trace leaks and waterproof basements, foundations, facades, windows, roofs and terraces. Written estimate.",
    h1: "Waterproofing Contractor in NYC",
    primaryKeyword: "waterproofing contractor nyc",
    intro: "Water gets into NYC buildings through the roof, the walls and the ground. We find where it is getting in and fix the source, from the roof and parapet down to the basement.",
    blocks: [
      { h2: "Where we waterproof", list: [
        { label: "Basements and foundations:", text: "cracks, wall seepage and groundwater." },
        { label: "Exterior walls:", text: "mortar joints, stucco, brownstone and breathable water repellents." },
        { label: "Windows and lintels:", text: "perimeter caulking, sills and failed steel lintels." },
        { label: "Roofs and parapets:", text: "flashing, copings and membranes." },
      ], links: [
        L("Basement waterproofing", `${S}/waterproofing/basement-waterproofing`),
        L("Leak detection", `${S}/waterproofing/leak-detection`),
        L("Facade waterproofing", `${S}/masonry-work/waterproofing`),
        L("Roof waterproofing", `${S}/roofing-services/roof-waterproofing`),
        L("Window caulking", `${S}/masonry-work/window-caulking`),
      ] },
      { h2: "Find the source first", paragraphs: ["Water travels inside walls, so a stain is rarely under the leak. We trace the path from outside in before pricing a fix. Sealing the inside of a wall or painting over a stain does not stop the water."], links: [L("Why is my wall leaking?", "/blog/why-is-my-wall-leaking")] },
      { h2: "Breathable materials on old masonry", paragraphs: ["Older brick and brownstone need to dry out. Coatings that seal the surface completely can trap moisture and cause spalling, so we choose materials that let the wall breathe."] },
      { h2: "Areas served", links: boroughLinks },
    ],
    faqs: [
      { question: "Can a leak be fixed from inside?", answer: "Interior work can manage water in a basement, but leaks through walls and roofs are fixed where the water enters." },
      { question: "Do I need waterproofing or repointing?", answer: "Often both. Failed mortar is a common entry point and is repaired before any repellent is applied." },
    ],
    related: [L("Brick pointing", `${S}/masonry-work/brick-grinding-pointing`), L("Parapet wall repair", `${S}/masonry-work/parapet-wall`), L("Flat roofing", `${S}/roofing-services/flat-roofing`)],
    checkBeforePublishing: ["Lead mason / waterproofing lead to review technical statements."],
  },

  [`${S}/painting`]: {
    hub: true,
    path: `${S}/painting`,
    seoTitle: "Painting Contractor NYC | Interior, Apartment, Plaster",
    metaDescription: "NYC painting contractor for apartments, homes and buildings: surface prep, plaster repair, interior and exterior painting. Written estimate.",
    h1: "Painting Contractor in NYC",
    primaryKeyword: "painting contractor nyc",
    intro: "A paint job is only as good as the walls under it. We repair plaster and drywall, prepare surfaces properly and paint apartments, houses and building common areas across NYC.",
    blocks: [
      { h2: "Painting services", links: [
        L("Interior painting", `${S}/painting/interior-painting`),
        L("Apartment painting", `${S}/painting/apartment-painting`),
        L("Plaster repair", `${S}/painting/plaster-repair`),
        L("Fire escape painting", `${S}/masonry-work/fire-escape-painting`),
      ] },
      { h2: "Preparation does most of the work", paragraphs: ["Cracks are opened and filled, loose paint is scraped, patches are sanded and primed, and floors and furniture are protected before any finish coat goes on."] },
      { h2: "Lead paint in older buildings", paragraphs: ["Much of NYC's housing was built before lead paint was banned. Disturbing paint in pre-1978 homes requires lead-safe work practices under the EPA's Renovation, Repair and Painting rule, and NYC Local Law 1 adds requirements in many rental buildings. We plan prep work accordingly."] },
      { h2: "Areas served", links: boroughLinks },
    ],
    faqs: [
      { question: "Do you move furniture and protect floors?", answer: "Rooms are protected before work starts; ask us to include furniture moving in your estimate." },
      { question: "Can you paint an occupied apartment?", answer: "Yes. Work is planned room by room so you can keep living there." },
    ],
    related: [L("Interior remodeling", `${S}/home-renovation/interior-remodeling`), L("Apartment renovation", `${S}/home-renovation/apartment-renovation`)],
    checkBeforePublishing: ["Owner to confirm painting is offered; lead-safe statements: EPA RRP, NYC LL1 of 2004."],
  },

  [`${S}/violations`]: {
    hub: true,
    path: `${S}/violations`,
    seoTitle: "Violation Removal Services NYC | DOB, ECB, DOT, LL11",
    metaDescription: "NYC violation removal: we correct the conditions behind DOB, OATH (ECB), sidewalk and Local Law 11 violations and document the work to close the record.",
    h1: "Violation Removal Services in NYC",
    primaryKeyword: "violation removal services nyc",
    intro: "A violation closes when the condition is fixed and the City has proof. We are the contractor that corrects the condition and documents it, and we tell you on day one if you also need an architect, engineer or expediter.",
    blocks: [
      { h2: "Violations we correct", links: [
        L("DOB violation removal", `${S}/concrete-services/dob-violation-removal`),
        L("Sidewalk violation removal", `${S}/concrete-services/sidewalk-violation-removal`),
        L("DOT violation removal", `${S}/concrete-services/dot-violation-removal`),
        L("Local Law 11 repairs", `${S}/violations/local-law-11`),
      ] },
      { h2: "Different violations close in different ways", list: [
        { label: "DOB violation:", text: "corrected and proven to the DOB unit that issued it." },
        { label: "OATH summons (formerly ECB):", text: "has a hearing and penalty; paying does not close it, and a Certificate of Correction is filed through DOB NOW: Safety." },
        { label: "DOT sidewalk violation:", text: "repaired under a DOT permit and dismissed on re-inspection." },
      ] },
      { h2: "Guides", links: [
        L("How to remove a DOB violation", "/blog/how-to-remove-a-dob-violation"),
        L("Paid the fine but still open?", "/blog/certificate-of-correction-dob-now"),
        L("How to look up violations", "/blog/nyc-violation-lookup"),
        L("Selling with open violations", "/blog/selling-with-open-violations-nyc"),
        L("Contractor, expediter or engineer?", "/blog/contractor-vs-expediter-vs-engineer"),
      ] },
    ],
    faqs: [
      { question: "Can you remove any violation?", answer: "We correct physical conditions. Some violations also need a design professional's filing, and we tell you when." },
      { question: "What should I send you?", answer: "The violation or summons number and a photo of the notice." },
    ],
    related: [L("Sidewalk hub", `${S}/sidewalk`), L("Emergency services", `${S}/emergency-service`)],
    checkBeforePublishing: ["DOB / OATH / DOT statements: agency pages on publish date."],
  },

  [`${S}/commercial`]: {
    hub: true,
    path: `${S}/commercial`,
    seoTitle: "Commercial General Contractor NYC | Buildings and Roofs",
    metaDescription: "Commercial general contractor in NYC for building owners and managers: roofing, facade and Local Law 11 repairs, violations and building rebuilds.",
    h1: "Commercial General Contractor in NYC",
    primaryKeyword: "commercial general contractor nyc",
    intro: "Building owners, managers and boards need a contractor who works to schedules, insurance requirements and City rules. We handle the exterior and structural work that keeps commercial and multifamily buildings compliant and watertight.",
    blocks: [
      { h2: "Commercial services", links: [
        L("Commercial roofing", `${S}/roofing-services/commercial-roofing`),
        L("Local Law 11 repairs", `${S}/violations/local-law-11`),
        L("Facade restoration", `${S}/masonry-work/facade-restoration`),
        L("Reconstruction and rebuilds", `${S}/masonry-work/reconstruction-rebuilds`),
        L("Violation removal", `${S}/violations`),
        L("Emergency services", `${S}/emergency-service`),
      ] },
      { h2: "Working in occupied buildings", paragraphs: ["Work is scheduled around tenants, with protection for entrances and sidewalks, insurance certificates naming the owner and managing agent, and clear daily communication with the super or manager."] },
      { h2: "Compliance work", paragraphs: ["Facade inspections under Local Law 11, parapet requirements and open violations all lead to repair work. We price and carry out the repairs your engineer or architect specifies."] },
    ],
    faqs: [
      { question: "Can you provide insurance certificates for our managing agent?", answer: "Yes. Tell us the certificate holder and additional insured requirements." },
    ],
    related: [L("Commercial roofing guide", "/blog/commercial-roofing-nyc-guide"), L("Commercial & multifamily renovation", "/blog/commercial-multifamily-renovation-nyc")],
    checkBeforePublishing: ["Owner to confirm commercial scope offered."],
  },

  // ─── SERVICE PAGES ────────────────────────────────────────────────────────
  [`${S}/roofing-services/emergency-roof-repair`]: {
    parent: { name: "Roofing", href: `${S}/roofing-services` },
    path: `${S}/roofing-services/emergency-roof-repair`,
    seoTitle: "Emergency Roof Repair NYC | Leaks and Storm Damage",
    metaDescription: "Emergency roof repair in NYC: temporary protection to stop active leaks and storm damage, then a permanent repair. Call now.",
    h1: "Emergency Roof Repair in NYC",
    primaryKeyword: "emergency roof repair nyc",
    intro: "When water is coming through the ceiling, the first job is to stop it. We make the roof safe and watertight temporarily, then plan the permanent repair.",
    blocks: [
      { h2: "What we do first", steps: [{ text: "Find the area letting water in." }, { text: "Temporary protection: tarps, patches or sealing open flashing, as weather allows." }, { text: "Photos for you and your insurer." }, { text: "A written scope for the permanent repair." }] },
      { h2: "What you can do now", paragraphs: ["Move belongings away from the leak, catch water in buckets, and switch off power to any fixture that is getting wet. Do not go onto the roof in a storm."] },
      { h2: "Common emergency causes", paragraphs: ["Wind-lifted flashing and membranes, blocked drains causing ponding, storm debris, failed seams and damage at parapets and skylights."] },
    ],
    faqs: [
      { question: "Can a roof be repaired in the rain?", answer: "Temporary protection can often be installed; permanent repairs need dry conditions." },
      { question: "Will my insurance cover it?", answer: "That depends on your policy. Photos and a written report help with the claim." },
    ],
    related: [L("Roof leak repair", `${S}/roofing-services/roof-leakage-repair`), L("Flat roofing", `${S}/roofing-services/flat-roofing`), L("Emergency services", `${S}/emergency-service`)],
    checkBeforePublishing: ["Owner to confirm emergency availability. Never state response times."],
  },

  [`${S}/roofing-services/commercial-roofing`]: {
    parent: { name: "Roofing", href: `${S}/roofing-services` },
    path: `${S}/roofing-services/commercial-roofing`,
    seoTitle: "Commercial Roofing NYC | Flat Roofs for NYC Buildings",
    metaDescription: "Commercial roofing in NYC: flat roof repair, replacement and maintenance for multifamily, mixed-use and commercial buildings. Written proposals.",
    h1: "Commercial Roofing in NYC",
    primaryKeyword: "commercial roofing nyc",
    intro: "Commercial and multifamily roofs in NYC are mostly low-slope roofs with parapets, bulkheads, equipment and drains. We repair, replace and maintain them with the detailing that keeps them watertight.",
    blocks: [
      { h2: "Systems", paragraphs: ["TPO, EPDM and modified bitumen (torch-down), chosen for how the roof is used and what is already there."], links: [L("TPO vs EPDM vs torch-down", "/blog/tpo-vs-epdm-vs-torch-down"), L("TPO roofing", `${S}/roofing-services/tpo-roofing`)] },
      { h2: "Details that cause most leaks", paragraphs: ["Parapet flashing and copings, drains and leaders, bulkheads and hatches, and penetrations for equipment. These are inspected on every roof."] },
      { h2: "Code and safety", paragraphs: ["NYC's energy code expects reflective (cool) roof surfaces on most low-slope roofs, and torch-applied roofing requires workers with an FDNY Certificate of Fitness."] },
      { h2: "Maintenance", paragraphs: ["Regular inspections, drain cleaning and small repairs extend a roof's life and catch problems before tenants report leaks."] },
    ],
    faqs: [{ question: "Repair or replace?", answer: "It depends on the membrane's condition, how widespread the leaks are and the insulation below. An inspection with photos answers it." }],
    related: [L("Commercial hub", `${S}/commercial`), L("Roof replacement", `${S}/roofing-services/roof-replacement`), L("Commercial roofing guide", "/blog/commercial-roofing-nyc-guide")],
    checkBeforePublishing: ["Cool roof and FDNY C of F statements: NYC DOB / FDNY."],
  },

  [`${S}/waterproofing/basement-waterproofing`]: {
    parent: { name: "Waterproofing", href: `${S}/waterproofing` },
    path: `${S}/waterproofing/basement-waterproofing`,
    seoTitle: "Basement Waterproofing NYC | Leaks, Cracks, Seepage",
    metaDescription: "Basement waterproofing in NYC: crack repair, interior drainage, sump pumps and exterior membranes, chosen after finding how water gets in.",
    h1: "Basement Waterproofing in NYC",
    primaryKeyword: "basement waterproofing nyc",
    intro: "A wet basement has a cause: cracks, failed wall joints, groundwater pressure or water pouring off the yard. We find it first, then choose the fix that matches.",
    blocks: [
      { h2: "Options", list: [
        { label: "Crack injection:", text: "sealing individual cracks in concrete walls." },
        { label: "Interior drainage and sump pump:", text: "collecting water at the base of the wall and pumping it out." },
        { label: "Exterior membrane:", text: "excavating outside the wall to waterproof it from the outside, where access allows." },
        { label: "Grading and leaders:", text: "sending roof and yard water away from the foundation." },
      ] },
      { h2: "NYC basements", paragraphs: ["Many NYC basements share walls with neighbors and have no outside access, which often makes interior drainage the practical choice. Where we can reach the outside, exterior work stops water before it reaches the wall."] },
      { h2: "Signs", paragraphs: ["Damp or white-stained walls, puddles after rain, musty smell, peeling paint and rusting at the base of walls."] },
    ],
    faqs: [
      { question: "Is interior or exterior waterproofing better?", answer: "Exterior work stops water at the wall; interior drainage manages it. Access usually decides." },
      { question: "Will a dehumidifier fix it?", answer: "It helps with humidity, not with water coming through the walls or floor." },
    ],
    related: [L("Foundation work", `${S}/concrete-services/foundation-work`), L("Basement renovation", `${S}/home-renovation/basement-renovation`), L("Leak detection", `${S}/waterproofing/leak-detection`)],
    checkBeforePublishing: ["Owner to confirm methods offered."],
  },

  [`${S}/waterproofing/leak-detection`]: {
    parent: { name: "Waterproofing", href: `${S}/waterproofing` },
    path: `${S}/waterproofing/leak-detection`,
    seoTitle: "Leak Detection NYC | Find the Source of Building Leaks",
    metaDescription: "Leak detection for NYC buildings: we trace water through roofs, parapets, walls and windows to the real entry point before any repair.",
    h1: "Leak Detection in NYC",
    primaryKeyword: "leak detection nyc",
    intro: "Repairs fail when they are made in the wrong place. We trace water from where it shows inside to where it actually enters the building.",
    blocks: [
      { h2: "How we trace a leak", steps: [{ text: "Map where and when it leaks: wind direction, heavy rain only, or always." }, { text: "Inspect the exterior above and around it: roof, parapet, mortar, windows, lintels." }, { text: "Use moisture readings and, where needed, controlled water testing one area at a time." }, { text: "Report with photos and a repair scope." }] },
      { h2: "What we look at", paragraphs: ["Roof membranes and flashing, parapet copings, mortar joints, window perimeters, lintels, stucco and brownstone surfaces, terraces and balconies."] },
    ],
    faqs: [{ question: "Do you find plumbing leaks?", answer: "We focus on water entering through the building envelope. Constant leaks unrelated to rain are often plumbing and need a plumber." }],
    related: [L("Why is my wall leaking?", "/blog/why-is-my-wall-leaking"), L("Roof leak repair", `${S}/roofing-services/roof-leakage-repair`), L("Facade waterproofing", `${S}/masonry-work/waterproofing`)],
    checkBeforePublishing: ["Owner to confirm testing methods used."],
  },

  [`${S}/painting/interior-painting`]: {
    parent: { name: "Painting", href: `${S}/painting` },
    path: `${S}/painting/interior-painting`,
    seoTitle: "Interior Painting NYC | Walls, Ceilings and Trim",
    metaDescription: "Interior painting in NYC homes: walls, ceilings, trim and doors with proper prep, plaster and crack repair, and clean, protected rooms.",
    h1: "Interior Painting in NYC",
    primaryKeyword: "interior painting nyc",
    intro: "We paint walls, ceilings, trim and doors in NYC homes, starting with the prep that makes the finish last: crack and plaster repair, sanding and priming.",
    blocks: [
      { h2: "What is included", list: [{ text: "Protecting floors, fixtures and furniture." }, { text: "Filling cracks and holes; plaster and drywall patching." }, { text: "Sanding and spot-priming repairs and stains." }, { text: "Two finish coats as standard on walls, with trim and doors as scoped." }, { text: "Daily cleanup." }] },
      { h2: "Older walls", paragraphs: ["Prewar walls are often plaster on lath with many layers of paint. Hairline cracks return if they are only painted over, so they are opened and properly filled. Pre-1978 paint is handled with lead-safe practices."], links: [L("Plaster repair", `${S}/painting/plaster-repair`)] },
    ],
    faqs: [{ question: "How long does a room take?", answer: "It depends on prep. Rooms needing plaster repair take longer than rooms needing a fresh coat." }],
    related: [L("Apartment painting", `${S}/painting/apartment-painting`), L("Painting hub", `${S}/painting`)],
    checkBeforePublishing: ["Owner to confirm standard number of coats."],
  },

  [`${S}/painting/apartment-painting`]: {
    parent: { name: "Painting", href: `${S}/painting` },
    path: `${S}/painting/apartment-painting`,
    seoTitle: "Apartment Painting NYC | Co-ops, Condos and Rentals",
    metaDescription: "Apartment painting in NYC co-ops, condos and rentals: building rules, insurance certificates, elevator bookings and lead-safe prep handled.",
    h1: "Apartment Painting in NYC",
    primaryKeyword: "apartment painting nyc",
    intro: "Painting an NYC apartment means working within the building's rules as well as the walls. We handle the insurance certificates, work hours and elevator bookings, and leave the hallway as we found it.",
    blocks: [
      { h2: "Building requirements", paragraphs: ["Many co-op and condo buildings require a certificate of insurance before work starts, limit work to set hours and require elevator protection. We get these sorted with your managing agent before day one."] },
      { h2: "Rentals and turnovers", paragraphs: ["For landlords, we paint units between tenants. In many rental buildings, painting older surfaces brings lead-safe requirements under NYC Local Law 1 and the EPA's RRP rule."] },
      { h2: "What is included", list: [{ text: "Protection of floors, furniture and fixtures." }, { text: "Crack, hole and plaster repair." }, { text: "Walls, ceilings, trim and doors as scoped." }, { text: "Cleanup of the apartment and common areas used." }] },
    ],
    faqs: [{ question: "Can you paint while we live there?", answer: "Yes, room by room." }, { question: "Do you deal with the managing agent?", answer: "Yes. Tell us who it is and we arrange the insurance certificate and scheduling." }],
    related: [L("Co-op and condo renovation", `${S}/home-renovation/co-op-condo-renovation`), L("Interior painting", `${S}/painting/interior-painting`)],
    checkBeforePublishing: ["Lead statements: NYC LL1 of 2004 and EPA RRP."],
  },

  [`${S}/painting/plaster-repair`]: {
    parent: { name: "Painting", href: `${S}/painting` },
    path: `${S}/painting/plaster-repair`,
    seoTitle: "Plaster Repair NYC | Cracks, Ceilings and Prewar Walls",
    metaDescription: "Plaster repair in NYC: cracked and sagging ceilings, water-damaged walls and prewar plaster on lath, repaired and skim-coated ready for paint.",
    h1: "Plaster Repair in NYC",
    primaryKeyword: "plaster repair nyc",
    intro: "Prewar NYC apartments and houses are full of plaster: walls, ceilings and moldings. We repair cracks, re-secure loose plaster, patch water damage and skim-coat walls smooth for paint.",
    blocks: [
      { h2: "What we repair", list: [{ label: "Cracks", text: "that keep coming back." }, { label: "Sagging ceilings", text: "where plaster has come loose from the lath." }, { label: "Water damage", text: "after the leak has been fixed." }, { label: "Skim coating", text: "to smooth uneven or heavily patched walls." }] },
      { h2: "Fix the leak first", paragraphs: ["Plaster damaged by water fails again if the water is still getting in. We check whether the source has been fixed before repairing."], links: [L("Leak detection", `${S}/waterproofing/leak-detection`)] },
      { h2: "Safety", paragraphs: ["Bulging or sagging ceiling plaster can fall. If a ceiling is sagging, keep people out from under it and have it checked."] },
    ],
    faqs: [{ question: "Repair plaster or replace with drywall?", answer: "Sound plaster is usually worth repairing. Large failed areas may be replaced." }],
    related: [L("Interior painting", `${S}/painting/interior-painting`), L("Interior remodeling", `${S}/home-renovation/interior-remodeling`)],
    checkBeforePublishing: ["Owner to confirm plaster work offered."],
  },

  [`${S}/home-renovation/apartment-renovation`]: {
    parent: { name: "Home Renovation", href: `${S}/home-renovation` },
    path: `${S}/home-renovation/apartment-renovation`,
    seoTitle: "Apartment Renovation NYC | Kitchens, Baths, Full Remodels",
    metaDescription: "Apartment renovation in NYC: kitchens, bathrooms and full remodels, with board approvals, DOB permits and building rules planned from the start.",
    h1: "Apartment Renovation in NYC",
    primaryKeyword: "apartment renovation nyc",
    intro: "Renovating an NYC apartment is as much about approvals and logistics as construction. We plan the board package, permits and building rules alongside the design, so the work starts on time.",
    blocks: [
      { h2: "What we renovate", links: [L("Kitchen renovation", `${S}/home-renovation/kitchen-renovation`), L("Bathroom renovation", `${S}/home-renovation/bathroom-renovation`), L("Gut renovation", `${S}/home-renovation/gut-renovation`), L("Co-op and condo renovation", `${S}/home-renovation/co-op-condo-renovation`)] },
      { h2: "Permits", paragraphs: ["Cosmetic work often needs no DOB permit, but moving plumbing, changing walls or electrical work usually does, along with licensed plumbers and electricians. Many projects need drawings by a registered architect or engineer."], links: [L("Renovation permits in NYC", "/blog/renovation-permits-nyc-dob")] },
      { h2: "How a project runs", steps: [{ text: "Scope and budget." }, { text: "Drawings and board submission, if required." }, { text: "Permits." }, { text: "Construction under the building's rules." }, { text: "Inspections, sign-offs and board close-out." }] },
    ],
    faqs: [{ question: "How long does an apartment renovation take?", answer: "Board approval and permits often take as long as construction. Plan for both." }],
    related: [L("Home renovation", `${S}/home-renovation`), L("Interior remodeling", `${S}/home-renovation/interior-remodeling`)],
    checkBeforePublishing: ["Permit statements: NYC DOB."],
  },

  [`${S}/home-renovation/co-op-condo-renovation`]: {
    parent: { name: "Home Renovation", href: `${S}/home-renovation` },
    path: `${S}/home-renovation/co-op-condo-renovation`,
    seoTitle: "Co-op and Condo Renovation NYC | Board-Ready Contractor",
    metaDescription: "Co-op and condo renovation in NYC: alteration agreements, board packages, insurance certificates, work hours and close-out handled.",
    h1: "Co-op and Condo Renovation in NYC",
    primaryKeyword: "co-op renovation nyc",
    intro: "Co-op and condo boards set the rules for every renovation in their building. We work to the alteration agreement from the first meeting, so approvals move and neighbors stay on side.",
    blocks: [
      { h2: "The alteration agreement", paragraphs: ["Most buildings require an alteration agreement covering scope, drawings, insurance, work hours, deposits and a timeline. Some limit wet work over living spaces below, and many restrict summer-only or weekday-only work."] },
      { h2: "What boards usually ask for", list: [{ text: "Drawings, often stamped by an architect or engineer." }, { text: "Contractor license and insurance certificates naming the building and managing agent." }, { text: "A schedule and work-hour plan." }, { text: "Permits where the work needs them." }] },
      { h2: "Close-out", paragraphs: ["At the end, boards typically want permit sign-offs and an inspection by their architect or engineer before deposits are returned."] },
    ],
    faqs: [{ question: "Can you start before board approval?", answer: "No. Starting without approval can breach the alteration agreement." }],
    related: [L("Apartment renovation", `${S}/home-renovation/apartment-renovation`), L("Apartment painting", `${S}/painting/apartment-painting`)],
    checkBeforePublishing: ["General description; each building's agreement differs."],
  },

  [`${S}/home-renovation/gut-renovation`]: {
    parent: { name: "Home Renovation", href: `${S}/home-renovation` },
    path: `${S}/home-renovation/gut-renovation`,
    seoTitle: "Gut Renovation NYC | Full Interior Rebuilds",
    metaDescription: "Gut renovation in NYC: demolition to finished interior, with asbestos survey, DOB permits, structure, plumbing, electrical and finishes coordinated.",
    h1: "Gut Renovation in NYC",
    primaryKeyword: "gut renovation nyc",
    intro: "A gut renovation takes an apartment or house back to its structure and rebuilds it. It is the most permit-heavy kind of residential work in NYC, and we plan it that way.",
    blocks: [
      { h2: "Before demolition", paragraphs: ["NYC requires an asbestos investigation before DOB will issue permits for most demolition and alteration work. Older buildings may also need lead-safe practices. Drawings by a registered architect or engineer are filed with DOB."] },
      { h2: "Sequence", steps: [{ text: "Survey, drawings and permits." }, { text: "Demolition and structural repairs." }, { text: "Rough plumbing, electrical and HVAC by licensed trades." }, { text: "Inspections." }, { text: "Insulation, walls, floors, kitchen, baths and finishes." }, { text: "Final sign-offs." }] },
      { h2: "What you find behind the walls", paragraphs: ["Old buildings hide surprises: rotted joists, old wiring, failed drain lines. A contingency in the budget is normal."] },
    ],
    faqs: [{ question: "Do I need an architect?", answer: "Most gut renovations need drawings filed by a registered architect or engineer." }],
    related: [L("Brownstone renovation", `${S}/home-renovation/brownstone-renovation`), L("Renovation permits guide", "/blog/renovation-permits-nyc-dob")],
    checkBeforePublishing: ["Asbestos investigation requirement (DEP ACP-5) and DOB filing statements."],
  },

  [`${S}/home-renovation/brownstone-renovation`]: {
    parent: { name: "Home Renovation", href: `${S}/home-renovation` },
    path: `${S}/home-renovation/brownstone-renovation`,
    seoTitle: "Brownstone Renovation NYC | Gut Renovations and Restorations",
    metaDescription: "Brownstone and townhouse renovation in NYC: gut renovations, structure, systems and interiors, with Landmarks approval for exterior work.",
    h1: "Brownstone Renovation in NYC",
    primaryKeyword: "brownstone gut renovation",
    intro: "Renovating a brownstone means updating the structure and systems of a 100-year-old house while keeping what makes it worth owning. We coordinate the interior rebuild with any exterior restoration.",
    blocks: [
      { h2: "Typical scope", list: [{ text: "Joist and beam repairs, sistering and leveling floors." }, { text: "New plumbing, electrical and heating or cooling." }, { text: "Kitchens, baths and layout changes." }, { text: "Restoring or recreating moldings, plaster and stairs." }] },
      { h2: "Landmarks", paragraphs: ["In historic districts the Landmarks Preservation Commission must approve exterior changes, including windows, stoops and rear additions in many cases."], links: [L("Brownstone facade restoration", "/brownstone-restoration")] },
      { h2: "Permits", paragraphs: ["Structural, plumbing and layout changes need DOB permits with drawings by a registered architect or engineer."] },
    ],
    faqs: [{ question: "Does Landmarks cover interiors?", answer: "Generally Landmarks reviews exterior work on landmarked houses; check your property's designation." }],
    related: [L("Gut renovation", `${S}/home-renovation/gut-renovation`), L("Brownstone restoration", "/brownstone-restoration"), L("Why brownstone crumbles", "/blog/why-brownstone-crumbles")],
    checkBeforePublishing: ["LPC scope statements: NYC LPC."],
  },

  [`${S}/violations/local-law-11`]: {
    parent: { name: "Violations", href: `${S}/violations` },
    path: `${S}/violations/local-law-11`,
    seoTitle: "Local Law 11 Contractor NYC | FISP Facade Repairs",
    metaDescription: "Local Law 11 (FISP) facade repairs in NYC: we carry out the repairs your QEWI report requires, from SWARMP items to unsafe conditions.",
    h1: "Local Law 11 Facade Repairs in NYC",
    primaryKeyword: "local law 11 contractor nyc",
    intro: "Under the Facade Inspection Safety Program (FISP), buildings taller than six stories must have their exterior walls inspected periodically by a QEWI. FISP has run on five-year cycles; Local Law 49 of 2025 lets DOB set a 6- to 12-year inspection interval by rule from October 1, 2026, so check DOB for your building's current cycle. We are the contractor that carries out the repairs the inspection report calls for.",
    blocks: [
      { h2: "Who does what", paragraphs: ["The inspection and report are done by a Qualified Exterior Wall Inspector (QEWI), a licensed architect or engineer. The contractor carries out the repairs the QEWI specifies, and the QEWI confirms them."], links: [L("Contractor, expediter or engineer?", "/blog/contractor-vs-expediter-vs-engineer")] },
      { h2: "Report categories", list: [{ label: "Safe:", text: "no action needed." }, { label: "SWARMP:", text: "safe with a repair and maintenance program; repairs due before the next cycle." }, { label: "Unsafe:", text: "requires immediate public protection, such as a sidewalk shed, and prompt repair." }] },
      { h2: "Typical repairs", paragraphs: ["Brick pointing and replacement, lintel replacement, parapet rebuilding, facade and terra cotta repairs, and fire escape work."], links: [L("Facade restoration", `${S}/masonry-work/facade-restoration`), L("Parapet wall repair", `${S}/masonry-work/parapet-wall`), L("Lintel replacement", `${S}/masonry-work/lintel-replacement`)] },
    ],
    faqs: [{ question: "Can a contractor do the FISP inspection?", answer: "No. The inspection must be done by a QEWI." }, { question: "What happens with an unsafe condition?", answer: "Public protection goes up immediately and the condition must be repaired." }],
    related: [L("Local Law 11 guide", "/blog/local-law-11-nyc-fisp-guide"), L("Commercial hub", `${S}/commercial`)],
    checkBeforePublishing: ["FISP statements, categories and timelines: NYC DOB FISP page and 1 RCNY 103-04."],
  },

  [`${S}/masonry-work/backyard-renovation`]: {
    parent: { name: "Masonry", href: `${S}/masonry-work` },
    path: `${S}/masonry-work/backyard-renovation`,
    seoTitle: "Backyard Renovation NYC | Patios, Walls and Drainage",
    metaDescription: "Backyard renovation in NYC: patios, pavers, retaining walls, steps and drainage for rowhouse and detached-home yards, planned around access.",
    h1: "Backyard Renovation in NYC",
    primaryKeyword: "backyard renovation nyc",
    intro: "NYC backyards are small and often reachable only through the house. We plan the layout, drainage and access first, then build the patio, walls and steps.",
    blocks: [
      { h2: "What we build", links: [L("Paver patios", `${S}/masonry-work/patios`), L("Backyard concrete", `${S}/concrete-services/backyard-concrete`), L("Retaining walls", `${S}/masonry-work/retaining-walls`), L("Steps", `${S}/masonry-work/steps-repair-construction`)] },
      { h2: "Drainage", paragraphs: ["Water must run away from your house and not into a neighbor's yard. We set slopes and, where needed, drains before any surface goes down."] },
      { h2: "Access", paragraphs: ["Materials coming in and soil going out often go through the house. We protect floors and hallways on the route and plan the job around it."] },
    ],
    faqs: [{ question: "Pavers or concrete?", answer: "See our comparison guide." }],
    related: [L("Pavers vs concrete patio", "/blog/pavers-vs-concrete-patio"), L("Masonry services", `${S}/masonry-work`)],
    checkBeforePublishing: ["Owner to confirm services."],
  },
};

Object.assign(hubPages, servicePages, localPages);
