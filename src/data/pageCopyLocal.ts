import type { PageCopy } from "./pageCopy";

/**
 * Strategy layers "Trade-in-borough" (briefs #120-162) and "Neighborhood" (#163-185).
 * Content is built from borough/neighborhood housing facts plus trade content. No invented jobs or prices.
 * OWNER: add a real local project to each page as soon as one exists; that is what makes these rank.
 */

export type LocalPage = PageCopy & { parent: { name: string; href: string }; borough: string };

const L = (text: string, href: string) => ({ text, href });
const S = "/services";

type B = { name: string; slug: string; housing: string; landmarks: string; flood: string; notes: Record<string, string> };

export const BOROUGHS: Record<string, B> = {
  brooklyn: {
    name: "Brooklyn", slug: "brooklyn",
    housing: "Brooklyn mixes brownstone and brick rowhouses (Park Slope, Bed-Stuy, Crown Heights, Fort Greene) with brick and frame one- and two-family houses in Bay Ridge, Bensonhurst, Canarsie and Marine Park, plus prewar walk-ups and co-ops.",
    landmarks: "Brooklyn has many historic districts, including Park Slope, Brooklyn Heights, Fort Greene and Bedford-Stuyvesant, where exterior work needs Landmarks Preservation Commission approval.",
    flood: "Low-lying shoreline areas such as Canarsie, Sheepshead Bay, Gerritsen Beach and Coney Island were hit hard by Hurricane Sandy and sit in flood zones.",
    notes: {
      roofing: "Rowhouse blocks in Brooklyn mostly have flat roofs behind parapets, so most of our Brooklyn roofing is flat-roof repair, replacement and flashing at shared party-wall parapets. Detached homes in southern Brooklyn add pitched shingle roofs.",
      masonry: "Brooklyn masonry is dominated by brick rowhouse fronts, brownstone facades and stoops, and the parapets and chimneys on top of them.",
      "brick-pointing": "Brick rowhouses and two-family homes across Brooklyn were built with soft lime mortar that weathers out of the joints; repointing with a compatible mortar is one of the most common repairs here.",
      brownstone: "Brownstone fronts and stoops line much of Park Slope, Bed-Stuy, Crown Heights, Clinton Hill and Prospect Heights. The stone delaminates and crumbles as water gets behind the face.",
      stucco: "Stucco in Brooklyn is mostly on side and rear walls of rowhouses, on frame houses in southern Brooklyn, and as a finish over old brick. Cracks let water reach the masonry behind it.",
      sidewalk: "Brooklyn's tree-lined blocks see a lot of root-lifted flags, and DOT inspects sidewalks in front of properties when buildings sell or complaints are made.",
      pavers: "Brooklyn backyards are small and often enclosed by neighbors' walls, so drainage and access through the house or alley shape every patio job.",
      waterproofing: "Brooklyn basements leak through old brick and rubble foundations, at front areaways under stoops, and in low-lying flood-zone neighborhoods.",
      painting: "Brooklyn painting work runs from prewar apartment interiors with plaster walls to rowhouse trim, cornices and fire escapes.",
      ll11: "Brooklyn has many apartment buildings taller than six stories, especially in Downtown Brooklyn, Brooklyn Heights, Flatbush and along Ocean Parkway, which fall under FISP inspections.",
    },
  },
  queens: {
    name: "Queens", slug: "queens",
    housing: "Queens is mostly detached and semi-attached one- and two-family houses, many with stucco or brick fronts, plus brick rowhouses in Ridgewood and Middle Village and garden-apartment and high-rise co-ops in Forest Hills, Jackson Heights and Bayside.",
    landmarks: "Historic districts in Queens include parts of Jackson Heights, Ridgewood, Douglaston Hill and Addisleigh Park.",
    flood: "Howard Beach, Broad Channel, the Rockaways and parts of Hamilton Beach sit in flood zones and saw heavy Sandy damage.",
    notes: {
      roofing: "Queens has more pitched shingle roofs than most of the city on its detached houses, alongside flat roofs on attached homes and apartment buildings.",
      masonry: "Queens masonry work centers on brick-front attached houses, front steps and retaining walls, and stone and brick on detached homes.",
      "brick-pointing": "Brick attached houses in Ridgewood, Middle Village, Woodhaven and Jackson Heights commonly need repointing as the original mortar wears out.",
      stucco: "Stucco is common on Queens houses, especially Tudor-style and Mediterranean-style homes. Cracking and failed patches are the usual problems.",
      sidewalk: "Queens property owners maintain long frontages on corner lots and driveway aprons, which adds up when DOT issues a sidewalk notice.",
      pavers: "Queens houses have more yard and driveway space than most of the city, so paver patios, walkways and driveways are common projects.",
      waterproofing: "Queens basements leak through block foundations, at window wells, and from high groundwater in low-lying neighborhoods.",
      painting: "Queens painting covers house exteriors, trim and stucco, plus co-op and apartment interiors.",
    },
  },
  bronx: {
    name: "the Bronx", slug: "bronx",
    housing: "The Bronx has large prewar walk-up and elevator apartment buildings in the South and West Bronx, one- and two-family houses in Throgs Neck, Morris Park, Pelham Bay and Williamsbridge, and co-ops and large houses in Riverdale.",
    landmarks: "Historic districts in the Bronx include the Grand Concourse, Mott Haven and parts of Riverdale and Fieldston.",
    flood: "Shoreline areas such as City Island, Throgs Neck and parts of Soundview are in flood zones.",
    notes: {
      roofing: "Most Bronx apartment buildings and attached houses have flat roofs with parapets; detached houses in the East Bronx add shingle roofs.",
      masonry: "Bronx masonry is heavy on apartment-building facades, parapets and lintels, plus brick and stone on one- and two-family homes.",
      "brick-pointing": "Large brick apartment buildings across the Bronx need repointing on facades and parapets, often as part of FISP repairs.",
      stucco: "Stucco in the Bronx is common on houses in the East Bronx and on rear walls of attached homes.",
      sidewalk: "Bronx owners frequently receive DOT sidewalk notices on busy commercial and residential blocks.",
      pavers: "Patio and walkway projects in the Bronx are concentrated in the house neighborhoods of the East and Northeast Bronx.",
      waterproofing: "Bronx basements in older buildings leak through stone and brick foundations; many water problems start at roofs and parapets above.",
      painting: "Bronx painting work is largely apartment turnover, common areas and fire escapes for multifamily owners.",
      ll11: "The Bronx has hundreds of apartment buildings taller than six stories along the Grand Concourse, in Riverdale and in the South Bronx, all subject to FISP.",
    },
  },
  manhattan: {
    name: "Manhattan", slug: "manhattan",
    housing: "Manhattan is dominated by prewar and postwar co-ops and condos, rental apartment buildings, and brownstone and rowhouse blocks in Harlem, the Upper West Side, the Upper East Side and the Village.",
    landmarks: "Manhattan has the city's largest share of landmarked buildings and historic districts, so exterior work frequently needs LPC approval.",
    flood: "Lower Manhattan and parts of the East Side waterfront are in flood zones.",
    notes: {
      roofing: "Manhattan roofs are almost all flat, often with bulkheads, water tanks, terraces and equipment, and access is through the building.",
      masonry: "Manhattan masonry work is facade, parapet, cornice and lintel repair on rowhouses and apartment buildings, often under FISP or LPC review.",
      "brick-pointing": "Brick facades on Manhattan apartment buildings and rowhouses need repointing; on landmarked buildings the mortar and joint profile must match.",
      brownstone: "Brownstone and rowhouse blocks in Harlem, the Upper West Side and the Upper East Side need stone repair, stoop restoration and refacing, much of it in historic districts.",
      stucco: "Stucco in Manhattan is mostly on rear facades, courtyards and parapets, and on some townhouse fronts.",
      sidewalk: "Manhattan sidewalks carry heavy foot traffic, and owners also maintain vault covers, cellar doors and curbs in front of their buildings.",
      waterproofing: "Manhattan leaks come from terraces and setbacks over apartments, facades, and below-grade spaces.",
      painting: "Manhattan painting is apartment interiors, lobbies and hallways, often under co-op and condo alteration rules and work-hour limits.",
      ll11: "Manhattan has the largest number of buildings over six stories, so most FISP filings, unsafe conditions and sidewalk sheds are here.",
    },
  },
  "staten-island": {
    name: "Staten Island", slug: "staten-island",
    housing: "Staten Island is mostly detached and semi-detached houses, many with vinyl siding or stucco, from older homes in St. George and Stapleton to newer construction on the South Shore.",
    landmarks: "Historic districts on Staten Island include St. George, Stapleton and parts of the North Shore.",
    flood: "The East and South Shore, including Midland Beach, South Beach, Oakwood and Great Kills, were badly damaged by Sandy and remain flood-prone.",
    notes: {
      roofing: "Staten Island has more pitched shingle roofs than any other borough, plus flat roofs on attached homes and commercial buildings.",
      masonry: "Staten Island masonry covers front steps, retaining walls on hilly North Shore lots, and brick and stone veneer on houses.",
      stucco: "Stucco is common on Staten Island houses, including newer construction where cracking and water entry around windows are frequent problems.",
      sidewalk: "Staten Island owners maintain sidewalks, curbs and driveway aprons on long suburban frontages.",
      pavers: "Larger lots on Staten Island make paver patios, walkways, driveways and retaining walls popular projects.",
      waterproofing: "Staten Island basements face high groundwater and flooding near the shore and runoff on hillside lots.",
      painting: "Staten Island painting is mainly house exteriors and trim, plus interiors.",
    },
  },
};

type Trade = {
  key: string; cat: string; catName: string; slug: (b: string) => string; label: string; kw: string;
  boroughs: string[]; services: string[]; links: { text: string; href: string }[];
  faq: (b: B) => { question: string; answer: string }[];
};

const TRADES: Trade[] = [
  { key: "roofing", cat: "roofing-services", catName: "Roofing", slug: (b) => `roofing-${b}`, label: "Roofing Contractor", kw: "roofing contractor",
    boroughs: ["brooklyn", "queens", "bronx", "staten-island", "manhattan"],
    services: ["Flat roof repair and replacement (TPO, EPDM, torch-down)", "Roof leak repair and flashing", "Shingle roof repair and replacement", "Roof coatings and inspections"],
    links: [L("Flat roofing", `${S}/roofing-services/flat-roofing`), L("Roof leak repair", `${S}/roofing-services/roof-leakage-repair`), L("Emergency roof repair", `${S}/roofing-services/emergency-roof-repair`)],
    faq: (b) => [{ question: `Do I need a permit to replace a roof in ${b.name}?`, answer: "Many roof replacements need a DOB permit, especially when the deck or structure is involved. We tell you what your job needs." }, { question: "Can you repair rather than replace?", answer: "Often. We check the roof and tell you plainly whether a repair will last." }] },
  { key: "masonry", cat: "masonry-work", catName: "Masonry", slug: (b) => `masonry-${b}`, label: "Masonry Contractor", kw: "masonry contractor",
    boroughs: ["brooklyn", "queens", "bronx", "staten-island", "manhattan"],
    services: ["Brick pointing and brick replacement", "Parapet, lintel and chimney repair", "Stoop and step repair", "Facade restoration and retaining walls"],
    links: [L("Brick pointing", `${S}/masonry-work/brick-grinding-pointing`), L("Parapet wall repair", `${S}/masonry-work/parapet-wall`), L("Facade restoration", `${S}/masonry-work/facade-restoration`)],
    faq: (b) => [{ question: `How do I know if my ${b.name} building needs masonry work?`, answer: "Look for open or crumbling mortar joints, cracked brick, rust stains at lintels, leaning parapets and leaks on top floors." }, { question: "Does masonry work need a permit?", answer: "Pointing usually does not; structural repairs, rebuilds and sidewalk protection often do." }] },
  { key: "brick-pointing", cat: "masonry-work", catName: "Masonry", slug: (b) => `brick-pointing-${b}`, label: "Brick Pointing", kw: "brick pointing",
    boroughs: ["brooklyn", "bronx", "queens", "manhattan"],
    services: ["Grinding out failed mortar joints", "Repointing with mortar matched to the brick", "Replacing cracked and spalled brick", "Sealing where appropriate"],
    links: [L("Brick pointing service", `${S}/masonry-work/brick-grinding-pointing`), L("When to repoint brick", "/blog/when-to-repoint-brick"), L("Brick replacement", `${S}/masonry-work/brick-replacement`)],
    faq: (b) => [{ question: `How often does brick need pointing in ${b.name}?`, answer: "Well-done pointing typically lasts decades; exposed parapets and chimneys wear faster." }, { question: "Why does mortar type matter?", answer: "Mortar harder than the brick can crack the brick faces. Older buildings need a softer, compatible mix." }] },
  { key: "brownstone", cat: "masonry-work", catName: "Masonry", slug: (b) => `brownstone-restoration-${b}`, label: "Brownstone Restoration", kw: "brownstone restoration",
    boroughs: ["brooklyn", "manhattan"],
    services: ["Brownstone patching with tinted restoration mortar", "Full refacing of failed fronts", "Stoop restoration", "Cornice, lintel and sill repair"],
    links: [L("Brownstone restoration", "/brownstone-restoration"), L("Why brownstone crumbles", "/blog/why-brownstone-crumbles"), L("Patch vs reface", "/blog/brownstone-patch-vs-reface")],
    faq: (b) => [{ question: `Do I need LPC approval for brownstone work in ${b.name}?`, answer: "If the building is landmarked or in a historic district, yes. We prepare samples and scope for the application." }, { question: "Patch or reface?", answer: "Patching suits isolated damage; refacing makes sense when the face is failing across large areas." }] },
  { key: "stucco", cat: "stucco", catName: "Stucco", slug: (b) => `stucco-${b}`, label: "Stucco Contractor", kw: "stucco contractor",
    boroughs: ["brooklyn", "queens", "bronx", "staten-island", "manhattan"],
    services: ["Stucco crack and patch repair", "Full stucco removal and re-stucco", "Color-matched finish coats", "EIFS repair"],
    links: [L("Stucco repair", `${S}/stucco/stucco-repair`), L("Stucco vs EIFS", "/blog/stucco-vs-eifs"), L("EIFS systems", `${S}/stucco/eifs-systems`)],
    faq: (b) => [{ question: `Can cracked stucco on my ${b.name} house be patched?`, answer: "Small cracks can. Widespread cracking or hollow-sounding areas usually mean water is behind it and larger sections need replacing." }, { question: "Will a patch match?", answer: "We tint the finish coat to match; an exact match on weathered stucco sometimes means recoating the whole wall." }] },
  { key: "sidewalk", cat: "sidewalk", catName: "Sidewalk", slug: (b) => `sidewalk-${b}`, label: "Sidewalk Contractor", kw: "sidewalk contractors",
    boroughs: ["brooklyn", "queens", "bronx", "manhattan", "staten-island"],
    services: ["DOT sidewalk violation repairs", "Sidewalk flag replacement", "Curb and driveway apron work", "DOT permits and documentation"],
    links: [L("Sidewalk violation removal", `${S}/concrete-services/sidewalk-violation-removal`), L("NYC sidewalk violation guide", "/blog/nyc-sidewalk-violation-guide"), L("Sidewalk hub", `${S}/sidewalk`)],
    faq: (b) => [{ question: `Who is responsible for sidewalks in ${b.name}?`, answer: "In NYC, the adjacent property owner is generally responsible for maintaining the sidewalk; some one- to three-family homes are exempt for City tree root damage." }, { question: "Do you pull the DOT permit?", answer: "Yes, sidewalk work is done under a DOT permit." }] },
  { key: "pavers", cat: "masonry-work", catName: "Masonry", slug: (b) => `pavers-patios-${b}`, label: "Paver Patios", kw: "paver patio",
    boroughs: ["queens", "staten-island", "brooklyn", "bronx"],
    services: ["Paver and stone patios", "Walkways and driveways", "Base preparation and drainage", "Steps and seat walls"],
    links: [L("Patios", `${S}/masonry-work/patios`), L("Pavers vs concrete patio", "/blog/pavers-vs-concrete-patio"), L("Backyard renovation", `${S}/masonry-work/backyard-renovation`)],
    faq: (b) => [{ question: `How long does a paver patio take in ${b.name}?`, answer: "Most residential patios take days, not weeks; access and excavation are the main variables." }, { question: "Why do pavers sink?", answer: "Usually a thin or poorly compacted base, or water collecting under the patio." }] },
  { key: "waterproofing", cat: "waterproofing", catName: "Waterproofing", slug: (b) => `waterproofing-${b}`, label: "Waterproofing Contractor", kw: "waterproofing contractor",
    boroughs: ["brooklyn", "queens", "bronx", "manhattan", "staten-island"],
    services: ["Basement and foundation waterproofing", "Leak detection", "Exterior wall and parapet waterproofing", "Terrace and balcony membranes"],
    links: [L("Basement waterproofing", `${S}/waterproofing/basement-waterproofing`), L("Leak detection", `${S}/waterproofing/leak-detection`), L("Why is my wall leaking?", "/blog/why-is-my-wall-leaking")],
    faq: (b) => [{ question: `Why does my ${b.name} basement leak only in heavy rain?`, answer: "Usually overflowing gutters, grading toward the house, or water building up against the foundation." }, { question: "Inside or outside waterproofing?", answer: "Exterior work stops water at the wall; interior drainage manages it once inside. Access often decides." }] },
  { key: "painting", cat: "painting", catName: "Painting", slug: (b) => `painting-${b}`, label: "Painting Contractor", kw: "painting contractor",
    boroughs: ["manhattan", "brooklyn", "queens", "bronx", "staten-island"],
    services: ["Apartment and interior painting", "Plaster and drywall repair", "Exterior painting and trim", "Common areas and fire escapes"],
    links: [L("Interior painting", `${S}/painting/interior-painting`), L("Apartment painting", `${S}/painting/apartment-painting`), L("Painting hub", `${S}/painting`)],
    faq: (b) => [{ question: `Do you paint occupied apartments in ${b.name}?`, answer: "Yes. Furniture is moved and covered, and rooms are done in sequence." }, { question: "What about lead paint?", answer: "Pre-1978 buildings are worked with lead-safe practices under the EPA RRP rule." }] },
  { key: "ll11", cat: "violations", catName: "Violations", slug: (b) => `local-law-11-${b}`, label: "Local Law 11 Repairs", kw: "local law 11",
    boroughs: ["manhattan", "brooklyn", "bronx"],
    services: ["Repairs for unsafe and SWARMP conditions", "Brick, terra cotta and stone facade repair", "Parapet and cornice repair", "Coordination with your QEWI and sidewalk sheds"],
    links: [L("Local Law 11 repairs", `${S}/violations/local-law-11`), L("Local Law 11 guide", "/blog/local-law-11-nyc-fisp-guide"), L("Sidewalk sheds", `${S}/violations/sidewalk-sheds`)],
    faq: (b) => [{ question: `Which ${b.name} buildings fall under Local Law 11?`, answer: "Buildings taller than six stories must have facades inspected periodically by a QEWI under FISP. Local Law 49 of 2025 lets DOB set a 6- to 12-year inspection interval by rule from October 1, 2026, so check DOB for your building's current cycle." }, { question: "Do you do the inspection?", answer: "The inspection is done by a QEWI (licensed architect or engineer). We carry out the repairs." }] },
];

const localPages: Record<string, LocalPage> = {};
for (const t of TRADES) for (const bs of t.boroughs) {
  const b = BOROUGHS[bs];
  const nm = b.name.replace(/^the /, "");
  const path = `${S}/${t.cat}/${t.slug(bs)}`;
  const note = b.notes[t.key] || "";
  localPages[path] = {
    path, borough: bs, parent: { name: t.catName, href: `${S}/${t.cat}` },
    seoTitle: `${t.label} ${nm} NY | Mega Contracting`.slice(0, 60),
    metaDescription: `${t.label} in ${b.name}, NY: ${t.services.slice(0, 3).join(", ").toLowerCase()}. Work matched to ${nm} buildings. Written estimate.`,
    h1: `${t.label} in ${b.name}`,
    primaryKeyword: `${t.kw} ${nm.toLowerCase()}`,
    intro: note,
    blocks: [
      { h2: `${t.label.replace(/ Contractor$/, "")} services in ${b.name}`, list: t.services.map((text) => ({ text })) },
      { h2: `${nm} buildings`, paragraphs: [b.housing] },
      ...(t.key === "brownstone" || t.key === "masonry" || t.key === "brick-pointing" || t.key === "ll11" ? [{ h2: "Landmarks", paragraphs: [b.landmarks] }] : []),
      ...(t.key === "waterproofing" || t.key === "pavers" || t.key === "sidewalk" ? [{ h2: "Water and flood zones", paragraphs: [b.flood] }] : []),
      { h2: "How we work", steps: [{ text: "Visit and inspect the building." }, { text: "Written, itemized estimate with scope and any permits." }, { text: "Work done, site cleaned, photos of the finished job." }] },
    ],
    faqs: t.faq(b),
    related: [...t.links, L(`All services in ${b.name}`, `/locations/${bs}`)],
    checkBeforePublishing: [`Owner: add a real ${t.label.toLowerCase()} project in ${b.name} with photos.`],
  };
}
export { localPages };

// ─── NEIGHBORHOODS ──────────────────────────────────────────────────────────
type N = [string, string, string, string, string[]]; // borough, slug, name, housing, trade keys
const NB: N[] = [
  ["brooklyn", "canarsie-flatlands-marine-park", "Canarsie, Flatlands and Marine Park", "Mostly brick and frame one- and two-family houses and attached rowhouses, many with flat roofs, stucco or brick fronts and small yards. Parts of Canarsie and Marine Park are low-lying and flood-prone.", ["roofing", "waterproofing", "stucco"]],
  ["brooklyn", "bay-ridge", "Bay Ridge", "Limestone and brick rowhouses, detached houses near Shore Road, and prewar apartment buildings and co-ops along the avenues.", ["masonry", "roofing", "painting"]],
  ["brooklyn", "bensonhurst", "Bensonhurst", "Attached brick two- and three-family houses and semi-detached homes, often with stucco and brick fronts, front stoops and small paved yards.", ["masonry", "stucco", "sidewalk"]],
  ["brooklyn", "sheepshead-bay", "Sheepshead Bay", "A mix of bungalows, attached houses and apartment buildings near the water; parts of the neighborhood flooded during Sandy.", ["waterproofing", "roofing", "stucco"]],
  ["brooklyn", "park-slope", "Park Slope", "Brownstone and brick rowhouses, many in the Park Slope Historic District, plus prewar apartment buildings and co-ops.", ["brownstone", "masonry", "painting"]],
  ["brooklyn", "bedford-stuyvesant", "Bedford-Stuyvesant", "Long blocks of brownstone and brick rowhouses, much of it in historic districts, with stoops, cornices and iron railings.", ["brownstone", "masonry", "roofing"]],
  ["brooklyn", "bushwick", "Bushwick", "Frame and brick rowhouses, many clad in siding or stucco, and converted industrial buildings.", ["roofing", "stucco", "painting"]],
  ["queens", "queens-village", "Queens Village", "Detached and semi-detached one- and two-family houses, many Tudor and colonial-style with stucco, brick and shingle roofs.", ["roofing", "stucco", "pavers"]],
  ["queens", "bayside", "Bayside", "Detached houses on larger lots, garden-apartment co-ops and some newer construction.", ["pavers", "roofing", "painting"]],
  ["queens", "howard-beach-south-ozone-park", "Howard Beach and South Ozone Park", "Detached and attached one- and two-family houses; Howard Beach is low-lying and flooded badly during Sandy.", ["waterproofing", "roofing", "sidewalk"]],
  ["queens", "flushing", "Flushing", "A mix of detached houses, apartment buildings and dense commercial blocks.", ["masonry", "painting", "sidewalk"]],
  ["queens", "jamaica", "Jamaica", "Detached and attached houses in Jamaica Estates, Hollis and South Jamaica, plus commercial buildings downtown.", ["roofing", "stucco", "waterproofing"]],
  ["queens", "fresh-meadows", "Fresh Meadows", "Detached and semi-detached houses and garden-apartment complexes.", ["pavers", "roofing", "painting"]],
  ["queens", "ridgewood", "Ridgewood", "Blocks of brick rowhouses built in the early 1900s, much of it landmarked in several historic districts.", ["brick-pointing", "masonry", "roofing"]],
  ["bronx", "throgs-neck", "Throgs Neck", "Detached and attached houses near the water, with some flood-prone shoreline streets.", ["roofing", "waterproofing", "pavers"]],
  ["bronx", "williamsbridge-baychester", "Williamsbridge and Baychester", "Frame and brick one- and two-family houses and some apartment buildings.", ["roofing", "stucco", "sidewalk"]],
  ["bronx", "riverdale", "Riverdale", "Large detached houses on hilly lots, co-op apartment buildings and high-rises subject to FISP.", ["ll11", "masonry", "waterproofing"]],
  ["bronx", "morris-park", "Morris Park", "Attached and detached brick and stucco houses on residential side streets.", ["masonry", "stucco", "pavers"]],
  ["staten-island", "great-kills", "Great Kills", "Detached houses on the South Shore, many with siding or stucco and shingle roofs; some areas near the shore are flood-prone.", ["roofing", "stucco", "waterproofing"]],
  ["staten-island", "south-beach-willowbrook", "South Beach and Willowbrook", "Houses close to the East Shore, which flooded during Sandy, and detached houses inland in Willowbrook.", ["waterproofing", "roofing", "pavers"]],
  ["staten-island", "st-george-stapleton", "St. George and Stapleton", "Older North Shore houses on hills, some in historic districts, with retaining walls and steep lots.", ["masonry", "painting", "roofing"]],
  ["manhattan", "harlem", "Harlem", "Brownstone and brick rowhouses, many in historic districts, plus prewar apartment buildings subject to FISP.", ["brownstone", "masonry", "ll11"]],
  ["manhattan", "upper-west-side", "Upper West Side", "Rowhouses on the side streets, prewar co-ops on the avenues, and many landmarked buildings.", ["brownstone", "painting", "ll11"]],
];
const tradeLink = (key: string, bs: string) => {
  const t = TRADES.find((x) => x.key === key)!;
  const bb = t.boroughs.includes(bs) ? bs : t.boroughs[0];
  const p = `${S}/${t.cat}/${t.slug(bb)}`;
  return L(`${t.label} in ${BOROUGHS[bb].name}`, p);
};

export const neighborhoodPages: Record<string, LocalPage> = Object.fromEntries(NB.map(([bs, slug, name, housing, keys]) => {
  const b = BOROUGHS[bs];
  const path = `/locations/${bs}/${slug}`;
  const nm = b.name.replace(/^the /, "");
  return [path, {
    path, borough: bs, parent: { name: nm, href: `/locations/${bs}` },
    seoTitle: `Contractor in ${name}, ${nm} | Mega Contracting`.length <= 60 ? `Contractor in ${name}, ${nm} | Mega Contracting` : `Contractor in ${name}, ${nm}`,
    metaDescription: `Contractor serving ${name}, ${nm}: roofing, masonry, stucco, waterproofing, sidewalks and renovation for local homes and buildings. Written estimate.`,
    h1: `Contractor in ${name}, ${nm}`,
    primaryKeyword: `contractor ${name.split(/,| and /)[0].toLowerCase()}`,
    intro: `We work on homes and buildings in ${name}. ${housing}`,
    blocks: [
      { h2: `Common work in ${name}`, links: keys.map((k) => tradeLink(k, bs)) },
      { h2: `About ${b.name}`, paragraphs: [b.housing, b.landmarks] },
      { h2: "How we work", steps: [{ text: "Visit and inspect." }, { text: "Written, itemized estimate." }, { text: "Permits where required, then the work." }] },
    ],
    faqs: [
      { question: `Do you work in ${name}?`, answer: `Yes. ${name} is part of our regular ${b.name} service area.` },
      { question: "Is my building landmarked?", answer: "Check the LPC map or ask us; exterior work on landmarked buildings needs approval." },
    ],
    related: [L(`All services in ${b.name}`, `/locations/${bs}`), L("Free estimate", "/free-estimate")],
    checkBeforePublishing: [`Owner: add a real job in ${name} (photos, scope) and confirm the neighborhood is served.`],
  } as LocalPage];
}));

// Cross-links (strategy: trade-in-borough pages link across to the same trade elsewhere; neighborhoods to neighbors).
for (const t of TRADES) {
  const paths = t.boroughs.map((bs) => `${S}/${t.cat}/${t.slug(bs)}`);
  for (const p of paths) {
    const others = paths.filter((x) => x !== p).map((x) => L(localPages[x].h1, x));
    localPages[p].blocks.push({ h2: `${t.label} in other boroughs`, links: others });
  }
}
for (const p of Object.values(neighborhoodPages)) {
  const near = Object.values(neighborhoodPages).filter((x) => x.borough === p.borough && x.path !== p.path).map((x) => L(x.h1.replace(/^Contractor in /, ""), x.path));
  if (near.length) p.blocks.push({ h2: "Nearby neighborhoods", links: near });
}
