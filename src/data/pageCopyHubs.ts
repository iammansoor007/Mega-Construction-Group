import type { PageCopy } from "./pageCopy";
import { servicePages } from "./pageCopyServices";
import { localPages } from "./pageCopyLocal";
import { gapPages } from "./pageCopyGap";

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
    intro: "NYC puts upkeep of the walk outside a building on the property owner, not on the City. We pour and repair sidewalks to DOT specifications, fix flagged defects so the notice can be closed out, and take on the curb and tree-pit work that usually comes with them.",
    blocks: [
      { h2: "Sidewalk services", list: [
        { label: "Sidewalk violation removal:", text: "new concrete for the flags DOT marked, then the paperwork to clear the notice." },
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
      { h2: "Tree roots", paragraphs: ["When a City street tree's roots heave the walk outside a house with up to three units, DOT does not write the owner up for that damage; NYC Parks handles those repairs through its Trees & Sidewalks program. The tree is City property, so any digging we do near it is laid out around the trunk and roots."], links: [L("Tree roots broke my sidewalk: who fixes it?", "/blog/tree-root-sidewalk-damage-nyc")] },
      { h2: "What moves the price", paragraphs: ["How many flags come out, the extra depth needed where cars cross at a driveway, any curb or root work, and if a vault or cellar hatch lies beneath the walk."] },
      { h2: "Areas served", links: boroughLinks },
    ],
    faqs: [
      { question: "Who is responsible for sidewalk repair in NYC?", answer: "Whoever owns the abutting property. The one carve-out covers damage from City tree roots in front of houses with up to three units." },
      { question: "Does a sidewalk notice come with a penalty?", answer: "No penalty is attached to the notice itself. If the defect is still there 75 days later, DOT may bring in its own crew, do the repair and charge the owner for it." },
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
    intro: "A violation stays open until the condition is fixed and the agency accepts proof of the fix. Our part is the repair and the record of it: photos, dated invoices and the scope. If your item also needs an architect, engineer or expediter, we say so at the first visit.",
    blocks: [
      { h2: "Violations we correct", links: [
        L("DOB violation removal", `${S}/concrete-services/dob-violation-removal`),
        L("Sidewalk violation removal", `${S}/concrete-services/sidewalk-violation-removal`),
        L("DOT violation removal", `${S}/concrete-services/dot-violation-removal`),
        L("Local Law 11 repairs", `${S}/violations/local-law-11`),
      ] },
      { h2: "Different violations close in different ways", list: [
        { label: "DOB violation:", text: "fixed, then certified back to the DOB office that wrote it." },
        { label: "OATH summons (formerly ECB):", text: "comes with a hearing and possibly a fine. Paying it leaves the condition open; the correction is certified separately in DOB NOW." },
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
      { h2: "Access", paragraphs: ["Materials coming in and soil going out often go through the house. We lay runners and board over the floors along that path, and the schedule is built around how many trips it takes."] },
    ],
    faqs: [{ question: "Pavers or concrete?", answer: "See our comparison guide." }],
    related: [L("Pavers vs concrete patio", "/blog/pavers-vs-concrete-patio"), L("Masonry services", `${S}/masonry-work`)],
    checkBeforePublishing: ["Owner to confirm services."],
  },
};

Object.assign(hubPages, servicePages, localPages, gapPages);

// ─── Depth pass (Dec 2026): extra sections and FAQs for the hubs and pages above ─────────
// General trade knowledge only. No prices, projects, warranties or response times.
type HubBlock = PageCopy["blocks"][number];
type HubExtra = { meta?: string; blocks: HubBlock[]; faqs: [string, string][]; check?: string[] };
const HP = (h2: string, ...paragraphs: string[]): HubBlock => ({ h2, paragraphs });
const HL = (h2: string, items: string[]): HubBlock => ({ h2, list: items.map((text) => ({ text })) });
const HS = (h2: string, items: string[]): HubBlock => ({ h2, steps: items.map((text) => ({ text })) });
const HK = (h2: string, links: [string, string][]): HubBlock => ({ h2, links: links.map(([t, h]) => L(t, h)) });

const HUB_EXTRA: Record<string, HubExtra> = {
  [`${S}/sidewalk`]: {
    blocks: [
      HL("Sidewalk defects DOT cites", [
        "Flags cracked into pieces or with a corner broken off.",
        "A raised edge between two flags, the classic trip.",
        "Flags sunk below the curb or the next flag over.",
        "Patchwork of asphalt or loose material over broken concrete.",
        "Hardware such as old sign posts or grates sticking up out of the walk.",
      ]),
      HP("Blocks with street trees",
        "Roots from London planes and oaks lift sidewalk flags across Brooklyn, Queens and the Bronx. Parks has a program that repairs tree-damaged sidewalks at eligible one-, two- and three-family homes at no cost to the owner, though the wait can be long. Owners who repair on their own still cannot cut large roots of a street tree without Parks permission, and the repair often has to leave extra room around the tree pit."),
      HS("A sidewalk job from notice to finish", [
        "Send us the notice or photos of the walk.",
        "We measure, count flags and check curbs, trees and cellar doors.",
        "Written estimate, then a DOT permit before work.",
        "Break out, prepare the base and pour to DOT specs.",
        "Barricade while it cures, then request the dismissal inspection where there is a violation.",
      ]),
      HP("What moves the price on sidewalk work",
        "Square footage, the number of flags, thickness required at driveways, curb work, tree pits, root work allowed by Parks, and cellar doors or vault covers in the walk."),
      HK("Sidewalk pages and guides", [["Curb repair", `${S}/sidewalk/curb-repair`], ["Bluestone sidewalks", `${S}/sidewalk/bluestone-sidewalk`], ["Cellar doors and vaults", `${S}/sidewalk/cellar-doors-vaults`], ["Tree root sidewalk damage", "/blog/tree-root-sidewalk-damage-nyc"], ["City or private sidewalk repair?", "/blog/city-vs-private-sidewalk-repair"]]),
    ],
    faqs: [
      ["Can I repair the sidewalk without a violation?", "Yes, and many owners do to reduce trip liability. A DOT permit is still required."],
      ["What if the City already fixed my sidewalk and billed me?", "The bill must be paid; if unpaid it can become a lien. Contact DOT about the charges."],
      ["How long does a new sidewalk take to cure?", "Foot traffic usually returns within a day or two, depending on weather and mix."],
      ["Can I use pavers instead of concrete?", "Sidewalks must follow DOT standards. Alternate materials are allowed only in limited cases, such as some historic districts."],
    ],
    check: ["Parks Trees & Sidewalks program eligibility and root rules: confirm with NYC Parks."],
  },
  [`${S}/waterproofing`]: {
    blocks: [
      HL("Leak patterns and their usual causes", [
        "Only in wind-driven storms: open mortar joints, parapets, window perimeters.",
        "After every rain, near the top floor: roof flashing, drains, coping joints.",
        "In the basement after heavy rain: grading, leaders, foundation joints.",
        "Constantly, rain or not: plumbing, usually a supply or drain line.",
        "Around a door or window only: sill pans, caulking, failed lintel.",
      ]),
      HP("Which buildings leak where",
        "Brownstones take in water through crumbling stone faces and stoop joints. Brick walk-ups leak at parapets and failed steel lintels over windows. Stucco-covered frame houses in Queens leak where cracks let water behind the stucco. Postwar apartment buildings with exposed concrete slab edges leak at the floor lines. Knowing the building type narrows down where to look."),
      HS("How a waterproofing job is scoped", [
        "Map the leak: location, timing and weather.",
        "Inspect outside, from the roof down.",
        "Water test suspect areas one at a time where needed.",
        "Write the repair scope for the source, not the stain.",
        "Repair, then retest or watch through the next storms.",
      ]),
      HP("What affects waterproofing cost",
        "Access (roof, scaffold, excavation), the size of the area, the system used, and how much masonry or roofing has to be repaired before any waterproofing goes on."),
      HK("Waterproofing pages", [["Terrace waterproofing", `${S}/waterproofing/terrace-balcony-waterproofing`], ["Foundation waterproofing", `${S}/waterproofing/foundation-waterproofing`], ["Exterior wall waterproofing", `${S}/waterproofing/exterior-wall-waterproofing`], ["Why is my wall leaking?", "/blog/why-is-my-wall-leaking"]]),
    ],
    faqs: [
      ["Why did my leak come back after a repair?", "The repair was likely made where the stain was rather than where water entered."],
      ["Does waterproofing need a permit?", "Most repairs do not; scaffolding over sidewalks and structural work do."],
      ["Should I waterproof before a renovation?", "Yes. Fix leaks before finishes go in."],
      ["Can you work in winter?", "Some work can; many sealants and mortars need warmer weather."],
    ],
  },
  [`${S}/painting`]: {
    blocks: [
      HL("Painting work we take on", [
        "Whole apartments between tenants or before a move-in.",
        "Single rooms with plaster cracks that keep coming back.",
        "Building lobbies, halls and stairwells.",
        "Exterior trim, siding and railings on houses.",
        "Fire escapes on walk-ups and mid-rise buildings.",
      ]),
      HP("Paint in prewar buildings",
        "Walls in prewar co-ops and brownstones are often three-coat plaster with decades of paint layers, some of them oil and some of them lead. Latex over old oil can peel without the right primer. Calcimine on old ceilings flakes under new paint unless washed off or sealed. We check what is on the wall before choosing products."),
      HP("Sheen and where it goes",
        "Flat or matte hides wall flaws and suits ceilings and living rooms. Eggshell is washable enough for most walls. Satin and semi-gloss go on trim, doors, kitchens and baths where they get wiped. The more sheen, the more every wall flaw shows, which is why prep matters more with glossy finishes."),
      HS("How a painting job runs", [
        "Walk-through and written scope by room.",
        "Protect floors, furniture and fixtures.",
        "Repair, sand and prime.",
        "Cut in and roll finish coats.",
        "Walk the rooms with you and touch up.",
      ]),
      HK("Painting pages", [["Exterior painting", `${S}/painting/exterior-painting`], ["Commercial painting", `${S}/painting/commercial-painting`], ["Cabinet painting", `${S}/painting/cabinet-painting`], ["Drywall", `${S}/painting/drywall`], ["Wallpaper", `${S}/painting/wallpaper-installation`], ["Power washing", `${S}/painting/power-washing`]]),
    ],
    faqs: [
      ["How many coats do walls need?", "Usually two finish coats after repairs are primed. Dark color changes may need more."],
      ["What paint do you use?", "Products from major manufacturers chosen for the surface; you can specify brand and color."],
      ["Do you paint radiators?", "Yes, with heat-resistant paint."],
      ["Can you paint over wallpaper?", "It is better to remove it; painting over can cause bubbling."],
    ],
  },
  [`${S}/violations`]: {
    blocks: [
      HP("How to read what you received",
        "A DOB violation lists the condition and the code section. An OATH summons also sets a hearing and can carry a penalty. A DOT notice of violation for sidewalks comes with an inspection sheet marking the flags. HPD notices list a class, A, B or C, and a correction date. Each agency keeps its own record, so a building can have open items in several places at once. Looking them up in DOB BIS or DOB NOW, the OATH summons finder, HPD Online and DOT's sidewalk records gives the full picture."),
      HL("Conditions behind the most common violations", [
        "Failure to maintain the facade: loose brick, cracked lintels, spalling stone.",
        "Defective parapets and cornices.",
        "Work without a permit, or not done as approved.",
        "Broken sidewalk flags and raised edges.",
        "Leaks, mold and peeling paint in apartments.",
        "Boiler, elevator and gas piping filing requirements.",
      ]),
      HS("Our process", [
        "Look up every open violation on the property.",
        "Group them by what needs a contractor, an architect or engineer, or only paperwork.",
        "Fix the conditions in priority order, with permits.",
        "Hand over photos and documents for each certification.",
        "Recheck the records until they show closed.",
      ]),
      HP("Selling or refinancing",
        "Open violations turn up in title and municipal searches. Buyers' lawyers often ask for them to be cleared or for money held in escrow. Starting early leaves time for re-inspections and agency processing."),
    ],
    faqs: [
      ["How long does it take to close a violation?", "Repair time plus agency processing. Some close within weeks; others take months."],
      ["Do old violations from previous owners matter?", "Yes. Violations stay with the property until they are closed."],
      ["Do you handle boiler or elevator violations?", "Those need specialized licensed firms; we focus on building and sidewalk conditions."],
      ["Can you check a property before I buy?", "We can look up public records and inspect the conditions cited."],
    ],
  },
  [`${S}/commercial`]: {
    blocks: [
      HL("Buildings we work on", [
        "Walk-up and elevator apartment buildings.",
        "Mixed-use buildings with retail below.",
        "Co-ops and condos managed by an agent.",
        "Small office and industrial buildings.",
        "Churches, schools and community facilities.",
      ]),
      HP("Capital work versus repairs",
        "Commercial owners balance two kinds of work: repairs that stop today's leak or close today's violation, and capital projects like a new roof, a facade cycle or window replacement that need budgeting a year or more ahead. We price both and show which repairs can wait without making the capital work larger."),
      HP("Local laws that drive the work",
        "Local Law 11 (FISP) facade inspections, the annual parapet observation, Local Law 97 emissions limits for larger buildings, and sidewalk and HPD rules all generate repair work. Roof replacements on larger buildings also have to meet the energy code. We work alongside the engineers and consultants who handle those filings."),
      HS("Working with managing agents", [
        "Scope from the engineer's report, the violation or our inspection.",
        "Proposal with line items and options.",
        "Insurance, permits and tenant notices.",
        "Work with daily updates to the super.",
        "Closeout photos and documents for the file.",
      ]),
      HK("Commercial pages", [["Building maintenance", `${S}/commercial/building-maintenance`], ["Storefront renovation", `${S}/commercial/storefront-renovation`], ["Office renovation", `${S}/commercial/office-renovation`], ["Commercial painting", `${S}/painting/commercial-painting`], ["Sidewalk sheds", `${S}/violations/sidewalk-sheds`]]),
    ],
    faqs: [
      ["Can you bid against an engineer's specifications?", "Yes. We price the spec as written and note any alternates."],
      ["Do you do work for HOAs and boards?", "Yes, through the managing agent."],
      ["Do you work on occupied buildings?", "Almost always, with tenant protection and notices."],
      ["Can you help budget capital work?", "We can price items so the board can plan."],
    ],
    check: ["Local Law 97 applicability (buildings over 25,000 sq ft): confirm wording."],
  },
  [`${S}/roofing-services/emergency-roof-repair`]: {
    blocks: [
      HL("Emergencies we see most after storms", [
        "A drain clogged with leaves so water backs up over the flashing at the parapet.",
        "Membrane or cap sheet peeled back by wind at the roof edge.",
        "Skylights or hatches cracked by falling branches.",
        "Coping stones knocked loose, leaving the top of the parapet open.",
        "Ice dams on pitched roofs pushing water under shingles in winter.",
      ]),
      HP("Temporary versus permanent",
        "A temporary repair is meant to stop water until conditions allow a proper fix: a tarp weighted and secured, a patch over a split seam, a drain cleared, or loose flashing fastened down. It is not a substitute for repairing the cause, and it is not designed to last through several seasons. Once the weather breaks, the damaged area is inspected properly and repaired or replaced."),
      HP("Inside the building",
        "Water above a ceiling can bring plaster down, so keep people out from under any ceiling that sags or bulges. If water is near light fixtures or outlets, turn off the circuit at the panel. In apartment buildings, tell the super so they can check the units below and the roof drains."),
      HS("After the emergency visit", [
        "You get photos and a description of what was done.",
        "We price the permanent repair.",
        "Insurance documentation if you file a claim.",
        "Repair on the first suitable day.",
      ]),
      HK("Roof and emergency pages", [["Roof flashing repair", `${S}/roofing-services/roof-flashing-repair`], ["Water damage repair", `${S}/emergency-service/water-damage-restoration`], ["Flat roof leak causes", "/blog/flat-roof-leak-causes"]]),
    ],
    faqs: [
      ["Should I go on the roof to check?", "Not during a storm or on a wet, icy or steep roof."],
      ["Can my super clear the drain?", "Yes, if it is safe; a clogged drain is the most common cause of sudden flat-roof leaks."],
      ["Will the temporary repair be charged separately?", "Yes, it is a separate line from the permanent repair."],
      ["Do you board up storm damage?", "Ask about board-up for windows and openings."],
    ],
  },
  [`${S}/roofing-services/commercial-roofing`]: {
    blocks: [
      HL("What we see on larger NYC roofs", [
        "Several old roofs layered on top of each other.",
        "Bulkheads and elevator rooms with failing flashing.",
        "Rooftop units on rotted wood sleepers.",
        "Drains with broken strainers or missing clamping rings.",
        "Ponding over areas where the deck has deflected.",
      ]),
      HP("Roof surveys",
        "A survey records the roof's layers, insulation condition, drains and details, with core cuts and moisture readings where needed. It turns a roof decision into a plan: which areas can be repaired, which should be replaced and when. Boards and owners use it to budget across several years."),
      HS("A commercial reroof", [
        "Survey and specification.",
        "Tenant notices and protection of entrances.",
        "Tear-off in sections so the roof is closed each night.",
        "Insulation, membrane and flashing.",
        "Final inspection and closeout documents.",
      ]),
      HP("Cost drivers",
        "Roof area, tear-off layers, insulation required by the energy code, equipment curbs, crane or hoist access, and parapet work."),
    ],
    faqs: [
      ["Can tenants stay during a reroof?", "Yes. Sections are closed every night."],
      ["Do you do maintenance contracts?", "Ask about scheduled roof inspections."],
      ["Can you work with our roof consultant?", "Yes, we price and build to their spec."],
      ["How long does a commercial reroof take?", "It depends on size and weather."],
    ],
  },
  [`${S}/waterproofing/basement-waterproofing`]: {
    blocks: [
      HP("Rowhouse cellars versus detached-house basements",
        "In attached rowhouses, the side walls are party walls, so the only places to work outside are the front areaway and the rear yard. Most work happens inside. Detached houses in Queens and Staten Island usually allow excavation around most of the foundation, which makes exterior membranes and footing drains more practical."),
      HL("Before you call", [
        "Note when the water appears: every rain, heavy storms only, or after snow melts.",
        "Check where the leaders discharge.",
        "Look at the yard slope against the house.",
        "Photograph the wet areas.",
      ]),
      HS("Typical interior drainage project", [
        "Clear the perimeter of the basement.",
        "Cut the floor and dig a trench.",
        "Install pipe, stone and wall membrane.",
        "Set a sump pit and pump with discharge.",
        "Re-pour concrete.",
      ]),
      HP("Sewer backups are different",
        "Water that comes up through floor drains during storms is often a sewer backup, not groundwater. A backwater valve installed by a licensed plumber can help. DEP has guidance for homeowners on backwater valves."),
      HK("Basement pages", [["Foundation waterproofing", `${S}/waterproofing/foundation-waterproofing`], ["Basement floor", `${S}/concrete-services/basement-floor`], ["Yard drainage", `${S}/masonry-work/yard-drainage`], ["Basement renovation guide", "/blog/basement-renovation-nyc-guide"]]),
    ],
    faqs: [
      ["Will waterproofing make my basement livable?", "It is a key step. Legal occupancy depends on other code requirements too."],
      ["Do I need a backwater valve?", "If water comes up through floor drains during storms, ask a licensed plumber."],
      ["How noisy is a sump pump?", "Modern pumps are fairly quiet."],
      ["Do sump pumps need maintenance?", "Test them regularly and clean the pit."],
    ],
    check: ["DEP backwater valve guidance: confirm."],
  },
  [`${S}/waterproofing/leak-detection`]: {
    blocks: [
      HP("Why leaks are hard to find",
        "Water rarely appears where it enters. It runs along beams, inside masonry and across the top of window heads. A stain on a second-floor ceiling can begin at a parapet coping, a cracked lintel, or a terrace on the floor above. In brick walls, water can drop down inside the wall cavity a full story before showing up."),
      HL("Tools and tests", [
        "Moisture meters to map wet areas on walls and ceilings.",
        "Controlled water testing with a hose or spray rack, one area at a time.",
        "Thermal imaging to spot wet insulation and cold spots.",
        "Borescopes to look inside wall cavities and flues.",
        "Flood tests on terraces and roof areas.",
      ]),
      HP("Leak diary",
        "Keep a record of when the leak appears: date, rain amount, wind direction, temperature. A leak that only shows with northeast winds points to the north or east facade. A leak during snowmelt only points to ice damming or the roof edge."),
      HP("After the source is found",
        "You get a short report with photos showing the entry point and the repair needed. Then we price it."),
      HK("Leak repair pages", [["Exterior wall waterproofing", `${S}/waterproofing/exterior-wall-waterproofing`], ["Roof flashing repair", `${S}/roofing-services/roof-flashing-repair`], ["Skylights", `${S}/roofing-services/skylights`], ["Terrace waterproofing", `${S}/waterproofing/terrace-balcony-waterproofing`]]),
    ],
    faqs: [
      ["How long does leak testing take?", "A few hours to a day, depending on how many areas are tested."],
      ["Is testing done in dry weather?", "Yes, controlled water tests are best when the building is dry."],
      ["Will you open walls?", "Only when needed, with your approval."],
      ["Can you find leaks in my neighbor's building affecting mine?", "We can inspect what is accessible and recommend next steps."],
    ],
  },  [`${S}/painting/interior-painting`]: {
    blocks: [
      HL("What walls look like before we start", [
        "Hairline cracks running from the corners of doors and windows.",
        "Nail pops and dents along the hallway at furniture height.",
        "Brown rings on the ceiling from a leak upstairs that was fixed last year.",
        "Paint peeling off the bathroom ceiling above the shower.",
        "Shiny old oil paint on trim that new latex will not grip.",
      ]),
      HP("Primer is chosen for the problem",
        "Water stains and smoke marks bleed through latex, so they get a stain-blocking primer first. Old oil-based trim gets a bonding primer after a scuff sand. Fresh plaster patches and skim coats are porous and absorb paint unevenly, which leaves dull patches called flashing unless they are primed. Bathrooms get a mildew-resistant finish on the ceiling, and the exhaust fan is checked, because a fan that does not vent is the real cause of most peeling."),
      HS("How a room gets painted", [
        "Furniture moves to the middle and is wrapped; floors are covered edge to edge.",
        "Switch plates, outlet covers and hardware come off.",
        "Cracks are opened, filled, sanded and spot-primed.",
        "Ceiling first, then walls, then trim and doors.",
        "Covers go back on, furniture returns, and we walk the room with you.",
      ]),
      HP("Light and color in city apartments",
        "Many NYC apartments face an airshaft or a street lined with tall buildings, so daylight is limited and cool. Warmer whites and mid-tones hold up better than stark white in those rooms. Try samples on two walls and look at them morning and evening before deciding."),
      HK("Related painting work", [["Painting services", `${S}/painting`], ["Drywall", `${S}/painting/drywall`], ["Wallpaper installation", `${S}/painting/wallpaper-installation`], ["Cabinet painting", `${S}/painting/cabinet-painting`]]),
    ],
    faqs: [
      ["Do you paint ceilings as part of a room?", "If the scope includes them. Ceilings are usually flat white unless you choose otherwise."],
      ["Can trim be a different sheen from the walls?", "Yes. Semi-gloss or satin on trim and doors is common because it wipes clean."],
      ["Is low-odor paint available?", "Yes. Low- and zero-VOC paints are widely available and suit occupied homes."],
      ["When can I hang pictures again?", "Paint is dry to touch quickly but cures over days; waiting a few days avoids marks."],
    ],
  },
  [`${S}/painting/apartment-painting`]: {
    blocks: [
      HP("Rental turnovers",
        "When a tenant moves out, the unit usually needs patching, painting and sometimes refinishing floors before the next lease starts. We schedule around the vacancy date. In buildings built before 1960, or before 1978 where lead paint is known, turnover work must follow lead-safe practices, and NYC Local Law 1 requires owners to address lead hazards in units at turnover, including friction surfaces like doors and windows."),
      HL("What co-op and condo managing agents usually want", [
        "A certificate of insurance naming the building and managing agent.",
        "Work only in set weekday hours.",
        "Elevator pads and a reserved time for moving materials.",
        "No paint washed into building sinks or drains.",
        "Hallway protection from the elevator to the apartment.",
      ]),
      HS("Painting an occupied apartment", [
        "Pack small items and clear wall shelves before we arrive.",
        "We work room by room, covering what stays.",
        "Bedrooms are finished and back in use the same day where possible.",
        "Kitchens and bathrooms are scheduled to limit downtime.",
        "Final walk-through and touch-ups.",
      ]),
      HP("What drives the cost",
        "Number of rooms, ceiling height, wall condition, number of colors, doors and trim, and lead-safe work."),
      HK("Apartment pages", [["Painting services", `${S}/painting`], ["Plaster repair", `${S}/painting/plaster-repair`], ["Landlords", "/landlords"]]),
    ],
    faqs: [
      ["How long does a one-bedroom take?", "It depends on wall condition; patching takes longer than painting."],
      ["Do you remove nails and fill holes?", "Yes, as part of prep."],
      ["Can you paint kitchen cabinets too?", "Yes, see cabinet painting."],
      ["Do you handle turnover cleaning?", "We clean up after our work; deep cleaning is separate."],
    ],
    check: ["LL1 turnover requirements (pre-1960 / pre-1978 with known lead): confirm with HPD."],
  },
  [`${S}/painting/plaster-repair`]: {
    blocks: [
      HP("How plaster walls are built",
        "Most prewar NYC walls are three coats of plaster over wood lath on wood or metal studs, or plaster applied directly to brick or terra cotta block on exterior and partition walls. The first coat pushes through the gaps in the lath and forms keys that hold it on. When those keys break, from vibration, water or age, the plaster separates from the lath and sags, even if the surface looks intact."),
      HL("Repair methods", [
        "Plaster washers and adhesive injected to reattach loose plaster to the lath.",
        "Cutting out failed areas and rebuilding with base coat and finish plaster.",
        "Mesh tape and setting compound on cracks so they do not reopen.",
        "Skim coating whole walls for a smooth surface.",
        "Running new cornice moldings in place with a profile knife.",
      ]),
      HS("Repairing a water-damaged ceiling", [
        "Confirm the leak is fixed and the plaster is dry.",
        "Cut back loose and soft material to sound edges.",
        "Reattach edges, then fill with base and finish coats.",
        "Prime and paint the whole ceiling to blend.",
      ]),
      HP("Plaster dust and lead",
        "Old plaster often has lead paint on its surface. Demolition and sanding use containment, HEPA vacuums and wet methods."),
      HK("Plaster and painting pages", [["Painting services", `${S}/painting`], ["Drywall", `${S}/painting/drywall`], ["HPD violations", `${S}/violations/hpd-violations`]]),
    ],
    faqs: [
      ["Why do my plaster cracks keep coming back?", "They were filled without reinforcing tape or the plaster around them is loose."],
      ["Can sagging ceilings be saved?", "Often, by reattaching them with plaster washers if the plaster is sound."],
      ["Is plaster better than drywall?", "Plaster is harder and quieter; drywall is faster to install."],
      ["Can you match decorative moldings?", "Yes, by running new moldings or casting pieces."],
    ],
    check: [ "Lead-safe practices on plaster: EPA RRP / NYC LL1." ],
  },
  [`${S}/home-renovation/apartment-renovation`]: {
    blocks: [
      HP("Plan the approvals before the design is final",
        "In a co-op, the board will review your plans, often with its own architect, and the alteration agreement sets what can change. Moving a kitchen or bathroom over a neighbor's bedroom is restricted in many buildings because of the risk of leaks. Condos have similar rules through their bylaws. Learning these limits early avoids redesigning after the board says no."),
      HL("Common apartment projects", [
        "Kitchen updates with new cabinets, counters and appliances.",
        "Bathroom rebuilds down to the subfloor.",
        "Opening a wall between kitchen and living room.",
        "Combining two apartments.",
        "New floors and lighting throughout.",
      ]),
      HP("Living with the work",
        "A bathroom or kitchen can often be done while you live in the apartment, with temporary arrangements. A full renovation usually means moving out. Dust walls and daily cleanup keep the rest of the building happy."),
      HP("What changes the price",
        "Size, layout changes, plumbing moves, finishes, building rules and how long work hours are each day."),
      HK("Apartment renovation pages", [["Co-op and condo renovation", `${S}/home-renovation/co-op-condo-renovation`], ["Gut renovation", `${S}/home-renovation/gut-renovation`], ["Flooring", `${S}/home-renovation/flooring`], ["Tile installation", `${S}/home-renovation/tile-installation`], ["Kitchen renovation guide", "/blog/kitchen-renovation-bronx-guide"]]),
    ],
    faqs: [
      ["Can I move my kitchen?", "Often, but many buildings restrict wet areas over living spaces below."],
      ["Do I need an architect?", "For work needing permits, usually."],
      ["Can we live there during work?", "For smaller projects, often."],
      ["What about noise rules?", "The building sets hours; DEP noise rules also apply."],
    ],
  },
  [`${S}/home-renovation/co-op-condo-renovation`]: {
    blocks: [
      HP("Co-op boards and condo boards are not the same",
        "In a co-op you own shares and lease your apartment; the board controls alterations through the proprietary lease and can say no to almost anything. In a condo you own the unit, and the board's power over renovations comes from the bylaws and house rules, which usually focus on structure, plumbing, waterproofing and the building's systems. Both require written approval for anything beyond painting and minor repairs."),
      HL("Items boards often restrict", [
        "Wet areas such as kitchens and bathrooms over living space below.",
        "Work in summer months only, or never in July and August, in some buildings.",
        "Removing or relocating radiators and risers.",
        "Hard floors without a specified sound-reducing underlayment.",
        "Washers and dryers in units, in older buildings.",
      ]),
      HS("How a board-approved renovation runs", [
        "Read the alteration agreement and house rules.",
        "Prepare drawings and the scope.",
        "Submit the package; respond to the board architect's comments.",
        "File DOB permits once the board signs off.",
        "Build within approved hours and close out with inspections.",
      ]),
      HP("Deposits and fees",
        "Most buildings collect a refundable damage deposit and non-refundable review fees. Delays past the agreed timeline can bring daily fees, so a realistic schedule protects the owner."),
      HK("Related pages", [["Apartment renovation", `${S}/home-renovation/apartment-renovation`], ["Flooring", `${S}/home-renovation/flooring`], ["Terrace waterproofing", `${S}/waterproofing/terrace-balcony-waterproofing`], ["Co-op and condo boards", "/co-op-condo-boards"]]),
    ],
    faqs: [
      ["How long does board approval take?", "It varies by building and how complete the package is."],
      ["Who pays the board's architect?", "Usually the shareholder or unit owner."],
      ["Can the board stop work midway?", "If the agreement is breached, often yes."],
      ["Do I need a licensed contractor?", "Yes, boards usually require a licensed, insured contractor."],
    ],
  },
  [`${S}/home-renovation/gut-renovation`]: {
    blocks: [
      HL("What usually gets replaced", [
        "Galvanized and lead water lines, cast-iron drain stacks.",
        "Knob-and-tube or undersized wiring and panels.",
        "Steam or hot-water heating, sometimes converted.",
        "Windows, insulation and exterior wall details.",
        "Every floor, wall surface and fixture.",
      ]),
      HP("Budget for the unknown",
        "Old buildings hide rotted joists near facades, failing party walls, old fire damage and illegal past work. A contingency in the budget for these is normal; the exact amount depends on the building's age and condition."),
      HP("Neighbors and building",
        "In apartment buildings, gut renovations run months and affect neighbors through noise, dust and elevator use. In houses, attached neighbors share walls and roofs. Communication and protection reduce complaints and violations."),
      HP("What drives cost",
        "Size, structural repairs, systems replacement, layout changes, finishes and approvals."),
      HK("Related pages", [["Demolition", `${S}/home-renovation/demolition`], ["Structural repairs", `${S}/home-renovation/structural-repairs`], ["Brownstone renovation", `${S}/home-renovation/brownstone-renovation`], ["Hiring a general contractor", "/blog/hire-general-contractor-bronx"]]),
    ],
    faqs: [
      ["How long does a gut renovation take?", "Months, depending on size and approvals."],
      ["Can I live there during a gut?", "Usually not."],
      ["What about asbestos?", "It is surveyed and abated before demolition where found."],
      ["Do I need a new certificate of occupancy?", "Only if use or occupancy changes."],
    ],
  },
  [`${S}/home-renovation/brownstone-renovation`]: {
    blocks: [
      HP("How brownstones are built",
        "A typical brownstone is a row house with brick bearing walls along the party lines, wood joists spanning between them, a brownstone veneer on the front over brick, and a brick rear wall. The parlor floor has the tallest ceilings and most ornament: plaster cornices, ceiling medallions, wood pocket doors and marble mantels. The garden level was the kitchen and service floor. Knowing this layout guides what can move and what should stay."),
      HL("Problems we often uncover", [
        "Joists cut deeply for old plumbing.",
        "Rotted joist ends at the rear wall.",
        "Party walls with missing brick or open joints.",
        "Old fire damage hidden under later finishes.",
        "Undersized beams where walls were removed years ago.",
      ]),
      HP("Keeping original details",
        "Plaster moldings, mantels, doors and stair balusters can usually be protected and restored. Removing them is easy; replacing them is expensive. We plan protection before demolition."),
      HS("Typical sequence", [
        "Survey and drawings.",
        "LPC and DOB approvals.",
        "Demolition and structural repairs.",
        "Systems.",
        "Finishes and restoration.",
      ]),
      HK("Brownstone pages", [["Gut renovation", `${S}/home-renovation/gut-renovation`], ["Landmark facade restoration", `${S}/masonry-work/landmark-facade-restoration`], ["Patch or reface a brownstone?", "/blog/brownstone-patch-vs-reface"]]),
    ],
    faqs: [
      ["Can I convert a two-family brownstone into one?", "Often, with filings to change the certificate of occupancy."],
      ["Can I add a rear extension?", "If zoning and LPC allow."],
      ["Are original details worth saving?", "Usually yes, both for value and character."],
      ["How do you heat a brownstone after renovation?", "Options include high-efficiency boilers and heat pumps."],
    ],
  },
  [`${S}/violations/local-law-11`]: {
    blocks: [
      HL("Typical findings in a FISP report", [
        "Cracked or displaced brick at parapets and corners.",
        "Rusted steel lintels and shelf angles bulging the brick.",
        "Spalled terra cotta and cast stone.",
        "Loose fire escape anchors.",
        "Failed caulking and open mortar joints.",
      ]),
      HP("SWARMP versus unsafe",
        "A SWARMP condition must be repaired before the next inspection, and the QEWI will check it then. An unsafe condition requires immediate public protection, usually a sidewalk shed, notice to DOB and repair, followed by an amended report. Owners who let SWARMP conditions slide often find them reclassified as unsafe next cycle."),
      HS("Our role in a FISP cycle", [
        "Read the QEWI report.",
        "Price the repairs with access.",
        "Repair under DOB permits.",
        "QEWI inspects.",
        "Amended report filed.",
      ]),
      HP("Cost drivers",
        "Building height, access method, scope of repairs, and how long a sidewalk shed stays up."),
      HK("Facade pages", [["Facade restoration guide", "/blog/facade-restoration-nyc-guide"], ["Sidewalk sheds", `${S}/violations/sidewalk-sheds`], ["Parapet inspection", `${S}/violations/parapet-inspection`], ["Cornice repair", `${S}/masonry-work/cornice-repair`]]),
    ],
    faqs: [
      ["Can repairs be done before the inspection?", "Yes, and it often helps."],
      ["Are there penalties for late filing?", "Yes, DOB charges late filing penalties."],
      ["Who hires the QEWI?", "The owner."],
      ["Do you put up sheds?", "We coordinate sheds with licensed installers."],
    ],
  },
  [`${S}/masonry-work/backyard-renovation`]: {
    blocks: [
      HL("What owners usually want from a small yard", [
        "A level patio for a table and grill.",
        "Raised planters along the fence.",
        "Steps from the garden level door.",
        "Drainage so the yard is usable after rain.",
        "Privacy from the windows above.",
      ]),
      HP("Planning a rowhouse yard",
        "Rowhouse yards are often narrow and long. The house's back wall, the neighbors' fences and an old tree set the limits. Paving the whole yard sends all the rain somewhere, so a mix of paving and planting helps drainage."),
      HS("Order of work", [
        "Design and drainage plan.",
        "Demolition and excavation.",
        "Drains and utilities.",
        "Walls and steps.",
        "Patio surface.",
        "Planting.",
      ]),
      HK("Yard pages", [["Pavers and patios", `${S}/pavers-patios`], ["Yard drainage", `${S}/masonry-work/yard-drainage`], ["Decks", `${S}/masonry-work/decks`], ["Fences", `${S}/masonry-work/fences`], ["Pergolas", `${S}/masonry-work/pergolas`]]),
    ],
    faqs: [
      ["Can you bring materials through my house?", "If there is no other access, yes, with protection."],
      ["How long does a backyard take?", "It depends on scope."],
      ["Can you remove a tree?", "Private trees can be removed; city trees cannot."],
      ["Do you install lighting?", "With a licensed electrician."],
    ],
  },
};

for (const [path, x] of Object.entries(HUB_EXTRA)) {
  const page = hubPages[path];
  if (!page) continue;
  if (x.meta) page.metaDescription = x.meta;
  page.blocks.push(...x.blocks);
  page.faqs.push(...x.faqs.map(([question, answer]) => ({ question, answer })));
  if (x.check) page.checkBeforePublishing.push(...x.check);
}

// Extra sections written per page (src/data/serviceContent), appended to hub/service/audience pages.
import { addRoofWater } from "./serviceContent/addRoofWater";
import { addMasonryOutdoor } from "./serviceContent/addMasonryOutdoor";
import { addPainting } from "./serviceContent/addPainting";
import { addRenoCommercial } from "./serviceContent/addRenoCommercial";
import { addViolationsHubs } from "./serviceContent/addViolationsHubs";
import { audiencePages as _aud } from "./pageCopyAudience";
for (const [p, x] of Object.entries({ ...addRoofWater, ...addMasonryOutdoor, ...addPainting, ...addRenoCommercial, ...addViolationsHubs })) {
  const page = hubPages[p] ?? _aud[p];
  if (page) { page.blocks.push(...x.blocks); page.faqs.push(...x.faqs); }
}
