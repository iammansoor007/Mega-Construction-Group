import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { locationsData } from "@/data/locationsData";
import { MapPin, ArrowRight } from "lucide-react";
import { business } from "@/config/business";
import BoroughGuide from "./_components/BoroughGuide";

export const metadata: Metadata = {
  title: {
    absolute: "NYC Service Areas | Mega Contracting NY Group",
  },
  description:
    "Bronx-based general contractor working in all five NYC boroughs. See the buildings, common problems and services in each borough and neighborhood.",
  alternates: {
    canonical: "https://www.megacontractingnyc.com/locations",
  },
  openGraph: {
    title: "NYC Service Areas | Mega Contracting NY Group",
    description:
      "Bronx-based general contractor working in all five NYC boroughs. See the buildings, common problems and services in each borough and neighborhood.",
    url: "https://www.megacontractingnyc.com/locations",
  },
};

export default function LocationsIndexPage() {
  const boroughs = Object.values(locationsData);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.megacontractingnyc.com" },
      { "@type": "ListItem", "position": 2, "name": "Locations", "item": "https://www.megacontractingnyc.com/locations" },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />
      <main className="min-h-screen bg-white text-gray-900 pt-36 pb-20 selection:bg-red-600 selection:text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          {/* Header */}
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-600 text-xs font-bold uppercase tracking-wider mb-4">
              <MapPin className="w-4 h-4" />
              <span>All 5 NYC Boroughs Covered</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-gray-900 font-heading mb-4">
              NYC Construction Service Areas &amp; Borough Hubs
            </h1>
            <div className="space-y-4 text-base sm:text-lg text-gray-600 leading-relaxed font-normal">
              <p>
                {business.name} takes on work in all five boroughs from its Bronx office. The buildings change a lot from one borough to the next: prewar apartment buildings and brick houses in the Bronx, brownstone rowhouses in Brooklyn, co-ops and townhouses in Manhattan, attached and detached houses in Queens, and hillside and shoreline houses on Staten Island.
              </p>
              <p>
                The rules change too. Landmark districts, Local Law 11 facade inspections, FEMA flood zones, DOT sidewalk permits and co-op alteration agreements apply in different places and to different buildings. Each borough page below describes the local housing, the repairs that come up most there, the services owners request, the neighborhoods, and which permits a typical job involves.
              </p>
              <p>
                If you already know what needs fixing, you can also start from{" "}
                <Link href="/services" className="text-red-600 font-semibold underline underline-offset-2 hover:text-red-700">our services</Link>{" "}
                or read{" "}
                <Link href="/about" className="text-red-600 font-semibold underline underline-offset-2 hover:text-red-700">how we work</Link>.
              </p>
            </div>
          </div>

          {/* Borough overviews */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {boroughs.map((b) => {
              // Alphabetical, so the chip order differs from the lists on the borough pages themselves.
              const linkedNeighborhoods = b.neighborhoodNotes
                .filter((n) => n.href)
                .sort((x, y) => x.name.localeCompare(y.name));
              // Short "Bronx roofing" style labels; the borough pages use "Roofing in the Bronx".
              const placeName = b.boroughName.replace(/^The /, "");
              const topServices = (b.sections.find((s) => s.links && s.links.length > 0)?.links ?? [])
                .slice(0, 4)
                .map((s) => {
                  const trade = s.text.replace(/\s+(in|on)\s+(the\s+)?(Bronx|Brooklyn|Manhattan|Queens|Staten Island)$/i, "");
                  const tradeLabel = /^(Local Law|DOT|DOB|HPD|FISP)/.test(trade) ? trade : trade.charAt(0).toLowerCase() + trade.slice(1);
                  return { href: s.href, text: `${placeName} ${tradeLabel}` };
                });
              return (
                <div
                  key={b.slug}
                  className="p-8 rounded-3xl border border-gray-200 bg-white hover:border-red-600/50 hover:shadow-xl transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center font-bold mb-5 group-hover:bg-red-600 group-hover:text-white transition-colors">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2 font-heading group-hover:text-red-600 transition-colors">
                      <Link href={`/locations/${b.slug}`}>{b.boroughName}</Link>
                    </h2>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4 font-normal">
                      {b.summary}
                    </p>

                    {topServices.length > 0 && (
                      <div className="pt-3 border-t border-gray-100 mb-4">
                        <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400 mb-2">
                          Most requested in {b.boroughName}:
                        </p>
                        <ul className="space-y-1">
                          {topServices.map((s) => (
                            <li key={s.href}>
                              <Link href={s.href} className="text-sm text-gray-700 underline underline-offset-2 hover:text-red-600">
                                {s.text}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {linkedNeighborhoods.length > 0 && (
                      <div className="pt-3 border-t border-gray-100 mb-6">
                        <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400 mb-2">
                          Neighborhoods with their own page:
                        </p>
                        <ul className="flex flex-wrap gap-1.5">
                          {linkedNeighborhoods.map((n) => (
                            <li key={n.href}>
                              <Link
                                href={n.href as string}
                                className="inline-block px-2 py-0.5 rounded text-[11px] bg-gray-100 text-gray-700 hover:bg-red-600 hover:text-white transition-colors"
                              >
                                {n.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <Link
                    href={`/locations/${b.slug}`}
                    className="inline-flex items-center justify-between w-full p-3.5 rounded-xl bg-gray-50 group-hover:bg-red-600 text-gray-900 group-hover:text-white font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <span>Contractor in {b.boroughName}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>

          <BoroughGuide />

          {/* Service Area Statement */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gray-950 text-white flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs uppercase font-bold tracking-widest text-red-500">
                Start With the Address
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading">
                Need Work Done in Your Neighborhood?
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed font-normal">
                Give us the address and a short description of the problem. After we visit and look at the building, you get a written, itemized estimate listing any permits the job needs.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <a
                href={`tel:${business.phoneE164}`}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-widest rounded-xl border border-white/20 transition-all text-center"
              >
                {business.phone}
              </a>
              <Link
                href="/contact"
                className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all text-center"
              >
                Describe the Problem
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
