import { BlogPost } from "../blogsData";
import { blogAuthor, a, CAL_DATE, CAL_DATE_FMT } from "./_shared";

const SIDEWALK = "/services/concrete-services/sidewalk-violation-removal";
const DOB = "/services/concrete-services/dob-violation-removal";

const base = {
  publishDate: CAL_DATE,
  editDate: CAL_DATE,
  formattedDate: CAL_DATE_FMT,
  formattedEditDate: CAL_DATE_FMT,
  author: blogAuthor,
  category: "Violations & Compliance",
  categorySlug: "concrete-services",
};

// Week 14
export const nycSidewalkViolationGuidePost: BlogPost = {
  ...base,
  slug: "nyc-sidewalk-violation-guide",
  title: "NYC Sidewalk Violation: Who Pays and What to Do",
  seoTitle: "NYC Sidewalk Violation: Who Pays and What to Do",
  metaDescription: "Got a DOT sidewalk violation? Who is responsible, how long you have, whether there is a fine, and how to get it dismissed.",
  readTime: "7 min read",
  primaryKeyword: "who is responsible for sidewalk repair in nyc",
  supportingKeywords: ["nyc sidewalk violation", "dot sidewalk violation", "sidewalk violation fine nyc", "how to dismiss sidewalk violation", "sidewalk repair permit nyc"],
  featuredImage: "/assets/stock/blog-nyc-sidewalk-violation-guide.jpg",
  imageAlt: "Replaced concrete sidewalk flags in front of an NYC home after a DOT violation",
  excerpt: "In New York City the property owner pays to repair the sidewalk next to their property. A DOT violation carries no fine, but after 75 days the City can do the work and bill you. Here is how to clear it.",
  keyTakeaways: [
    { label: "Owner Pays", text: "The owner of the property next to the sidewalk is responsible for keeping it in repair." },
    { label: "No Fine", text: "The notice itself carries no fine. The risk is the City's repair bill." },
    { label: "75-Day Clock", text: "If the repair is not made within 75 days, the City can make it and bill you." },
    { label: "Lien Risk", text: "A City repair bill left unpaid for 90 days becomes a lien on the property." },
    { label: "Tree Roots", text: "The City does not issue violations for City-tree root damage at one- to three-family homes." },
  ],
  ctaBox: {
    badge: "DOT Sidewalk Violations",
    title: "Have a Sidewalk Violation Notice?",
    description: "Send us a photo of the notice and inspection sheet. We tell you which flags are marked and price the repair in writing.",
    buttonText: "Get a Written Sidewalk Estimate",
    buttonHref: SIDEWALK,
  },
  tableOfContents: [
    { id: "who-is-responsible", title: "1. Who Is Responsible for Sidewalk Repair in NYC?" },
    { id: "what-violation-is", title: "2. What a Sidewalk Violation Is" },
    { id: "how-long", title: "3. How Long Do I Have to Fix It?" },
    { id: "is-there-a-fine", title: "4. Is There a Fine?" },
    { id: "when-city-pays", title: "5. Free Sidewalk Repair: When the City Pays" },
    { id: "city-vs-private", title: "6. City Repair or Private Contractor?" },
    { id: "how-to-dismiss", title: "7. How to Dismiss a Sidewalk Violation" },
    { id: "faqs", title: "8. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "who-is-responsible", title: "Who Is Responsible for Sidewalk Repair in NYC?", paragraphs: [
      "The owner of the property next to the sidewalk. That covers the full cost of keeping it in repair, even though the public walks on it. The main exception is damage from City street trees at small homes, covered below.",
    ] },
    { id: "what-violation-is", title: "What a Sidewalk Violation Is", paragraphs: [
      "A DOT inspector has found defects, such as broken, uneven or sunken flags, and has sent you a Notice of Violation with an inspection report showing what has to be fixed. It is an official instruction to repair, and it is filed with the County Clerk against the property, so it stays on the record until it is cleared.",
    ] },
    { id: "how-long", title: "How Long Do I Have to Fix a Sidewalk Violation?", paragraphs: [
      "The City can make the repair itself if you have not done so within 75 days of the notice. Do not wait for day 70: a contractor needs time to visit, price the job, get the permit and schedule the pour.",
    ] },
    { id: "is-there-a-fine", title: "Is There a Fine for a Sidewalk Violation?", paragraphs: [
      "No. The notice has no fine attached. The money risk is the City's repair bill, which you do not get to negotiate. If that bill is left unpaid for 90 days it becomes a lien on your property.",
    ], callout: { type: "warning", title: "Watch for rule changes", text: "A pending City Council bill (Int. 195 of 2026) would add penalties. It had not been enacted when this guide was checked. Confirm the current rule with NYC DOT or 311." } },
    { id: "when-city-pays", title: "Free Sidewalk Repair in NYC: When the City Pays", paragraphs: [
      "If roots from a City street tree caused the damage and you own a one- to three-family home, the City does not issue a violation for that damage, and NYC Parks runs a Trees & Sidewalks program that repairs root-damaged sidewalks, worst cases first. If your notice mixes root damage with other defects, ask DOT which flags are yours.",
      `More detail: ${a("/blog/tree-root-sidewalk-damage-nyc", "tree roots broke my sidewalk: who fixes it?")}`,
    ] },
    { id: "city-vs-private", title: "City Repair or Private Contractor?", paragraphs: [
      "DOT's expedited repair program, which let owners ask the City to do the work sooner, is paused. The practical choice is between waiting for the City and hiring your own licensed contractor.",
    ], table: { headers: ["", "City repair", "Your own contractor"], rows: [
      ["Price", "Set by the City, billed afterwards", "Written quote before work starts"],
      ["Timing", "When the City schedules it", "A date you agree"],
      ["Paperwork", "Handled by the City", "Contractor takes the permit and requests re-inspection"],
      ["Risk", "Unpaid bill becomes a lien", "You choose the contractor, so check the license"],
    ] } },
    { id: "how-to-dismiss", title: "How to Dismiss a Sidewalk Violation", paragraphs: [
      "1. Get a written estimate from a licensed contractor.",
      "2. The contractor takes out the DOT sidewalk permit ($70 per 300 linear feet).",
      "3. The marked flags are replaced to DOT specifications.",
      "4. A re-inspection is requested through 311.",
      "5. DOT confirms the repair and the violation is dismissed.",
      `Call 311 or DOT first if you think a City tree caused the damage or the notice is for the wrong property. Call a contractor when the flags are yours to fix: see our ${a(SIDEWALK, "sidewalk violation removal service")}.`,
    ] },
  ],
  faqs: [
    { question: "Who pays for sidewalk repair in NYC?", answer: "The owner of the adjacent property. The main exception is City street-tree root damage at one- to three-family homes." },
    { question: "Is there a fine for a sidewalk violation in NYC?", answer: "No. The notice carries no fine. If the repair is not made, the City can do it and bill you, and an unpaid bill becomes a lien after 90 days." },
    { question: "How long do I have to fix a sidewalk violation?", answer: "The City can step in after 75 days from the notice." },
    { question: "How do I get a sidewalk violation dismissed?", answer: "Repair the marked flags under a DOT permit, request a re-inspection through 311, and DOT dismisses the violation once it confirms the repair." },
  ],
  relatedServices: [
    { title: "Sidewalk Violation Removal", href: SIDEWALK, badge: "Service" },
    { title: "Sidewalk Repair", href: "/services/concrete-services/sidewalk-repair", badge: "Service" },
    { title: "Sidewalk Replacement", href: "/services/concrete-services/sidewalk-replacement", badge: "Service" },
  ],
};

// Week 16
export const howToRemoveDobViolationPost: BlogPost = {
  ...base,
  slug: "how-to-remove-a-dob-violation",
  title: "How to Remove a DOB Violation in NYC, Step by Step",
  seoTitle: "How to Remove a DOB Violation in NYC, Step by Step",
  metaDescription: "How to remove a DOB violation in NYC: look it up, correct the condition, prove the correction and close the record. Steps and pitfalls.",
  readTime: "8 min read",
  primaryKeyword: "how to remove a dob violation",
  supportingKeywords: ["dob violation removal nyc", "oath summons", "ecb violation", "certificate of correction", "dob now safety"],
  featuredImage: "/assets/dobviolationremoval.jpg",
  imageAlt: "Contractor documenting a corrected building condition for a DOB violation in NYC",
  excerpt: "A DOB violation comes off your record when the condition is corrected and proof reaches the Department of Buildings. For an OATH summons, paying the penalty alone does not close it. Here are the six steps.",
  keyTakeaways: [
    { label: "Two Tracks", text: "A DOB violation and an OATH (formerly ECB) summons close in different ways." },
    { label: "Payment Is Not Closure", text: "Paying an OATH penalty does not close the violation; the correction must be certified." },
    { label: "DOB NOW: Safety", text: "Certificates of Correction are filed through DOB NOW: Safety. Older paper forms are no longer accepted." },
    { label: "Cure Dates", text: "Correct and certify by the cure date on your summons to avoid the hearing and penalty." },
    { label: "Missed Hearings", text: "Missing an OATH hearing can cost up to $25,000." },
  ],
  ctaBox: {
    badge: "DOB Violation Corrections",
    title: "Need the Condition Corrected?",
    description: "Send us the violation number. We tell you what the correction needs and price the repair work in writing.",
    buttonText: "Send Your Violation",
    buttonHref: DOB,
  },
  tableOfContents: [
    { id: "step-1", title: "1. Look Up the Record" },
    { id: "step-2", title: "2. Work Out Which Kind You Have" },
    { id: "step-3", title: "3. Correct the Condition" },
    { id: "step-4", title: "4. Prove the Correction" },
    { id: "step-5", title: "5. Deal With the Hearing and Penalty" },
    { id: "step-6", title: "6. Confirm It Shows Closed" },
    { id: "mistakes", title: "7. Four Mistakes That Keep Violations Open" },
    { id: "who-to-call", title: "8. Who to Call" },
    { id: "faqs", title: "9. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "step-1", title: "Step 1. Look Up the Record", paragraphs: [
      `Search your address in the Department of Buildings' online records and note the violation number, the date, the unit that issued it and whether it is open. Our ${a("/blog/nyc-violation-lookup", "violation lookup guide")} shows where to look.`,
    ] },
    { id: "step-2", title: "Step 2. Work Out Which Kind You Have", paragraphs: [
      "DOB violation: an order from a DOB unit to correct a condition. It is not sent to a hearing.",
      "OATH summons (formerly ECB): it has a hearing date, a penalty class (1, 2 or 3) and often a cure date.",
      "The two are closed in different ways, so this step decides everything after it.",
    ] },
    { id: "step-3", title: "Step 3. Correct the Condition", paragraphs: [
      "Do the repair the violation describes, with a permit if the work needs one. Take dated photos before, during and after, and keep receipts and permits. If the violation is for work done without a permit, the correction usually means filing for that permit and legalizing the work.",
    ] },
    { id: "step-4", title: "Step 4. Prove the Correction", paragraphs: [
      "DOB violation: send proof of the correction to the unit that issued it. Some units inspect before they clear it.",
      `OATH summons: file a Certificate of Correction with your proof through DOB NOW: Safety. The older paper forms are no longer accepted. See ${a("/blog/certificate-of-correction-dob-now", "why a paid violation can still be open")}.`,
    ] },
    { id: "step-5", title: "Step 5. Deal With the Hearing and the Penalty", paragraphs: [
      "If your summons has a cure date and you correct and certify by that date, you avoid the hearing and the penalty. Otherwise attend the hearing or resolve the summons as OATH allows. Do not skip it: missing a hearing can cost up to $25,000. Some DOB violations also carry a civil penalty that must be paid to DOB before the record clears.",
    ] },
    { id: "step-6", title: "Step 6. Confirm It Shows Closed", paragraphs: [
      "Look the record up again a few weeks later. Keep a copy of the acceptance with your property papers.",
    ] },
    { id: "mistakes", title: "Four Mistakes That Keep Violations Open", paragraphs: [
      "1. Paying and stopping. Payment settles the penalty, not the violation.",
      "2. Fixing without proof. No photos, no permit, no certificate.",
      "3. Using old forms. Certificates of Correction now go through DOB NOW: Safety.",
      "4. Starting new unpermitted work to fix the old problem.",
    ] },
    { id: "who-to-call", title: "Who to Call", paragraphs: [
      `A contractor corrects the condition. An architect or engineer is needed when the fix requires drawings or a professional's filing. An expediter handles filings on your behalf. Read ${a("/blog/contractor-vs-expediter-vs-engineer", "contractor, expediter or engineer: who clears what")}, or send us the violation number via our ${a(DOB, "DOB violation removal service")}.`,
    ] },
  ],
  faqs: [
    { question: "I paid the fine. Why is the violation still open?", answer: "For an OATH summons, payment and correction are separate. The record stays open until a Certificate of Correction is accepted." },
    { question: "Where do I file a Certificate of Correction?", answer: "Through DOB NOW: Safety. The older paper forms are no longer accepted." },
    { question: "What happens if I miss an OATH hearing?", answer: "You can be found in default, and penalties for a missed hearing can reach $25,000." },
    { question: "Can a contractor remove a DOB violation?", answer: "A contractor corrects the physical condition. Some violations also need an architect's or engineer's filing." },
  ],
  relatedServices: [
    { title: "DOB Violation Removal", href: DOB, badge: "Service" },
    { title: "How to Remove NYC Building Violations", href: "/blog/nyc-building-violations-dob-removal", badge: "Guide" },
    { title: "Renovation Permits in NYC", href: "/blog/renovation-permits-nyc-dob", badge: "Guide" },
  ],
};

// Week 25
export const certificateOfCorrectionPost: BlogPost = {
  ...base,
  slug: "certificate-of-correction-dob-now",
  title: "Paid the Fine but the Violation Is Still Open? Here Is Why",
  seoTitle: "Paid the Fine but the DOB Violation Is Still Open? Why",
  metaDescription: "Paying an OATH (ECB) penalty does not close a DOB violation. Learn how the Certificate of Correction works in DOB NOW: Safety and what proof to file.",
  readTime: "6 min read",
  primaryKeyword: "paid the fine but dob violation still open",
  supportingKeywords: ["certificate of correction dob now", "ecb violation still open", "oath summons paid", "dob now safety certificate of correction"],
  featuredImage: "/assets/megaviolationremoved.jpg",
  imageAlt: "NYC building owner reviewing an open DOB violation record after paying the penalty",
  excerpt: "Many NYC owners pay an OATH penalty and assume the matter is closed. It is not. The violation stays open until the correction is certified to DOB. Here is why and what to file.",
  keyTakeaways: [
    { label: "Two Separate Obligations", text: "The penalty settles the OATH case; the Certificate of Correction closes the DOB record." },
    { label: "Where to File", text: "Certificates of Correction are filed through DOB NOW: Safety." },
    { label: "Proof Matters", text: "Dated photos, permits, invoices and sign-offs support the certificate." },
    { label: "Open Records Hurt", text: "Open violations can surface in a sale, refinance or permit application." },
  ],
  ctaBox: { badge: "Violation Corrections", title: "Condition Still Needs Fixing?", description: "We correct the physical condition and give you the documentation for your Certificate of Correction.", buttonText: "Send Your Violation Number", buttonHref: DOB },
  tableOfContents: [
    { id: "why-open", title: "1. Why Paying Did Not Close It" },
    { id: "what-coc-is", title: "2. What a Certificate of Correction Is" },
    { id: "what-proof", title: "3. What Proof to Gather" },
    { id: "how-to-file", title: "4. How to File in DOB NOW: Safety" },
    { id: "after-filing", title: "5. After You File" },
    { id: "faqs", title: "6. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "why-open", title: "Why Paying Did Not Close It", paragraphs: [
      "An OATH summons (formerly an ECB violation) carries two separate obligations. One is the penalty, which is resolved through the OATH hearing process or by paying. The other is the condition itself, which DOB expects you to correct and certify.",
      "Paying the penalty settles the first obligation only. Until DOB accepts proof that the condition was corrected, the violation stays open on the building's record.",
    ] },
    { id: "what-coc-is", title: "What a Certificate of Correction Is", paragraphs: [
      "A Certificate of Correction is the filing that tells DOB the cited condition has been fixed, backed by evidence. It is now filed through DOB NOW: Safety; the older paper forms are no longer accepted.",
      "If your summons had a cure date and you corrected and certified before it, you may have avoided the hearing and penalty entirely. Check the date printed on your summons.",
    ] },
    { id: "what-proof", title: "What Proof to Gather", paragraphs: [
      "Dated before, during and after photos of the condition.",
      "Permits and sign-offs, if the work needed a permit.",
      "Invoices or a contractor's letter describing the work done.",
      "Professional reports or drawings, where the correction required an architect or engineer.",
    ], callout: { type: "tip", title: "Start the file early", text: "Ask your contractor to photograph the condition before any work begins. Proof is very hard to recreate afterwards." } },
    { id: "how-to-file", title: "How to File in DOB NOW: Safety", paragraphs: [
      "Log in to DOB NOW: Safety, find the violation, attach your proof and submit the Certificate of Correction. Who may file on the owner's behalf is set by DOB; check the current rule on the DOB Certificate of Correction page before filing.",
    ] },
    { id: "after-filing", title: "After You File", paragraphs: [
      `DOB reviews the submission and may accept it, ask for more evidence or reject it. Look the record up again after a few weeks (see our ${a("/blog/nyc-violation-lookup", "violation lookup guide")}) and keep the acceptance with your property papers.`,
    ] },
  ],
  faqs: [
    { question: "Does paying an ECB/OATH penalty close the violation?", answer: "No. The violation stays open until DOB accepts a Certificate of Correction." },
    { question: "Can I still use the old paper Certificate of Correction form?", answer: "No. Certificates of Correction are now filed through DOB NOW: Safety." },
    { question: "What if DOB rejects my certificate?", answer: "Read the reason, gather the missing proof or complete the remaining work, and refile." },
  ],
  relatedServices: [
    { title: "DOB Violation Removal", href: DOB, badge: "Service" },
    { title: "How to Remove a DOB Violation", href: "/blog/how-to-remove-a-dob-violation", badge: "Guide" },
  ],
};

// Week 26
export const nycViolationLookupPost: BlogPost = {
  ...base,
  slug: "nyc-violation-lookup",
  title: "How to Look Up Violations on an NYC Building",
  seoTitle: "How to Look Up Violations on an NYC Building",
  metaDescription: "How to find DOB, OATH (ECB), HPD and sidewalk violations on an NYC property, what each record means, and what to do with an open violation.",
  readTime: "6 min read",
  primaryKeyword: "how to find nyc dob violations",
  supportingKeywords: ["nyc building violation lookup", "dob bis violations", "hpd violations lookup", "ecb violation search", "open violations nyc property"],
  featuredImage: "/assets/megaviolationremoved2.jpg",
  imageAlt: "Owner checking NYC building violation records online",
  excerpt: "Before you buy, sell, refinance or file a permit, check the property for open violations. Here is where each agency's records live and how to read them.",
  keyTakeaways: [
    { label: "Several Agencies", text: "DOB, OATH (formerly ECB), HPD and DOT each keep their own violation records." },
    { label: "Use the Address or BIN", text: "Search by address, or by the Building Identification Number (BIN) for accuracy." },
    { label: "Open vs Resolved", text: "Note the status, issue date and issuing unit for every open item." },
  ],
  ctaBox: { badge: "Violation Corrections", title: "Found an Open Violation?", description: "Send us the violation number and we will tell you what the correction involves.", buttonText: "Send Your Violation", buttonHref: DOB },
  tableOfContents: [
    { id: "why-check", title: "1. Why Check for Violations" },
    { id: "dob-records", title: "2. DOB and OATH (ECB) Records" },
    { id: "hpd-records", title: "3. HPD Housing Violations" },
    { id: "dot-records", title: "4. Sidewalk (DOT) Violations" },
    { id: "reading-results", title: "5. Reading What You Find" },
    { id: "next-steps", title: "6. What to Do With an Open Violation" },
    { id: "faqs", title: "7. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "why-check", title: "Why Check for Violations", paragraphs: [
      "Open violations can delay a sale or refinance, block new permits, and in the case of unpaid penalties, become judgments or liens. Checking takes minutes and tells you what you are dealing with before it becomes urgent.",
    ] },
    { id: "dob-records", title: "DOB and OATH (ECB) Records", paragraphs: [
      "The Department of Buildings publishes property records online. Search by address or Building Identification Number (BIN) to see DOB violations, OATH summonses (formerly ECB violations), complaints and permits. DOB NOW also shows records for filings made in that system.",
      "For each open item note the violation number, issue date, issuing unit, description and any hearing or cure date.",
    ] },
    { id: "hpd-records", title: "HPD Housing Violations", paragraphs: [
      "For residential buildings, the Department of Housing Preservation and Development (HPD) issues housing maintenance violations, such as leaks, mold or lack of heat. These are listed separately on HPD's online records, not in DOB's system.",
    ] },
    { id: "dot-records", title: "Sidewalk (DOT) Violations", paragraphs: [
      `Sidewalk violations come from the Department of Transportation and arrive as a Notice of Violation with an inspection report. If you are unsure whether one exists, contact 311. Our ${a("/blog/nyc-sidewalk-violation-guide", "sidewalk violation guide")} explains what to do next.`,
    ] },
    { id: "reading-results", title: "Reading What You Find", paragraphs: [
      "Old records can show as open long after the work was done, often because nobody filed proof of the correction. Others may relate to a previous owner's work. Either way, the record stays open until it is formally resolved.",
    ], callout: { type: "tip", title: "Check before you close", text: "Buyers and lenders routinely run these searches. Checking first gives you time to resolve items before they hold up a closing." } },
    { id: "next-steps", title: "What to Do With an Open Violation", paragraphs: [
      `Work out whether it is a DOB violation or an OATH summons, correct the condition, and file proof. Our step-by-step guide covers it: ${a("/blog/how-to-remove-a-dob-violation", "how to remove a DOB violation")}.`,
    ] },
  ],
  faqs: [
    { question: "How do I check for DOB violations on a property?", answer: "Search the address or BIN in the Department of Buildings' online property records." },
    { question: "Are HPD violations shown in DOB's records?", answer: "No. HPD housing violations are kept in HPD's own online records." },
    { question: "Why does a violation still show open after the repair?", answer: "Usually because proof of correction was never filed or accepted." },
  ],
  relatedServices: [
    { title: "DOB Violation Removal", href: DOB, badge: "Service" },
    { title: "Sidewalk Violation Removal", href: SIDEWALK, badge: "Service" },
  ],
};

// Week 27
export const contractorVsExpediterPost: BlogPost = {
  ...base,
  slug: "contractor-vs-expediter-vs-engineer",
  title: "Contractor, Expediter or Engineer: Who Clears What in NYC?",
  seoTitle: "Contractor vs Expediter vs Engineer: Who Clears What?",
  metaDescription: "Clearing an NYC violation or getting a permit can involve a contractor, an expediter and an architect or engineer. Here is what each one does.",
  readTime: "6 min read",
  primaryKeyword: "contractor vs expediter vs engineer",
  supportingKeywords: ["nyc permit expediter", "do i need an engineer for dob violation", "who files dob permit", "registered design professional nyc"],
  featuredImage: "/assets/projectmaangemnt.jpg",
  imageAlt: "Contractor and design professional reviewing drawings for an NYC building",
  excerpt: "NYC building work often needs three different professionals. Knowing who does what saves weeks and avoids paying for the wrong service.",
  keyTakeaways: [
    { label: "Contractor", text: "Does the physical work and documents it." },
    { label: "Architect or Engineer", text: "Prepares drawings and files permits when the work requires a registered design professional." },
    { label: "Expediter", text: "Manages filings and agency paperwork on your behalf." },
  ],
  ctaBox: { badge: "Violation Corrections", title: "Not Sure Who You Need?", description: "Send us the violation or the scope. We tell you on day one whether you need a design professional or filing help as well as a contractor.", buttonText: "Ask Us", buttonHref: "/contact" },
  tableOfContents: [
    { id: "contractor", title: "1. What a Contractor Does" },
    { id: "design-professional", title: "2. What an Architect or Engineer Does" },
    { id: "expediter", title: "3. What an Expediter Does" },
    { id: "who-for-what", title: "4. Who You Need for Common Situations" },
    { id: "faqs", title: "5. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "contractor", title: "What a Contractor Does", paragraphs: [
      "A contractor makes the physical repair or builds the work, under a permit when one is needed, and documents it with photos and records. For violations, the contractor's work is what actually corrects the condition.",
      `Always check the contractor's license first: ${a("/blog/how-to-check-a-contractor-license-nyc", "how to check a contractor's license in NYC")}.`,
    ] },
    { id: "design-professional", title: "What an Architect or Engineer Does", paragraphs: [
      "A registered architect or professional engineer prepares drawings, signs and files permit applications that require a design professional, and inspects or certifies work such as structural repairs. Facade inspections under Local Law 11 must be done by a qualified professional, not a contractor.",
    ] },
    { id: "expediter", title: "What an Expediter Does", paragraphs: [
      "An expediter (filing representative) handles agency paperwork: preparing and tracking filings, scheduling, and dealing with DOB on the owner's behalf. They do not do construction and do not replace a design professional where one is required.",
    ] },
    { id: "who-for-what", title: "Who You Need for Common Situations", paragraphs: [], table: { headers: ["Situation", "Contractor", "Architect / Engineer", "Expediter"], rows: [
      ["Sidewalk violation", "Yes", "Rarely", "Rarely"],
      ["Simple DOB violation (e.g. a cited repair)", "Yes", "Sometimes", "Optional"],
      ["Work without a permit", "Yes", "Usually, to legalize", "Often"],
      ["Structural or vacate-order conditions", "Yes", "Yes", "Often"],
      ["Local Law 11 facade cycle", "Repairs", "Inspection and report", "Optional"],
    ] } },
  ],
  faqs: [
    { question: "Do I need an expediter to clear a DOB violation?", answer: "Not always. Simple corrections may only need the repair and proof. Complex filings often benefit from one." },
    { question: "Can a contractor file a permit?", answer: "Some permits can be pulled by registered contractors; others need a registered architect or engineer to file plans." },
  ],
  relatedServices: [
    { title: "DOB Violation Removal", href: DOB, badge: "Service" },
    { title: "Local Law 11 Guide", href: "/blog/local-law-11-nyc-fisp-guide", badge: "Guide" },
  ],
};

// Week 29
export const sellingWithViolationsPost: BlogPost = {
  ...base,
  slug: "selling-with-open-violations-nyc",
  title: "Can You Sell a House in NYC With Open Violations?",
  seoTitle: "Can You Sell a House in NYC With Open Violations?",
  metaDescription: "You can sell an NYC property with open violations, but they can slow the closing, worry lenders and cost you at the table. Here is how to handle them.",
  readTime: "6 min read",
  primaryKeyword: "can you sell a house in nyc with violations",
  supportingKeywords: ["selling house with open dob violations", "open violations closing nyc", "ecb violations sale", "violation escrow holdback"],
  featuredImage: "/assets/megahomerestoreation1.jpg",
  imageAlt: "NYC rowhouse being prepared for sale with open building violations",
  excerpt: "Open violations rarely make a sale impossible, but they show up in the buyer's title search and can delay or reprice the deal. Here is what to expect.",
  keyTakeaways: [
    { label: "Yes, You Can Sell", text: "Open violations do not legally block a sale, but buyers and lenders will see them." },
    { label: "Title Search", text: "Municipal searches in the buyer's title report list open violations." },
    { label: "Unpaid Penalties", text: "Unpaid OATH/ECB penalties can become judgments that must be dealt with." },
    { label: "Fix Early", text: "Correcting and certifying before listing usually costs less than negotiating at closing." },
  ],
  ctaBox: { badge: "Pre-Sale Corrections", title: "Selling Soon?", description: "We correct cited conditions and document them so you can close out violations before closing.", buttonText: "Get a Correction Estimate", buttonHref: DOB },
  tableOfContents: [
    { id: "can-you-sell", title: "1. Can You Sell With Open Violations?" },
    { id: "how-buyers-find", title: "2. How Buyers Find Them" },
    { id: "lenders", title: "3. What Lenders and Buyers Do" },
    { id: "options", title: "4. Your Options as a Seller" },
    { id: "faqs", title: "5. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "can-you-sell", title: "Can You Sell With Open Violations?", paragraphs: [
      "Yes. Open violations do not legally stop a sale. In practice they affect how fast and at what price it closes, because buyers, their attorneys and their lenders will see them and react.",
    ], callout: { type: "warning", title: "Talk to your attorney", text: "This guide is general information. Your real estate attorney should advise on your specific contract and violations." } },
    { id: "how-buyers-find", title: "How Buyers Find Them", paragraphs: [
      `The buyer's title company runs municipal searches covering DOB, OATH (ECB), HPD and other agencies. Run the same searches yourself first: ${a("/blog/nyc-violation-lookup", "how to look up violations on an NYC building")}.`,
    ] },
    { id: "lenders", title: "What Lenders and Buyers Do", paragraphs: [
      "Lenders may require certain violations to be resolved before funding. Buyers may ask for a price reduction, a credit, or for part of the sale proceeds to be held in escrow until the violations are cleared. Unpaid penalties can also become judgments that have to be addressed at closing.",
    ] },
    { id: "options", title: "Your Options as a Seller", paragraphs: [
      "1. Correct and certify before listing. Usually the cleanest and cheapest route.",
      "2. Disclose and negotiate. Agree a credit or escrow holdback with the buyer.",
      "3. Sell as-is. Expect a lower price and fewer financed buyers.",
      `For the correction itself, see ${a("/blog/how-to-remove-a-dob-violation", "how to remove a DOB violation")}.`,
    ] },
  ],
  faqs: [
    { question: "Will open violations stop my closing?", answer: "They can delay it if the lender or buyer requires them to be resolved first." },
    { question: "Do violations transfer to the new owner?", answer: "Violations attach to the property, so the buyer inherits unresolved conditions. That is why buyers push for them to be cleared." },
    { question: "What is an escrow holdback?", answer: "Part of the sale proceeds held back at closing until the violations are cleared." },
  ],
  relatedServices: [
    { title: "DOB Violation Removal", href: DOB, badge: "Service" },
    { title: "Sidewalk Violation Removal", href: SIDEWALK, badge: "Service" },
  ],
};

// Week 50
export const checkContractorLicensePost: BlogPost = {
  ...base,
  category: "Hiring a Contractor",
  categorySlug: "home-renovation",
  slug: "how-to-check-a-contractor-license-nyc",
  title: "How to Check a Contractor's License in NYC",
  seoTitle: "How to Check a Contractor's License in NYC",
  metaDescription: "How to verify an NYC contractor: the DCWP home improvement license, DOB registration and trade licenses, insurance, and red flags to watch for.",
  readTime: "6 min read",
  primaryKeyword: "how to check a contractor license nyc",
  supportingKeywords: ["dcwp home improvement license lookup", "nyc contractor license check", "dob general contractor registration", "licensed and insured contractor nyc"],
  featuredImage: "/assets/stock/blog-how-to-check-a-contractor-license-nyc.jpg",
  imageAlt: "Homeowner verifying a contractor's license before signing in NYC",
  excerpt: "In NYC, most home improvement contractors must hold a DCWP license, and some work also needs DOB registration or a licensed trade. Here is how to check before you sign.",
  keyTakeaways: [
    { label: "DCWP License", text: "Home improvement contractors working on residential property generally need a DCWP license." },
    { label: "DOB Registration", text: "Contractors pulling certain DOB permits must be registered with DOB." },
    { label: "Licensed Trades", text: "Plumbing and electrical work must be done by DOB-licensed tradespeople." },
    { label: "Insurance", text: "Ask for liability and workers' compensation certificates naming you as certificate holder." },
  ],
  ctaBox: { badge: "Licensed & Insured", title: "Check Our Credentials", description: "See our license and insurance details before you hire us.", buttonText: "View Our Licenses", buttonHref: "/licenses" },
  tableOfContents: [
    { id: "dcwp", title: "1. The DCWP Home Improvement License" },
    { id: "dob", title: "2. DOB Registration and Trade Licenses" },
    { id: "insurance", title: "3. Insurance" },
    { id: "red-flags", title: "4. Red Flags" },
    { id: "checklist", title: "5. A Five-Minute Checklist" },
    { id: "faqs", title: "6. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "dcwp", title: "The DCWP Home Improvement License", paragraphs: [
      "The NYC Department of Consumer and Worker Protection (DCWP) licenses home improvement contractors who repair, remodel or improve residential property. DCWP requires licensed contractors to show their license number in their advertising.",
      "Search the business name or license number in DCWP's online license lookup and confirm the license is active and the name matches the contract.",
    ] },
    { id: "dob", title: "DOB Registration and Trade Licenses", paragraphs: [
      "Contractors who pull certain Department of Buildings permits must be registered with DOB. Plumbing and electrical work must be performed by DOB-licensed master plumbers and licensed electricians. DOB's online records let you look up these licenses and registrations.",
    ] },
    { id: "insurance", title: "Insurance", paragraphs: [
      "Ask for certificates of general liability and workers' compensation insurance, issued directly by the insurer or broker, naming you as the certificate holder. Co-op and condo boards usually set their own minimums and may require additional insured status.",
    ] },
    { id: "red-flags", title: "Red Flags", paragraphs: [
      "No license number on the website, truck or contract.",
      "Large cash deposits demanded before any work or permit.",
      "No written contract, or a contract without start and finish dates.",
      "Advice to skip a permit to save money.",
    ] },
    { id: "checklist", title: "A Five-Minute Checklist", paragraphs: [
      "1. DCWP license active, name matches.",
      "2. DOB registration or trade licenses if the work needs them.",
      "3. Insurance certificates in hand.",
      "4. Written contract with scope, price, payment schedule and dates.",
      "5. Recent reviews and projects you can see.",
    ] },
  ],
  faqs: [
    { question: "Does every NYC contractor need a DCWP license?", answer: "Contractors doing home improvement work on residential property generally do. Check DCWP's rules for your project." },
    { question: "How do I look up a DCWP license?", answer: "Use DCWP's online license search with the business name or license number." },
    { question: "Is a DOB registration the same as a DCWP license?", answer: "No. They are separate credentials from separate agencies." },
  ],
  relatedServices: [
    { title: "Our Licenses", href: "/licenses", badge: "Credentials" },
    { title: "Contractor, Expediter or Engineer?", href: "/blog/contractor-vs-expediter-vs-engineer", badge: "Guide" },
  ],
};
