"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useInView, useSpring, useMotionValue, useMotionTemplate, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import { business } from "@/config/business";
import {
  Award, Shield, Clock, CheckCircle2, Users,
  Star, Phone, Mail, MapPin, ArrowRight, ArrowUpRight,
  Building, Hammer, Zap, Heart, Scale, Gem, BadgeCheck,
  Compass, ShieldCheck, Ruler, ClipboardCheck, Wrench,
  Home, TreePine, Eye, Target, Sparkles, Quote,
  ChevronRight, HardHat, Layers, TrendingUp
} from "lucide-react";

// ─── Metadata for SEO ─────────────────────────────────────────────────────────
// (SEO metadata is handled via Next.js generateMetadata in layout or head)

// ─── Animated Counter ─────────────────────────────────────────────────────────
const Counter = ({ to, suffix = "", duration = 2000 }: { to: number; suffix?: string; duration?: number }) => {
  const [count, setCount] = useState(to);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = to / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= to) { setCount(to); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, to, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// ─── Fade-in wrapper ──────────────────────────────────────────────────────────
const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ─── Section Label ────────────────────────────────────────────────────────────
const SectionLabel = ({ text }: { text: string }) => (
  <div className="flex items-center gap-3 mb-5">
    <div className="w-8 h-[1.5px] bg-gradient-to-r from-red-600 to-red-400" />
    <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-red-600">{text}</span>
  </div>
);

// ─── Detail card (estimate / permits / contact section) ───────────────────────
const DetailCard = ({ num, label, title, icon: IconComp, delay = 0, children }: { num: string; label: string; title: string; icon: React.ElementType; delay?: number; children: React.ReactNode }) => (
  <FadeIn delay={delay} className="h-full">
    <div className="group h-full p-6 sm:p-8 rounded-2xl border border-gray-200 bg-white hover:border-red-500/40 hover:shadow-xl hover:bg-gradient-to-br hover:from-white hover:to-red-50/20 transition-all duration-300 flex flex-col text-left">
      <div className="flex items-center justify-between mb-6" aria-hidden>
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-red-600 bg-red-50 border border-red-100 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
          <IconComp className="w-6 h-6" />
        </div>
        <span className="text-4xl font-black text-gray-100 group-hover:text-red-100 transition-colors select-none">{num}</span>
      </div>
      <SectionLabel text={label} />
      <h2 className="text-xl sm:text-2xl font-bold font-heading text-gray-900 mb-4 tracking-tight leading-snug group-hover:text-red-600 transition-colors">
        {title}
      </h2>
      <div className="space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed font-normal">{children}</div>
      <div className="mt-auto pt-6"><div className="w-10 h-[3px] bg-red-600 rounded-full group-hover:w-full transition-all duration-500" /></div>
    </div>
  </FadeIn>
);

// ─── Marquee ──────────────────────────────────────────────────────────────────
const Marquee = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const items = [
    { text: "Licensed & Insured", icon: Shield },
    ...(business.licenseLines.length > 0 ? [{ text: `NYC DOB ${business.licenseLines[0].number}`, icon: ShieldCheck }] : []),
    { text: "NYC Licensed Contractor", icon: Award },
    ...(business.companyEstablished ? [{ text: business.companyEstablished, icon: Clock }] : []),
    { text: "Five Borough Service", icon: CheckCircle2 },
    { text: "Family-Owned", icon: Users },
    { text: "Free Detailed Estimates", icon: ClipboardCheck },
    ...(business.emergency247 ? [{ text: "24/7 Emergency Service", icon: Phone }] : []),
  ];

  const displayItems = mounted ? [...items, ...items, ...items] : items;

  return (
    <div className="relative overflow-hidden py-5 bg-gradient-to-r from-gray-50 via-white to-gray-50">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
      <div className="marquee-track marquee-track--left">
        {displayItems.map((item, i) => {
          const IconComp = item.icon;
          return (
            <div
              key={i}
              aria-hidden={i >= items.length ? "true" : undefined}
              className="flex items-center gap-2.5 px-5 py-2 rounded-full bg-white/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(195,5,5,0.08)] transition-all duration-300 cursor-default mx-2"
            >
              <IconComp className="w-3.5 h-3.5 text-red-600 shrink-0" />
              <span className="text-[11px] font-medium tracking-wide text-gray-600 whitespace-nowrap">{item.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const values = [
    { icon: Scale, title: "Itemized Estimates", desc: "Each estimate lists the work, the materials and any permits, so you can compare it line by line with other bids." },
    { icon: Gem, title: "Repairs Matched to the Building", desc: "Mortar, stone, roofing and stucco are chosen for how your building was built, not one product for every job." },
    { icon: Zap, title: "Clear Schedules", desc: "Before work starts we tell you what the schedule depends on, such as permits, weather or landmark review, and we update you when it changes." },
    { icon: Heart, title: "Family-Owned", desc: "A family business based in the Bronx, not a franchise or a lead-referral service." },
    { icon: BadgeCheck, title: "Licensed", desc: `NYC licensed general contractor ${business.licenseLines[0]?.number || ""}. Ask for license and insurance documents with your estimate.` },
    { icon: Users, title: "Permits Included", desc: "When a job needs DOB, DOT or Landmarks approval, we include it in the scope and the estimate instead of leaving it to you." },
  ];

  const certs = [
    { cert: "Licensed & Insured", icon: Award, color: "from-amber-500/10 to-amber-600/5" },
    ...(business.licenseLines.length > 0 ? [{ cert: `License on file: ${business.licenseLines[0].number}`, icon: Shield, color: "from-blue-500/10 to-blue-600/5" }] : []),
    { cert: "Family-Owned", icon: BadgeCheck, color: "from-green-500/10 to-green-600/5" },
    { cert: "Fully Insured", icon: ShieldCheck, color: "from-purple-500/10 to-purple-600/5" },
    { cert: "Five Boroughs", icon: CheckCircle2, color: "from-teal-500/10 to-teal-600/5" },
    ...(business.companyEstablished ? [{ cert: business.companyEstablished, icon: Building, color: "from-indigo-500/10 to-indigo-600/5" }] : []),
  ];

  const processSteps = [
    { num: "01", title: "Site Visit", desc: "We inspect the building, the problem and any violation notices, and find where the damage or the water actually starts.", icon: Phone },
    { num: "02", title: "Written Estimate", desc: "An itemized estimate that lists the work, the materials and the permits the job needs.", icon: ClipboardCheck },
    { num: "03", title: "Permits & Work", desc: "Permits are pulled, the site and sidewalk are protected, and the work is done in the order the estimate lays out.", icon: HardHat },
    { num: "04", title: "Walkthrough & Close-Out", desc: "We walk the finished work with you and hand over permit sign-offs and paperwork where the job had them.", icon: CheckCircle2 },
  ];

  const serviceAreas: { name: string; href?: string }[] = [
    { name: "Bronx", href: "/locations/bronx" },
    { name: "Queens", href: "/locations/queens" },
    { name: "Manhattan", href: "/locations/manhattan" },
    { name: "Brooklyn", href: "/locations/brooklyn" },
    { name: "Staten Island", href: "/locations/staten-island" },
    { name: "Westchester" },
    { name: "Long Island" },
    { name: "New Jersey" },
  ];

  const services = [
    { name: "Roofing", icon: Home, desc: "Flat and shingle roofs, leaks, flashing and replacement", href: "/services/roofing-services" },
    { name: "Masonry & Facades", icon: Layers, desc: "Brick pointing, brownstone, parapets and chimneys", href: "/services/masonry-work" },
    { name: "Sidewalks & Concrete", icon: Wrench, desc: "DOT sidewalk violations, driveways and steps", href: "/services/sidewalk" },
    { name: "Waterproofing", icon: Eye, desc: "Basements, foundations, walls and terraces", href: "/services/waterproofing" },
    { name: "Renovation", icon: TreePine, desc: "Kitchens, bathrooms, basements and apartments", href: "/services/home-renovation" },
    { name: "Violation Repairs", icon: Building, desc: "DOB, HPD, OATH and Local Law 11 repairs", href: "/services/violations" },
  ];

  return (
    <>
      <Navbar />
      <main ref={containerRef} className="min-h-screen bg-white overflow-hidden select-none">

        {/* ── HERO ───────────────────────────────────────────────── */}
        <section className="relative min-h-[60vh] flex items-center overflow-hidden pt-32 pb-20 blueprint-grid">
          <div className="tech-scanner" />
          <div className="absolute inset-0 bg-black/60 z-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-0" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">

              {/* Left Text */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="flex items-center justify-center lg:justify-start gap-2 mb-2"
                >
                  <span className="w-8 h-px bg-red-500" />
                  <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-red-500">
                    {business.companyEstablished ? `${business.companyEstablished} • ` : ""}Family-Owned • NYC Contractor
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="heading-lg text-white leading-none tracking-tight text-center lg:text-left"
                >
                  About Our Licensed<br />
                  <span className="text-red-500 font-bold">Construction Company in NYC</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-white/90 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal"
                >
                  A family business out of the Bronx, Mega Contracting NY Group repairs roofs, masonry, facades and sidewalks, fixes the conditions behind building violations, and renovates homes and apartments across the five boroughs.
                </motion.p>

                {/* Trust Pills */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
                >
                  {[
                    { icon: ShieldCheck, text: "NYC Licensed" },
                    ...(business.insuranceStatement ? [{ icon: ShieldCheck, text: business.insuranceStatement }] : [{ icon: ShieldCheck, text: "Licensed & Insured" }]),
                    ...(business.warrantyStatement ? [{ icon: ClipboardCheck, text: business.warrantyStatement }] : []),
                  ].map((pill, i) => (
                    <div key={i} className="flex items-center gap-2 px-3.5 py-2 bg-white/10 backdrop-blur-sm border border-white/10 text-[11px] font-bold text-white hover:bg-red-600 hover:text-white transition-all duration-300">
                      <pill.icon className="w-3.5 h-3.5 text-red-500 shrink-0" />
                      {pill.text}
                    </div>
                  ))}
                </motion.div>

                {/* CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2"
                >
                  <Link href="/contact" className="w-full sm:w-auto">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-center gap-2.5 px-8 py-4 bg-primary text-white font-bold text-lg rounded-none shadow-xl hover:shadow-2xl hover:bg-primary/90 transition-all duration-300 cursor-pointer"
                    >
                      Get Free Estimate <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </Link>
                  <Link href="/services" className="w-full sm:w-auto">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-center gap-2.5 px-8 py-4 bg-white/10 border border-white/30 text-white font-bold text-lg rounded-none hover:bg-white/20 transition-all duration-300 cursor-pointer"
                    >
                      Our Services
                    </motion.div>
                  </Link>
                </motion.div>
              </div>

              {/* Right Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="lg:col-span-5 relative"
              >
                <div className="relative">
                  {/* Main image */}
                  <div className="relative w-full aspect-[4/5] rounded-none overflow-hidden shadow-2xl border-2 border-white/20">
                    <Image
                      src="/assets/megaabout.png"
                      alt="Exterior of general contracting facility and project operations"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  </div>

                  {/* Floating owner card */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="absolute -bottom-6 -left-6 w-[55%] aspect-[3/4] rounded-none overflow-hidden shadow-2xl border-2 border-white/20 hidden sm:block"
                  >
                    <Image
                      src="/assets/megaownerprinted.png"
                      alt="Adil Shamis, Founder of Mega Contracting NY Group"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-[9px] font-bold uppercase tracking-widest text-red-500">Founder & Owner</p>
                      <p className="text-sm font-bold">Adil Shamis</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── MARQUEE ────────────────────────────────────────────── */}
        <Marquee />

        {/* ── COMPANY HIGHLIGHTS ──────────────────────────────────── */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              badge={business.companyEstablished || "Family-Owned"}
              headline="Family-Owned <span class='text-red-600'>General Contracting</span>"
              description="Dedicated general contracting and exterior restoration across all five NYC boroughs."
            />

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                ...(business.companyEstablished
                  ? [{ title: business.companyEstablished, label: "Family-Owned Business", icon: Clock }]
                  : [{ title: "Family-Owned", label: "Family-Owned Business", icon: Users }]),
                { title: "5 Boroughs", label: "Full NYC Service Area", icon: Building },
                { title: business.licenseLines[0]?.number || "Licensed", label: "NYC DOB General Contractor", icon: Shield },
                { title: "Licensed & Insured", label: "Full NYC Coverage", icon: BadgeCheck },
              ].map((s, i) => {
                const IconComp = s.icon;
                return (
                  <FadeIn key={i} delay={i * 0.1}>
                    <motion.div
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      className="group relative bg-white border border-gray-250 rounded-2xl p-6 lg:p-8 text-center hover:shadow-lg hover:border-red-500/40 transition-all duration-300"
                    >
                      <div className="w-12 h-12 rounded-none mx-auto mb-4 flex items-center justify-center bg-red-600/[0.06] group-hover:bg-red-600 transition-colors duration-300">
                        <IconComp className="w-5 h-5 text-red-600 group-hover:text-white transition-colors" />
                      </div>
                      <div className="text-xl lg:text-2xl font-bold text-gray-900 mb-1 tracking-tight">
                        {s.title}
                      </div>
                      <div className="text-xs font-bold text-gray-400 tracking-wider uppercase">{s.label}</div>
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-red-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-400" />
                    </motion.div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── FOUNDER STORY ──────────────────────────────────────── */}
        <section className="py-24 bg-gradient-to-b from-gray-50/50 to-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              <FadeIn className="lg:col-span-5 relative">
                <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-xl aspect-[4/5]">
                  <Image
                    src="/assets/megaownerprinted.png"
                    alt="Adil Shamis reviewing architectural blueprints and construction project documentation"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  {business.companyEstablished && (
                    <div className="absolute top-5 left-5 px-3 py-1.5 bg-white border border-gray-250 text-[10px] font-bold uppercase tracking-widest text-gray-700 shadow-sm">
                      {business.companyEstablished}
                    </div>
                  )}
                  <div className="absolute bottom-5 right-5 px-4 py-2 bg-white border border-gray-250 shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-700">Licensed & Insured</span>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.15} className="lg:col-span-7 space-y-6">
                <SectionHeader
                  badge="Our Leadership"
                  headline="Meet the Founder: <span class='text-red-600'>Adil Shamis</span>"
                  description="General Contractor • Founder & Owner"
                  center={false}
                />

                {business.founderStatement && (
                  <blockquote className="relative pl-5">
                    <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-red-600 rounded-none" />
                    <p className="text-gray-600 text-lg leading-relaxed italic font-normal">
                      &ldquo;{business.founderStatement}&rdquo;
                    </p>
                  </blockquote>
                )}

                <div className="space-y-4 text-gray-500 text-sm sm:text-base leading-relaxed font-normal">
                  <p>The company is family-owned and run by its founder, Adil Shamis, from an office at {business.address.formatted}{business.licenseLines[0] ? `, and holds ${business.licenseLines[0].number}` : ""}.</p>
                  <p>Most of our work is on the outside of New York buildings: <Link href="/services/roofing-services/flat-roofing" className="text-red-600 underline underline-offset-2">flat roofs</Link> and shingle roofs, <Link href="/services/masonry-work/brick-grinding-pointing" className="text-red-600 underline underline-offset-2">brick pointing</Link>, <Link href="/services/masonry-work/facade-restoration" className="text-red-600 underline underline-offset-2">facade repair</Link>, <Link href="/services/masonry-work/parapet-wall" className="text-red-600 underline underline-offset-2">parapets</Link> and chimneys, <Link href="/services/stucco" className="text-red-600 underline underline-offset-2">stucco</Link>, <Link href="/services/sidewalk" className="text-red-600 underline underline-offset-2">sidewalks</Link> and <Link href="/services/waterproofing" className="text-red-600 underline underline-offset-2">waterproofing</Link>. We also renovate kitchens, bathrooms, basements and apartments, and we repair the conditions behind DOB, HPD and DOT violations so owners can get them closed.</p>
                  <p>Our clients are homeowners, <Link href="/landlords" className="text-red-600 underline underline-offset-2">landlords</Link>, <Link href="/co-op-condo-boards" className="text-red-600 underline underline-offset-2">co-op and condo boards</Link> and <Link href="/property-managers" className="text-red-600 underline underline-offset-2">property managers</Link>. The buildings range from one-family houses in Queens and Staten Island to prewar apartment buildings in the Bronx and Manhattan and brownstones in Brooklyn and Harlem, and a repair that works on one is often wrong for another. So each job starts with how the building is put together and where the problem begins, before anything is priced.</p>
                  <p>Adil reviews the scope of each job before it is priced, including which permits it needs from the Department of Buildings, the Department of Transportation or the Landmarks Preservation Commission. See the <Link href="/locations" className="text-red-600 underline underline-offset-2">areas we serve</Link> for what that looks like borough by borough.</p>
                </div>

                {(() => {
                  const stats = [
                    ...(business.foundingYear ? [{ val: String(business.foundingYear), label: "Founded" }] : []),
                    { val: "NYC", label: "Headquartered" },
                    { val: "5 Boros", label: "Coverage" },
                  ];
                  return (
                    <div className={`grid grid-cols-${stats.length} gap-3 pt-2`}>
                      {stats.map((s, i) => (
                        <div key={i} className="text-center p-3 border border-gray-150 bg-gray-50/50">
                          <div className="text-lg font-bold text-red-600">{s.val}</div>
                          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{s.label}</div>
                        </div>
                      ))}
                    </div>
                  );
                })()}

                <div className="flex items-center gap-3 pt-2">
                  <a href={`mailto:${business.email}`}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white font-bold text-xs uppercase tracking-wider rounded-none shadow-md hover:bg-primary/95 transition-all duration-300">
                    <Mail className="w-4 h-4" /> Get in Touch
                  </a>
                  <a href={`tel:${business.phoneE164}`}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-100 text-gray-800 font-bold text-xs uppercase tracking-wider rounded-none hover:bg-gray-200 transition-all duration-300">
                    <Phone className="w-4 h-4" /> Call Us
                  </a>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── CORE VALUES ────────────────────────────────────────── */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              badge="Core Values"
              headline="What We <span class='text-red-600'>Stand For</span>"
              description="How we run jobs, in plain terms."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((v, i) => {
                const IconComp = v.icon;
                return (
                  <FadeIn key={i} delay={i * 0.06}>
                    <motion.div
                      whileHover={{ y: -5, transition: { duration: 0.25 } }}
                      className="group relative bg-white border border-gray-200 rounded-2xl p-7 hover:shadow-lg hover:border-red-500/40 transition-all duration-300 overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-red-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                      <div className="w-11 h-11 rounded-none flex items-center justify-center mb-5 bg-red-600/[0.06] group-hover:bg-red-600 transition-colors duration-300">
                        <IconComp className="w-5 h-5 text-red-600 group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-[15px] font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors duration-300">{v.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed font-normal">{v.desc}</p>
                    </motion.div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── OUR MISSION (Dark Panel) ───────────────────────────── */}
        <section className="py-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="rounded-2xl overflow-hidden relative border border-white/5 shadow-2xl"
                style={{ background: "linear-gradient(135deg, #111 0%, #1a1a1a 50%, #111 100%)" }}>
                {/* Subtle glow */}
                <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-[100px] opacity-[0.08]"
                  style={{ background: "radial-gradient(circle, #C30505, transparent)" }} />
                <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full blur-[100px] opacity-[0.04]"
                  style={{ background: "radial-gradient(circle, #fff, transparent)" }} />

                <div className="relative p-8 sm:p-12 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-10">
                  <div className="text-center lg:text-left space-y-4 max-w-2xl">
                    <p className="text-red-500 text-[11px] font-bold tracking-[0.3em] uppercase">Our Approach</p>
                    <h3 className="text-3xl sm:text-4xl text-white leading-tight font-bold">
                      Fix the Cause,<br />
                      <span className="text-red-500">Not Just the Stain</span>
                    </h3>
                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-normal">
                      A stain on a ceiling can come from the roof, a parapet, a window, a terrace or a pipe. We trace where the water or the damage starts before we price the repair, so you pay for the work that stops it rather than a patch over the symptom.
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0 w-full lg:w-auto">
                    {[
                      { v: "01", l: "Inspect" },
                      { v: "02", l: "Estimate" },
                      { v: "03", l: "Repair" },
                    ].map((s, i) => (
                      <div key={i} className="text-center px-4 py-5 border border-white/10 bg-white/[0.04]">
                        <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{s.v}</div>
                        <div className="text-gray-500 text-[10px] uppercase tracking-wider font-bold">{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── HOW WE WORK (Process) ──────────────────────────────── */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              badge="Our Process"
              headline="How We <span class='text-red-600'>Work</span>"
              description="The four steps every job goes through, from the first visit to the paperwork at the end."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step, i) => {
                const IconComp = step.icon;
                return (
                  <FadeIn key={i} delay={i * 0.1}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="group relative text-center p-6 lg:p-8 border border-gray-250 rounded-2xl bg-white hover:shadow-lg hover:border-red-500/40 transition-all duration-300"
                    >
                      {/* Step number */}
                      <div className="text-[11px] font-bold text-red-600 tracking-[0.3em] mb-4">{step.num}</div>
                      <div className="w-14 h-14 rounded-none mx-auto mb-5 flex items-center justify-center bg-red-600/[0.06] group-hover:bg-red-600 transition-colors duration-400">
                        <IconComp className="w-6 h-6 text-red-600 group-hover:text-white transition-colors duration-400" />
                      </div>
                      <h3 className="text-[15px] font-bold text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed font-normal">{step.desc}</p>

                      {/* Connector line (except last) */}
                      {i < 3 && (
                        <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-[1px] bg-gray-200" />
                      )}
                    </motion.div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── ESTIMATES, PERMITS & CONTACT (detail) ──────────────── */}
        <section className="pb-16 md:pb-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DetailCard num="01" label="Before the Visit" icon={Eye} title="What to Send a General Contractor Before the Estimate Visit">
                <p>
                  The visit is shorter and the estimate is more accurate when we know what we are walking into. Send the address, a few photos of the problem from inside and outside, and anything the city or your building has already put in writing: a violation notice with its number and issuing agency (DOB, HPD, DOT or an ECB/OATH summons), a FISP report if the building is over six stories, an engineer&apos;s letter, or your co-op or condo alteration agreement.
                </p>
                <p>
                  Tell us about access too. Is there a roof hatch or a bulkhead door, and who has the key? Will we need a neighbor&apos;s permission to reach a party wall or a shared roof? Is the building in a landmark district? These details decide whether scaffolding, a sidewalk shed or LPC review belongs in the scope, and that changes both the price and the schedule.
                </p>
            </DetailCard>

            <DetailCard num="02" label="The Estimate" icon={ClipboardCheck} delay={0.1} title="What a Written Construction Estimate From Us Includes">
                <p>
                  The estimate names the work by location and method, not by a single lump-sum line. A masonry estimate, for example, says which walls get repointed, how deep the joints are cut out, and what mortar goes back in, since a soft lime mix and a hard Portland cement mix behave very differently on old brick. A roofing estimate says whether the old layers come off, what membrane goes down (modified bitumen, TPO or EPDM), and how the flashing at parapets, bulkheads and drains is handled.
                </p>
                <p>
                  It also lists what is not included and which permits or filings the job needs. That makes it easier to compare bids: if one contractor&apos;s number is much lower, check whether it leaves out the permit, the scaffold, the flashing or the debris removal. If you have questions about any line, ask before you sign, and we will explain it or change it.
                </p>
            </DetailCard>

            <DetailCard num="03" label="Permits & Filings" icon={Scale} title="Who Handles the Permits, and How Violations Get Closed">
                <p>
                  When a job needs city approval, the filing is part of our scope. Depending on the work, that can mean a Department of Buildings permit for facade, structural or larger renovation work, permits for a sidewalk shed or scaffold, a Department of Transportation permit to open the sidewalk, or Landmarks Preservation Commission approval before exterior work on a designated building. In a co-op or condo, the board&apos;s approval and the insurance certificates it asks for come first.
                </p>
                <p>
                  For violations, the physical repair is only half the job. The issuing agency still has to accept proof that the condition was corrected before the violation is closed or dismissed, and each agency has its own process for that. We tell you at the estimate stage which paperwork your violation needs, and at close-out we hand over the permit sign-offs and correction documents so you have them for your records, your lender or your insurer.
                </p>
            </DetailCard>

            <DetailCard num="04" label="Contact" icon={Phone} delay={0.1} title="How to Reach Us and Who You Will Talk To">
                <p>
                  Call <a href={`tel:${business.phoneE164}`} className="text-red-600 font-semibold underline underline-offset-2">{business.phone}</a> or email <a href={`mailto:${business.email}`} className="text-red-600 font-semibold underline underline-offset-2">{business.email}</a> to set up a visit, or use the <Link href="/contact" className="text-red-600 font-semibold underline underline-offset-2">contact form</Link> to send photos and documents. Our office is at {business.address.formatted}. The same number works once a job is underway, for schedule questions or anything you notice on site. Founder Adil Shamis reviews the scope of each job before it is priced, so questions about what the estimate covers and why can go straight to him.
                </p>
                <p>
                  Not sure which service fits your problem? The <Link href="/faq" className="text-red-600 font-semibold underline underline-offset-2">FAQ</Link> answers common questions about permits, violations and repairs, and the <Link href="/free-estimate" className="text-red-600 font-semibold underline underline-offset-2">free estimate page</Link> explains what the visit covers.
                </p>
            </DetailCard>
          </div>
        </section>

        {/* ── WHY CHOOSE US ──────────────────────────────────────── */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <FadeIn>
                <SectionHeader
                  badge="Why Choose Us"
                  headline="Dedicated NYC <span class='text-red-600'>General Contracting</span>"
                  description="What working with us looks like in practice:"
                  center={false}
                />

                <div className="space-y-4">
                  {[
                    { title: "Itemized Estimates", desc: "The estimate breaks out labor, materials and permits, so you can see what each part of the job costs." },
                    { title: "Licensed & Insured", desc: `NYC licensed contractor ${business.licenseLines[0]?.number || ""}. Certificates of insurance are available on request.` },
                    ...(business.warrantyStatement ? [{ title: "Warranty", desc: business.warrantyStatement }] : []),
                    ...(business.emergency247 ? [{ title: "Emergency Calls", desc: "Call any time for urgent leaks, storm damage or unsafe conditions." }] : []),
                    { title: "Local, Family-Owned", desc: "Not a franchise: a family business with its office in the Bronx." },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.5 }}
                      className="flex items-start gap-3.5 group"
                    >
                      <div className="w-6 h-6 rounded-none bg-red-600/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-red-600 transition-colors duration-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-600 group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-gray-900 mb-0.5">{item.title}</h4>
                        <p className="text-sm text-gray-500 font-normal leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="relative">
                  <div className="grid grid-cols-2 gap-4">
                    {services.map((svc, i) => {
                      const IconComp = svc.icon;
                      return (
                        <Link key={i} href={svc.href} className="block">
                          <motion.div
                            whileHover={{ y: -3, scale: 1.02 }}
                            className="group h-full p-5 rounded-2xl bg-white border border-gray-200 hover:border-red-500/40 hover:shadow-md transition-all duration-300"
                          >
                            <div className="w-10 h-10 rounded-none mb-3 flex items-center justify-center bg-red-600/[0.06] group-hover:bg-red-600 transition-colors duration-300">
                              <IconComp className="w-5 h-5 text-red-600 group-hover:text-white transition-colors" />
                            </div>
                            <h4 className="text-sm font-bold text-gray-900 mb-1 group-hover:text-red-600 transition-colors">{svc.name}</h4>
                            <p className="text-xs text-gray-400 font-normal leading-relaxed">{svc.desc}</p>
                          </motion.div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── CERTIFICATIONS ─────────────────────────────────────── */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              badge="Credentials & Certifications"
              headline="Licenses <span class='text-red-600'>& Insurance</span>"
              description="The license and coverage we work under. Ask for copies with your estimate."
            />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {certs.map((c, i) => {
                const IconComp = c.icon;
                return (
                  <FadeIn key={i} delay={i * 0.06}>
                    <motion.div
                      whileHover={{ y: -4, scale: 1.02 }}
                      className={`group relative text-center p-5 border border-gray-200 rounded-2xl bg-gradient-to-br ${c.color} hover:shadow-md hover:border-red-500/30 transition-all duration-300 cursor-default`}
                    >
                      <div className="w-12 h-12 rounded-none mx-auto mb-3 flex items-center justify-center bg-white border border-gray-150 shadow-sm group-hover:shadow-md transition-all duration-300">
                        <IconComp className="w-5 h-5 text-red-600" />
                      </div>
                      <p className="text-xs font-bold text-gray-800 leading-tight">{c.cert}</p>
                    </motion.div>
                  </FadeIn>
                );
              })}
            </div>
            <p className="text-center text-sm text-gray-500 mt-8">
              License details and how to verify them are on our{" "}
              <Link href="/licenses" className="text-red-600 font-semibold underline underline-offset-2">licenses page</Link>.
            </p>
          </div>
        </section>

        {/* ── SERVICE AREAS ──────────────────────────────────────── */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <FadeIn>
                <SectionHeader
                  badge="Service Areas"
                  headline="Proudly Serving <span class='text-red-600'>Greater New York</span>"
                  description="We cover all five boroughs from the Bronx. Each borough page explains its typical buildings, the repairs we are asked for there and the permits they tend to need."
                  center={false}
                />

                <div className="flex flex-wrap gap-2.5">
                  {serviceAreas.map((area, i) => {
                    const chip = (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                        className={`flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 shadow-sm hover:shadow-md hover:bg-red-50 hover:border-red-500/50 transition-all duration-300 ${area.href ? "cursor-pointer" : "cursor-default"}`}
                      >
                        <MapPin className="w-3.5 h-3.5 text-red-600" />
                        <span className="text-sm font-bold text-gray-700">{area.name}</span>
                      </motion.div>
                    );
                    return area.href ? (
                      <Link key={i} href={area.href} aria-label={`Contractor in ${area.name}`}>
                        {chip}
                      </Link>
                    ) : (
                      <div key={i}>{chip}</div>
                    );
                  })}
                </div>
                <p className="mt-5 text-sm text-gray-600">
                  <Link href="/locations" className="text-red-600 font-semibold underline underline-offset-2">See all service areas and neighborhoods</Link>
                </p>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="relative border border-gray-200 rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
                  <Image
                    src="/assets/megaabout.png"
                    alt="Five boroughs service coverage in New York City"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover grayscale"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-600 flex items-center justify-center shadow-lg">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-white text-left">
                        <p className="text-sm font-bold">All 5 Boroughs + Surrounding Areas</p>
                        <p className="text-xs text-white/80">Bronx • Queens • Manhattan • Brooklyn • Staten Island</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Testimonials section removed: the three quotes were not verifiable. Add real, attributable reviews here (or link to the Google Business Profile) once the owner supplies them. */}

        {/* ── CTA ────────────────────────────────────────────────── */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4">
            <FadeIn>
              <div className="relative p-10 sm:p-14 rounded-2xl overflow-hidden border border-white/5 shadow-2xl text-center"
                style={{ background: "linear-gradient(135deg, #111 0%, #1a1a1a 50%, #111 100%)" }}>
                {/* Glows */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] blur-[120px] opacity-[0.08]"
                  style={{ background: "radial-gradient(circle, #C30505, transparent)" }} />

                <p className="text-red-500 text-[11px] font-bold tracking-[0.3em] uppercase mb-4">Start Your Project</p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-tight font-bold">
                  Have a Building<br />
                  <span className="text-red-500">Problem to Solve?</span>
                </h2>
                <p className="text-gray-400 text-base sm:text-lg mb-10 max-w-2xl mx-auto leading-relaxed font-normal">
                  Phone us, or email a description and some pictures of the problem. We will arrange a visit and follow up with a written estimate.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/contact" className="w-full sm:w-auto">
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-center gap-2.5 px-8 py-4 font-bold text-sm text-white shadow-lg cursor-pointer rounded-none"
                      style={{ background: "linear-gradient(135deg, #C30505, #A00404)", boxShadow: "0 8px 24px rgba(195,5,5,0.3)" }}>
                      Get Free Estimate <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </Link>
                  <a href="tel:+19148043000" className="w-full sm:w-auto">
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-center gap-2.5 px-8 py-4 font-bold text-sm text-red-400 bg-white/[0.05] hover:bg-white/10 transition-colors cursor-pointer rounded-none border border-white/20">
                      <Phone className="w-4 h-4" /> +1 (914) 804-3000
                    </motion.div>
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
