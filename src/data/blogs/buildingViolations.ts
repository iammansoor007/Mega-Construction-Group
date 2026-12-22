import { BlogPost } from "../blogsData";
import { a } from "./_shared";

export const buildingViolationsPost: BlogPost = {
  slug: "nyc-building-violations-dob-removal",
  title: "How to Remove NYC Building Violations (DOB and ECB), Step by Step",
  seoTitle: "NYC Building Violations: How to Remove DOB & ECB Violations",
  metaDescription:
    "Open DOB or ECB violation on your NYC building? Look it up, fix the condition, file the certificate of correction and clear it before a sale or refinance.",
  publishDate: "2026-10-23",
  editDate: "2026-12-23",
  formattedDate: "October 23, 2026",
  formattedEditDate: "December 23, 2026",
  readTime: "14 min read",
  category: "Building Codes & Violations",
  categorySlug: "violation-removal",
  primaryKeyword: "nyc building violations",
  supportingKeywords: [
    "DOB violation removal",
    "ECB violation",
    "open violations nyc",
    "how to clear a DOB violation",
    "certificate of correction",
    "stop work order nyc",
    "HPD violations",
    "sidewalk violation bronx",
    "dot violation removal nyc"
  ],
  featuredImage: "/assets/stock/blog-nyc-building-violations-dob-removal.jpg",
  imageAlt: "NYC Department of Buildings violation removal inspection and certificate of correction process",
  excerpt:
    "To remove an NYC building violation, you fix the condition the inspector cited, usually with a permit and a licensed contractor, and then prove the fix to the agency that issued it. For DOB and OATH/ECB violations that proof is generally a Certificate of Correction filed with DOB, and paying the fine alone does not close it. Here is how to look up what is open, what each violation type means, and the steps to clear it before it holds up a sale or refinance.",
  author: {
    name: "Mega Contracting NY Group",
    role: "Licensed NYC General Contractor",
    license: "NYC DOB GC #NYC-2005-8942",
    avatar: "/android-chrome-192x192.png"
  },
  keyTakeaways: [
    {
      label: "Fix, Then Prove It",
      text: "A violation closes when the condition is corrected and the correction is accepted by the agency, not when the fine is paid."
    },
    {
      label: "Know the Agency",
      text: "DOB, OATH/ECB, HPD and DOT violations each have their own rules and their own way to clear them."
    },
    {
      label: "Classes Matter",
      text: "ECB violations are Class 1 (immediately hazardous), Class 2 (major) or Class 3 (lesser). Class 1 needs the fastest action."
    },
    {
      label: "They Do Not Expire",
      text: "Open violations stay on the building record until they are resolved, and they come up in title searches."
    },
    {
      label: "Permit Work Needs Permits",
      text: "Violations for work without a permit are cleared by filing, permitting and signing off the work, or by removing it."
    }
  ],
  keyOutcomes: [
    {
      title: "Clean DOB Record",
      description: "Violations resolved and Stop Work Orders lifted on BIS and DOB NOW."
    },
    {
      title: "Unblocked Transactions",
      description: "Documents a buyer's attorney, title company or lender can check."
    },
    {
      title: "Fewer Penalties",
      description: "Avoid default judgments at OATH and extra penalties for failing to certify."
    }
  ],
  ctaBox: {
    badge: "DOB Violation Removal",
    title: "Need to Clear Open DOB or ECB Violations?",
    description:
      "Mega Contracting NY Group reviews your violations, does the corrective work under permit where needed and gives you the documentation for the Certificate of Correction.",
    buttonText: "Request Violation Review",
    buttonHref: "/contact"
  },
  tableOfContents: [
    { id: "dob-vs-ecb-vs-dot", title: "1. DOB vs ECB vs HPD vs DOT Violations" },
    { id: "lookup-open-violations", title: "2. How to Look Up Open Violations on Your Property" },
    { id: "violation-classes-penalties", title: "3. Violation Classes and Penalties" },
    { id: "step-by-step-removal", title: "4. How to Remove a DOB Violation, Step by Step" },
    { id: "correcting-certifying-violation", title: "5. Correcting and Certifying a Violation" },
    { id: "oath-hearing", title: "6. The OATH Hearing: What to Bring" },
    { id: "stop-work-orders", title: "7. Stop Work Orders and Work Without a Permit" },
    { id: "common-violations-bronx-brooklyn", title: "8. Common Violations in Bronx and Brooklyn Buildings" },
    { id: "sale-refinance-impact", title: "9. What Unresolved Violations Do to a Sale or Refinance" },
    { id: "when-to-hire-contractor", title: "10. When to Hire a Contractor and What They Handle" },
    { id: "faqs", title: "11. Frequently Asked Questions" }
  ],
  contentSections: [
    {
      id: "dob-vs-ecb-vs-dot",
      title: "DOB vs ECB vs HPD vs DOT Violations",
      paragraphs: [
        `The first step in clearing ${a("/services/violations", "NYC building violations")} is knowing which agency wrote them. Each agency has its own codes, its own penalties and its own way to close a violation. Owners lose months fixing the right thing and sending the proof to the wrong place.`,
        "DOB violations: Issued by the Department of Buildings when a condition does not comply with the Construction Codes, Zoning Resolution or related laws. Some are notices with no fine attached. They stay open on the building record until DOB accepts that the condition was corrected.",
        "OATH/ECB violations: Also written by DOB inspectors, but they come with a summons and a hearing at the Office of Administrative Trials and Hearings (OATH), which took over the old Environmental Control Board. These carry penalties. Paying the penalty resolves the OATH case but does not close the DOB side; you still certify the correction.",
        `HPD violations: Issued by the Department of Housing Preservation and Development in residential rentals for conditions like leaks, mold, no heat, lead paint and broken windows. They are cleared through HPD, not DOB. See our ${a("/services/violations/hpd-violations", "HPD violation services")}.`,
        `DOT violations: Issued by the Department of Transportation for defective sidewalks, curbs and similar conditions in front of the property. These need ${a("/services/concrete-services/sidewalk-violation-removal", "sidewalk violation repair")} done to DOT standards, and our ${a("/blog/nyc-sidewalk-violation-guide", "NYC sidewalk violation guide")} covers the process.`
      ]
    },
    {
      id: "lookup-open-violations",
      title: "How to Look Up Open Violations on Your Property",
      paragraphs: [
        "Many owners only find out about violations when they try to sell or refinance. Look them up now.",
        "Search the building by address or Borough, Block and Lot (BBL) in the DOB Building Information System (BIS) and the DOB NOW public portal. Check the DOB violations and the OATH/ECB violations separately; they are listed in different places. Each entry shows the violation number, the code section, the date, the hearing status and whether it has been certified or resolved. For HPD violations, search the building on HPD Online.",
        `Our ${a("/blog/nyc-violation-lookup", "NYC violation lookup guide")} shows where to click. Write down every violation number before you call a contractor; it saves a lot of back and forth.`
      ],
      callout: {
        type: "tip",
        title: "Check Both Systems",
        text: "Older violations often show only in BIS, while newer ones are handled in DOB NOW. Look at both before you assume a building is clean."
      }
    },
    {
      id: "violation-classes-penalties",
      title: "Violation Classes and Penalties",
      paragraphs: [
        "OATH/ECB violations written by DOB are sorted into three classes by how dangerous the condition is:",
        "Class 1 (Immediately Hazardous): Conditions that put people at risk right now, such as work without a permit that is unsafe, structural failures, an unsafe parapet or facade, or working in violation of a Stop Work Order. These need to be corrected immediately, and failing to certify the correction can bring additional penalties.",
        "Class 2 (Major): Serious conditions that are not an immediate emergency, such as some unpermitted plumbing or failure to maintain the building.",
        "Class 3 (Lesser): Lower-risk and administrative issues, such as paperwork or signage problems.",
        "Penalty amounts come from the OATH penalty schedule and depend on the code section, the class, repeat offenses, and if you show up to the hearing. Missing the hearing usually means a default penalty that is higher than what you would have faced. Look up the specific violation for the exact amount rather than relying on a general range."
      ],
      table: {
        headers: ["Violation Class", "Severity", "Examples", "What to Do"],
        rows: [
          ["Class 1", "Immediately hazardous", "Unsafe work without a permit, structural failure, unsafe facade or parapet, working under a Stop Work Order", "Make safe and correct right away; certify the correction"],
          ["Class 2", "Major", "Unpermitted plumbing, failure to maintain, missing required documents", "Correct and certify; check whether correcting before the hearing helps"],
          ["Class 3", "Lesser", "Signage and administrative issues", "Correct and certify; usually the simplest to close"],
          ["DOB (non-ECB)", "Varies", "Failure to file required inspections, elevator or boiler issues, other notices", "Follow the instructions on the violation; resolution varies by unit"]
        ]
      }
    },
    {
      id: "step-by-step-removal",
      title: "How to Remove a DOB Violation, Step by Step",
      paragraphs: [
        `This is the order we follow when an owner brings us an open violation. The details change with the violation, but the sequence rarely does. For a shorter walk-through, see ${a("/blog/how-to-remove-a-dob-violation", "how to remove a DOB violation")}.`
      ],
      listItems: [
        "1. Pull the record: Get the violation number, the code section, the inspector's description and the hearing date.",
        "2. Read what was actually cited: The fix has to match the violation. Fixing something nearby does not close it.",
        "3. Make it safe: For Class 1 conditions, deal with the hazard first, such as shoring, a sidewalk shed or removing loose material.",
        "4. Decide the path: Some conditions can be repaired as ordinary repair. Others need drawings, a DOB filing and a permit, especially work-without-permit violations.",
        "5. Do the work: Correct the condition with the right licensed contractor and trades, under permit where required.",
        "6. Get sign-offs: Close the permit with inspections and sign-offs if one was needed.",
        "7. Handle the OATH side: Attend the hearing, or resolve the summons as allowed, and pay any penalty.",
        "8. Certify the correction: File the Certificate of Correction with proof: dated photos, invoices, permits and sign-offs.",
        "9. Confirm it is closed: Check BIS and DOB NOW until the status changes. Keep copies of everything."
      ]
    },
    {
      id: "correcting-certifying-violation",
      title: "Correcting and Certifying a Violation",
      paragraphs: [
        "Clearing a violation has two parts: fixing the condition and proving it was fixed.",
        `The fix depends on the violation. If it was issued for work without a permit, the work usually has to be legalized: an architect or engineer files drawings, a permit is issued, the work is inspected and signed off. Sometimes it is simpler to remove the work and restore what was approved. Our guide to ${a("/blog/renovation-permits-nyc-dob", "renovation permits in NYC")} explains the filing side, and our ${a("/services/violations/dob-permits", "DOB permits")} page covers what we help with.`,
        `The proof for DOB-issued OATH/ECB violations is generally a Certificate of Correction, which DOB currently takes through DOB NOW: Safety. Attach clear before-and-after photos, invoices describing the work, and permits and sign-offs where they apply. DOB reviews it and either accepts it or asks for more. Our post on ${a("/blog/certificate-of-correction-dob-now", "why a paid violation can still be open")} covers the most common mistakes.`
      ],
      image: {
        src: "/assets/dobviolationremoval.jpg",
        alt: "DOB certificate of correction inspection and dismissal verification",
        caption: "The physical correction has to be done to code before the paperwork is filed."
      }
    },
    {
      id: "oath-hearing",
      title: "The OATH Hearing: What to Bring",
      paragraphs: [
        "An OATH/ECB summons comes with a hearing date. You can attend, often remotely, send a representative, or in some cases resolve it in other ways OATH allows. What you should not do is ignore it. A default usually means the maximum penalty and no chance to explain.",
        `Bring the summons, photos of the condition (before and, if possible, after), any permits and sign-offs, contracts and invoices for the repair, and anything showing the condition was already permitted or did not exist. If the work is underway but not done, bring the contract and schedule. Our guide on ${a("/blog/dob-vs-ecb-oath-violations", "DOB vs ECB/OATH violations")} explains how the two sides fit together, and ${a("/services/violations/ecb-oath-violations", "our ECB and OATH violation page")} describes how we help.`
      ]
    },
    {
      id: "stop-work-orders",
      title: "Stop Work Orders and Work Without a Permit",
      paragraphs: [
        "A Stop Work Order (SWO) means nothing moves on that job, or the part of it named in the order, until DOB lifts it. Working through an SWO can bring serious additional penalties.",
        "To lift a full or partial SWO, you generally have to fix what caused it: get the missing permits, correct the unsafe condition, provide missing documents or replace the contractor if their registration or insurance was the problem. Then DOB has to rescind the order. Some work, such as making the site safe, may be allowed while the order stands, but only as DOB permits.",
        "Work-without-a-permit violations are the most common reason we see SWOs on renovations. The cleanest fix is to file and permit the work, open what the inspector needs to see, get it signed off and then certify the correction."
      ]
    },
    {
      id: "common-violations-bronx-brooklyn",
      title: "Common Violations in Bronx and Brooklyn Buildings",
      paragraphs: [
        "In the Bronx and Brooklyn, most violations we see on small multifamily and mixed-use buildings fall into a few groups: aging buildings, unpermitted renovations by past owners, and repairs that were put off too long.",
        `Bronx: Illegal basement or cellar apartments, unpermitted kitchen and bath plumbing, deteriorated brick parapets and facades, leaks that lead to HPD violations in rentals, and ${a("/services/concrete-services/sidewalk-repair", "sidewalk violations in the Bronx")} from tree roots and heaving slabs. Where a leak has already damaged ceilings and walls, our guide to ${a("/blog/water-damage-restoration-bronx", "water damage restoration in the Bronx")} explains what to do first.`,
        `Brooklyn: Unapproved window and facade changes on landmarked brownstones, rear extensions and roof work without permits, and structural changes made during past gut renovations. These often need engineering and Landmarks approval before the violation can be cleared. Facade and parapet violations tie into ${a("/blog/local-law-11-nyc-fisp-guide", "Local Law 11 facade inspections")} on larger buildings.`
      ]
    },
    {
      id: "sale-refinance-impact",
      title: "What Unresolved Violations Do to a Sale or Refinance",
      paragraphs: [
        "Title companies and buyers' attorneys search DOB, OATH/ECB, HPD and DOT records before a closing. Open violations show up in those searches.",
        "What happens next depends on the violation and the deal. Some buyers walk away. Some lenders will not fund until hazardous violations are closed. Often the seller has to leave money in escrow at closing until the violations are resolved, or cut the price. Unpaid OATH penalties can become judgments against the owner.",
        `Clearing violations before you list is almost always cheaper and faster than doing it under a contract deadline. Our guide to ${a("/blog/selling-with-open-violations-nyc", "selling a property with open violations")} goes deeper on this.`
      ]
    },
    {
      id: "when-to-hire-contractor",
      title: "When to Hire a Contractor and What They Handle",
      paragraphs: [
        "Some administrative violations, like a missing sign or document, can be handled by an owner or managing agent. Anything that needs physical work, permits or licensed trades needs a contractor who knows how DOB wants the correction documented.",
        "On a violation job, a good contractor reads the violation, works out with your architect or engineer whether a filing is needed, does the corrective work under permit, coordinates licensed plumbers and electricians, gets the sign-offs and hands you the photos, invoices and documents for the Certificate of Correction.",
        `Before you hire, check the contractor's registration or license; our guide on ${a("/blog/how-to-check-a-contractor-license-nyc", "how to check a contractor license in NYC")} shows how. Mega Contracting NY Group handles violation correction work across the Bronx, Brooklyn, Queens and Manhattan. See our ${a("/services/concrete-services/dob-violation-removal", "DOB violation removal")} service for details.`
      ],
      image: {
        src: "/assets/megaviolationremoved.jpg",
        alt: "Violation removal and masonry restoration on NYC building",
        caption: "The corrective work and the paperwork have to match what the inspector cited."
      }
    }
  ],
  faqs: [
    {
      question: "What is a DOB violation in NYC?",
      answer:
        "A DOB violation is a notice from the NYC Department of Buildings that a condition on the property does not comply with the Construction Codes, Zoning Resolution or related laws. It stays on the public record until the correction is accepted."
    },
    {
      question: "How do I check for open violations on my property?",
      answer:
        "Search by address or BBL in the DOB Building Information System (BIS) and the DOB NOW public portal. Check DOB and OATH/ECB violations separately. For rentals, check HPD Online too."
    },
    {
      question: "What is the difference between DOB, ECB and DOT violations?",
      answer:
        "DOB violations are notices from the Department of Buildings. ECB (now OATH) violations are summonses written by DOB inspectors that carry penalties and a hearing. DOT violations are for sidewalks and curbs. HPD violations cover housing conditions in rentals. Each is cleared through its own agency."
    },
    {
      question: "How do I remove a DOB violation?",
      answer:
        "Correct the condition, with a permit and licensed contractor where required, get any sign-offs, resolve the OATH summons if there is one, and file a Certificate of Correction with photos, invoices and permit documents. Then confirm the status changes on the DOB record."
    },
    {
      question: "Does paying the ECB fine clear the violation?",
      answer:
        "No. Paying resolves the OATH penalty. The violation stays open on the DOB record until a Certificate of Correction is accepted."
    },
    {
      question: "How much does it cost to clear a building violation in NYC?",
      answer:
        "It depends almost entirely on what has to be fixed. Penalties come from the OATH schedule. The corrective work can be a small repair or a full legalization job with drawings, permits and inspections. Get the violation reviewed before budgeting."
    },
    {
      question: "How long does violation removal take?",
      answer:
        "A simple repair and certificate can be done in weeks. A violation that needs drawings, a DOB filing, permits and sign-offs takes longer, often months. DOB review of the certificate adds time at the end."
    },
    {
      question: "Do NYC building violations expire?",
      answer:
        "No. Open violations stay on the property record through changes in ownership until they are resolved. Old violations regularly turn up in title searches."
    },
    {
      question: "What happens if I ignore a DOB violation?",
      answer:
        "You can get a default penalty at OATH, additional penalties for failing to correct, a judgment against you and trouble getting new permits, selling or refinancing."
    },
    {
      question: "How do I get a Stop Work Order lifted?",
      answer:
        "Fix what caused it, such as missing permits, an unsafe condition or a contractor problem, then request that DOB rescind the order. Only work DOB allows can continue while it stands."
    },
    {
      question: "Can open violations stop me from selling or refinancing?",
      answer:
        "They often do. Buyers' attorneys, title companies and lenders check the records, and open violations can lead to escrows, price cuts or delayed closings."
    },
    {
      question: "What are Class 1, 2 and 3 violations?",
      answer:
        "Class 1 is immediately hazardous, Class 2 is major and Class 3 is lesser. The class affects the penalty, how fast you have to act and what happens if you do not certify the correction."
    },
    {
      question: "Can I contest a violation I disagree with?",
      answer:
        "Yes. You can contest an OATH/ECB summons at the hearing with photos, permits, plans and other proof. Even if you win, check that the DOB record is updated."
    },
    {
      question: "Do I need a contractor or an architect to certify a correction?",
      answer:
        "If the fix involves structure, plumbing, gas, electrical or exits, you will usually need a design professional to file and licensed contractors to do and sign for the work. Simple administrative corrections can often be certified by the owner with proof."
    }
  ],
  relatedServices: [
    {
      title: "Violation Removal Services",
      href: "/services/violations",
      badge: "Violations"
    },
    {
      title: "DOB Violation Removal & Resolution",
      href: "/services/concrete-services/dob-violation-removal",
      badge: "DOB Violation Removal"
    },
    {
      title: "ECB & OATH Violations",
      href: "/services/violations/ecb-oath-violations",
      badge: "ECB / OATH"
    },
    {
      title: "DOB Permits & Filings",
      href: "/services/violations/dob-permits",
      badge: "DOB Permits"
    },
    {
      title: "Sidewalk Violation Dismissal & Repair",
      href: "/services/concrete-services/sidewalk-violation-removal",
      badge: "Sidewalk Violation Removal"
    }
  ]
};
