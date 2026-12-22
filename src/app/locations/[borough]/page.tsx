import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import { locationsData } from "@/data/locationsData";
import { localPages, neighborhoodPages } from "@/data/pageCopyLocal";
import { business } from "@/config/business";
import {
  ShieldCheck, CheckCircle2, Phone, ArrowRight,
  ChevronRight, MapPin, Building, Wrench, Clock, Star
} from "lucide-react";

interface Props {
  params: Promise<{ borough: string }>;
}

export async function generateStaticParams() {
  return Object.keys(locationsData).map((borough) => ({
    borough,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { borough } = await params;
  const data = locationsData[borough];

  if (!data) {
    return { title: "Location Not Found | Mega Contracting NY Group" };
  }

  const canonicalUrl = `https://www.megacontractingnyc.com/locations/${data.slug}`;

  return {
    title: { absolute: data.title },
    description: data.metaDesc,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: data.title,
      description: data.metaDesc,
      url: canonicalUrl,
      siteName: "Mega Contracting NY Group",
      images: [{ url: `https://www.megacontractingnyc.com${data.image}`, width: 1200, height: 630, alt: data.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.metaDesc,
    },
  };
}

export default async function BoroughLocationPage({ params }: Props) {
  const { borough } = await params;
  const data = locationsData[borough];

  if (!data) {
    notFound();
  }

  const BASE_URL = "https://www.megacontractingnyc.com";

  // GeneralContractor + BreadcrumbList Schema for Borough
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "GeneralContractor",
      "name": `${business.name} - ${data.boroughName} Division`,
      ...(business.legalName ? { "legalName": business.legalName } : {}),
      "url": `${BASE_URL}/locations/${data.slug}`,
      "telephone": business.phoneE164,
      "email": business.email,
      ...(business.foundingYear ? { "foundingDate": String(business.foundingYear) } : {}),
      ...(business.founderStatement ? {
        "founder": {
          "@type": "Person",
          "name": "Adil Shamis",
          "jobTitle": "Managing Principal & Founder"
        }
      } : {}),
      ...(business.licenseLines.length > 0 ? {
        "license": `${business.licenseLines[0].label} ${business.licenseLines[0].number}`
      } : {}),
      "hasMap": "https://share.google/cQGmz8WB5ogZiDLnE",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": business.address.street,
        "addressLocality": business.address.city,
        "addressRegion": business.address.state,
        "postalCode": business.address.zip,
        "addressCountry": "US"
      },
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": data.boroughName
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
        { "@type": "ListItem", "position": 2, "name": "Locations", "item": `${BASE_URL}/locations` },
        { "@type": "ListItem", "position": 3, "name": data.boroughName, "item": `${BASE_URL}/locations/${data.slug}` }
      ]
    }
  ];

  return (
    <>
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <Navbar />

      <main className="min-h-screen bg-white text-gray-900 font-sans selection:bg-red-600 selection:text-white">
        {/* ── HERO ────────────────────────────────────────────────────────── */}
        <section className="relative min-h-[55vh] flex items-center overflow-hidden pt-36 pb-20 bg-gray-950 text-white">
          <div className="absolute inset-0 select-none grayscale opacity-25 z-0">
            <Image
              src={data.image}
              alt={`${data.boroughName} streetscape and architectural buildings in New York`}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent z-0" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-left">
            <div className="flex flex-col items-start space-y-6 max-w-4xl">
              {/* Breadcrumb */}
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest text-white/60 font-bold">
                <Link href="/" className="hover:text-red-500 transition-colors">Home</Link>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
                <Link href="/locations" className="hover:text-red-500 transition-colors">Locations</Link>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
                <span className="text-red-500">{data.boroughName}</span>
              </div>

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-red-500" />
                <span>{business.licenseLines[0] ? `NYC Licensed General Contractor ${business.licenseLines[0].number}` : "NYC Licensed General Contractor"}</span>
              </div>

              {/* H1 */}
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight uppercase leading-[1.1] font-heading">
                {data.h1}
              </h1>

              {/* Intro */}
              <p className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed font-normal max-w-3xl">
                {data.intro}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded-2xl shadow-xl transition-all duration-300"
                >
                  Request {data.boroughName} Estimate
                </Link>
                <a
                  href={`tel:${business.phoneE164}`}
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-widest rounded-2xl border border-white/25 transition-all duration-300 flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-red-500" />
                  <span>Call {business.phone}</span>
                </a>
              </div>

              {/* Neighborhoods tags */}
              <div className="pt-4 border-t border-white/10 w-full">
                <p className="text-[10px] uppercase font-bold tracking-widest text-white/50 mb-2">
                  Neighborhoods We Actively Serve in {data.boroughName}:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {data.neighborhoods.map((n, i) => {
                    const linked = data.neighborhoodNotes.find((nb) => nb.href && nb.name.includes(n));
                    return linked?.href ? (
                      <Link
                        key={i}
                        href={linked.href}
                        className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-red-600 text-white/90 text-xs font-medium underline underline-offset-2 transition-colors"
                      >
                        {n}
                      </Link>
                    ) : (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md bg-white/10 text-white/90 text-xs font-medium"
                      >
                        {n}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── BOROUGH OVERVIEW: housing stock, problems, services, rules ───── */}
        <section className="py-16 md:py-20 bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-12">
            {data.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 font-heading">
                  {sec.heading}
                </h2>
                <div className="space-y-4">
                  {sec.paragraphs.map((para, i) => (
                    <p key={i} className="text-base text-gray-700 leading-relaxed font-normal">
                      {para}
                    </p>
                  ))}
                </div>
                {sec.links && sec.links.length > 0 && (
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {sec.links.map((l) => (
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
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── LOCAL BUILDING CONSIDERATIONS ───────────────────────────────── */}
        <section className="py-16 md:py-20 bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
            <SectionHeader
              badge="Local Expertise"
              headline={`What We Plan Around in <span class='text-red-600'>${data.boroughName}</span>`}
              description={`The conditions that come up most often on ${data.boroughName} jobs, and how we handle them.`}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.localBuildingConsiderations.map((c, i) => (
                <div
                  key={i}
                  className="p-8 rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold mb-4 font-mono">
                    0{i + 1}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 font-heading">
                    {c.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-normal">
                    {c.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRIMARY SERVICES IN THIS BOROUGH ───────────────────────────── */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
            <SectionHeader
              badge="Core Services"
              headline={`Specialized Services We Perform in <span class='text-red-600'>${data.boroughName}</span>`}
              description={`The service categories ${data.boroughName} owners call us about most. Each page explains the work, the process and what affects the price.`}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.primaryServices.map((svc, i) => (
                <Link
                  key={i}
                  href={svc.href}
                  className="p-6 rounded-2xl border border-gray-200 hover:border-red-600/50 hover:shadow-lg transition-all bg-white flex flex-col justify-between group"
                >
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-red-600 transition-colors mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {svc.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 mt-4 group-hover:gap-2.5 transition-all">
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── NEIGHBORHOODS SERVED ───────────────────────────────────────── */}
        <section className="py-16 md:py-20 bg-gray-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
            <SectionHeader
              badge="Neighborhoods"
              headline={`Neighborhoods We Serve in <span class='text-red-600'>${data.boroughName}</span>`}
              description={`What the buildings are like in each part of ${data.boroughName} and the work they need most. Neighborhoods with their own page are linked.`}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.neighborhoodNotes.map((nb) => (
                <div key={nb.name} className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-red-600 shrink-0" />
                    {nb.href ? (
                      <Link href={nb.href} className="hover:text-red-600 underline underline-offset-2">
                        {nb.name}
                      </Link>
                    ) : (
                      <span>{nb.name}</span>
                    )}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-normal">{nb.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── RECENT BOROUGH PROJECTS ────────────────────────────────────── */}
        {data.recentProjects.length > 0 && (
          <section className="py-16 bg-gray-50 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
              <SectionHeader
                badge="Project Case Studies"
                headline={`Recent Work Completed in <span class='text-red-600'>${data.boroughName}</span>`}
                description={`Completed work in ${data.boroughName}.`}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.recentProjects.map((proj, i) => (
                  <div
                    key={i}
                    className="p-8 rounded-3xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold text-red-600 uppercase tracking-wider mb-2">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{proj.location}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 font-heading">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed mb-6 font-normal">
                        {proj.scope}
                      </p>
                    </div>
                    <Link
                      href={proj.href}
                      className="inline-flex items-center gap-2 text-xs font-bold text-red-600 hover:text-red-700 uppercase tracking-widest"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── MORE SERVICES + GUIDES (strategy hubs, audience pages) ─────── */}
        <section className="py-12 bg-white border-t border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-left grid gap-8 md:grid-cols-3">
            {[
              { heading: `More services in ${data.boroughName}`, links: [
                ["Sidewalk contractor", "/services/sidewalk"], ["Waterproofing", "/services/waterproofing"],
                ["Painting", "/services/painting"], ["Violation removal", "/services/violations"],
                ["Local Law 11 repairs", "/services/violations/local-law-11"], ["Brownstone restoration", "/brownstone-restoration"],
                ["Commercial contractor", "/services/commercial"], ["Apartment renovation", "/services/home-renovation/apartment-renovation"],
              ] },
              { heading: `${data.boroughName} services`, links: Object.values(localPages).filter((p) => p.borough === data.slug).map((p) => [p.h1.replace(/ in .*$/, ""), p.path]) },
              { heading: `${data.boroughName} neighborhoods`, links: Object.values(neighborhoodPages).filter((p) => p.borough === data.slug).map((p) => [p.h1.replace(/^Contractor in /, "").replace(/, [^,]+$/, ""), p.path]) },
              { heading: "For owners and managers", links: [
                ["Property managers", "/property-managers"], ["Co-op and condo boards", "/co-op-condo-boards"],
                ["Landlords", "/landlords"], ["Free estimate", "/free-estimate"],
              ] },
              { heading: "Other boroughs", links: [
                ...Object.values(locationsData).filter((b) => b.slug !== data.slug).map((b) => [b.boroughName, `/locations/${b.slug}`]),
                ["All NYC service areas", "/locations"], ["All services", "/services"], ["About us", "/about"],
              ] },
              { heading: "Guides", links: [
                ["NYC sidewalk violation guide", "/blog/nyc-sidewalk-violation-guide"], ["How to remove a DOB violation", "/blog/how-to-remove-a-dob-violation"],
                ["How to look up violations", "/blog/nyc-violation-lookup"], ["Why is my wall leaking?", "/blog/why-is-my-wall-leaking"],
                ["How to check a contractor's license", "/blog/how-to-check-a-contractor-license-nyc"],
              ] },
            ].map((col) => (
              <div key={col.heading}>
                <h2 className="text-lg font-bold text-gray-900 mb-3">{col.heading}</h2>
                <ul className="space-y-2">
                  {col.links.map(([text, href]) => (
                    <li key={href}><Link href={href} className="text-gray-700 underline underline-offset-2 hover:text-primary">{text}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── BOROUGH FAQS (Visible in HTML) ─────────────────────────────── */}
        <section className="py-16 md:py-20 bg-white border-t border-gray-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
            <SectionHeader
              badge="FAQ"
              headline={`Frequently Asked Questions: <span class='text-red-600'>${data.boroughName} Contracting</span>`}
              description={`Questions ${data.boroughName} owners ask us about permits, landmarks, flood zones and sidewalks.`}
            />

            <div className="space-y-4">
              {data.faqs.map((faq, i) => (
                <details
                  key={i}
                  open={i === 0}
                  className="group rounded-2xl border border-gray-200 p-6 bg-white shadow-sm transition-all"
                >
                  <summary className="cursor-pointer font-bold text-base md:text-lg text-gray-900 group-hover:text-red-600 list-none flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="text-red-600 font-mono text-sm shrink-0">+</span>
                  </summary>
                  <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed border-t border-gray-100 pt-4 font-normal">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── SERVICE AREA STATEMENT & CTA ───────────────────────────────── */}
        <section className="py-16 bg-gray-950 text-white border-t border-gray-900 text-left">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs uppercase font-bold tracking-widest text-red-500">
                Official NYC Service Area Statement
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading">
                Dependable Construction Contracting in {data.boroughName}
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed font-normal">
                {business.name} is an active New York corporation headquartered at {business.address.formatted}, operating under NYC General Contractor License {business.licenseLines[0]?.number}. We serve all residential, commercial, and multi-family property owners throughout {data.boroughName} with liability insurance{business.emergency247 ? " and 24/7 emergency dispatch" : ""}.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <Link
                href="/contact"
                className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all text-center"
              >
                Get Free Estimate
              </Link>
              <a
                href={`tel:${business.phoneE164}`}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-widest rounded-xl border border-white/20 transition-all text-center"
              >
                {business.phone}
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
