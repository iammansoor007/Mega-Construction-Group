import Link from "next/link";

const linkCls = "text-red-600 font-semibold underline underline-offset-2 hover:text-red-700";

type Borough = {
  slug: string;
  name: string;
  heading: string;
  body: string[];
  links: { href: string; text: string }[];
};

const boroughGuide: Borough[] = [
  {
    slug: "bronx",
    name: "Bronx",
    heading: "Bronx: pre-war walk-ups, rowhouses and rental buildings",
    body: [
      "Our office is in the northeast Bronx, so this is the housing stock we see most. Five- and six-story pre-war walk-ups line the Grand Concourse, Mott Haven, Highbridge and Fordham. Brick rowhouses and two-family attached houses fill Morris Park, Pelham Bay, Throggs Neck and Williamsbridge, and Riverdale and Country Club have detached houses on larger lots.",
      "On the walk-ups the trouble usually starts at the top: parapets with open joints and loose coping stones, failed flashing at the bulkhead, and roof drains that back up after a heavy storm. Lower down, rusted fire escapes and cracked lintels show up on the same buildings. Many of these are rentals, so HPD violations and DOT sidewalk notices often arrive alongside the physical repair. On the attached houses, the shared flat roof and the brick party wall are where most leaks begin.",
    ],
    links: [
      { href: "/locations/bronx", text: "Bronx contractor page" },
      { href: "/services/masonry-work/brick-pointing-bronx", text: "brick pointing in the Bronx" },
      { href: "/services/violations/hpd-violations", text: "HPD violation repairs" },
    ],
  },
  {
    slug: "brooklyn",
    name: "Brooklyn",
    heading: "Brooklyn: brownstones, limestone rows and frame houses",
    body: [
      "Park Slope, Bedford-Stuyvesant, Fort Greene, Clinton Hill, Prospect Heights and Crown Heights are dense with 19th-century brownstone and limestone rowhouses. Brownstone is a soft sandstone. It was often laid with the bedding plane facing out, so the face peels away in sheets once water gets behind it, and the stoop and cornice usually go first. Patching it with hard cement mortar speeds the damage up, which is why the mortar and patching mix matter as much as the labor.",
      "Large parts of these neighborhoods are designated historic districts, so facade, stoop, window and areaway work there generally needs Landmarks Preservation Commission approval before a DOB permit. Further south, in Flatbush, Midwood and Bay Ridge, the mix shifts to wood-frame houses with siding, detached homes and brick semi-attached houses with driveways.",
    ],
    links: [
      { href: "/locations/brooklyn", text: "Brooklyn contractor page" },
      { href: "/services/masonry-work/brownstone-restoration-brooklyn", text: "brownstone restoration in Brooklyn" },
      { href: "/services/masonry-work/landmark-facade-restoration", text: "landmark facade work" },
    ],
  },
  {
    slug: "manhattan",
    name: "Manhattan",
    heading: "Manhattan: co-ops, tenements and landmark districts",
    body: [
      "Most Manhattan work happens inside a co-op or condo, or on a building old enough to fall under facade inspection rules. On the Upper West Side and Upper East Side, a kitchen or bathroom job runs under the building's alteration agreement: the board and its engineer review the plans, insurance certificates have to name the right parties, and work hours are set by the building. In the East Village, Lower East Side and Harlem, five-story tenements and brownstones need the same roof, parapet and pointing work as their Bronx and Brooklyn cousins.",
      "Buildings taller than six stories go through the Local Law 11 (FISP) facade inspection cycle, and an unsafe finding usually means a sidewalk shed until the repairs are done. Greenwich Village, SoHo, the Upper West Side and much of Harlem include historic districts, so exterior changes there are reviewed by LPC.",
    ],
    links: [
      { href: "/locations/manhattan", text: "Manhattan contractor page" },
      { href: "/services/violations/local-law-11-manhattan", text: "Local Law 11 repairs in Manhattan" },
      { href: "/services/home-renovation/co-op-condo-renovation", text: "co-op and condo renovation" },
    ],
  },
  {
    slug: "queens",
    name: "Queens",
    heading: "Queens: attached rows, garden co-ops and detached homes",
    body: [
      "Queens has more variety than any other borough. Ridgewood and Glendale have long rows of attached brick houses with one continuous flat roof, so a leak in one house can start on a neighbor's section. Jackson Heights and Sunnyside have garden apartment co-ops. Astoria, Woodside and Middle Village have semi-attached two-family houses, and Bayside, Whitestone, Douglaston and Fresh Meadows are mostly detached homes with shingle roofs, driveways and backyards.",
      "The requests follow the buildings: flat roof and coping work on the attached rows, basement waterproofing where the water table is high or the yard slopes toward the house, stucco and brick steps on the semi-attached houses, and driveway, patio and sidewalk replacement on detached lots.",
    ],
    links: [
      { href: "/locations/queens", text: "Queens contractor page" },
      { href: "/services/roofing-services/roofing-queens", text: "roofing in Queens" },
      { href: "/services/waterproofing/waterproofing-queens", text: "waterproofing in Queens" },
    ],
  },
  {
    slug: "staten-island",
    name: "Staten Island",
    heading: "Staten Island: detached houses, hillsides and shoreline",
    body: [
      "Staten Island is mostly detached and semi-detached houses, many of them wood-frame with siding or stucco and pitched shingle roofs. On the hills of Grymes Hill, Todt Hill and Emerson Hill, retaining walls, drainage and steep driveways are a regular part of the work. On the east and south shore, in Midland Beach, New Dorp Beach, Oakwood and Tottenville, many lots sit in FEMA flood zones, which affects how a basement, foundation or ground-floor renovation is designed and permitted.",
      "Typical jobs here are shingle roof replacement, gutter and flashing repairs, stucco repair, retaining walls, and concrete driveways and walkways. Pre-war masonry work is less common than in the other boroughs.",
    ],
    links: [
      { href: "/locations/staten-island", text: "Staten Island contractor page" },
      { href: "/services/roofing-services/shingle-roofing", text: "shingle roofing" },
      { href: "/services/masonry-work/retaining-walls", text: "retaining walls" },
    ],
  },
];

const symptomGuide: { symptom: string; start: { href: string; text: string }[] }[] = [
  {
    symptom: "Water stains on the top-floor ceiling, or leaks that start during rain",
    start: [
      { href: "/services/roofing-services/roof-leakage-repair", text: "roof leak repair" },
      { href: "/services/roofing-services/flat-roofing", text: "flat roofing" },
    ],
  },
  {
    symptom: "Damp walls, peeling paint or leaks along an outside wall on lower floors",
    start: [
      { href: "/services/masonry-work/brick-grinding-pointing", text: "brick pointing" },
      { href: "/services/masonry-work/parapet-wall", text: "parapet walls" },
      { href: "/services/waterproofing/exterior-wall-waterproofing", text: "exterior wall waterproofing" },
    ],
  },
  {
    symptom: "Water in the basement or cellar",
    start: [
      { href: "/services/waterproofing/basement-waterproofing", text: "basement waterproofing" },
      { href: "/services/waterproofing/foundation-waterproofing", text: "foundation waterproofing" },
    ],
  },
  {
    symptom: "A violation notice in the mail or posted on the building",
    start: [
      { href: "/services/violations", text: "violation repairs (DOB, HPD, ECB/OATH)" },
      { href: "/services/concrete-services/sidewalk-violation-removal", text: "DOT sidewalk violations" },
    ],
  },
  {
    symptom: "A FISP report with unsafe or SWARMP conditions",
    start: [
      { href: "/services/violations/local-law-11", text: "Local Law 11 repairs" },
      { href: "/services/masonry-work/facade-restoration", text: "facade restoration" },
    ],
  },
  {
    symptom: "Cracked stucco, crumbling brownstone or spalling brick",
    start: [
      { href: "/services/stucco/stucco-repair", text: "stucco repair" },
      { href: "/brownstone-restoration", text: "brownstone restoration" },
      { href: "/services/masonry-work/brick-replacement", text: "brick replacement" },
    ],
  },
  {
    symptom: "A kitchen, bathroom, basement or full apartment renovation",
    start: [
      { href: "/services/home-renovation", text: "home renovation" },
      { href: "/services/home-renovation/gut-renovation", text: "gut renovation" },
    ],
  },
];

function LinkList({ links }: { links: { href: string; text: string }[] }) {
  return (
    <>
      {links.map((l, i) => (
        <span key={l.href}>
          {i > 0 && (i === links.length - 1 ? " and " : ", ")}
          <Link href={l.href} className={linkCls}>{l.text}</Link>
        </span>
      ))}
    </>
  );
}

export default function BoroughGuide() {
  return (
    <section className="mb-16 space-y-14">
      {/* Borough by borough */}
      <div className="max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-heading mb-4">
          General Contractor in All 5 Boroughs: What the Work Looks Like in Each
        </h2>
        <div className="space-y-4 text-base text-gray-600 leading-relaxed font-normal">
          <p>
            A contractor in NYC is really working in five different building markets. A roof leak on a Bronx walk-up, a Brooklyn brownstone and a Staten Island ranch house has three different causes and three different fixes. Here is what we work on in each borough, tied to the buildings that are actually there.
          </p>
        </div>

        <div className="mt-8 space-y-10">
          {boroughGuide.map((b) => (
            <div key={b.slug} className="pl-5 border-l-2 border-red-600/30">
              <h3 className="text-xl font-bold text-gray-900 font-heading mb-3">{b.heading}</h3>
              <div className="space-y-3 text-base text-gray-600 leading-relaxed font-normal">
                {b.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <p className="text-sm">
                  Start here: <LinkList links={b.links} />.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Choosing the right service page */}
      <div className="max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-heading mb-4">
          Which Service Page Should You Start With?
        </h2>
        <div className="space-y-4 text-base text-gray-600 leading-relaxed font-normal">
          <p>
            Start with what you can see, not with what you think the repair is. A ceiling stain two floors below the roof is often a parapet or a window, not the roof itself. Use the list below to find the right page, then check the borough page for the permits and building types that apply where you are.
          </p>
        </div>
        <ul className="mt-6 divide-y divide-gray-100 border-y border-gray-100">
          {symptomGuide.map((s) => (
            <li key={s.symptom} className="py-4 grid sm:grid-cols-2 gap-2 sm:gap-6">
              <span className="text-sm font-semibold text-gray-900">{s.symptom}</span>
              <span className="text-sm text-gray-600">
                <LinkList links={s.start} />
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* What changes and what stays the same */}
      <div className="max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-heading mb-4">
          Do NYC Building Rules Change From Borough to Borough?
        </h2>
        <div className="space-y-4 text-base text-gray-600 leading-relaxed font-normal">
          <p>
            The rules themselves are citywide. The Department of Buildings issues permits the same way in every borough, DOT handles sidewalk permits and violations everywhere, and the Landmarks Preservation Commission reviews exterior work in historic districts across the city. What changes is how often each rule applies. Landmark review comes up constantly in brownstone Brooklyn, Harlem and lower Manhattan and rarely in eastern Queens. Facade inspection under Local Law 11 mostly affects the taller buildings of Manhattan and the Bronx. Flood zone requirements matter most on the Staten Island shore and in parts of southern Brooklyn and Queens.
          </p>
          <p>
            Owners are also responsible for the sidewalk in front of their property in every borough, which is why sidewalk violation work shows up on almost every borough page. If you own a building in a co-op or condo, the board&apos;s alteration agreement adds its own layer of approvals on top of any city permit.
          </p>
        </div>

        <div className="mt-8 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Do I need a different contractor for each borough?</h3>
            <p className="text-base text-gray-600 leading-relaxed font-normal">
              No. A licensed general contractor can work anywhere in the city, since DOB, DOT and LPC rules are the same in all five boroughs. What you want is a contractor who knows your building type, whether that is a brownstone, a pre-war walk-up or a detached frame house, and who lists the permits your specific job needs in the estimate.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">What license should a contractor in NYC have?</h3>
            <p className="text-base text-gray-600 leading-relaxed font-normal">
              For home improvement work on residential property, the city generally requires a Home Improvement Contractor license from the Department of Consumer and Worker Protection. Work that needs a DOB permit also needs a contractor registered with DOB for that type of work. Ask for the license numbers and an insurance certificate before you sign, and check them on the agencies&apos; websites. Ours are on the{" "}
              <Link href="/licenses" className={linkCls}>licenses page</Link>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
