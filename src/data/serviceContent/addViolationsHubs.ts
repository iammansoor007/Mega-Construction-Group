import type { CopyBlock } from "../pageCopy";

const P = (h2: string, ...paragraphs: string[]): CopyBlock => ({ h2, paragraphs });
const L = (h2: string, items: [string, string][]): CopyBlock => ({ h2, list: items.map(([label, text]) => ({ label, text })) });
const St = (h2: string, items: [string, string][]): CopyBlock => ({ h2, steps: items.map(([label, text]) => ({ label, text })) });
const F = (question: string, answer: string) => ({ question, answer });

// Extra sections appended to existing pages, keyed by page path.
export const addViolationsHubs: Record<string, { blocks: CopyBlock[]; faqs: { question: string; answer: string }[] }> = {
  "/services/violations": {
    blocks: [
      P("Start with the paper, not the wall",
        "Owners often call us about the crack they can see. The agency cares about the item number printed on its notice. Before we price anything we match each open record to the condition in the field, because a single brownstone can carry a 1998 elevator item, a cracked sidewalk flag and a boiler note at the same time, and only some of those are ours to fix.",
        "We pull the building's records on the DOB, HPD and OATH lookup portals, write the list out by agency, and mark which lines need a trade, which need an engineer or architect, and which are purely clerical. That sheet goes to you before a ladder goes up."),
      L("Three questions we answer for every open item", [
        ["Who issued it?", "DOB, HPD, the Department of Transportation and the Fire Department each keep separate records and separate ways of closing them."],
        ["What proof does that agency accept?", "Some want a certificate of correction, some a re-inspection, some a sign-off from a licensed professional. Photos alone rarely do it."],
        ["Is there a date on it?", "Cure periods and hearing dates are printed on the notice. Missing one can turn a cheap fix into a penalty plus the same fix."],
      ]),
      P("Why a repaired item can still show open",
        "Fixing the condition and clearing the record are two different jobs. We have seen owners rebuild a stoop, hand in nothing, and find the old violation on a title report three years later when they try to refinance. The repair counts only after the agency has the paperwork it asked for and updates its system.",
        "So our closeout package is part of the job: dated photos of the before and after, the scope we performed, invoices, and whatever form the specific agency uses. Where a licensed engineer or registered architect has to sign, we coordinate with yours or recommend one; we do not sign those forms ourselves."),
      St("A realistic sequence for an older building", [
        ["Week one", "Records pulled, site walk, list sorted by agency and urgency."],
        ["Pricing", "One written price per trade item, with anything that needs a design professional shown separately."],
        ["Hazards first", "Loose masonry, open guards and unsafe stairs get handled before cosmetic items."],
        ["Filing", "Corrections submitted the way each agency requires, with copies to you."],
        ["Follow-up", "We check the portals until the status changes, and tell you if an inspector wants another look."],
      ]),
      P("Buyers, lenders and the clean search",
        "Contracts of sale in the city often mention open violations, and a lender's attorney may ask about them late in the process. If you are on either side of a deal, a short records review before signing is cheaper than a holdback at closing. We can walk the building and give a rough repair scope so the parties argue over numbers instead of guesses."),
    ],
    faqs: [
      F("Can one visit cover violations from several agencies?", "Usually yes. We look at every condition on the list in one walk and then explain which items each agency will want proof for."),
      F("Will you tell me if an item is not worth fixing yet?", "We will tell you which ones carry dates or hazards and which ones are older records that can wait. The decision on timing stays with you."),
      F("Do you remove violations by contacting the agency?", "No. Records clear when the agency accepts proof of correction. Our job is the repair and the documentation that supports it."),
    ],
  },

  "/services/violations/ecb-oath-violations": {
    blocks: [
      P("Reading the summons line by line",
        "An OATH summons for a building usually shows the respondent, the address, the section of law cited, a short description of the condition, a hearing date, and in many cases a compliance or cure date. The description is often a single sentence such as failure to maintain exterior wall, and the cited section tells you more than the wording does.",
        "We ask owners to photograph the whole summons, front and back, as soon as it arrives. A summons left on a lobby table for two weeks eats into whatever cure period it carries."),
      P("The DOB side and the OATH side",
        "The Department of Buildings writes the violation. OATH, a separate city tribunal, hears the case and decides any penalty. Owners mix the two up constantly. Winning or settling at OATH does not, on its own, tell DOB the condition has been fixed, and paying a penalty does not close the summons either. Correction is a separate step, certified to DOB through DOB NOW: Safety with the proof it asks for.",
        "That is the part we handle: make the repair, collect the evidence, and give you or your expediter a clean package to file."),
      L("What usually goes in a certification package", [
        ["Description of work", "Written in plain terms that match the condition cited, not a generic invoice line."],
        ["Photographs", "Taken from the same spot before and after, with the address or a landmark in frame where possible."],
        ["Invoices or contracts", "Showing the work was paid for and performed at that address."],
        ["Permit sign-off", "Where the repair itself needed a permit, the permit has to be closed, not just issued."],
        ["Professional statement", "Some items need a licensed engineer or architect to confirm the correction."],
      ]),
      P("When the cure date is close",
        "If the cure date is days away and the work needs a permit or materials with a lead time, we say so up front. Sometimes the honest answer is that the deadline cannot be met and you need to discuss options with an attorney or expediter before the hearing. We would rather tell you that on the first call than miss the date with a half-finished repair."),
      P("Old summonses on a building you just bought",
        "Summonses attach to the property records, so a buyer can inherit open items. Penalties may be a matter for the prior owner under your contract, but the physical condition is now yours. We start by checking whether the condition still exists at all; occasionally a later renovation already fixed it, and the gap is just paperwork."),
    ],
    faqs: [
      F("Do I need to be at the OATH hearing?", "The respondent or an authorized representative normally appears or responds as the summons directs. We are a contractor, not your representative, but we can provide repair records for whoever attends."),
      F("Can a defaulted summons still be corrected?", "Correction of the condition is still possible after a default, though the penalty side may need a lawyer or expediter. We focus on the repair and the proof."),
      F("Is a photo from my phone enough proof?", "Sometimes it helps, but DOB generally wants more than a photo. Expect a description of the work and supporting documents at minimum."),
    ],
  },

  "/services/violations/hpd-violations": {
    blocks: [
      P("How HPD notices reach you",
        "HPD inspections usually follow a tenant complaint to 311, so the first sign is often a notice in the mail listing conditions by apartment. Each item carries a class: A for non-hazardous, B for hazardous, C for immediately hazardous. The class drives the deadline, and the deadlines for C items are short.",
        "We read the list by apartment and by trade. A typical walk-up notice might include a broken window lock in 2R, peeling paint in 3F, a missing smoke detector in 4R and a ceiling leak in the hall. That is four trades in one afternoon if it is planned well."),
      L("Conditions we fix most often on HPD lists", [
        ["Plaster and paint", "Cracked or bulging ceilings, peeling paint, and the patching after a leak has been stopped."],
        ["Leaks", "Finding the source above, whether a roof, a riser or a neighbor's tub, before closing the ceiling."],
        ["Doors and windows", "Self-closing apartment doors, broken sash, missing locks, and window guards where required."],
        ["Mold", "Removing the damaged material and fixing the moisture source; larger areas may need a licensed mold assessor and remediator."],
        ["Pests and holes", "Sealing gaps around pipes and baseboards so the exterminator's work lasts."],
      ]),
      P("Getting into the apartments",
        "Access causes more missed deadlines than any repair. We give you a schedule by unit and the notice language you need so tenants know when we are coming and why. If a tenant refuses access, keep a record of your attempts; HPD has procedures for that situation and your records matter.",
        "Our crews carry drop cloths and move furniture back. Tenants are more likely to open the door the second time if the first visit went well."),
      P("Certifying the work",
        "After repairs, the owner certifies correction to HPD within the period on the notice. False certification is a serious matter, so we only give you a completion record for work we actually performed, item by item. If something on the list was outside our scope, such as a boiler or an elevator, the record says so plainly."),
      P("Lead paint in older apartments",
        "In pre-1960 buildings, and some built through 1978, peeling paint in a unit with a young child is handled under the city's lead rules. Disturbing that paint requires lead-safe work practices by certified workers and, depending on the size of the job, dust clearance testing. We will tell you at the walk-through whether an item looks like it falls under those rules so it is not priced like a simple paint touch-up."),
    ],
    faqs: [
      F("How do I find all open HPD items for my building?", "HPD Online lists violations by address. We review that list with you before we price, since it often holds old items the current notice does not mention."),
      F("Can repairs be done while tenants are home?", "Yes, nearly always. We schedule by unit and keep work areas closed off and cleaned each day."),
      F("What if the leak comes from a neighboring building?", "We document the source and fix what is on your side. The neighbor's side needs their cooperation, and we can describe what we found for your letters."),
    ],
  },

  "/services/violations/parapet-inspection": {
    blocks: [
      P("The yearly look from the roof",
        "Since January 1, 2024, owners of buildings with parapets facing a public right-of-way have had to have the parapet observed every year by a qualified person and keep a written report. Detached one- and two-family homes are exempt. The report stays with the owner and must be shown to DOB on request. Owners should confirm the current rule text with DOB, since requirements can change.",
        "The rule is short, but the parapet it covers is often the oldest, most weathered masonry on the building."),
      L("What we photograph on a parapet walk", [
        ["Coping stones", "Open joints, rocking units, cracked stone and missing anchors."],
        ["Mortar joints", "Joints that have eroded deeper than a fingertip, especially on the roof side, which owners rarely see."],
        ["Lean and bulge", "A wall that tips toward the street is a priority. We sight along it and note how far it is out of line."],
        ["Flashing and counterflashing", "Gaps where water gets behind the brick and freezes."],
        ["Railings and attachments", "Old antenna mounts, sign brackets and pipe supports anchored into the parapet."],
      ]),
      P("The roof side tells you more",
        "The face toward the street gets attention from the sidewalk. The back of the parapet, behind a tar coating or a cap of roof cement, is often where the damage starts. Roofers in past decades sometimes ran the membrane up and over the wall, which traps moisture. When we open that coating we often find soft brick and mortar that rakes out by hand."),
      St("When the observer finds a problem", [
        ["Unsafe", "An unsafe condition is reported to DOB, and public protection such as a shed or barricade goes up promptly. Repairs follow."],
        ["Needs work, not urgent", "We price repointing, coping reset or partial rebuild, and schedule it outside freezing weather where possible."],
        ["Next year", "The repaired section is noted so next year's observation can confirm it held."],
      ]),
      P("Parapets on buildings that also file FISP",
        "Taller buildings covered by the facade inspection program have their parapets examined as part of that cycle too. The annual observation does not replace FISP, and FISP does not cancel the annual observation in the years between. Keeping one folder with both sets of reports makes life easier for whoever manages the building next."),
    ],
    faqs: [
      F("Does a low wall around a rooftop deck count as a parapet?", "Possibly. If it is a wall above the roof line that fronts a street or sidewalk, assume it is covered and ask the person doing the observation."),
      F("Can repairs be done in winter?", "Small stabilization can. Repointing and rebuilding go better when mortar can cure above freezing, so larger work is usually planned for spring through fall."),
      F("Should I remove old coatings on the back of the parapet?", "Often yes, but only as part of a repair plan. Stripping the coating without repointing can leave the wall more exposed than before."),
    ],
  },

  "/services/violations/sidewalk-sheds": {
    blocks: [
      P("What a shed actually costs an owner",
        "The rental invoice is only part of it. A shed darkens storefronts, gives retail tenants a reason to complain, attracts graffiti and needs its lights kept on. The longest-standing sheds in the city are rarely there because the work is hard. They stay because nobody scheduled the repair behind them.",
        "Under Local Law 48 of 2025, shed permits run for 90 days at a time rather than a year, which pushes owners to show progress. Confirm current renewal terms with DOB or your expediter before you plan around them."),
      L("Ways to shorten the time a shed stands", [
        ["Price the repair with the shed", "Get the facade scope and the shed on one schedule from day one, not two separate decisions."],
        ["Order long-lead items early", "Replacement stone, custom cornice parts and matching brick can take weeks. Order before the shed goes up when possible."],
        ["Work in sections", "On a long frontage, finish one bay and let the shed be shortened there if the engineer and permit allow."],
        ["Keep a weekly log", "Short notes and photos make it easy to show DOB and tenants that work is moving."],
      ]),
      P("Shed, netting or a hanging scaffold",
        "A shed protects people walking below. Netting may contain loose material on some facades for a short period, if the engineer of record agrees. A suspended or pipe scaffold gives masons access to the wall. Many jobs need a shed plus a scaffold, and some small repairs can be done from a lift with a short sidewalk closure. The right mix depends on height, street traffic and what the inspector reported."),
      P("Living with a shed on a commercial block",
        "Retail tenants worry about signage and foot traffic. Shed installers can often place tenant signs on the shed face where the permit allows, and leave clear openings at entrances. We coordinate with the installer so our deliveries and debris chutes do not block a shop door at its busiest hours."),
      St("Taking the shed down", [
        ["Repairs complete", "The engineer or architect who reported the condition confirms the hazard is corrected."],
        ["Filing", "Paperwork goes to DOB so the record matches the field."],
        ["Removal", "The installer strips the shed, usually over a weekend or overnight on busy streets."],
        ["Sidewalk check", "We look at anchor points and patch any sidewalk damage left behind."],
      ]),
    ],
    faqs: [
      F("Do you own the sheds?", "No. Licensed shed installers erect and permit them. We coordinate with them and do the repair work the shed is protecting."),
      F("Can my neighbor's shed extend in front of my building?", "It can happen when a neighbor's work requires it, usually under an agreement between owners. Ask for the permit and the agreement before it goes up."),
      F("Who maintains the shed lighting?", "The shed has to stay lit as required. Usually the installer maintains it under the rental contract, but check who is responsible in yours."),
    ],
  },

  "/services/violations/dob-permits": {
    blocks: [
      P("Types of work and how DOB treats them",
        "DOB does not treat every job the same. Some minor repairs need no permit at all. Many interior alterations need plans filed by a registered architect or licensed engineer. Structural changes, changes of use and new openings in bearing walls need more review. Facade repairs above certain heights usually involve a permit for the work and another for any shed or scaffold.",
        "We give you our best read on which category your project falls in, then the design professional confirms it. Guessing low on this is how owners end up with stop-work orders."),
      L("What we bring to the filing", [
        ["Scope description", "A clear written description of the work so the architect or engineer can prepare drawings that match it."],
        ["Field measurements", "Existing conditions, wall thicknesses and openings, measured rather than estimated."],
        ["Insurance certificates", "General liability and workers' compensation certificates in the form DOB and the owner require."],
        ["Contractor registration", "Our registration details where the permit type calls for a registered contractor."],
      ]),
      P("Permits in occupied buildings",
        "In a building with tenants, the permit is only part of the paperwork. Larger jobs may need a tenant protection plan describing how residents stay safe and housed during the work, and some leases and board rules set their own working hours. We plan noise, dust and egress around those rules before demolition starts."),
      P("Closing the permit at the end",
        "A job is not finished when the crew leaves. Inspections have to be scheduled, final sign-offs filed, and in some cases a new or amended certificate of occupancy issued. Open permits from earlier owners show up on searches just like violations. If we find old open permits during your project, we tell you and help assemble what is needed to close them."),
      St("Rough order for a typical interior alteration", [
        ["Survey", "Measure the space and photograph existing conditions."],
        ["Drawings", "Your architect or engineer prepares and files plans."],
        ["Approval", "Objections, if any, are answered and the plans approved."],
        ["Permit issued", "Work starts only after the permit is pulled and posted."],
        ["Inspections", "Plumbing, electrical and other inspections as the work proceeds."],
        ["Sign-off", "Final inspection and permit closed."],
      ]),
    ],
    faqs: [
      F("Do you have an architect you work with?", "We work with whoever you hire and can suggest professionals we have worked with before. The design professional files and signs the plans."),
      F("Can I start demolition before the permit is issued?", "Not for work that needs the permit. Starting early is one of the most common reasons for a stop-work order."),
      F("Does replacing a kitchen in place need a permit?", "Simple like-for-like cabinet and finish replacement often does not, but moving gas or plumbing lines generally does. Have a design professional confirm for your case."),
    ],
  },

  "/services/violations/local-law-11": {
    blocks: [
      P("Looking past this cycle",
        "Most owners think about FISP once every five years, when the QEWI calls. A better approach treats the facade as a running maintenance item. Repairs done between cycles, while conditions are small, keep the next report from listing a long run of SWARMP items.",
        "A 2025 amendment (Local Law 49) gives DOB room to change the cycle length, somewhere between 6 and 12 years, through rulemaking that can begin October 1, 2026. Until DOB publishes that rule and your cycle is confirmed, plan around the schedule your QEWI gives you."),
      L("Facade elements that show up again and again", [
        ["Steel lintels", "Rusting steel above windows expands and cracks the brick around it. Replacement means opening the masonry."],
        ["Terra cotta", "Glazed units crack and spall; replacement pieces can take a long time to fabricate."],
        ["Balconies and railings", "Corroded railing posts and cracked slab edges get close attention."],
        ["Window caulk and sills", "Failing seals let water into the wall behind the facade."],
        ["Fire escapes", "Rust at connections and loose anchors into the wall."],
      ]),
      P("Pricing work from a QEWI report",
        "We price from the report and its photos, then walk the building, ideally from a lift or the scaffold, because what the report calls cracked brick at a lintel can mean one window or the whole stack. Our price lists each item by location, with unit prices for the quantities that can only be counted once the wall is open. That keeps the board or owner from paying for guesses."),
      St("Order of work on a typical FISP repair job", [
        ["Public protection", "Shed and scaffold per permit."],
        ["Probes", "Opening a few spots to confirm hidden conditions."],
        ["Structural items", "Lintels, anchors and unsafe masonry first."],
        ["Repointing and patching", "Once the structure is sound."],
        ["Sealants and coatings", "Last, so they are not damaged by other trades."],
        ["Review", "The QEWI reviews the work and files what is required."],
      ]),
      P("Records the next QEWI will want",
        "Keep invoices, before and after photos and drawings for each repair in a single folder by elevation. A QEWI arriving in five years can then see what changed and why. It also helps when the building is sold, refinanced or handed to a new managing agent."),
    ],
    faqs: [
      F("Can we split repairs over two seasons?", "Often, for SWARMP items. Unsafe conditions need prompt repair and public protection. Your QEWI decides how items are classified."),
      F("Do you do the work from a rope or a scaffold?", "It depends on the building and the repairs. Larger masonry work usually goes faster from a scaffold; small items can sometimes be done from a rope or lift."),
      F("Will repairs change how the building looks?", "We try to match brick, mortar color and stone as closely as possible. On landmarked buildings, the Landmarks Preservation Commission may need to approve materials."),
    ],
  },

  "/property-managers": {
    blocks: [
      P("What makes a vendor easy to manage",
        "From the manager's desk, a good contractor is one who answers the same day, sends a price in a format you can forward to the owner, and closes the ticket with photos. We set up each building in our system with the super's number, access rules and where to park, so the second call is faster than the first."),
      L("Information we ask for when you add a building", [
        ["Owner entity", "The legal name for invoices and insurance certificates."],
        ["Access", "Keys, lockbox codes, roof access and hours tenants accept work."],
        ["Contacts", "Super, porter and who approves extra work."],
        ["Open records", "Any open DOB or HPD items so we can flag them on site."],
        ["Insurance requirements", "Additional insured wording your owners require on certificates."],
      ]),
      P("Small tickets matter",
        "A portfolio relationship lives on small repairs: a leaking roof drain, a cracked stair tread, a stuck bulkhead door. We treat those as real jobs with a price and a closeout photo, not favors squeezed in between larger contracts. If a ticket turns into something bigger once we open it up, we stop and send you a revised price before going further."),
      St("How we report on an open job", [
        ["Day of visit", "Photos and a short note on what we found."],
        ["Price", "Written, with options if the repair can be done more than one way."],
        ["Approval", "We start only on written approval from the person you name."],
        ["Progress", "Short updates on longer jobs, more often if tenants are affected."],
        ["Closeout", "Final photos, invoice and any paperwork for agency filings."],
      ]),
      P("Annual planning with your owners",
        "Many managers present a capital plan to owners each year. We can walk your buildings in the fall and give a list of roof, facade and sidewalk items ranked by urgency, with rough cost ranges. It gives you something specific to show the owner and avoids a scramble the following summer."),
    ],
    faqs: [
      F("Can you send certificates naming our management company?", "Yes. Send us the wording your owners and your company require and our broker issues the certificate."),
      F("Do you accept work orders through our software?", "Tell us what system you use. If we cannot connect directly, we can work from emailed work orders with your ticket number on every invoice."),
      F("Can you price items for a capital plan without committing?", "Yes. Budget numbers for planning are free, and we mark them clearly as estimates, not fixed prices."),
    ],
  },

  "/co-op-condo-boards": {
    blocks: [
      P("Explaining a project to shareholders and unit owners",
        "Board members often have to explain a large project to neighbors who see only the scaffold and the assessment. We can prepare a one-page summary in plain language: what the work is, why it cannot wait, what residents will notice, and roughly how long it will run. Boards tell us it cuts down the number of emails they get."),
      L("Questions board members usually ask us", [
        ["Why this price and not the lower bid?", "We walk through our scope line by line so the board can compare like with like."],
        ["What if more damage is found?", "Unit prices for the likely extra items are in the contract, so surprises are priced before they happen."],
        ["Who is in the building each day?", "Crew size, hours and the foreman's name are listed before work starts."],
        ["How will the lobby be protected?", "Floor protection, elevator pads and a cleaning schedule."],
      ]),
      P("Alteration agreements for unit renovations",
        "When a shareholder or unit owner hires us for an apartment renovation, the building's alteration agreement sets the rules: insurance, working hours, deposits, and review by the building's engineer or architect. We read the agreement before pricing, because rules like no work on Fridays or a ban on wet work in summer change both cost and schedule."),
      St("From reserve study to contract", [
        ["Condition walk", "Roof, facade, courtyards and common areas."],
        ["Priorities", "Items ranked by safety, compliance dates and cost of waiting."],
        ["Bid documents", "Usually written by the board's engineer; we price from them."],
        ["Board vote", "We attend if useful to answer questions."],
        ["Contract and schedule", "Signed with the managing agent's input."],
      ]),
      P("Working around residents who are home all day",
        "More residents work from home than a few years ago. Noisy work like core drilling and chipping is planned in blocks, with notice posted in the elevator and lobby a few days ahead. If a resident has a medical reason to avoid dust or noise on a given day, the managing agent can tell us and we adjust where the schedule allows."),
    ],
    faqs: [
      F("Can you help the board compare bids we got from others?", "We can explain our own scope and point out where scopes differ. The board's engineer is the right person to give a neutral comparison."),
      F("Do you need a deposit from the corporation?", "Payment terms are in each contract. Larger jobs are usually billed by progress against the schedule of values."),
      F("Will you meet the building's insurance requirements for unit work?", "Send us the alteration agreement and we will confirm whether our coverage meets it before we price."),
    ],
  },

  "/landlords": {
    blocks: [
      P("Keeping repairs ahead of complaints",
        "Most HPD complaints start with something small that a tenant asked about twice. A dripping ceiling or a door that will not latch becomes a violation once a tenant calls 311. A short walk through the common areas every few months, plus a reliable way for tenants to report problems, prevents most of that. We can do those walks and give you a list priced by item."),
      L("Annual items worth scheduling", [
        ["Roof and drains", "Clear drains and check flashing before fall leaves and winter storms."],
        ["Smoke and carbon monoxide detectors", "Check every unit; replace as required by law."],
        ["Window guards", "Check and install where tenants with young children require them."],
        ["Self-closing doors", "Apartment entry doors and stair doors must close and latch on their own."],
        ["Sidewalk and stoop", "Trip hazards in front of the building are the owner's responsibility."],
      ]),
      P("Pricing for small buildings",
        "Owners of three- to twenty-unit buildings often get passed over by large contractors. We price small jobs, and we bundle them: one visit for a stair tread, a window lock and a ceiling patch costs less than three separate trips. Ask for a bundled price when you have a list."),
      St("After a tenant moves out", [
        ["Walk-through", "Photos of every room on the day of move-out."],
        ["List and price", "Paint, flooring, fixtures and anything needed by code."],
        ["Lead check", "Older buildings: required lead-safe turnover work where applicable."],
        ["Work", "Usually finished in a defined number of days agreed in the price."],
        ["Final photos", "So you have records for the next tenant."],
      ]),
      P("Records that protect you",
        "Keep dated photos and invoices for every repair in each apartment. If a tenant disputes a repair, or HPD asks when a condition was fixed, a folder by unit answers the question in minutes. We send our closeout photos in a format you can file by apartment number."),
    ],
    faqs: [
      F("Can you handle a single apartment repair?", "Yes. We take small jobs, and they are often how a longer working relationship starts."),
      F("Do you work in rent-stabilized buildings?", "Yes. If you are planning improvements that may affect rents, talk to your attorney about the rules; we provide the invoices and records."),
      F("Can you meet a tenant at the apartment if I am not available?", "Yes, with your written permission and the tenant's agreement on the time."),
    ],
  },

  "/free-estimate": {
    blocks: [
      P("What makes an estimate accurate",
        "Most cost differences between contractors come from scope, not markup. One bid includes the shed and debris removal; another leaves them out. Ours lists what is included and what is not, so you can tell whether a lower number is cheaper or just smaller. If a line depends on conditions we cannot see yet, we price it as a unit price or mark it as an allowance."),
      L("Details that change the price", [
        ["Access", "Ground level, ladder, lift, scaffold or rope. Height usually costs more than material."],
        ["Building rules", "Working hours, elevator reservations and insurance requirements set by the building."],
        ["Permits", "Whether the job needs a DOB filing, a shed permit or a sidewalk permit."],
        ["Season", "Masonry and roofing in freezing weather may need protection or must wait."],
        ["Hidden conditions", "What lies under a floor or behind a wall until it is opened."],
      ]),
      P("Questions to ask any contractor",
        "Ask for the company's license or registration number and check it on the city's website. Ask for current insurance certificates. Ask who will be on the job day to day and whether any of the work is subcontracted. A contractor who is reluctant to answer any of those is telling you something."),
      St("How we visit", [
        ["Booking", "We agree a time that works for you, your super or your tenant."],
        ["On site", "Measurements, photos and questions about the history of the problem."],
        ["Writing it up", "The estimate is written, not quoted verbally on the spot."],
        ["Follow-up", "We call to go over it and answer questions."],
      ]),
      P("When we decline to quote",
        "Sometimes the right first step is an engineer, an architect or a licensed specialist such as a plumber or asbestos abatement firm. When that is the case we say so, and if useful we suggest who to call. Pricing a job before it is properly understood helps nobody."),
    ],
    faqs: [
      F("How long is an estimate valid?", "Each written estimate shows how long its prices hold. Material prices change, so check the date before signing."),
      F("Can I get the estimate split by item?", "Yes. Itemized pricing is the default, which also lets you choose to do some items now and others later."),
      F("Do you charge to come back for a second look?", "Ask when you book. Free estimates cover the visit needed to price the job properly."),
    ],
  },
};

// Second round of sections, merged into the map above.
const MORE: Record<string, { blocks: CopyBlock[]; faqs: { question: string; answer: string }[] }> = {
  "/services/violations": {
    blocks: [
      P("Items we hand off",
        "Elevators, boilers, gas piping, sprinklers and fire alarms belong to licensed specialists with their own inspection regimes. When those turn up on a records pull, we list them with the agency and the kind of firm you will need. Mixing them into a masonry or carpentry contract only slows the whole package down.",
        "Plumbing violations tied to gas work are a good example. A licensed master plumber has to do the work and file it, and the utility may be involved before service comes back. We can open and close walls around that work, but the sign-off is theirs."),
      L("Habits that keep the list short", [
        ["Open the mail weekly", "Agency notices go to the registered owner address. Make sure HPD registration and DOB records show an address someone actually reads."],
        ["Check the portals twice a year", "New items can appear from inspections you never heard about."],
        ["Fix trip hazards fast", "Sidewalk flags, stoop treads and loose railings draw complaints and claims."],
        ["Keep a repair folder per building", "Proof is easier to assemble when the photos already exist."],
      ]),
    ],
    faqs: [
      F("Can you check whether a violation I fixed years ago is still open?", "Yes. Send the address and we will look it up and tell you what record, if any, still needs filing."),
    ],
  },
  "/services/violations/ecb-oath-violations": {
    blocks: [
      P("Building conditions that commonly draw a summons",
        "In our experience the repeat offenders are exterior: cracked or loose facade masonry, defective sidewalk-level cellar doors, failed parapets, rusted fire escapes and work done without a permit. Inside, illegal conversions and blocked egress come up. Each of those needs a different kind of proof, so we do not use one template for every summons.",
        "Work-without-permit items are the slowest. The work usually has to be legalized with a filing by a design professional, inspected, and signed off, or removed. We will tell you early which route looks more practical."),
      St("What to do in the first week after a summons", [
        ["Copy it", "Scan or photograph both sides and send it to whoever handles your hearings."],
        ["Look it up", "Check the OATH and DOB records to see the hearing date and any cure date."],
        ["Get a scope", "Have a contractor or engineer look at the condition so you know what fixing it involves."],
        ["Decide who appears", "Owner, attorney or expediter, so the hearing is not missed."],
      ]),
    ],
    faqs: [
      F("Will DOB send an inspector after I certify?", "DOB may audit certifications. Keep the proof you filed in case they ask."),
    ],
  },
  "/services/violations/hpd-violations": {
    blocks: [
      P("Building-wide items versus apartment items",
        "Some HPD items sit in public areas: a missing stair light, a broken lobby door lock, peeling paint in the hallway. These are easy to schedule because no tenant access is needed. We usually handle them on the first day so part of the list moves quickly while we arrange apartment visits.",
        "Heat and hot water complaints are a different matter. Those go to your boiler or plumbing contractor right away; HPD treats them seriously and the heating season rules are strict."),
      L("What we write on each completion record", [
        ["Violation number", "Copied exactly from the HPD list."],
        ["Apartment and room", "So nobody has to guess which ceiling was patched."],
        ["Date finished", "The actual completion date, not the invoice date."],
        ["Photo reference", "File names of the before and after images."],
      ]),
    ],
    faqs: [
      F("Can you work on weekends to meet a C-class deadline?", "Often yes, subject to building rules and tenant agreement. Tell us the deadline on the first call."),
    ],
  },
  "/services/violations/parapet-inspection": {
    blocks: [
      P("Who can do the observation",
        "The rule calls for a qualified person to observe the parapet. DOB's rule and guidance spell out who counts; owners should read them or ask DOB rather than take any contractor's word for it. Our crews do the repairs that the report calls for, and we can work alongside whoever writes the report.",
        "Some owners have their QEWI handle the annual observation for continuity. Others use someone familiar with the building's roof. Either way, the report should be dated, signed and kept where the next manager can find it."),
      L("Repairs we perform on parapets", [
        ["Repointing", "Raking out failed mortar and refilling with a mortar matched to the old brick."],
        ["Coping reset", "Lifting coping stones, setting them on new mortar and flashing, and anchoring where needed."],
        ["Partial rebuild", "Taking down a leaning or loose section to sound masonry and rebuilding it."],
        ["Flashing", "New through-wall and counterflashing tied into the roof membrane."],
      ]),
    ],
    faqs: [
      F("Does a parapet need a permit to rebuild?", "Some parapet work needs a DOB permit, especially rebuilding. Your engineer or architect will tell you which applies."),
    ],
  },
  "/services/violations/sidewalk-sheds": {
    blocks: [
      P("Questions to settle before the shed goes up",
        "Who holds the permit, who pays for lighting, how long the rental runs and what happens if the job runs over are all contract points. Read the installer's agreement before signing. Monthly rental terms after an initial period are common, and overruns are where owners lose money.",
        "Ask also how the installer handles damage: a truck clipping a post, graffiti, or a broken light. Clear answers now avoid arguments later."),
      L("Things neighbors and tenants ask about", [
        ["Noise", "Erecting a shed is noisy for a day or two; we tell tenants in advance."],
        ["Security", "Some owners add lights or cameras under the shed."],
        ["Garbage pickup", "Sanitation pickup points sometimes move during the work."],
        ["Accessibility", "The walkway under the shed must remain passable, including for wheelchairs."],
      ]),
    ],
    faqs: [
      F("Can repair work happen in winter with the shed up?", "Some can. Mortar work in freezing weather needs protection or has to wait, which is one reason to start facade jobs early in the year."),
    ],
  },
  "/services/violations/dob-permits": {
    blocks: [
      P("Common misunderstandings about permits",
        "A permit is not a guarantee that the work is done right; inspections and sign-off are. A plan approval is not a permit; work can start only once the permit is issued. And a permit pulled by one contractor generally does not carry over to the next if you change firms halfway, which can mean new filings.",
        "We also hear owners say the last contractor told them no permit was needed. Sometimes that was true. Sometimes it was not, and the new owner pays for it later. When in doubt, ask a design professional before the work starts."),
    ],
    faqs: [
      F("Will a permit raise my property taxes?", "Permits do not set taxes, but improvements can affect assessed value. Ask a tax professional for your case."),
    ],
  },
  "/services/violations/local-law-11": {
    blocks: [
      P("Small buildings in the program",
        "Owners of seven- and eight-story walk-ups are sometimes surprised they are covered at all. The program applies to buildings taller than six stories, regardless of how many units they hold. These buildings often have simpler facades, which helps cost, but they also tend to have older lintels and fire escapes that need attention."),
      L("What to expect once scaffolding goes up", [
        ["Weeks one to two", "Shed and scaffold erection, permits posted."],
        ["Opening work", "Noisy demolition at lintels and damaged masonry."],
        ["Quieter phase", "Rebuilding, repointing and sealant work."],
        ["Final weeks", "Cleaning, QEWI review and dismantling."],
      ]),
    ],
    faqs: [
      F("Do residents need to clear their window sills?", "Where we work at windows, yes. We give notice by line or floor before that work starts."),
    ],
  },
  "/property-managers": {
    blocks: [
      P("Emergencies in managed buildings",
        "When a ceiling comes down at two in the morning, the super calls the manager and the manager calls someone. We give your office a direct emergency number and a list of what we need on that call: address, apartment, what failed and whether anyone is hurt. We stabilize first and price the permanent repair after."),
    ],
    faqs: [
      F("Can one invoice cover several buildings?", "We invoice by building and owner entity so the books stay clean, but we can send a monthly summary across your portfolio."),
    ],
  },
  "/co-op-condo-boards": {
    blocks: [
      P("Terms boards should look at in a contract",
        "Retainage, change-order approval, insurance, schedule and how disputes are handled are the clauses that matter most. Let your attorney and engineer review them. We are comfortable with standard AIA forms and with forms the building's counsel prepares."),
    ],
    faqs: [
      F("Will you give the board progress reports?", "Yes. Most boards get a short written report before each board meeting, with photos."),
    ],
  },
  "/landlords": {
    blocks: [
      P("Emergency repairs at rental buildings",
        "Some conditions cannot wait for a written price: a leak through a light fixture, a collapsed ceiling or a broken entrance door. We stop the immediate problem, take photos, and send a price for the permanent repair the next day. You keep records for the tenant file and, if needed, the insurer."),
      L("What tenants tend to report first", [
        ["Water", "Stains, drips and wet floors."],
        ["Doors and locks", "Front door, mailbox and apartment locks."],
        ["Heat", "Cold radiators, which go straight to your heating contractor."],
        ["Pests", "Gaps around pipes that let mice in."],
      ]),
    ],
    faqs: [
      F("Will you deal with my tenants directly?", "If you want us to, yes. Many landlords prefer we schedule access through them; either works."),
    ],
  },
  "/free-estimate": {
    blocks: [
      P("Estimates for jobs tied to a deadline",
        "If the work is tied to a violation, a sale or a lease start date, tell us the date first. We schedule visits for deadline jobs ahead of open-ended ones, and the written estimate will say plainly whether the date looks realistic for the scope. If it does not, we say so before you sign anything."),
      L("What to have ready on the call", [
        ["Address and access", "Who will let us in and when."],
        ["What you want done", "Even a rough list helps."],
        ["Any paperwork", "Violations, engineer reports or board rules."],
        ["Budget or timing limits", "So the estimate can show options that fit."],
      ]),
    ],
    faqs: [
      F("Can my super meet you instead of me?", "Yes. We send the written estimate to you afterward."),
    ],
  },
};
for (const [p, x] of Object.entries(MORE)) {
  const t = addViolationsHubs[p];
  if (t) { t.blocks.push(...x.blocks); t.faqs.push(...x.faqs); }
}

// Third round.
const THIRD: Record<string, CopyBlock[]> = {
  "/services/violations/ecb-oath-violations": [
    P("Penalties, defaults and why owners lose track",
      "A summons that nobody answers can go to default, and the penalty set at default is often higher than what a timely appearance would have produced. We cannot advise on hearing strategy, but we see the aftermath: an owner with a stack of decided summonses, each still showing the condition uncorrected. Sorting those means separating what is legal from what is physical. We handle the physical side, building by building and item by item, and leave the legal side to the people qualified for it."),
  ],
  "/services/violations/hpd-violations": [
    P("Old items that outlive the tenant who complained",
      "It is common to find HPD violations from ten or fifteen years ago still open on a building, often for conditions that were repaired long ago and never certified. HPD has a process for dismissing or re-inspecting older items, and an owner or managing agent can request it. We walk the apartments listed, note which conditions are gone and which remain, and give you a short report to support the request. Where the condition still exists, we price the repair along with the rest."),
  ],
  "/services/violations/parapet-inspection": [
    P("Budgeting for parapet work",
      "Parapet work is priced by length, height, access and how deep the damage goes. A coping reset on a short brownstone front is a small job; rebuilding a long corner parapet on a six-story building with a shed below is not. Rather than quote a range we cannot stand behind, we price from the observation report and our own look at the roof side, with unit prices for brick that turns out to be worse once opened."),
  ],
  "/services/violations/sidewalk-sheds": [
    P("Sheds required for work on a neighboring property",
      "Sometimes the shed protects pedestrians from work on the building next door, and its legs or deck sit in front of your property. That usually rests on an access agreement between the owners. Read it, keep photos of your sidewalk and storefront before installation, and note who repairs damage at removal."),
  ],
  "/services/violations/dob-permits": [
    P("Permits for exterior work",
      "Exterior jobs bring their own filings. Facade repairs often need a work permit and a separate permit for the shed or scaffold. Sidewalk replacement involves the Department of Transportation rather than DOB in most cases. Curb cuts and vault work have their own rules. When a job touches the street, tell us early so the right agencies are involved from the start."),
  ],
  "/services/violations/local-law-11": [
    P("Working with the QEWI during repairs",
      "The QEWI who wrote the report usually reviews the repairs before amending the filing. We invite them to see the wall while it is open, at lintels especially, because what they see at that stage is better evidence than any photo. Their notes during construction can change the scope, sometimes reducing it, so we price changes the same way we priced the base work: by item and location, agreed in writing before we proceed.",
      "On co-ops and condos the board's engineer and the QEWI are sometimes the same firm. On rental buildings the owner may hire them separately. Either way, one person on the owner's side should approve scope changes, and we ask for that name in writing before work begins."),
    P("Scaffold days are the expensive days",
      "Every week the shed and scaffold stand costs rent. The cheapest facade jobs we run are the ones where materials are ordered, crews are booked, and the QEWI's schedule is known before erection. Owners who wait to approve probes or lintel replacements while the scaffold is up pay for that wait. We send decisions to the owner in batches with photos so questions can be answered in one sitting."),
  ],
  "/property-managers": [
    P("Working with your supers",
      "Supers know the building better than anyone. We ask them where the shutoffs are, which tenants work nights, and what the last contractor left behind. In return we leave common areas clean, return keys the same day, and tell the super what we changed so they are not caught out by a tenant question. A super who trusts the crew makes every job on that building go faster."),
    L("What a manager can expect in writing from us", [
      ["Estimates", "Itemized, with what is excluded listed as clearly as what is included."],
      ["Change orders", "Signed before extra work starts, never billed after the fact."],
      ["Certificates", "Insurance certificates issued before the first day on site."],
      ["Closeout package", "Photos, invoice and any filing documents for violation or permit items."],
    ]),
    P("Coordinating with other vendors",
      "Most repairs touch another trade. A roof leak may need the plumber to reset a vent pipe; a ceiling repair waits for the exterminator to seal holes first. We share our schedule with your other vendors through your office so nobody shows up to a wall that is not ready for them."),
  ],
  "/co-op-condo-boards": [
    P("Common areas versus apartments",
      "Who pays for a repair inside an apartment depends on the proprietary lease or the condo declaration and bylaws. A leak from a common riser into a unit is often handled differently from a leak from a shareholder's own bathroom. We document where a problem starts so the managing agent and the board can apply their own documents. We do not decide responsibility; we describe what we find."),
    L("What goes into our board-meeting summary", [
      ["Status", "Percent complete by area, not a single number for the whole job."],
      ["Photos", "A handful showing actual progress and any problems found."],
      ["Decisions needed", "Items that need board approval, with costs."],
      ["Look-ahead", "What residents will notice in the next few weeks."],
    ]),
    P("After the job",
      "At closeout the board should receive warranties from manufacturers where they apply, as-built notes on what changed, and a list of maintenance items for the coming years. Boards turn over; a short closeout binder saves the next board from starting from scratch."),
  ],
  "/landlords": [
    P("Two- to four-family houses",
      "Owners who live in one unit and rent the others have a foot on each side. They hear about every leak and also pay for every repair. For these buildings we often combine work into one visit a season and keep the cost per trip down. We also flag anything an HPD inspector would note if a tenant complained, so you can fix it on your schedule rather than theirs."),
    P("Getting ready for an HPD inspection",
      "If you know an inspector is coming, walk the apartments and public areas with the complaint list in hand. Fix what you can beforehand and keep proof. An inspector who finds the condition already corrected may not write it up. We can do that pre-inspection walk with you and repair what can be done in the time available."),
    L("Records to keep for each apartment", [
      ["Lease and move-in photos", "Condition at the start."],
      ["Repairs", "Dated invoices and photos."],
      ["Notices", "Any access letters and responses."],
      ["Lead and window guard forms", "Annual notices where required."],
    ]),
  ],
  "/free-estimate": [
    P("Our estimate versus a contract",
      "The estimate tells you what we plan to do and what it should cost. The contract that follows adds dates, payment terms, insurance and how changes are handled. For small jobs the two can be one page; for larger ones they are separate. Read both, and ask us to explain any line you do not understand before you sign."),
    P("Jobs where an engineer comes first",
      "Cracks in bearing walls, sagging floors, settlement around a foundation and anything listed in a facade report as unsafe should be looked at by a licensed engineer before a contractor prices repairs. We can still visit and give you a sense of what the work might involve, but our written price will follow the engineer's recommendations, not get ahead of them."),
    L("Ways to use an itemized estimate", [
      ["Phase the work", "Do urgent items now and plan the rest."],
      ["Compare bids", "Check whether other bids include the same items."],
      ["Talk to the owner or board", "Show exactly what each dollar covers."],
      ["Insurance", "Separate damage covered by a claim from upgrades."],
    ]),
  ],
};
for (const [p, b] of Object.entries(THIRD)) addViolationsHubs[p]?.blocks.push(...b);

// Fourth round.
const FOURTH: Record<string, CopyBlock[]> = {
  "/services/violations/ecb-oath-violations": [
    P("Same building, different summonses",
      "One inspection can produce several summonses for one address: the facade, the sidewalk cellar door, a missing permit card. Each has its own number and is corrected separately. We keep a sheet listing every number with its condition, the work done and the date proof went in, so nothing gets certified twice or forgotten once."),
  ],
  "/services/violations/hpd-violations": [
    P("Where HPD and DOB overlap",
      "A cracked facade or a broken fire escape can draw a DOB summons and an HPD item at the same building. Fixing the condition once can satisfy both, but each agency needs its own proof filed its own way. We note both numbers on one repair record so you are not paying twice for the same work.",
      "Window guard and smoke detector items are another place owners trip. The hardware is cheap; the annual notices to tenants and the records of installation are what HPD looks for when a complaint comes in."),
  ],
  "/services/violations/parapet-inspection": [
    P("Railings added on top of old walls",
      "Roof decks have pushed many owners to bolt guardrails into old parapets. A rail anchored into soft mortar or a single wythe of brick can loosen the wall it sits on. When we see that, we suggest the owner's engineer look at how the rail is attached, and whether it should be carried by the roof structure instead."),
  ],
  "/services/violations/sidewalk-sheds": [
    P("Photos before the first post goes in",
      "Take dated pictures of the sidewalk, curb, storefront glass and awnings before installation. Shed removal can leave chipped concrete or bolt holes, and arguments over what was already there are settled fastest by a clear record."),
  ],
  "/services/violations/dob-permits": [
    P("Asbestos checks before demolition",
      "Before many permits are issued for work that disturbs walls, floors or ceilings, the city requires an asbestos investigation by a certified investigator. In older buildings, pipe insulation, floor tiles and some plasters can contain asbestos. If abatement is needed, a licensed firm does it before our crews start. Plan for that step; it can add weeks to the schedule."),
  ],
  "/services/violations/local-law-11": [
    P("When the report comes back clean",
      "A Safe filing is good news, but it is not a reason to ignore the wall for five years. Sealant joints, roof-level masonry and window perimeters keep aging between cycles. A light maintenance visit in the middle of the cycle keeps small items from growing into report items next time."),
  ],
  "/property-managers": [
    P("Turnover at managed rentals",
      "When a unit turns over, speed matters to the owner. We price turnover work from the move-out walk the same day where possible, and give a finish date in the estimate. Lead-safe work practices apply in older units with peeling paint, and we price them in rather than discover them halfway."),
  ],
  "/co-op-condo-boards": [
    P("Sequencing several projects",
      "Boards often have a roof, a facade cycle and a lobby renovation all on the list. Doing them in the wrong order costs money: new lobby finishes damaged by facade work, or a roof replaced just before the facade crew drags equipment across it. We can propose an order that protects finished work and spreads assessments, and the board's engineer can review it.",
      "When two projects share a scaffold or a shed, running them together can save rental time, if the budget allows. Ask for prices both ways."),
  ],
  "/landlords": [
    P("Winter checklist for small rental buildings",
      "Before the first freeze, check that hose bibs are shut off and drained, roof drains are clear, basement windows are closed and pipes in unheated areas are insulated. Frozen pipes are among the costliest calls a landlord gets in January, and almost all of them could have been avoided in November.",
      "Snow and ice on the sidewalk are the owner's responsibility under city rules. Line up who clears it before the first storm, and keep salt on site."),
  ],
  "/free-estimate": [
    P("What happens to the photos you send",
      "We use your photos to plan the visit: which ladder to bring, whether to book a lift, and whether the job needs a specialist. They stay with your estimate file and are not used for anything else. If the photos make it clear the work is outside what we do, we tell you within a day so you can call someone who does it.",
      "Short video clips also help, especially for leaks. A ten-second clip of water coming through a ceiling during rain tells us more than a still photo taken the next morning."),
  ],
};
for (const [p, b] of Object.entries(FOURTH)) addViolationsHubs[p]?.blocks.push(...b);

addViolationsHubs["/landlords"]?.faqs.push(F("Do you repair stoops and front steps on rental buildings?", "Yes. Loose treads, cracked brownstone and wobbly railings at the entrance are common tenant complaints, and we price them as their own line so you can schedule them separately."));
addViolationsHubs["/free-estimate"]?.faqs.push(F("Can you price a job for a building I have not bought yet?", "Yes, with the seller's permission to visit. We mark the estimate as pre-purchase, list what we could and could not see, and keep the numbers itemized so your attorney can use them."));
addViolationsHubs["/co-op-condo-boards"]?.faqs.push(F("Can you work around a sale or refinance the building is going through?", "Yes. Tell us the dates and we will keep the work and paperwork in step with what the lender or buyer's side needs."));
