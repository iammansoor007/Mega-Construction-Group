import type { PageCopy } from "./pageCopy";

/**
 * Strategy audience pages (briefs #224-226) and foundation page /free-estimate (#6).
 * Case studies and response times are omitted until the owner supplies real ones.
 */

const L = (text: string, href: string) => ({ text, href });

const commonServices = [
  L("Local Law 11 facade repairs", "/services/violations/local-law-11"),
  L("Commercial roofing", "/services/roofing-services/commercial-roofing"),
  L("Violation removal", "/services/violations"),
  L("Sidewalk violation removal", "/services/concrete-services/sidewalk-violation-removal"),
  L("Parapet wall repair", "/services/masonry-work/parapet-wall"),
  L("Waterproofing and leak detection", "/services/waterproofing"),
  L("Emergency services", "/services/emergency-service"),
];

const paperwork = {
  h2: "Insurance certificates, scopes, scheduling and reporting",
  list: [
    { label: "Insurance:", text: "certificates naming the building, owner and managing agent as required, before work starts." },
    { label: "Written scopes:", text: "itemized so you can compare bids and get approvals." },
    { label: "Scheduling:", text: "work planned around residents, building hours and access rules." },
    { label: "Reporting:", text: "photos before, during and after, and documentation for violation and permit close-outs." },
  ],
};

export const audiencePages: Record<string, PageCopy> = {
  "/property-managers": {
    path: "/property-managers",
    seoTitle: "Contractor for Property Managers NYC | Repairs, Compliance",
    metaDescription: "An NYC contractor for property managers: facade, roof, sidewalk and violation work with insurance certificates, written scopes and photo reporting.",
    h1: "A Contractor for NYC Property Managers",
    primaryKeyword: "contractor for property managers",
    intro: "Property managers need a contractor who answers, sends the paperwork without being chased, and keeps the building compliant. We handle exterior, roofing and compliance work across managed buildings in all five boroughs.",
    blocks: [
      { h2: "What property managers need from a contractor", paragraphs: ["Clear scopes the owner can approve, insurance in place before day one, work that does not disrupt residents, and documentation that closes out violations and satisfies boards and lenders."] },
      { h2: "Services requested most", links: commonServices },
      paperwork,
      { h2: "Compliance deadlines we help with", list: [
        { label: "Local Law 11 (FISP):", text: "repairs after the five-yearly facade inspection by your QEWI." },
        { label: "DOT sidewalk violations:", text: "the City can repair and bill after 75 days." },
        { label: "DOB and OATH violations:", text: "corrections and documentation, including cure dates on summonses." },
      ], links: [L("Local Law 11 guide", "/blog/local-law-11-nyc-fisp-guide"), L("How to remove a DOB violation", "/blog/how-to-remove-a-dob-violation")] },
      { h2: "Request a bid", paragraphs: ["Send the address, the scope or the violation numbers, and any engineer's report. We return a written, itemized bid."], links: [L("Request a bid", "/contact")] },
    ],
    faqs: [
      { question: "Do you work in occupied buildings?", answer: "Yes. Work is scheduled around residents, with protection at entrances and sidewalks." },
      { question: "Can you work from our engineer's specifications?", answer: "Yes. We price and carry out the repairs your architect or engineer specifies." },
    ],
    related: [L("Co-op and condo boards", "/co-op-condo-boards"), L("Landlords", "/landlords"), L("Commercial contractor", "/services/commercial")],
    checkBeforePublishing: ["Add 2-3 real case studies from managed buildings when available. Re-check compliance deadlines on publish date."],
  },

  "/co-op-condo-boards": {
    path: "/co-op-condo-boards",
    seoTitle: "Co-op Board Contractor NYC | Facade, Roof and Compliance",
    metaDescription: "An NYC contractor for co-op and condo boards: Local Law 11 repairs, roofs, facades and violations, with bids boards can compare and full documentation.",
    h1: "A Contractor for NYC Co-op and Condo Boards",
    primaryKeyword: "co-op board contractor",
    intro: "Boards answer to shareholders and unit owners, so every project needs a clear bid, a sound reason and a paper trail. We handle exterior, roofing and compliance work for co-op and condo buildings, working with your managing agent and engineer.",
    blocks: [
      { h2: "What co-op and condo boards need from a contractor", paragraphs: ["Bids that can be compared line by line, insurance that meets the building's requirements, minimal disruption to residents, and close-out documents for the board's records."] },
      { h2: "Services requested most", links: commonServices },
      paperwork,
      { h2: "Compliance deadlines we help with", list: [
        { label: "Local Law 11 (FISP):", text: "Safe, SWARMP and Unsafe findings each set a different repair timeline." },
        { label: "Sidewalk violations:", text: "a 75-day window before the City can step in." },
        { label: "Open DOB and OATH violations:", text: "these can surface in unit sales and refinancings." },
      ], links: [L("Local Law 11 repairs", "/services/violations/local-law-11"), L("Selling with open violations", "/blog/selling-with-open-violations-nyc")] },
      { h2: "Unit renovations", paragraphs: ["For shareholders and unit owners, we work to the building's alteration agreement."], links: [L("Co-op and condo renovation", "/services/home-renovation/co-op-condo-renovation")] },
      { h2: "Request a bid", links: [L("Request a bid", "/contact")] },
    ],
    faqs: [
      { question: "Will you attend a board meeting?", answer: "Yes, to walk the board through a bid or scope when needed." },
      { question: "Do you work with our managing agent?", answer: "Yes. We coordinate access, notices and insurance through the agent." },
    ],
    related: [L("Property managers", "/property-managers"), L("Landlords", "/landlords")],
    checkBeforePublishing: ["Owner to confirm board-meeting attendance. Add real case studies when available."],
  },

  "/landlords": {
    path: "/landlords",
    seoTitle: "Landlord Contractor NYC | Repairs, Turnovers, Violations",
    metaDescription: "An NYC contractor for landlords: unit turnovers, leaks, roofs, sidewalks and violation corrections, with written prices and documentation.",
    h1: "A Contractor for NYC Landlords",
    primaryKeyword: "landlord contractor nyc",
    intro: "Small and mid-size landlords need repairs done right the first time and violations closed before they cost money. We handle the building work, from turnovers to roofs and sidewalks, with written prices and photo records.",
    blocks: [
      { h2: "What landlords need from a contractor", paragraphs: ["Quick turnarounds between tenants, leaks fixed at the source, violations corrected and documented, and prices in writing before work starts."] },
      { h2: "Services requested most", links: [
        L("Apartment painting", "/services/painting/apartment-painting"),
        L("Plaster repair", "/services/painting/plaster-repair"),
        L("Leak detection", "/services/waterproofing/leak-detection"),
        L("Roof leak repair", "/services/roofing-services/roof-leakage-repair"),
        L("Sidewalk violation removal", "/services/concrete-services/sidewalk-violation-removal"),
        L("DOB violation removal", "/services/concrete-services/dob-violation-removal"),
      ] },
      paperwork,
      { h2: "Rules that affect rental work", list: [
        { label: "Lead paint:", text: "NYC Local Law 1 and the EPA's RRP rule set lead-safe requirements for work disturbing paint in many older rental buildings." },
        { label: "HPD:", text: "housing maintenance violations such as leaks and mold are issued by HPD and recorded separately from DOB." },
        { label: "Sidewalks:", text: "the owner is responsible, with a 75-day window after a DOT violation." },
      ], links: [L("How to look up violations", "/blog/nyc-violation-lookup")] },
      { h2: "Request a price", links: [L("Request a price", "/contact")] },
    ],
    faqs: [
      { question: "Can you work between tenants on short notice?", answer: "Tell us the move-out and move-in dates and we will say what fits." },
      { question: "Do you handle HPD violations?", answer: "We correct the physical conditions behind them and document the work." },
    ],
    related: [L("Property managers", "/property-managers"), L("Co-op and condo boards", "/co-op-condo-boards")],
    checkBeforePublishing: ["Lead statements: NYC LL1 of 2004 / EPA RRP. HPD statements: NYC HPD."],
  },

  "/free-estimate": {
    path: "/free-estimate",
    seoTitle: "Free Estimate NYC Contractor | Roofing, Masonry, Violations",
    metaDescription: "Request a free written estimate from an NYC general contractor for roofing, masonry, sidewalks, waterproofing, renovation or violation repairs.",
    h1: "Request a Free Written Estimate",
    primaryKeyword: "roofing estimate nyc",
    intro: "Tell us what you need and where. We review it, visit if the job needs it, and send a written, itemized estimate.",
    blocks: [
      { h2: "What to send us", list: [
        { text: "Your name, phone number and the property address." },
        { text: "The service you need, or the violation number." },
        { text: "Photos of the problem area, if you have them." },
      ], links: [L("Send your request", "/contact")] },
      { h2: "What happens next", steps: [
        { text: "We review your request and call you to confirm the details." },
        { text: "We visit the property when the job needs an inspection." },
        { text: "You receive a written estimate." },
      ] },
      { h2: "What the written estimate includes", list: [
        { text: "The scope of work, item by item." },
        { text: "Access needs such as ladders, scaffold or a sidewalk shed." },
        { text: "Permits, where the work requires them." },
        { text: "What is not included, so there are no surprises." },
      ] },
      { h2: "Prefer to call?", paragraphs: ["Call us directly using the number above."] },
    ],
    faqs: [
      { question: "Is the estimate free?", answer: "Yes." },
      { question: "Do you need to visit?", answer: "Many exterior and roofing jobs need a visit to price accurately. Simple jobs can sometimes be priced from photos." },
    ],
    related: [L("Services", "/services"), L("Licenses", "/licenses"), L("Projects", "/projects")],
    checkBeforePublishing: ["Owner to confirm estimates are free and the follow-up process."],
  },
};
