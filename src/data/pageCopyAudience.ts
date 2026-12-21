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
    intro: "Boards answer to shareholders and unit owners, so every project needs a clear bid, a sound reason and a paper trail. Our crews take on facade, roof and code-compliance projects for co-op and condo buildings, and we coordinate with your managing agent and engineer from bid to sign-off.",
    blocks: [
      { h2: "What co-op and condo boards need from a contractor", paragraphs: ["Bids that can be compared line by line, insurance that meets the building's requirements, minimal disruption to residents, and close-out documents for the board's records."] },
      { h2: "Services boards ask us for", links: [3, 0, 4, 1, 5, 2, 6].map((i) => commonServices[i]) },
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

// ─── Depth pass (Dec 2026): page-specific sections replace the shared paperwork block ─────
type AudBlock = PageCopy["blocks"][number];
type AudExtra = { blocks: AudBlock[]; faqs: [string, string][]; check?: string[] };
const AP = (h2: string, ...paragraphs: string[]): AudBlock => ({ h2, paragraphs });
const AL = (h2: string, items: string[]): AudBlock => ({ h2, list: items.map((text) => ({ text })) });
const AS = (h2: string, items: string[]): AudBlock => ({ h2, steps: items.map((text) => ({ text })) });

const AUD_EXTRA: Record<string, AudExtra> = {
  "/property-managers": {
    blocks: [
      AL("Paperwork your office gets from us", [
        "A certificate of insurance naming owner and agent, sent before mobilization rather than on the morning of.",
        "An itemized proposal the owner can approve line by line, with alternates priced separately.",
        "Tenant notices drafted for the super to post when work affects entrances, roofs or water.",
        "Dated photos at each stage, filed by address so they are easy to find at audit time.",
      ]),
      AP("Portfolios, not single jobs",
        "Managers often run twenty or forty buildings with different owners, boards and budgets. Sending us a list of addresses with open violations, FISP cycles and roof ages lets us group work by neighborhood and season. Pointing and sidewalk work cluster in spring and summer; roof drains and gutters need attention before winter. A single walk-through day across several buildings in the same area saves your supers' time."),
      AS("How a typical managed-building job runs", [
        "You send the address, the issue and the super's contact.",
        "We inspect with the super and photograph conditions.",
        "Proposal goes to you for the owner's approval.",
        "Insurance, permits and notices are in place before work starts.",
        "Work is done; photos and closeout documents go to your office.",
      ]),
      AP("When residents call you about us",
        "We keep the super informed daily, keep entrances clear, and clean the work area each evening. If a resident has a complaint, the super or your office can reach the foreman directly."),
    ],
    faqs: [
      ["Can you handle several buildings at once?", "Yes. We schedule by area and priority and report per building."],
      ["Do you bill each owner entity separately?", "Yes, invoices go to the entity named on the approved proposal."],
      ["Can our supers call you directly?", "Yes. Supers usually know about a problem first."],
      ["Do you handle emergencies after hours?", "Ask about emergency service for your buildings."],
    ],
  },
  "/co-op-condo-boards": {
    blocks: [
      AL("What lands on the board's table", [
        "A bid with each repair priced separately, so the board can approve in phases if the reserve fund is limited.",
        "A short written explanation of why each item is needed, with photos.",
        "The engineer's specification cross-referenced to our line items.",
        "Proof of insurance that meets the building's limits.",
        "A closeout package after the work: permits signed off, photos, and any warranty from material manufacturers.",
      ]),
      AP("Assessments and shareholder questions",
        "Large exterior projects often lead to an assessment or a draw on reserves, and shareholders ask why. A clear scope tied to the engineer's report or the City's violation makes that conversation easier. We can walk the board, or a committee, through the work and answer questions in plain language."),
      AS("A typical board project", [
        "Engineer or architect prepares the specification.",
        "Bids are collected and compared line by line.",
        "Board approves and the agent issues the contract.",
        "Work proceeds with notices to residents.",
        "Engineer signs off; closeout documents to the board.",
      ]),
      AP("Shareholder renovations",
        "When shareholders renovate apartments, the board's interest is protecting the building. We submit complete packages, follow the alteration agreement and close out with the board's architect."),
    ],
    faqs: [
      ["Can you price alternates for the board to choose from?", "Yes. Alternates help boards balance cost and scope."],
      ["Do you provide references?", "Ask us for references from boards and agents."],
      ["Can work be phased over two seasons?", "Often, if safety conditions are handled first."],
      ["Will you coordinate with our engineer?", "Yes, from bid through closeout."],
    ],
  },
  "/landlords": {
    blocks: [
      AL("Turnover checklist we work through", [
        "Patch and paint walls and ceilings, with lead-safe work in older buildings.",
        "Check windows open, lock and accept window guards.",
        "Fix doors, locks and smoke and CO detector mounting points.",
        "Look for leaks under sinks and around tubs.",
        "Refinish or replace worn floors.",
      ]),
      AP("Small buildings, big obligations",
        "A three- or six-family building in Bushwick, Sunset Park or the Bronx carries many of the same obligations as a large one: HPD maintenance, lead paint rules, window guards, the sidewalk out front, and the roof. Owners who self-manage often learn about these one violation at a time. We help by fixing conditions properly and keeping records you can show an inspector or a tenant's lawyer."),
      AS("When a violation arrives", [
        "Send us the notice.",
        "We inspect and explain what the condition is.",
        "Repair with any permit needed.",
        "You get photos and invoices for certification.",
      ]),
      AP("Leaks between units",
        "A leak from one apartment to another is often a failed tub seal, a toilet wax ring, or a roof or facade issue. Finding the actual source stops the repeat calls and the repeat ceiling repairs."),
    ],
    faqs: [
      ["Can you work while a tenant is in place?", "Yes, with notice and access arranged."],
      ["Do you fix lead-paint violations?", "We do lead-safe repair work with certified workers."],
      ["Can you price yearly roof checks?", "Yes."],
      ["Do you install window guards?", "Ask us; some landlords use specialist installers."],
    ],
    check: ["Window guard and smoke/CO detector landlord duties: confirm with DOHMH/HPD."],
  },
  "/free-estimate": {
    blocks: [
      AL("Photos that help us price", [
        "One wide shot of the whole wall, roof or sidewalk.",
        "Close-ups of the damage with something for scale.",
        "The violation notice or inspection sheet, if there is one.",
        "Inside damage, such as ceiling stains, if it relates to a leak.",
      ]),
      AP("Jobs we can price from photos and jobs we cannot",
        "A few sidewalk flags marked on a DOT sheet, or a single window to caulk, can often be priced from photos and measurements. Roof leaks, facade repairs, structural work and renovations need a visit because the scope depends on what we find up close. We tell you which it is when you call."),
      AS("After you accept an estimate", [
        "We confirm schedule and any permits.",
        "You receive a contract with scope and payment terms.",
        "Work begins on the agreed date, weather permitting.",
      ]),
      AP("Comparing estimates",
        "When you compare bids, check that each one covers the same scope, access and permits. A lower number that leaves out scaffolding or permit fees is not cheaper."),
    ],
    faqs: [
      ["How quickly will I get the estimate?", "It depends on whether a visit is needed. We will tell you when to expect it."],
      ["Is there an obligation?", "No."],
      ["Can I get options?", "Yes, we can price alternatives."],
      ["Do you estimate insurance claims?", "We provide scopes and photos your adjuster can use."],
    ],
  },
};

for (const [path, x] of Object.entries(AUD_EXTRA)) {
  const page = audiencePages[path];
  if (!page) continue;
  page.blocks = page.blocks.filter((b) => b.h2 !== paperwork.h2);
  page.blocks.push(...x.blocks);
  page.faqs.push(...x.faqs.map(([question, answer]) => ({ question, answer })));
  if (x.check) page.checkBeforePublishing.push(...x.check);
}
