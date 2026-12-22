import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { locationsData } from "@/data/locationsData";

/**
 * Server-rendered intro for /services: plain HTML text and links to every
 * category hub, so crawlers see the hub structure without running JS.
 */
const serviceGroups: {
  title: string;
  text: string;
  links: { text: string; href: string }[];
}[] = [
  {
    title: "Roofing",
    text: "Flat roofs on apartment buildings and rowhouses, shingle roofs on houses, leak tracing, flashing, roof inspections and replacements.",
    links: [{ text: "Roofing services", href: "/services/roofing-services" }],
  },
  {
    title: "Masonry, facades and chimneys",
    text: "Brick pointing, facade and brownstone repair, parapets, lintels, steps, retaining walls and chimney rebuilding. Most exterior leaks on older NYC buildings start in the masonry.",
    links: [
      { text: "Masonry work", href: "/services/masonry-work" },
      { text: "Chimney services", href: "/services/chimney" },
    ],
  },
  {
    title: "Concrete, sidewalks and paving",
    text: "Sidewalk repair and replacement to DOT specifications, DOT sidewalk violations, driveways, foundations, patios and pavers.",
    links: [
      { text: "Concrete services", href: "/services/concrete-services" },
      { text: "Sidewalk contractor", href: "/services/sidewalk" },
      { text: "Pavers and patios", href: "/services/pavers-patios" },
    ],
  },
  {
    title: "Waterproofing",
    text: "Finding where water gets in, then sealing basements, foundations, exterior walls, windows, roofs and terraces.",
    links: [{ text: "Waterproofing", href: "/services/waterproofing" }],
  },
  {
    title: "Stucco, siding and painting",
    text: "Stucco and EIFS repair and replacement, siding, windows and exterior renovation, plus interior and exterior painting and plaster repair.",
    links: [
      { text: "Stucco services", href: "/services/stucco" },
      { text: "Exterior renovation", href: "/services/exterior-renovation" },
      { text: "Painting", href: "/services/painting" },
    ],
  },
  {
    title: "Renovation and new construction",
    text: "Kitchens, bathrooms, basements, apartment and co-op renovations, gut renovations, additions and custom homes.",
    links: [
      { text: "Home renovation", href: "/services/home-renovation" },
      { text: "Custom home building", href: "/services/custom-home-building" },
    ],
  },
  {
    title: "Violations and compliance",
    text: "Correcting the conditions behind DOB, OATH (ECB), HPD and sidewalk violations, and Local Law 11 facade repairs, then documenting the work so the record can be closed.",
    links: [{ text: "Violation removal", href: "/services/violations" }],
  },
  {
    title: "Commercial buildings",
    text: "Roofing, facade, violation and repair work for building owners and property managers, plus storefront and office renovation.",
    links: [{ text: "Commercial contractor", href: "/services/commercial" }],
  },
  {
    title: "Emergency repairs",
    text: "Board-ups, safety assessments and temporary repairs after storms, fires, leaks and structural damage.",
    links: [{ text: "Emergency service", href: "/services/emergency-service" }],
  },
];

export default function ServicesIntro() {
  const boroughs = Object.values(locationsData);
  return (
    <section className="py-12 md:py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 xs:px-6 md:px-8 text-left">
        <div className="max-w-3xl mb-10 space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-gray-950 font-heading">
            How Our Services <span className="text-red-600">Are Organized</span>
          </h2>
          <p className="text-base text-gray-700 leading-relaxed">
            We are a general contractor working on houses, apartment buildings, co-ops and commercial buildings in all five boroughs. Most of our work is on the outside of the building (roofs, masonry, facades, sidewalks and waterproofing), along with interior renovation and the repairs needed to clear building violations.
          </p>
          <p className="text-base text-gray-700 leading-relaxed">
            The services are grouped below by trade. Each group links to a hub page that lists the individual services, explains how the work is done and what affects the price. If you are not sure which trade your problem falls under, a leak or a violation notice for example, start with the group that matches what you see, or call and describe it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceGroups.map((g) => (
            <div key={g.title} className="p-6 rounded-2xl border border-gray-200 bg-gray-50/50">
              <h3 className="text-lg font-bold text-gray-900 mb-2">{g.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{g.text}</p>
              <ul className="space-y-1.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700 underline underline-offset-2"
                    >
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      <span>{l.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 p-6 rounded-2xl border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Services by borough</h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            The buildings, permits and common problems differ by borough. Each borough page covers the local housing stock and links to the services and neighborhoods we cover there.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {boroughs.map((b) => (
              <li key={b.slug}>
                <Link
                  href={`/locations/${b.slug}`}
                  className="text-sm font-semibold text-red-600 hover:text-red-700 underline underline-offset-2"
                >
                  Contractor in {b.boroughName}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/locations" className="text-sm font-semibold text-red-600 hover:text-red-700 underline underline-offset-2">
                All service areas
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
