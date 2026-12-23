import { BlogPost } from "../blogsData";
import { blogAuthor, a, CAL_DATE, CAL_DATE_FMT } from "./_shared";

const SIDEWALK = "/services/concrete-services/sidewalk-violation-removal";
const DOB = "/services/concrete-services/dob-violation-removal";

/** Last content update for the posts in this file. */
const EDIT_DATE = "2026-12-23";
const EDIT_DATE_FMT = "December 23, 2026";

const base = {
  publishDate: CAL_DATE,
  editDate: EDIT_DATE,
  formattedDate: CAL_DATE_FMT,
  formattedEditDate: EDIT_DATE_FMT,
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
  readTime: "8 min read",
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
    { id: "read-inspection-report", title: "3. How to Read the DOT Inspection Report" },
    { id: "how-long", title: "4. How Long Do I Have to Fix It?" },
    { id: "is-there-a-fine", title: "5. Is There a Fine?" },
    { id: "when-city-pays", title: "6. Free Sidewalk Repair: When the City Pays" },
    { id: "why-sidewalks-fail", title: "7. Why NYC Sidewalks Crack and Lift" },
    { id: "trip-liability", title: "8. Who Is Liable if Someone Trips?" },
    { id: "city-vs-private", title: "9. City Repair or Private Contractor?" },
    { id: "how-to-dismiss", title: "10. How to Dismiss a Sidewalk Violation" },
    { id: "hiring-checklist", title: "11. Checklist Before You Hire a Sidewalk Contractor" },
    { id: "faqs", title: "12. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "who-is-responsible", title: "Who Is Responsible for Sidewalk Repair in NYC?", paragraphs: [
      "The owner of the property next to the sidewalk. That covers the full cost of keeping it in repair, even though the public walks on it. The main exception is damage from City street trees at small homes, covered below.",
    ] },
    { id: "what-violation-is", title: "What a Sidewalk Violation Is", paragraphs: [
      "A DOT inspector has found defects, such as broken, uneven or sunken flags, and has sent you a Notice of Violation with an inspection report showing what has to be fixed. It is an official instruction to repair, and it is filed with the County Clerk against the property, so it stays on the record until it is cleared.",
    ] },
    { id: "read-inspection-report", title: "How to Read a DOT Sidewalk Inspection Report", paragraphs: [
      "The inspection report that comes with a DOT sidewalk violation is a sketch of your frontage. It shows the sidewalk divided into flags (the individual concrete squares) and marks the ones the inspector found defective, with a note of the defect type. Common entries are trip hazards where one flag sits higher than the next, cracked or broken flags, flags that have sunk or collapsed, missing pieces, old patchwork, and defects around utility covers and other hardware set into the walk.",
      "Only the marked flags have to be replaced to clear the notice. If the unmarked flags next to them are tired too, replacing them at the same time is your choice, not DOT's requirement, and a good contractor will price the two separately so you can decide.",
      "Corner properties usually have two frontages, one on each street. Check that the report covers the right side of the building, and that the frontage length on the sketch roughly matches what you measure with a tape. Mistakes do happen, and they are much easier to raise with DOT or 311 before any concrete is broken.",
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
    { id: "why-sidewalks-fail", title: "Why Do NYC Sidewalks Crack, Sink and Lift?", paragraphs: [
      "Knowing why your flags failed tells you whether the new ones will last. Freeze-thaw is the big one: water gets into hairline cracks and joints, freezes, expands and pries the concrete apart a little more every winter. Rock salt speeds this up by driving more freeze-thaw cycles at the surface, which is why salted walks in front of stores and walk-ups often show flaking and scaling long before they crack through.",
      "Other causes are easy to spot on a walk-around. Flags that tilt toward the curb often sit over soil that washed out or settled after utility work. Flags at a driveway or curb cut crack under vehicle weight if they were poured at sidewalk thickness. Flags next to a downspout that dumps onto the walk sink as the water softens the base. Root lifting near a tree pit pushes flags up in a ridge.",
      "Ask your contractor what caused each marked flag. If the base is soft, it needs to be dug out and recompacted before the pour, or the new concrete will settle the same way. For the first winter, sand or a de-icer labelled safe for new concrete is gentler than rock salt.",
    ] },
    { id: "trip-liability", title: "Who Is Liable if Someone Trips on My Sidewalk?", paragraphs: [
      "Under City law, owners of most properties can be held responsible for injuries caused by a sidewalk they failed to keep in repair. Owner-occupied one- to three-family homes used only as residences are treated differently, but that is not a reason to leave a marked trip hazard in place. An open violation is a written record that the defect was known.",
      "If you own a mixed-use building, a multifamily walk-up or a commercial property, ask your insurer how sidewalk claims are handled under your policy, and talk to an attorney about your specific exposure. This guide is not legal advice.",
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
    { id: "hiring-checklist", title: "Checklist Before You Hire a Sidewalk Contractor in NYC", paragraphs: [
      `Most sidewalk violation problems that drag on come from the repair, not the notice. Before you sign, go through this list with the contractor. Our ${a("/blog/how-to-check-a-contractor-license-nyc", "contractor license guide")} covers the license checks in more detail.`,
    ], listItems: [
      "The DOT sidewalk permit will be taken out in the contractor's name before any concrete is broken.",
      "The quote lists the marked flags by location and quotes any extra flags as a separate line.",
      "Whole flags are replaced from joint to joint rather than patched over.",
      "Soft or washed-out base under the old flags is dug out and recompacted before the pour.",
      "Driveway and curb-cut flags are priced for vehicle loads, not as plain walkway.",
      "The fresh concrete is barricaded and protected while it cures, and debris is hauled away.",
      "The contractor requests or helps you request the re-inspection and gives you photos of the finished flags.",
      "Insurance certificates name you as certificate holder before work starts.",
    ] },
  ],
  faqs: [
    { question: "Who pays for sidewalk repair in NYC?", answer: "The owner of the adjacent property. The main exception is City street-tree root damage at one- to three-family homes." },
    { question: "Is there a fine for a sidewalk violation in NYC?", answer: "No. The notice carries no fine. If the repair is not made, the City can do it and bill you, and an unpaid bill becomes a lien after 90 days." },
    { question: "How long do I have to fix a sidewalk violation?", answer: "The City can step in after 75 days from the notice." },
    { question: "How do I get a sidewalk violation dismissed?", answer: "Repair the marked flags under a DOT permit, request a re-inspection through 311, and DOT dismisses the violation once it confirms the repair." },
    { question: "Can I patch a cracked sidewalk flag instead of replacing it?", answer: "Patching rarely clears a DOT sidewalk violation. Inspectors look for defective flags to be replaced as whole flags, built to DOT specifications under a permit. A patch can also be cited as a defect on its own at the next inspection, so replacing the marked flags is the safer route." },
    { question: "Does a sidewalk violation show up when I sell my house?", answer: "It can. The notice is filed with the County Clerk against the property, so a buyer's title search may pick it up. Buyers often ask for the repair to be made or for a credit at closing. Clearing it before you list avoids that conversation." },
    { question: "Am I responsible for the sidewalk on both sides of a corner lot?", answer: "Generally yes. A corner property usually has a frontage on each street, and the owner is responsible for keeping the sidewalk along both in repair. Check the inspection sketch to see which frontage the notice covers." },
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
  readTime: "9 min read",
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
    { id: "which-unit", title: "7. Which DOB Unit Issued It, and Why It Matters" },
    { id: "work-without-permit", title: "8. Clearing a Work Without a Permit Violation" },
    { id: "stop-work-order", title: "9. Stop Work Orders Are a Separate Problem" },
    { id: "who-does-what", title: "10. Who Does What at Each Step" },
    { id: "mistakes", title: "11. Four Mistakes That Keep Violations Open" },
    { id: "who-to-call", title: "12. Who to Call" },
    { id: "faqs", title: "13. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "step-1", title: "Step 1. Look Up the Record", paragraphs: [
      `Search your address in the Department of Buildings' online records and note the violation number, the date, the unit that issued it and whether it is open. Our ${a("/blog/nyc-violation-lookup", "violation lookup guide")} shows where to look.`,
    ] },
    { id: "step-2", title: "Step 2. Work Out Which Kind You Have", paragraphs: [
      "DOB violation: an order from a DOB unit to correct a condition. It is not sent to a hearing.",
      "OATH summons (formerly ECB): it has a hearing date, a penalty class (1, 2 or 3) and often a cure date.",
      `The two are closed in different ways, so this step decides everything after it. Our ${a("/blog/dob-vs-ecb-oath-violations", "DOB vs ECB/OATH violations guide")} compares them side by side.`,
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
    { id: "which-unit", title: "Which DOB Unit Issued My Violation, and Why Does It Matter?", paragraphs: [
      "The issuing unit printed on the record tells you what kind of fix DOB expects. A violation written by construction inspectors after a site visit usually describes a physical condition: a cracked parapet, loose facade masonry, a damaged fire escape, a missing guardrail. Those are removed by repairing the condition and proving the repair.",
      "Other DOB violations are administrative. They are issued when a required periodic filing is missing or late, for example for a boiler inspection, an elevator inspection or a facade report under the FISP (Local Law 11) program. No repair clears those. The violation is removed when the overdue filing is made and accepted and any civil penalty attached to it is paid. Owners sometimes hire a contractor for these by mistake when what they need is the inspection and the filing.",
      "If the description on the record is vague, call or email the issuing unit and ask what they need to see. It is a short conversation that can save you from doing the wrong work.",
    ] },
    { id: "work-without-permit", title: "How Do You Clear a Work Without a Permit Violation?", paragraphs: [
      "Work without a permit is one of the most common violations on NYC rowhouses and walk-ups, often from a kitchen or bathroom gut, a rear extension, a basement build-out or a roof deck done years ago. There are two ways to clear it.",
      "Legalize the work. A registered architect or engineer documents what was built, files plans showing it, and the job goes through the normal permit, inspection and sign-off steps. If the existing work does not meet code, parts of it may have to be opened up or changed before it can be signed off.",
      "Remove the work. Take the unpermitted work out and return the space to its prior legal condition, under a permit if the removal itself requires one, then prove the removal.",
      `Either route takes longer than a simple repair, so start early, especially if a sale or refinance is coming. Our ${a("/blog/renovation-permits-nyc-dob", "renovation permits guide")} explains which kinds of work generally need a DOB permit.`,
    ] },
    { id: "stop-work-order", title: "Is a Stop Work Order the Same as a DOB Violation?", paragraphs: [
      "No. A Stop Work Order is a separate order that halts some or all work at the property, and it often comes alongside violations. Correcting the violations does not lift the order by itself. DOB has to rescind it, which usually means showing that the conditions that triggered it are resolved and that the right permits are in place.",
      "Do not let anyone keep working under an active Stop Work Order, even to fix the problem, unless DOB has allowed that specific corrective work. Working through one can lead to more violations and larger penalties.",
    ] },
    { id: "who-does-what", title: "Who Does What at Each Step?", paragraphs: [], table: { headers: ["Step", "Usually handled by", "What you should keep"], rows: [
      ["Look up the record", "Owner, attorney or expediter", "Screenshot of the record with the date"],
      ["Identify DOB violation vs OATH summons", "Owner or expediter", "Copy of the summons or violation notice"],
      ["Repair the condition", "Licensed contractor", "Dated photos, invoices, permit numbers"],
      ["Plans and legalization, if needed", "Registered architect or engineer", "Approved plans and sign-offs"],
      ["File proof or Certificate of Correction", "Owner or authorised filer", "Submission confirmation"],
      ["Attend or resolve the hearing", "Owner or representative", "OATH decision and payment receipt"],
      ["Confirm closure", "Owner", "Updated record showing it resolved"],
    ] } },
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
    { question: "How long does it take to remove a DOB violation?", answer: "It depends on the violation. A simple repair with good photos can be corrected and filed quickly, then waits on DOB's review. Work without a permit takes much longer, because plans, permits, inspections and sign-offs come first. Start as soon as you see the record." },
    { question: "Do I have to clear violations a previous owner left behind?", answer: "Yes, in practice. Violations stay with the property, not the person, so the current owner is the one who has to correct the condition and close the record. That is why buyers and their attorneys check for open violations before closing." },
    { question: "Can an open DOB violation hold up a new permit or a Certificate of Occupancy?", answer: "It can. Open violations, unpaid penalties and Stop Work Orders can delay sign-offs, a new or amended Certificate of Occupancy, and some filings. Ask your architect, engineer or expediter which open items affect your job before you file." },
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
  readTime: "8 min read",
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
    { id: "classes", title: "3. Do Class 1, 2 and 3 Summonses Close the Same Way?" },
    { id: "what-proof", title: "4. What Proof to Gather" },
    { id: "photo-proof", title: "5. What Makes Photo Proof Acceptable" },
    { id: "how-to-file", title: "6. How to File in DOB NOW: Safety" },
    { id: "why-rejected", title: "7. Why Certificates of Correction Get Rejected" },
    { id: "unpaid-penalty", title: "8. What if the Penalty Is Still Unpaid?" },
    { id: "after-filing", title: "9. After You File" },
    { id: "faqs", title: "10. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "why-open", title: "Why Paying Did Not Close It", paragraphs: [
      "An OATH summons (formerly an ECB violation) carries two separate obligations. One is the penalty, which is resolved through the OATH hearing process or by paying. The other is the condition itself, which DOB expects you to correct and certify.",
      "Paying the penalty settles the first obligation only. Until DOB accepts proof that the condition was corrected, the violation stays open on the building's record.",
    ], table: { headers: ["", "The penalty", "The condition"], rows: [
      ["Handled by", "OATH Hearings Division", "Department of Buildings"],
      ["Resolved by", "Hearing decision, dismissal or payment", "Correcting the condition and filing proof"],
      ["Proof of resolution", "OATH decision and payment receipt", "Accepted Certificate of Correction"],
      ["Effect of ignoring it", "Default and a possible judgment", "Record stays open and shows in searches"],
    ] } },
    { id: "what-coc-is", title: "What a Certificate of Correction Is", paragraphs: [
      "A Certificate of Correction is the filing that tells DOB the cited condition has been fixed, backed by evidence. It is now filed through DOB NOW: Safety; the older paper forms are no longer accepted.",
      "If your summons had a cure date and you corrected and certified before it, you may have avoided the hearing and penalty entirely. Check the date printed on your summons.",
    ] },
    { id: "classes", title: "Do Class 1, 2 and 3 OATH Summonses Close the Same Way?", paragraphs: [
      "DOB summonses heard at OATH are grouped by seriousness. Class 1 covers immediately hazardous conditions, Class 2 major violations and Class 3 lesser ones. The class affects the penalty range and whether a cure period is offered, and it affects how urgently DOB expects the fix. Immediately hazardous conditions, such as loose facade material over a sidewalk, should be made safe right away, not on the schedule of the hearing.",
      "What does not change with the class is how the record closes. Whatever the class, the summons stays open on DOB's side until the correction is certified and accepted. A cure date, where your summons has one, is simply a chance to finish that process early and skip the hearing and penalty.",
    ] },
    { id: "what-proof", title: "What Proof to Gather", paragraphs: [
      "Dated before, during and after photos of the condition.",
      "Permits and sign-offs, if the work needed a permit.",
      "Invoices or a contractor's letter describing the work done.",
      "Professional reports or drawings, where the correction required an architect or engineer.",
    ], callout: { type: "tip", title: "Start the file early", text: "Ask your contractor to photograph the condition before any work begins. Proof is very hard to recreate afterwards." } },
    { id: "photo-proof", title: "What Makes Photo Proof for a Certificate of Correction Acceptable?", paragraphs: [
      "The reviewer at DOB has never stood in front of your building. The photos have to let a stranger match the corrected condition to the violation description without guessing.",
    ], listItems: [
      "Take a wide shot that shows the building's address, door number or a fixed landmark, then a close-up of the exact spot.",
      "Shoot the before and after photos from the same position so the two can be compared directly.",
      "Keep the date and time in the file data, or include a dated note in frame, and do not crop out context.",
      "Photograph each cited item separately if the summons lists more than one condition.",
      "Show the work in progress for anything that gets covered up, such as new flashing under coping stones or rebuilt brick behind a facade.",
      "Have the contractor's invoice or letter name the address and the violation or summons number and describe the work in plain terms.",
      "Include the permit number and sign-off if the work needed a permit, or a short statement of why it did not.",
    ] },
    { id: "how-to-file", title: "How to File in DOB NOW: Safety", paragraphs: [
      "Log in to DOB NOW: Safety, find the violation, attach your proof and submit the Certificate of Correction. Who may file on the owner's behalf is set by DOB; check the current rule on the DOB Certificate of Correction page before filing.",
    ] },
    { id: "why-rejected", title: "Why Does DOB Reject a Certificate of Correction?", paragraphs: [
      "Most rejections come down to the proof not matching the violation. These are the reasons that come up most often:",
      "The photos show the building but not the cited condition, or show a different part of the facade or roof.",
      "The work needed a permit, and there is no permit or no sign-off attached.",
      "Only part of the condition was corrected. A summons for several cracked lintels is not cleared by fixing one.",
      "The violation number on the submission is wrong, or the certificate was filed against a different summons at the same address.",
      "The person who filed was not someone DOB accepts as a filer for that record.",
      `A rejection is not the end. Read the stated reason, fix the gap and refile. If the reason is that more work is needed, get it done and photographed before you submit again. Our ${a("/blog/how-to-remove-a-dob-violation", "step-by-step removal guide")} shows where the certificate fits in the full process.`,
    ] },
    { id: "unpaid-penalty", title: "What if the OATH Penalty Is Still Unpaid?", paragraphs: [
      "An accepted Certificate of Correction closes the condition on DOB's side, but it does not cancel a penalty OATH has already imposed. If the penalty stays unpaid, it can become a judgment against the owner, show up in title searches and be sent for collection. If you missed the hearing, the default penalty is usually higher than the one you would have faced by attending.",
      "If you were found in default and believe you had a good reason for missing the hearing, OATH has a process to ask for a new hearing. Check OATH's current rules and time limits, or ask an attorney, rather than ignoring the judgment.",
    ] },
    { id: "after-filing", title: "After You File", paragraphs: [
      `DOB reviews the submission and may accept it, ask for more evidence or reject it. Look the record up again after a few weeks (see our ${a("/blog/nyc-violation-lookup", "violation lookup guide")}) and keep the acceptance with your property papers.`,
    ] },
  ],
  faqs: [
    { question: "Does paying an ECB/OATH penalty close the violation?", answer: "No. The violation stays open until DOB accepts a Certificate of Correction." },
    { question: "Can I still use the old paper Certificate of Correction form?", answer: "No. Certificates of Correction are now filed through DOB NOW: Safety." },
    { question: "What if DOB rejects my certificate?", answer: "Read the reason, gather the missing proof or complete the remaining work, and refile." },
    { question: "How long does DOB take to review a Certificate of Correction?", answer: "Review times vary with DOB's workload and the type of violation, so there is no fixed answer. Check the status in DOB NOW: Safety rather than waiting for a letter, and answer any request for more evidence quickly, because the record stays open until the certificate is accepted." },
    { question: "Does an accepted Certificate of Correction erase the violation?", answer: "No. The violation stays in the building's history, but its status changes to show it was resolved. Buyers, lenders and title companies look at status, so a resolved violation is far less of a problem than an open one. Keep your acceptance with the property papers." },
    { question: "Do I still need a Certificate of Correction if OATH dismissed the summons?", answer: "Usually not, because a dismissal means the summons was not upheld. Look the record up afterwards to confirm DOB's system shows it as dismissed. If it still shows open, contact DOB with a copy of the OATH decision." },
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
  readTime: "8 min read",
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
    { id: "where-to-search", title: "2. Where Each Type of Violation Is Listed" },
    { id: "address-bin-bbl", title: "3. Address, BIN or Block and Lot?" },
    { id: "dob-records", title: "4. DOB and OATH (ECB) Records" },
    { id: "bis-vs-dob-now", title: "5. Why BIS and DOB NOW Show Different Records" },
    { id: "hpd-records", title: "6. HPD Housing Violations" },
    { id: "dot-records", title: "7. Sidewalk (DOT) Violations" },
    { id: "other-records", title: "8. Records Most Owners Forget" },
    { id: "reading-results", title: "9. Reading What You Find" },
    { id: "what-to-record", title: "10. What to Write Down for Each Open Item" },
    { id: "next-steps", title: "11. What to Do With an Open Violation" },
    { id: "faqs", title: "12. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "why-check", title: "Why Check for Violations", paragraphs: [
      "Open violations can delay a sale or refinance, block new permits, and in the case of unpaid penalties, become judgments or liens. Checking takes minutes and tells you what you are dealing with before it becomes urgent.",
    ] },
    { id: "where-to-search", title: "Where Is Each Type of NYC Building Violation Listed?", paragraphs: [
      "There is no single NYC violation lookup that covers every agency. Use this table as a map, then work through each source for the property.",
    ], table: { headers: ["Record", "Issued by", "Where to search", "What closes it"], rows: [
      ["DOB violation", "Department of Buildings", "DOB's online property records (BIS) and DOB NOW", "Correction accepted by the issuing unit, plus any civil penalty paid"],
      ["OATH summons (formerly ECB)", "DOB inspectors, heard at OATH", "DOB records, and OATH's online case search for hearing and penalty status", "Penalty resolved at OATH and Certificate of Correction accepted by DOB"],
      ["HPD housing violation", "Housing Preservation and Development", "HPD's online building records", "Correction certified to HPD and the violation cleared"],
      ["Sidewalk violation", "Department of Transportation", "The notice mailed to the owner, or 311", "Repair under a DOT permit and a passed re-inspection"],
    ] } },
    { id: "address-bin-bbl", title: "Should You Search by Address, BIN or Block and Lot?", paragraphs: [
      "An address search is the obvious start, but it misses records more often than people expect. Corner buildings in Brooklyn and Queens frequently have an address on each street. Older apartment buildings may be listed under a range such as 101-105 rather than a single number. A violation issued under one variant will not show when you search another.",
      "The Building Identification Number (BIN) identifies the physical building, and it is the most reliable key for DOB records. The borough, block and lot (BBL) identifies the tax lot, which is how many City property and finance records are organised. Find both on the first DOB result page and use them for every later search. If two buildings share a lot, such as a front house and a rear house, check each BIN separately.",
    ] },
    { id: "dob-records", title: "DOB and OATH (ECB) Records", paragraphs: [
      "The Department of Buildings publishes property records online. Search by address or Building Identification Number (BIN) to see DOB violations, OATH summonses (formerly ECB violations), complaints and permits. DOB NOW also shows records for filings made in that system.",
      "For each open item note the violation number, issue date, issuing unit, description and any hearing or cure date.",
      "For the penalty side of an OATH summons, OATH's own online case search shows the hearing outcome and whether a penalty was imposed and paid. A summons can be fully paid at OATH and still open at DOB, which is the single most common surprise in a violation search.",
    ] },
    { id: "bis-vs-dob-now", title: "Why Do BIS and DOB NOW Show Different Records?", paragraphs: [
      "DOB has been moving its work from the older Buildings Information System (BIS) to DOB NOW for years. Older permits, complaints and many violations sit in BIS. Newer filings, and many of the compliance programs for facades, boilers and elevators, live in DOB NOW. Neither system alone always gives the full picture, so check both.",
      "In DOB NOW, look at the Safety section for the property. That is where FISP facade filings, boiler and elevator compliance and Certificates of Correction show up. A building can have a clean violations list in BIS and still have an overdue facade report or boiler filing waiting in DOB NOW.",
    ] },
    { id: "hpd-records", title: "HPD Housing Violations", paragraphs: [
      "For residential buildings, the Department of Housing Preservation and Development (HPD) issues housing maintenance violations, such as leaks, mold or lack of heat. These are listed separately on HPD's online records, not in DOB's system.",
      "HPD groups its violations into three classes: A for non-hazardous, B for hazardous and C for immediately hazardous. Class C items, such as no heat or hot water, peeling lead paint in an apartment with a young child or a broken self-closing door, get the shortest correction periods. HPD's building page also shows complaints, any litigation HPD has brought against the owner, and the building's registration status. Owners of multiple dwellings are required to register with HPD every year.",
    ] },
    { id: "dot-records", title: "Sidewalk (DOT) Violations", paragraphs: [
      `Sidewalk violations come from the Department of Transportation and arrive as a Notice of Violation with an inspection report. If you are unsure whether one exists, contact 311. Our ${a("/blog/nyc-sidewalk-violation-guide", "sidewalk violation guide")} explains what to do next.`,
    ] },
    { id: "other-records", title: "Which NYC Violation Records Do Owners Forget to Check?", paragraphs: [
      "FDNY issues its own violations for fire code conditions such as blocked exits, missing fire extinguishers or sprinkler and alarm issues in larger buildings. DEP issues summonses for matters like backflow devices and some water and sewer conditions. The Department of Sanitation writes summonses for dirty sidewalks and recycling, which also go to OATH.",
      "If your building is in a historic district, such as Park Slope, Fort Greene, Harlem's Mount Morris Park or parts of the Upper West Side, the Landmarks Preservation Commission can issue warning letters and violations for exterior work done without its approval. Those can hold up DOB permits until resolved.",
      "HPD can also do emergency repairs at residential buildings when an owner does not, and bill the owner. Unpaid emergency repair charges can become a lien. Title companies search all of these, so check them yourself first. Much of this data is also published on NYC Open Data, which is useful for searching several records at once.",
    ] },
    { id: "reading-results", title: "Reading What You Find", paragraphs: [
      "Old records can show as open long after the work was done, often because nobody filed proof of the correction. Others may relate to a previous owner's work. Either way, the record stays open until it is formally resolved.",
    ], callout: { type: "tip", title: "Check before you close", text: "Buyers and lenders routinely run these searches. Checking first gives you time to resolve items before they hold up a closing." } },
    { id: "what-to-record", title: "What Should You Write Down for Each Open Violation?", paragraphs: [
      "Keep one sheet per open item. It saves hours when you hand the list to a contractor, expediter or attorney, and it lets you see at a glance what is urgent.",
    ], listItems: [
      "Agency and record type: DOB violation, OATH summons, HPD violation, DOT sidewalk notice or other.",
      "Violation or summons number exactly as shown, and the BIN or address it is filed under.",
      "Issue date and the issuing unit or inspector's division.",
      "Description of the condition, copied word for word.",
      "Class or severity, where the record shows one.",
      "Hearing date, cure date or correction deadline, if any.",
      "Penalty imposed and whether it is paid.",
      "A dated screenshot or PDF of the record as you found it.",
    ] },
    { id: "next-steps", title: "What to Do With an Open Violation", paragraphs: [
      `Work out whether it is a DOB violation or an OATH summons, correct the condition, and file proof. Our step-by-step guide covers it: ${a("/blog/how-to-remove-a-dob-violation", "how to remove a DOB violation")}. If you are getting ready to sell, read ${a("/blog/selling-with-open-violations-nyc", "can you sell a house in NYC with open violations?")}`,
    ] },
  ],
  faqs: [
    { question: "How do I check for DOB violations on a property?", answer: "Search the address or BIN in the Department of Buildings' online property records." },
    { question: "Are HPD violations shown in DOB's records?", answer: "No. HPD housing violations are kept in HPD's own online records." },
    { question: "Why does a violation still show open after the repair?", answer: "Usually because proof of correction was never filed or accepted." },
    { question: "What is a BIN number in NYC?", answer: "A BIN is the Building Identification Number DOB assigns to each building. It stays the same when an address is written differently, so it is the most reliable way to pull a building's DOB records. You can find it on the first page of a DOB property search." },
    { question: "Is it free to look up violations on an NYC building?", answer: "Yes. DOB, HPD and OATH publish their records online and searching them costs nothing. Title companies charge for formal municipal searches during a sale, but an owner or buyer can run the same basic checks for free first." },
    { question: "Can I look up violations on a co-op or condo apartment?", answer: "Most violations are filed against the building, so search the building's address or BIN. Records about work inside one unit, such as an unpermitted renovation, usually appear on the building record with the apartment noted. Condo units also have their own tax lots for finance records." },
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
  readTime: "8 min read",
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
    { id: "when-engineer", title: "3. When Do You Need an Engineer for a DOB Violation?" },
    { id: "expediter", title: "4. What an Expediter Does" },
    { id: "expediter-registration", title: "5. Does an Expediter Need to Be Registered?" },
    { id: "other-licensed", title: "6. Special Inspectors, Plumbers and Other Licensed Roles" },
    { id: "who-for-what", title: "7. Who You Need for Common Situations" },
    { id: "hiring-order", title: "8. In What Order Should You Hire Them?" },
    { id: "questions", title: "9. Questions to Ask Each One" },
    { id: "faqs", title: "10. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "contractor", title: "What a Contractor Does", paragraphs: [
      "A contractor makes the physical repair or builds the work, under a permit when one is needed, and documents it with photos and records. For violations, the contractor's work is what actually corrects the condition.",
      `Always check the contractor's license first: ${a("/blog/how-to-check-a-contractor-license-nyc", "how to check a contractor's license in NYC")}.`,
    ] },
    { id: "design-professional", title: "What an Architect or Engineer Does", paragraphs: [
      "A registered architect or professional engineer prepares drawings, signs and files permit applications that require a design professional, and inspects or certifies work such as structural repairs. Facade inspections under Local Law 11 must be done by a qualified professional, not a contractor.",
    ] },
    { id: "when-engineer", title: "Do I Need an Engineer or Architect for a DOB Violation?", paragraphs: [
      "Many violations do not need one. A cited repair such as a cracked stoop, a loose railing, a damaged parapet coping or a leaking roof can often be fixed by a contractor and proved with photos and invoices. The answer changes when the correction itself needs plans filed with DOB or a professional's judgement about safety.",
      "Expect to need a registered architect or professional engineer (DOB calls them registered design professionals) when the violation involves:",
    ], listItems: [
      "Structural work: cracked or bowing bearing walls, failed lintels over wide openings, sagging floors, a damaged retaining wall or an unstable chimney.",
      "Work without a permit that has to be legalized with plans, such as a rear extension, a basement apartment or a removed wall.",
      "Illegal conversions, egress problems or a mismatch between how the building is used and its Certificate of Occupancy.",
      "Unsafe facade conditions reported under the FISP (Local Law 11) program, which need a professional's report and sign-off.",
      "Any Stop Work Order or vacate order tied to building safety.",
    ] },
    { id: "expediter", title: "What an Expediter Does", paragraphs: [
      "An expediter (filing representative) handles agency paperwork: preparing and tracking filings, scheduling, and dealing with DOB on the owner's behalf. They do not do construction and do not replace a design professional where one is required.",
    ] },
    { id: "expediter-registration", title: "Does an NYC Permit Expediter Need to Be Registered With DOB?", paragraphs: [
      "Anyone who acts as a filing representative before DOB on your behalf has to be registered with DOB for that role. Ask for their registration and check it in DOB's records, the same way you would check a contractor's license. Be wary of anyone who offers to make a violation or a permit problem disappear through contacts: legitimate expediters speed things up by filing complete, correct paperwork and following up, not by going around the process.",
      "An expediter earns their fee on jobs with several filings, several agencies or a history of objections, such as legalizing old work in a two-family house in Queens or sorting out a mixed-use building in the Bronx with violations from DOB, HPD and FDNY. For one cited repair with clear proof, an owner or the contractor can often handle the paperwork directly.",
    ] },
    { id: "other-licensed", title: "Special Inspectors, Plumbers and Other Licensed Roles", paragraphs: [
      "Some jobs bring in people who are neither the contractor nor the designer. Special inspections, for things like structural steel, concrete, underpinning or certain fire-protection work, are carried out by inspection agencies or qualified professionals who answer to the owner and the design professional, not to the contractor whose work they are checking.",
      "Gas piping work and the periodic gas piping inspections required for many buildings are done by Licensed Master Plumbers. Electrical work requires a licensed electrician. Boiler and elevator inspections are done by qualified inspectors and filed with DOB. If a violation names one of these systems, the person who corrects it has to hold the matching license.",
    ] },
    { id: "who-for-what", title: "Who You Need for Common Situations", paragraphs: [], table: { headers: ["Situation", "Contractor", "Architect / Engineer", "Expediter"], rows: [
      ["Sidewalk violation", "Yes", "Rarely", "Rarely"],
      ["Simple DOB violation (e.g. a cited repair)", "Yes", "Sometimes", "Optional"],
      ["Work without a permit", "Yes", "Usually, to legalize", "Often"],
      ["Structural or vacate-order conditions", "Yes", "Yes", "Often"],
      ["Local Law 11 facade cycle", "Repairs", "Inspection and report", "Optional"],
    ] } },
    { id: "hiring-order", title: "In What Order Should You Hire a Contractor, Engineer and Expediter?", paragraphs: [
      "Hiring in the wrong order is how owners end up paying for work twice. A contractor who rebuilds a parapet before the engineer has specified it may have to open it up again. This order works for most violation and permit jobs:",
    ], listItems: [
      "Pull the records and list every open item at the property, so everyone works from the same list.",
      "If any item involves structure, legalization, occupancy or the facade program, bring in the architect or engineer first to define the fix.",
      "Decide whether the filings justify an expediter, or whether the design professional or contractor will handle them.",
      "Get contractor quotes against the professional's scope or drawings, not against a verbal description.",
      "Agree in writing who files what, who requests inspections and who assembles the proof of correction.",
      "Do the work under the right permits, with photos at every stage.",
      "Close out: sign-offs, Certificates of Correction and a final records check.",
    ] },
    { id: "questions", title: "What Should You Ask Each Professional Before Hiring?", paragraphs: [], table: { headers: ["Professional", "Ask", "Verify"], rows: [
      ["Contractor", "Which flags, walls or items are in the price? Who pulls the permit? Will you photograph the work for the correction filing?", "DCWP home improvement license, DOB registration where needed, insurance certificates"],
      ["Architect or engineer", "Is the scope a report, drawings, filing, inspections or all four? Who signs off at the end?", "New York State registration and DOB filing history"],
      ["Expediter", "Which filings are you handling, and how will you report progress?", "DOB filing representative registration"],
    ] } },
  ],
  faqs: [
    { question: "Do I need an expediter to clear a DOB violation?", answer: "Not always. Simple corrections may only need the repair and proof. Complex filings often benefit from one." },
    { question: "Can a contractor file a permit?", answer: "Some permits can be pulled by registered contractors; others need a registered architect or engineer to file plans." },
    { question: "What is a registered design professional in NYC?", answer: "It is DOB's term for a New York State registered architect or licensed professional engineer. They are the only people who can prepare and sign the plans and many of the reports DOB requires, including structural filings and facade inspection reports." },
    { question: "Who inspects a facade for Local Law 11?", answer: "A Qualified Exterior Wall Inspector, who must be a registered architect or professional engineer with the experience DOB requires. A contractor cannot do the inspection or file the report, but often makes the repairs the report calls for." },
    { question: "Can my contractor hire the engineer for me?", answer: "Yes, and on repair jobs that is common. Make sure you see the engineer's scope and fee in writing, know who the engineer reports to, and get copies of every drawing and report, since the filings are made for your property." },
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
  readTime: "8 min read",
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
    { id: "which-matter", title: "3. Which Violations Worry Buyers Most?" },
    { id: "lenders", title: "4. What Lenders and Buyers Do" },
    { id: "co-mismatch", title: "5. When the House Does Not Match Its Certificate of Occupancy" },
    { id: "options", title: "6. Your Options as a Seller" },
    { id: "when-to-start", title: "7. How Early Should You Start?" },
    { id: "co-op-condo", title: "8. Selling a Co-op or Condo in a Building With Violations" },
    { id: "pre-listing-checklist", title: "9. Pre-Listing Checklist" },
    { id: "faqs", title: "10. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "can-you-sell", title: "Can You Sell With Open Violations?", paragraphs: [
      "Yes. Open violations do not legally stop a sale. In practice they affect how fast and at what price it closes, because buyers, their attorneys and their lenders will see them and react.",
    ], callout: { type: "warning", title: "Talk to your attorney", text: "This guide is general information. Your real estate attorney should advise on your specific contract and violations." } },
    { id: "how-buyers-find", title: "How Buyers Find Them", paragraphs: [
      `The buyer's title company runs municipal searches covering DOB, OATH (ECB), HPD and other agencies. Run the same searches yourself first: ${a("/blog/nyc-violation-lookup", "how to look up violations on an NYC building")}.`,
    ] },
    { id: "which-matter", title: "Which Open Violations Worry NYC Buyers and Lenders Most?", paragraphs: [
      "Not every open item carries the same weight at the closing table. An old, minor violation for a repair that was clearly done years ago is a paperwork problem. A Stop Work Order on a half-finished extension is a real one. Buyers' attorneys sort them roughly like this:",
    ], table: { headers: ["Type of record", "Why buyers care", "Usual seller approach"], rows: [
      ["Immediately hazardous DOB or HPD conditions", "Safety risk, and lenders may refuse to fund", "Correct and certify before listing"],
      ["Stop Work Order or vacate order", "Work cannot continue and the space may not be usable", "Resolve with DOB before marketing"],
      ["Work without a permit or Certificate of Occupancy mismatch", "Legal use of the space is in doubt, which affects value and financing", "Legalize or remove, or price the sale for it"],
      ["Unpaid OATH penalties and judgments", "Money owed that has to be paid off at or before closing", "Pay or negotiate before closing"],
      ["Old, minor violations already repaired", "Mostly paperwork, but still listed as open", "File proof of correction"],
      ["DOT sidewalk violation", "The new owner inherits the repair", "Repair or give a credit"],
    ] } },
    { id: "lenders", title: "What Lenders and Buyers Do", paragraphs: [
      "Lenders may require certain violations to be resolved before funding. Buyers may ask for a price reduction, a credit, or for part of the sale proceeds to be held in escrow until the violations are cleared. Unpaid penalties can also become judgments that have to be addressed at closing.",
      "Many NYC sale contracts also deal with violations directly, setting out what the seller must clear before closing and sometimes capping what the seller has to spend. That clause is negotiated by the attorneys, so give yours a full list of open items before the contract goes out.",
    ] },
    { id: "co-mismatch", title: "What if the House Does Not Match Its Certificate of Occupancy?", paragraphs: [
      "This is the problem that most often surprises sellers of older Brooklyn, Queens and Bronx houses. The Certificate of Occupancy says one-family, but there is a rented basement apartment. The CO says two-family, but the attic was finished into a third unit. A rear extension or a converted garage never made it onto the record. Some of these show up as violations; others only come out when a buyer's attorney or appraiser compares the house to the CO.",
      "Lenders and appraisers care because they finance the legal use of the property, not the actual use. A buyer may find their loan only covers the house as the CO describes it. Fixing a mismatch means either legalizing the space through an architect or engineer, which may not be possible if the space cannot meet code for ceiling height, light, air or exits, or removing the extra kitchen or unit and returning the space to its legal use.",
      `Older buildings with no CO on file raise their own questions. Ask your attorney early. Our ${a("/blog/renovation-permits-nyc-dob", "NYC renovation permits guide")} covers which work generally needs a permit.`,
    ] },
    { id: "options", title: "Your Options as a Seller", paragraphs: [
      "1. Correct and certify before listing. Usually the cleanest and cheapest route.",
      "2. Disclose and negotiate. Agree a credit or escrow holdback with the buyer.",
      "3. Sell as-is. Expect a lower price and fewer financed buyers.",
      `For the correction itself, see ${a("/blog/how-to-remove-a-dob-violation", "how to remove a DOB violation")}.`,
    ] },
    { id: "when-to-start", title: "How Early Should You Start Clearing Violations Before a Sale?", paragraphs: [
      "As soon as selling is on the table, before you pick a broker. A cited repair, a Certificate of Correction and DOB's review can take weeks. Legalizing unpermitted work, with plans, permits, inspections and sign-offs, can take months. Neither runs on the timeline of a contract signed last week.",
      "Repairs are also seasonal in NYC. Masonry repointing, stucco, sidewalk pours and roof work all depend on the weather, and winter cold can push concrete and mortar work back. If you plan to list in spring, start the records check and the quotes in the fall or winter before.",
      "Unpaid penalties are the quickest items to clear. Paying a judgment before closing is simpler than having it come off the top of your proceeds with the title company deciding how much to hold.",
    ] },
    { id: "co-op-condo", title: "Selling a Co-op or Condo Apartment in a Building With Violations", paragraphs: [
      "Most violations on an apartment building are filed against the building, and correcting them is the job of the co-op board or condo association, not the individual seller. A buyer's attorney will still review them, along with board minutes, because a building with a long list of open DOB or HPD items may be heading for a large repair or an assessment. Facade work under the FISP program is a common example.",
      `Violations tied to work inside your own unit are different. An unpermitted bathroom gut or a removed wall can be cited at the building with your apartment noted, and the board may expect you to fix it before it approves a sale. See our page for ${a("/co-op-condo-boards", "co-op and condo boards")} on how building-wide repairs are usually organised.`,
    ] },
    { id: "pre-listing-checklist", title: "Pre-Listing Checklist for Selling an NYC House With Violations", paragraphs: [], listItems: [
      "Search DOB, DOB NOW, OATH, HPD and any DOT sidewalk notices for the property, using the BIN as well as every address variant.",
      "Compare the current use of each floor with the Certificate of Occupancy.",
      "Pay or plan for any OATH penalties and judgments.",
      "Get written quotes to correct each cited condition, and ask which ones need a permit or a design professional.",
      "Photograph each condition before work starts so the Certificate of Correction file is complete.",
      "Give your attorney the list, with status, before the sale contract is drafted.",
      "Recheck the records a few weeks after filing and keep the acceptances for the buyer's attorney.",
    ] },
  ],
  faqs: [
    { question: "Will open violations stop my closing?", answer: "They can delay it if the lender or buyer requires them to be resolved first." },
    { question: "Do violations transfer to the new owner?", answer: "Violations attach to the property, so the buyer inherits unresolved conditions. That is why buyers push for them to be cleared." },
    { question: "What is an escrow holdback?", answer: "Part of the sale proceeds held back at closing until the violations are cleared." },
    { question: "Is it better to fix violations or give the buyer a credit?", answer: "Fixing is usually better when the repair is simple and you have time, because buyers and lenders price in risk and tend to ask for more credit than the work costs. A credit or escrow can make sense when the fix is long, such as legalizing work, and the closing date is close." },
    { question: "Do I have to tell a buyer about open violations in New York?", answer: "Sellers of most one- to four-family homes in New York must give buyers a property condition disclosure statement, and the rules were tightened in recent years. Open violations also appear in the buyer's searches anyway. Ask your attorney what you must disclose for your property." },
    { question: "Can I sell an inherited NYC house with violations from the previous owner?", answer: "Yes. The violations stay with the property, so the estate sells subject to them unless they are cleared first. Executors often clear the simple ones and price in the rest. Gather the records early, because older items may take longer to document." },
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
  readTime: "8 min read",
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
    { id: "dcwp-lookup-details", title: "2. What the DCWP Lookup Tells You" },
    { id: "dob", title: "3. DOB Registration and Trade Licenses" },
    { id: "which-credential", title: "4. Which License for Which Job?" },
    { id: "insurance", title: "5. Insurance" },
    { id: "coi-details", title: "6. What to Look for on an Insurance Certificate" },
    { id: "contract", title: "7. What the Contract Should Include" },
    { id: "red-flags", title: "8. Red Flags" },
    { id: "checklist", title: "9. A Five-Minute Checklist" },
    { id: "faqs", title: "10. Frequently Asked Questions" },
  ],
  contentSections: [
    { id: "dcwp", title: "The DCWP Home Improvement License", paragraphs: [
      "The NYC Department of Consumer and Worker Protection (DCWP) licenses home improvement contractors who repair, remodel or improve residential property. DCWP requires licensed contractors to show their license number in their advertising.",
      "Search the business name or license number in DCWP's online license lookup and confirm the license is active and the name matches the contract.",
    ] },
    { id: "dcwp-lookup-details", title: "What Does the DCWP Contractor License Lookup Tell You?", paragraphs: [
      "The lookup shows the licensed business name, the license number, whether the license is active, and its expiration date. Read all four. A license that expired last month is not active, and a business name that differs from the one on your contract or the company's insurance is worth a direct question.",
      "Watch for borrowed licenses. Some unlicensed operators quote under another company's license number, then do the job themselves. If the name on the truck, the quote, the insurance certificate and the license lookup do not all match, ask who is actually doing the work and who you are paying.",
      "Salespeople who sell home improvement jobs door to door or in your home also need their own DCWP license. If someone knocks after a storm offering to fix your roof or stoop, ask for both the business license and the salesperson license before you talk price.",
    ] },
    { id: "dob", title: "DOB Registration and Trade Licenses", paragraphs: [
      "Contractors who pull certain Department of Buildings permits must be registered with DOB. Plumbing and electrical work must be performed by DOB-licensed master plumbers and licensed electricians. DOB's online records let you look up these licenses and registrations.",
      "DOB's license search shows the license or registration type and whether it is current. On the property side, DOB records list the permits filed for each building and who filed them, so a contractor who says they do permit work regularly should be able to point you to jobs on the record.",
    ] },
    { id: "which-credential", title: "Which NYC Contractor License Should You Check for Your Job?", paragraphs: [
      "The right check depends on the work, not just the company. Use this as a starting point and confirm the rules for your project with the agency.",
    ], table: { headers: ["Type of work", "Credential to check", "Where to check"], rows: [
      ["Home repairs and renovation: roofing, masonry, stucco, painting, kitchens, baths on a house or apartment", "DCWP home improvement contractor license", "DCWP online license lookup"],
      ["Work that needs certain DOB permits", "DOB general contractor registration", "DOB license and registration search"],
      ["Plumbing and gas piping", "Licensed Master Plumber", "DOB license search"],
      ["Electrical work", "Licensed master electrician", "DOB license search"],
      ["Sidewalk replacement", "DOT sidewalk permit for the job, plus the contractor's license and insurance", "Ask for the permit before work starts"],
      ["Plans, structural and facade reports", "Registered architect or professional engineer", "New York State professional license lookup"],
    ] } },
    { id: "insurance", title: "Insurance", paragraphs: [
      "Ask for certificates of general liability and workers' compensation insurance, issued directly by the insurer or broker, naming you as the certificate holder. Co-op and condo boards usually set their own minimums and may require additional insured status.",
    ] },
    { id: "coi-details", title: "What Should a Contractor's Insurance Certificate Show?", paragraphs: [
      "A certificate of insurance is a summary, so read it line by line. The named insured should match the licensed business. The policy dates should cover the whole job, not run out halfway through. Check that general liability and workers' compensation are both listed; New York also requires employers to carry disability benefits coverage, which is shown on its own proof.",
      `If your building's board or management company requires additional insured status, the certificate should say so and name the parties they specify. Call the broker listed on the certificate to confirm the policy is active. It takes a few minutes and it is the only way to catch a certificate that was edited or cancelled. Boards and managers can see how we handle this on our ${a("/co-op-condo-boards", "co-op and condo boards")} page.`,
    ] },
    { id: "contract", title: "What Should an NYC Home Improvement Contract Include?", paragraphs: [
      "DCWP and New York State law set out what a home improvement contract has to contain, and a licensed contractor should already use a contract that meets those rules. At minimum, check for these items before you sign:",
    ], listItems: [
      "The contractor's legal business name, address and DCWP license number.",
      "A written scope of work naming the materials and the areas covered, not just 'repair roof' or 'fix front'.",
      "The total price and a payment schedule tied to work completed, not to calendar dates.",
      "Approximate start and completion dates.",
      "Who obtains permits and requests inspections, and who pays the permit fees.",
      "How changes are priced and approved, in writing, before extra work starts.",
      "Clean-up, debris removal and protection of neighbouring property.",
      "Your cancellation rights as the law provides, and how the deposit is handled.",
    ] },
    { id: "red-flags", title: "Red Flags", paragraphs: [
      "No license number on the website, truck or contract.",
      "Large cash deposits demanded before any work or permit.",
      "No written contract, or a contract without start and finish dates.",
      "Advice to skip a permit to save money.",
      "Door-to-door offers after a storm, with pressure to sign the same day.",
      "Names on the license, quote and insurance certificate that do not match.",
    ] },
    { id: "checklist", title: "A Five-Minute Checklist", paragraphs: [
      "1. DCWP license active, name matches.",
      "2. DOB registration or trade licenses if the work needs them.",
      "3. Insurance certificates in hand.",
      "4. Written contract with scope, price, payment schedule and dates.",
      "5. Recent reviews and projects you can see.",
      `If something goes wrong with a licensed home improvement contractor, you can file a complaint with DCWP. Using a licensed contractor also matters if a dispute ends up there, so do the checks before work starts. Our own credentials are on our ${a("/licenses", "licenses page")}.`,
    ] },
  ],
  faqs: [
    { question: "Does every NYC contractor need a DCWP license?", answer: "Contractors doing home improvement work on residential property generally do. Check DCWP's rules for your project." },
    { question: "How do I look up a DCWP license?", answer: "Use DCWP's online license search with the business name or license number." },
    { question: "Is a DOB registration the same as a DCWP license?", answer: "No. They are separate credentials from separate agencies." },
    { question: "Does New York State license general contractors?", answer: "New York State does not issue a statewide general contractor or home improvement license. Licensing is local. In New York City, DCWP licenses home improvement contractors and DOB licenses or registers certain trades and permit holders, so check both where your job needs them." },
    { question: "Do roofers need a license in NYC?", answer: "Roofing on a home or residential building is generally home improvement work, so the contractor should hold a DCWP home improvement license. If the roof job needs a DOB permit, the contractor may also need DOB registration. Ask for both and check them online before signing." },
    { question: "What happens if I hire an unlicensed contractor in NYC?", answer: "You lose protections that come with hiring a licensed one, including DCWP's complaint process and its consumer fund for licensed contractors, and disputes become harder to resolve. Unlicensed contractors are also more likely to skip permits, which can leave you with violations to clear later." },
  ],
  relatedServices: [
    { title: "Our Licenses", href: "/licenses", badge: "Credentials" },
    { title: "Contractor, Expediter or Engineer?", href: "/blog/contractor-vs-expediter-vs-engineer", badge: "Guide" },
  ],
};
