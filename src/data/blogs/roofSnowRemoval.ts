import { BlogPost } from "../blogsData";
import { blogAuthor, a } from "./_shared";

const toc = (ids: [string, string][]) => [...ids.map(([id, t], i) => ({ id, title: `${i + 1}. ${t}` })), { id: "faqs", title: `${ids.length + 1}. Frequently Asked Questions` }];

export const roofSnowRemovalPost: BlogPost = {
  slug: "roof-snow-removal-nyc",
  title: "Roof Snow Removal in NYC: When to Clear a Roof and How to Do It Safely",
  seoTitle: "Roof Snow Removal NYC: When and How to Clear a Roof Safely",
  metaDescription: "Roof snow removal for NYC flat and pitched roofs: when snow needs clearing, warning signs of too much weight, how to clear it without damaging the roof, and when to call a roofer.",
  publishDate: "2027-01-01",
  formattedDate: "January 1, 2027",
  readTime: "7 min read",
  category: "Roofing",
  categorySlug: "roofing-services",
  primaryKeyword: "roof snow removal",
  supportingKeywords: ["snow on flat roof", "how to remove snow from roof", "roof snow load", "ice dam roof leak nyc"],
  featuredImage: "/assets/service-photos/blog-roof-snow-removal.webp",
  imageAlt: "Heavy snow hanging over the edge of a flat roof",
  excerpt: "Most NYC roofs carry normal snowfall without help. Here is when roof snow removal is worth doing, the warning signs of too much weight, and how to clear snow without tearing up the roof.",
  author: blogAuthor,
  keyTakeaways: [
    { label: "Usually Not Needed", text: "Most roofs are built to carry normal snowfall. Clearing is for heavy, wet or drifted snow." },
    { label: "Watch the Drifts", text: "Snow piles up deepest against parapets, bulkheads and taller neighboring walls." },
    { label: "Keep Drains Open", text: "On flat roofs, frozen or buried drains cause more leaks than the snow itself." },
    { label: "Protect the Membrane", text: "Plastic shovels only, and leave a thin layer of snow on the roof." },
  ],
  ctaBox: { badge: "Roofing", title: "Leak or Damage After a Storm?", description: "We handle storm leaks and roof damage across the five boroughs.", buttonText: "Emergency Roof Repair", buttonHref: "/services/roofing-services/emergency-roof-repair" },
  tableOfContents: toc([
    ["when", "Does Snow on a Roof Need to Be Removed?"],
    ["warning-signs", "Warning Signs a Roof Is Carrying Too Much"],
    ["flat-roofs", "Snow on Flat Roofs: Drains, Drifts and Parapets"],
    ["pitched-roofs", "Pitched Roofs and Ice Dams"],
    ["how-to", "How to Remove Snow From a Roof Without Damaging It"],
    ["safety", "Safety: When Not to Go Up"],
    ["after", "What to Check After the Snow Melts"],
  ]),
  contentSections: [
    { id: "when", title: "Does Snow on a Roof Need to Be Removed?", paragraphs: [
      "Usually not. Roofs are designed to carry a snow load set by the building code, and a typical New York snowfall is within what a sound roof is built for. Roof snow removal makes sense when the snow is unusually deep, when rain has fallen on top of it, when wind has piled it into drifts, or when the roof or its structure is already in poor condition.",
      "Weight matters more than depth. Light, dry snow weighs far less than the same depth of wet, packed snow, and a layer of ice or slush weighs more again. A foot of fluffy snow after a cold storm is a very different load from a foot of snow that has been rained on. If you own an older building and do not know what the roof was built to carry, an engineer can tell you.",
    ] },
    { id: "warning-signs", title: "Warning Signs a Roof Is Carrying Too Much", paragraphs: [
      "Clear the building and call a professional if you notice any of these during or after a heavy storm:",
    ], listItems: [
      "A ceiling that sags or bows, or new cracks in ceiling or wall plaster on the top floor",
      "Interior doors near the top of the building that suddenly stick or will not latch",
      "Creaking, popping or cracking sounds from the roof framing",
      "Water coming through the ceiling during or right after a snowfall",
      "Visible dips on the roof surface, or water pooling in spots that used to drain",
    ], callout: { type: "warning", title: "Do not go up to check", text: "If the structure is showing signs of strain, adding your own weight to the roof makes it worse. Get people out of the rooms below and call for help." } },
    { id: "flat-roofs", title: "Snow on Flat Roofs: Drains, Drifts and Parapets", paragraphs: [
      "Most NYC rowhouses, walk-ups and small apartment buildings have flat roofs with parapets on the edges. Those parapets, along with stair bulkheads, elevator rooms and taller buildings next door, catch blowing snow. The drifts that form against them can be several times deeper than the snow in the middle of the roof, and they sit right on top of the flashing, where most flat roof leaks start.",
      `The bigger risk on a flat roof is usually water, not weight. When drains and scuppers freeze or get buried, meltwater has nowhere to go. It backs up against parapets and under flashing, then refreezes overnight. Keeping drains open is the most useful winter job on a flat roof. If your building leaks every time snow melts, read ${a("/blog/flat-roof-leak-causes", "why flat roofs leak")} or see ${a("/services/roofing-services/flat-roofing", "flat roof repair")}.`,
    ] },
    { id: "pitched-roofs", title: "Pitched Roofs and Ice Dams", paragraphs: [
      "On pitched roofs, heat escaping from the house melts snow on the upper roof. The water runs down to the colder eaves, refreezes and builds a ridge of ice along the edge. That ice dam traps more meltwater behind it, which backs up under the shingles and leaks into the attic or top-floor walls.",
      `Clearing the bottom few feet of the roof with a roof rake from the ground reduces ice dams. The lasting fix is in the attic: better insulation and ventilation so the roof deck stays cold. On the roof itself, a waterproof underlayment at the eaves is the backstop. If ice dams leak every winter, see ${a("/services/roofing-services/shingle-roofing", "shingle roofing")} and ${a("/services/roofing-services/gutters", "gutters")}.`,
    ] },
    { id: "how-to", title: "How to Remove Snow From a Roof Without Damaging It", paragraphs: [
      "Most roof damage during snow removal comes from the tools, not the snow. Roofing membranes and shingles are easy to cut, gouge or tear when they are cold.",
    ], listItems: [
      "Use a plastic shovel or a roof rake. Never use metal shovels, picks or ice choppers on the roof surface.",
      "Leave a thin layer of snow on the roof. Scraping down to the membrane is how seams and flashing get torn.",
      "Start with the drifts against parapets and bulkheads, and clear a path for water to reach the drains.",
      "Clear snow from around drains and scuppers first so meltwater can get off the roof.",
      "Move snow away from the building edge onto a safe, closed-off area below. Never throw it onto a sidewalk people are using.",
      "Do not chip at ice stuck to the roof. Let it melt, or have a roofer deal with it.",
      "Ask before using salt or de-icing chemicals on the roof. Some can harm roofing materials and metal.",
    ] },
    { id: "safety", title: "Safety: When Not to Go Up", paragraphs: [
      "Snow hides skylights, roof hatches, edges and weak spots. A snowy or icy roof is one of the easiest places to fall. Do not go on the roof alone, in the dark, during a storm, or on any pitched roof. For pitched roofs, work from the ground with a roof rake or leave it to a crew with fall protection.",
      `On larger buildings, roof snow removal is a job for a contractor with insurance and proper equipment, especially when drifts are deep or the roof is already showing signs of strain. If snow has already caused a leak or damage, our ${a("/services/roofing-services/emergency-roof-repair", "emergency roof repair")} crew is available 24/7.`,
    ] },
    { id: "after", title: "What to Check After the Snow Melts", paragraphs: [
      `Once the roof is clear, look for standing water, torn or lifted membrane, damaged flashing at the parapets, and loose coping. Check the top-floor ceilings for new stains over the next few rains, since water often shows up days later. A spring ${a("/services/roofing-services/roof-inspection", "roof inspection")} catches winter damage before it turns into a bigger leak.`,
    ] },
  ],
  faqs: [
    { question: "How much snow is too much for a roof?", answer: "It depends on the roof's design and condition and on how heavy the snow is. Wet, packed or rained-on snow is much heavier than fresh dry snow. Watch for warning signs such as sagging ceilings, new cracks or sticking doors, and call an engineer or contractor if you see them." },
    { question: "Should I remove snow from my flat roof?", answer: "Usually only if the snow is very deep, heavy or drifted, or if drains are blocked. Keeping drains and scuppers clear matters more than removing all of the snow." },
    { question: "Can removing snow damage my roof?", answer: "Yes. Metal shovels, ice choppers and scraping down to the membrane tear roofing. Use plastic tools and leave a thin layer of snow." },
    { question: "Why does my roof leak when snow melts?", answer: "On flat roofs, meltwater backs up behind frozen drains or drifts and gets under the flashing. On pitched roofs, ice dams at the eaves push water under the shingles." },
    { question: "Who should clear snow from a roof in NYC?", answer: "For small, low, flat roofs with safe access, an owner can clear drains and drifts carefully. For pitched roofs, tall buildings, deep drifts or any sign of strain, hire an insured contractor." },
  ],
  relatedServices: [
    { title: "Emergency Roof Repair", href: "/services/roofing-services/emergency-roof-repair", badge: "Service" },
    { title: "Flat Roofing", href: "/services/roofing-services/flat-roofing", badge: "Service" },
    { title: "Roof Leak Repair", href: "/services/roofing-services/roof-leakage-repair", badge: "Service" },
  ],
};
