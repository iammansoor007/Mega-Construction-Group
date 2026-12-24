/**
 * Home page FAQ copy. Used by src/components/FAQ.tsx (visible list) and src/app/page.tsx (FAQPage schema),
 * so the structured data always matches what the home page shows.
 * The full FAQ lives on /faq (completeData.faq). Keep these questions and answers different from that list;
 * the home page links to /faq instead of repeating it.
 */
export interface HomeFaqItem {
  question: string;
  answer: string;
  links?: { text: string; href: string }[];
}

export const homeFaqSection = {
  badge: "Hiring Questions",
  headline: "Before You Hire a <span class='text-primary'>General Contractor in NYC</span>",
  description:
    "Eight short answers for owners comparing contractors. Roofing, masonry, violation and renovation questions get longer answers on the full FAQ page.",
  allQuestionsLink: { text: "Read the full FAQ", href: "/faq" },
};

export const homeFaqs: HomeFaqItem[] = [
  {
    question: "What should I check before hiring a contractor in New York City?",
    answer:
      "Check three things: the license, the insurance and the written scope. Renovation work in a home or apartment generally needs a home improvement license from DCWP, and a job that needs a building permit needs a contractor registered with the Department of Buildings. Ask for a certificate of insurance naming you or your building, and look the license numbers up yourself before paying a deposit.",
    links: [
      { text: "Our license and insurance", href: "/licenses" },
      { text: "License lookup guide", href: "/blog/how-to-check-a-contractor-license-nyc" },
    ],
  },
  {
    question: "Which parts of New York City do you work in?",
    answer:
      "All five boroughs. Our office is on Radcliff Avenue in the northeast Bronx, and we take jobs from Riverdale down to Tottenville. Each borough page describes the housing in that area, the repairs that come up most and the agencies involved, so start with the one where your building is.",
    links: [
      { text: "The Bronx", href: "/locations/bronx" },
      { text: "Brooklyn", href: "/locations/brooklyn" },
      { text: "Manhattan", href: "/locations/manhattan" },
      { text: "Queens", href: "/locations/queens" },
      { text: "Staten Island", href: "/locations/staten-island" },
    ],
  },
  {
    question: "Is the estimate free, and what should it include?",
    answer:
      "Yes, the visit and the written estimate are free, with no obligation to go ahead. A good estimate breaks the job into separate line items, names the materials, lists the DOB, DOT or Landmarks permits it covers and spells out exclusions, such as interior plaster or a sidewalk shed, so you can set it beside other bids.",
    links: [{ text: "What the free estimate covers", href: "/free-estimate" }],
  },
  {
    question: "How do I compare two bids for the same repair?",
    answer:
      "Line them up item by item. On a flat roof, see whether both include new flashing at the parapets and work on the drains, or only a new membrane. On a facade, compare how many square feet of pointing each one prices, the mortar specified and who pays for scaffolding or a sidewalk shed. A lower total often means less work.",
    links: [
      { text: "Flat roof work", href: "/services/roofing-services/flat-roofing" },
      { text: "Repointing", href: "/services/masonry-work/brick-grinding-pointing" },
    ],
  },
  {
    question: "Will my job need a permit in NYC?",
    answer:
      "That depends on the work and the building. Structural changes, larger facade repairs and sidewalk sheds generally need DOB permits; replacing sidewalk concrete needs a DOT permit; visible exterior changes in a historic district need Landmarks approval first. Many small like-for-like repairs need no filing at all. Your estimate should name each permit and who files it.",
    links: [{ text: "Renovation permit guide", href: "/blog/renovation-permits-nyc-dob" }],
  },
  {
    question: "Can work go ahead while tenants or my family are living in the building?",
    answer:
      "Usually, yes. Most exterior, roof and sidewalk jobs happen with people living inside; what changes is the planning. Entrances stay open or get a protected path, noisy cutting is kept to the hours the city allows, and for interior work the area is closed off and we agree in advance which rooms are out of use and for how long. In a rental building, tenants generally have to be notified before anyone enters an apartment.",
    links: [{ text: "Work for landlords", href: "/landlords" }],
  },
  {
    question: "What should I do about a leak or loose brick that cannot wait?",
    answer:
      "Call and describe what you see. When water is coming in, the first visit is about finding where it enters and stopping it with a temporary repair. When brick, stone or coping could fall toward a sidewalk, the area is made safe first, which can mean taking the loose piece down or putting up protection. The permanent repair is priced after that, once the cause is clear.",
    links: [{ text: "Roof leak repair", href: "/services/roofing-services/roof-leakage-repair" }],
  },
  {
    question: "What happens after I reach out?",
    answer:
      "We ask for the address, a few photos and a copy of any violation or notice, then book a time to see the building. After the visit you get the estimate in writing. Once you approve it, we file whatever permits the job needs and schedule the work around weather, permit approvals and, in co-ops, the building's work rules.",
    links: [{ text: "Send us the details", href: "/contact" }],
  },
];

export const homeFaqNextStep = {
  eyebrow: "Next Step",
  title: "Have a building problem we did not cover here?",
  description:
    "Send the address and a photo or two. We look at the building and put the scope, the price and any permits in writing.",
  buttonText: "Request an Estimate",
  buttonLink: "/contact",
};
