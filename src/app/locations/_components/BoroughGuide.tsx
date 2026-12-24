import Link from "next/link";
import { ArrowRight, HelpCircle, MapPin, Search, ShieldCheck } from "lucide-react";
import { ContentHeading } from "@/components/content/ContentHeading";
import { inlineLinkCls } from "@/components/content/ContentLinks";
import { Reveal } from "@/components/content/motion";
import { pad2 } from "@/components/content/utils";

const linkCls = inlineLinkCls;
const linkClsLight = "font-semibold text-red-400 underline decoration-red-400/40 decoration-2 underline-offset-4 hover:text-red-300 hover:decoration-red-300 transition-colors";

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
      "We are based in the Bronx, and its buildings make up a big share of our jobs. Five- and six-story pre-war walk-ups stand along the Grand Concourse and fill Highbridge, Fordham and Mott Haven. Morris Park, Pelham Bay, Throggs Neck and Williamsbridge are mostly brick rowhouses and attached two-family homes, while Riverdale and Country Club have free-standing houses with more land around them.",
      "On the walk-ups the trouble usually starts at the top: parapets with open joints and loose coping stones, failed flashing at the bulkhead, and roof drains that back up after a heavy storm. Lower down, rusted fire escapes and cracked lintels show up on the same buildings. Many of these are rentals, so HPD violations and DOT sidewalk notices often arrive alongside the physical repair. On the attached houses, the shared flat roof and the brick party wall are where most leaks begin.",
    ],
    links: [
      { href: "/locations/bronx", text: "Bronx contractor page" },
      { href: "/services/masonry-work/brick-pointing-bronx", text: "Bronx repointing" },
      { href: "/services/violations/hpd-violations", text: "HPD violation repairs" },
    ],
  },
  {
    slug: "brooklyn",
    name: "Brooklyn",
    heading: "Brooklyn: brownstones, limestone rows and frame houses",
    body: [
      "Park Slope, Bedford-Stuyvesant, Fort Greene, Clinton Hill, Prospect Heights and Crown Heights are dense with 19th-century brownstone and limestone rowhouses. The stone is the weak point. Brownstone is a layered sandstone, often set with its bedding plane facing the street, so once moisture works in behind the face it comes away in sheets, and the stoop and cornice usually fail first. Hard cement patches speed the damage up, which is why the patching mix matters as much as the labor.",
      "Much of this area lies inside historic districts. Facade, stoop, window and areaway changes there need sign-off from the city's Landmarks Preservation Commission, and DOB generally waits for that approval before issuing a permit. Further south, in Flatbush, Midwood and Bay Ridge, the mix shifts to wood-frame houses with siding, detached homes and brick semi-attached houses with driveways.",
    ],
    links: [
      { href: "/locations/brooklyn", text: "Brooklyn contractor page" },
      { href: "/services/masonry-work/brownstone-restoration-brooklyn", text: "Brooklyn brownstone repair" },
      { href: "/services/masonry-work/landmark-facade-restoration", text: "landmark facade work" },
    ],
  },
  {
    slug: "manhattan",
    name: "Manhattan",
    heading: "Manhattan: co-ops, tenements and landmark districts",
    body: [
      "In Manhattan, most of our jobs are in cooperative and condominium buildings, on buildings tall enough for facade inspection rules, or both. A kitchen or bathroom on the Upper East or Upper West Side follows the alteration agreement: the board's engineer reviews the plans, insurance certificates have to name the right parties, and management sets the work hours. In the East Village, Lower East Side and Harlem, five-story tenements and brownstones need the same roof, parapet and pointing work as their Bronx and Brooklyn cousins.",
      "Anything over six stories is on the Local Law 11 (FISP) inspection cycle, and an unsafe finding usually means a sidewalk shed stays up until the repairs are done. Historic districts cover large parts of Greenwich Village, SoHo, Harlem and the Upper West Side, so exterior changes there go through LPC review.",
    ],
    links: [
      { href: "/locations/manhattan", text: "Manhattan contractor page" },
      { href: "/services/violations/local-law-11-manhattan", text: "Manhattan FISP repairs" },
      { href: "/services/home-renovation/co-op-condo-renovation", text: "co-op apartment renovation" },
    ],
  },
  {
    slug: "queens",
    name: "Queens",
    heading: "Queens: attached rows, garden co-ops and detached homes",
    body: [
      "Queens has more variety than any other borough. Ridgewood and Glendale have long rows of attached brick houses with one continuous flat roof, so a leak in one house can start on a neighbor's section. Jackson Heights and Sunnyside have garden apartment co-ops. Astoria, Woodside and Middle Village have semi-attached two-family houses, and in Bayside, Whitestone, Douglaston and Fresh Meadows the typical house is detached, with a shingle roof, a driveway and a backyard.",
      "The requests follow the buildings: flat roof and coping work on the attached rows, basement waterproofing where the water table is high or the yard slopes toward the house, stucco and brick steps on the semi-attached houses, and driveway, patio and sidewalk replacement on detached lots.",
    ],
    links: [
      { href: "/locations/queens", text: "Queens contractor page" },
      { href: "/services/roofing-services/roofing-queens", text: "Queens roof repair" },
      { href: "/services/waterproofing/waterproofing-queens", text: "Queens basement waterproofing" },
    ],
  },
  {
    slug: "staten-island",
    name: "Staten Island",
    heading: "Staten Island: detached houses, hillsides and shoreline",
    body: [
      "Most Staten Island homes are detached or share one wall with a neighbor, and many are wood-frame with siding or stucco under a pitched shingle roof. On Grymes Hill, Todt Hill and Emerson Hill, retaining walls, drainage and steep driveways are a regular part of the work. Along the east and south shores, in Oakwood, New Dorp Beach, Midland Beach and Tottenville, many properties fall inside FEMA flood zones, which shapes how a basement, foundation or ground-floor renovation is designed and permitted.",
      "Typical jobs here are shingle roof replacement, gutter and flashing repairs, stucco repair, retaining walls, and concrete driveways and walkways. Old brick and brownstone repair, a big part of our work elsewhere, comes up far less often here.",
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

function LinkList({ links, light = false }: { links: { href: string; text: string }[]; light?: boolean }) {
  return (
    <>
      {links.map((l, i) => (
        <span key={l.href}>
          {i > 0 && (i === links.length - 1 ? " and " : ", ")}
          <Link href={l.href} className={light ? linkClsLight : linkCls}>{l.text}</Link>
        </span>
      ))}
    </>
  );
}

export default function BoroughGuide() {
  return (
    <section className="mb-16 space-y-16 md:space-y-20">
      {/* Borough by borough */}
      <div>
        <div className="max-w-4xl">
          <ContentHeading title="General Contractor in All 5 Boroughs: What the Work Looks Like in Each" badge="Borough Guide" />
          <Reveal>
            <div className="space-y-4 text-base sm:text-lg text-gray-600 leading-relaxed font-normal">
              <p>
                A contractor in NYC is really working in five different building markets. A roof leak on a Bronx walk-up, a Brooklyn brownstone and a Staten Island ranch house has three different causes and three different fixes. Here is what we work on in each borough, tied to the buildings that are actually there.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {boroughGuide.map((b, i) => (
            <Reveal key={b.slug} delay={(i % 2) * 0.08} className={i === boroughGuide.length - 1 && boroughGuide.length % 2 ? "lg:col-span-2" : ""}>
              <div className="group h-full p-6 sm:p-8 rounded-2xl border border-gray-200 bg-white hover:border-red-500/40 hover:shadow-xl hover:bg-gradient-to-br hover:from-white hover:to-red-50/20 transition-all duration-300 flex flex-col">
                <div className="flex items-center justify-between mb-5" aria-hidden>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-red-600 text-[10px] font-bold uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" /> {b.name}
                  </span>
                  <span className="text-4xl font-black text-gray-100 group-hover:text-red-100 transition-colors select-none">{pad2(i + 1)}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 font-heading tracking-tight mb-4 group-hover:text-red-600 transition-colors">{b.heading}</h3>
                <div className="space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                  {b.body.map((p, k) => (
                    <p key={k}>{p}</p>
                  ))}
                </div>
                <p className="mt-6 pt-5 border-t border-gray-100 text-sm text-gray-700 leading-relaxed flex gap-2 items-start">
                  <ArrowRight aria-hidden className="w-4 h-4 mt-0.5 shrink-0 text-red-600" />
                  <span>
                    <span className="font-bold uppercase tracking-wider text-[11px] text-gray-900">Start here:</span> <LinkList links={b.links} />.
                  </span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Choosing the right service page */}
      <div>
        <div className="max-w-4xl">
          <ContentHeading title="Which Service Page Should You Start With?" badge="Start With the Symptom" />
          <Reveal>
            <div className="space-y-4 text-base sm:text-lg text-gray-600 leading-relaxed font-normal">
              <p>
                Start with what you can see, not with what you think the repair is. A ceiling stain two floors below the roof is often a parapet or a window, not the roof itself. Use the list below to find the right page, then check the borough page for the permits and building types that apply where you are.
              </p>
            </div>
          </Reveal>
        </div>
        <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {symptomGuide.map((s, i) => (
            <Reveal as="li" key={s.symptom} delay={(i % 2) * 0.06} y={16}>
              <div className="group h-full p-5 sm:p-6 rounded-2xl border border-gray-200 bg-white hover:border-red-500/40 hover:shadow-lg transition-all duration-300 flex gap-4">
                <div aria-hidden className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center bg-red-50 border border-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600 transition-all duration-300">
                  <Search className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <span className="block text-sm sm:text-base font-bold text-gray-900 leading-snug">{s.symptom}</span>
                  <span className="block text-sm text-gray-600 leading-relaxed">
                    <LinkList links={s.start} />
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* What changes and what stays the same */}
      <div className="relative overflow-hidden rounded-3xl bg-gray-950 text-white p-6 sm:p-10 lg:p-14">
        <div aria-hidden className="pointer-events-none absolute -top-24 right-[10%] h-[320px] w-[320px] rounded-full bg-red-600/20 blur-[120px]" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7">
            <ContentHeading title="Do NYC Building Rules Change From Borough to Borough?" badge="Permits & Rules" light />
            <Reveal>
              <div className="space-y-4 text-base text-gray-300 leading-relaxed font-normal">
                <p>
                  The rules themselves are citywide. The Department of Buildings issues permits the same way in every borough, DOT handles sidewalk permits and violations everywhere, and the Landmarks Preservation Commission reviews exterior work in historic districts across the city. What changes is how often each rule applies. Landmark review comes up constantly in brownstone Brooklyn, Harlem and lower Manhattan and rarely in eastern Queens. Facade inspection under Local Law 11 mostly affects the taller buildings of Manhattan and the Bronx. Flood zone requirements matter most on the Staten Island shore and in parts of southern Brooklyn and Queens.
                </p>
                <p>
                  Sidewalk upkeep falls on the property owner in every borough, which is why sidewalk violation work appears on almost every borough page. And for apartment owners in cooperative and condominium buildings, the board&apos;s alteration agreement adds its own layer of approvals on top of any city permit.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <Reveal x={24} y={0}>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.04] hover:border-red-500/50 transition-colors">
                <h3 className="text-lg font-bold text-white mb-2 flex gap-3 items-start">
                  <HelpCircle aria-hidden className="w-5 h-5 mt-0.5 shrink-0 text-red-400" />
                  <span>Do I need a different contractor for each borough?</span>
                </h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
                  No. A licensed general contractor can work anywhere in the city, since DOB, DOT and LPC rules are the same in all five boroughs. What you want is a contractor who knows your building type, whether that is a brownstone, a pre-war walk-up or a detached frame house, and who lists the permits your specific job needs in the estimate.
                </p>
              </div>
            </Reveal>
            <Reveal x={24} y={0} delay={0.1}>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.04] hover:border-red-500/50 transition-colors">
                <h3 className="text-lg font-bold text-white mb-2 flex gap-3 items-start">
                  <ShieldCheck aria-hidden className="w-5 h-5 mt-0.5 shrink-0 text-red-400" />
                  <span>What license should a contractor in NYC have?</span>
                </h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
                  For home improvement work on residential property, the city generally requires a Home Improvement Contractor license from the Department of Consumer and Worker Protection. Work that needs a DOB permit also needs a contractor registered with DOB for that type of work. Ask for the license numbers and an insurance certificate before you sign, and check them on the agencies&apos; websites. Ours are on the{" "}
                  <Link href="/licenses" className={linkClsLight}>licenses page</Link>.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
