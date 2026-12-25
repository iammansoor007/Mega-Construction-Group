"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, Clock } from "lucide-react";
import logo from "../assets/Mega-Contracting-Logo-small.webp";
import completeData from "@/data/completeData.json";
import { business } from "@/config/business";

const Icons = {
  Linkedin: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  Twitter: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.8 9 5-.2-2.2.6-4.5 2.5-6 2.5-2 6-1.5 7.5 1 1.1-.2 2.2-.6 3-1 0 0-.5 1.7-2 3 1.1-.1 2-.5 3-1 0 0-.5 1.6-2 3z" />
    </svg>
  ),
  Instagram: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  Facebook: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  Mail: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  Phone: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  Location: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  ArrowRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  ),
  Sparkle: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
    </svg>
  ),
  Infinity: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M13.833 9.167C14.5 8.5 15.3 8 16.5 8C18.5 8 20 9.5 20 12C20 14.5 18.5 16 16.5 16C14.5 16 13 14.5 13 12C13 9.5 11.5 8 9.5 8C7.5 8 6 9.5 6 12C6 14.5 7.5 16 9.5 16C10.7 16 11.5 15.5 12.167 14.833" />
    </svg>
  ),
};

const iconMap = {
  Linkedin: Icons.Linkedin,
  Twitter: Icons.Twitter,
  Instagram: Icons.Instagram
};

const Footer = () => {
  const sectionRef = useRef(null);
  const [isClient, setIsClient] = useState(false);
  const { bottom, services } = completeData.footer;
  const isAudience = (l) => /^For /.test(l.label) || l.href === "/services/commercial";
  const serviceLinks = services.main.filter((l) => !isAudience(l) && l.href !== "/free-estimate");
  const audienceLinks = services.main.filter((l) => isAudience(l));
  const licenses = [
    ...(business.dcwpLicense ? [{ number: `DCWP License #${business.dcwpLicense}`, label: "NYC Home Improvement Contractor" }] : []),
    ...business.licenseLines.map((l) => ({ number: l.number, label: l.label })),
  ];

  useEffect(() => {
    setIsClient(true);
  }, []);



  return (
    <footer ref={sectionRef} className="relative bg-[#050505] text-white overflow-hidden border-t-4 border-primary">
      {/* Structural Blueprint Grid (Subtle) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none blueprint-grid" />

      {/* Dynamic Quantum Blobs (Visual Depth) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-primary blur-[120px] rounded-full"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 80, 0],
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.15, 0.05]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: 2 }}
          className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] bg-primary/40 blur-[100px] rounded-full"
        />
      </div>

      {/* Massive Background Text */}
      <div className="absolute -bottom-10 md:-bottom-20 -left-10 md:-left-20 text-[15vw] md:text-[20vw] font-bold text-white/[0.02] select-none pointer-events-none leading-none">
        MEGA
      </div>

      <div className="max-w-7xl mx-auto px-4 xs:px-5 md:px-8 relative z-10">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12 py-12 md:py-20">

          {/* Column 1: Identity + credentials */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-6">
            <Link href="/" className="inline-flex items-center gap-4" aria-label={`${business.name} home`}>
              <Image src={logo} alt={`${business.name} logo`} width={64} height={64} className="h-14 w-14 md:h-16 md:w-16 object-contain" />
              <span>
                <span className="block text-lg md:text-xl font-bold tracking-tighter uppercase leading-tight">{business.name}</span>
                <span className="block h-1 w-12 bg-primary mt-2" />
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Family-owned general contractor based in the Bronx. Roofing, masonry, facades, sidewalks, waterproofing, renovation and violation repairs for houses and buildings across New York City.
            </p>
            <ul className="space-y-2.5">
              {licenses.map((l) => (
                <li key={l.number} className="flex items-start gap-3 text-sm">
                  <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" aria-hidden />
                  <span>
                    <span className="block font-bold text-white">{l.number}</span>
                    <span className="block text-xs text-gray-500">{l.label}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex gap-3">
              {[
                { platform: "LinkedIn", icon: Icons.Linkedin, href: business.social.linkedin },
                { platform: "Instagram", icon: Icons.Instagram, href: business.social.instagram },
                { platform: "Facebook", icon: Icons.Facebook, href: business.social.facebook },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a key={social.platform} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.platform} className="p-3 bg-white/5 border border-white/10 hover:bg-primary transition-all duration-300 text-white/60 hover:text-white">
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Services (two columns on wide screens) */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-primary border-l-4 border-primary pl-4">
              {services.title}
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-primary flex-shrink-0 group-hover:w-3 transition-all duration-300" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Who we work for + company */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-primary border-l-4 border-primary pl-4">
              Who We Serve
            </h4>
            <ul className="space-y-3">
              {audienceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {item.label.replace(/^For /, "")}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-primary border-l-4 border-primary pl-4 pt-2">
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "All Services", href: "/services" },
                { label: "Licenses", href: "/licenses" },
                { label: "Projects", href: "/projects" },
                { label: "Guides", href: "/blog" },
                { label: "FAQ", href: "/faq" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-primary border-l-4 border-primary pl-4">
              Contact
            </h4>
            <div className="space-y-4">
              <a href={`tel:${business.phoneE164}`} className="flex items-center gap-3 group">
                <span className="w-10 h-10 bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-all"><Icons.Phone /></span>
                <span className="text-sm font-bold">{business.phone}</span>
              </a>
              <a href={`mailto:${business.email}`} className="flex items-center gap-3 group">
                <span className="w-10 h-10 bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-all"><Icons.Mail /></span>
                <span className="text-sm font-bold break-words">{business.email}</span>
              </a>
              <a href="https://share.google/cQGmz8WB5ogZiDLnE" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
                <span className="w-10 h-10 bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-all"><Icons.Location /></span>
                <span className="text-sm text-gray-300 group-hover:text-white leading-relaxed transition-colors">
                  {business.address.street}<br />{business.address.city}, {business.address.state} {business.address.zip}
                </span>
              </a>
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 bg-white/5 flex items-center justify-center flex-shrink-0"><Clock className="h-[18px] w-[18px]" aria-hidden /></span>
                <span className="text-sm text-gray-300 leading-relaxed">
                  Mon – Sat: 8am – 7pm{business.emergency247 && <><br /><span className="text-primary font-bold">Emergency: 24/7</span></>}
                </span>
              </div>
            </div>
            <Link href="/free-estimate" className="inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 bg-primary hover:bg-white hover:text-primary text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 min-h-[44px]">
              Free Estimate <Icons.ArrowRight />
            </Link>
          </div>
        </div>

        {/* Service areas (plain crawlable links to borough hubs) */}
        <nav aria-label="Service areas" className="pb-10 md:pb-12 border-t border-white/5 pt-8">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-primary border-l-4 border-primary pl-4 flex-shrink-0">
              Service Areas
            </h4>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {[
                { label: "All NYC Locations", href: "/locations" },
                { label: "Bronx", href: "/locations/bronx" },
                { label: "Brooklyn", href: "/locations/brooklyn" },
                { label: "Manhattan", href: "/locations/manhattan" },
                { label: "Queens", href: "/locations/queens" },
                { label: "Staten Island", href: "/locations/staten-island" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        {/* Dynamic Legacy Marquee (Grounded) */}
        <div className="py-12 border-y border-white/5 bg-[#080808] group/marquee">
          <motion.div
            className="flex whitespace-nowrap"
            animate={{ x: [0, -1000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            {[...Array(isClient ? 12 : 1)].map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-12 mx-12"
                aria-hidden={i > 0 ? "true" : undefined}
              >
                <span className="text-[14px] font-bold uppercase tracking-[0.6em] text-white/10 italic transition-colors duration-500 group-hover/marquee:text-white">
                  Licensed General Contractor
                </span>
                <div className="w-3 h-3 bg-primary rotate-45" />
                <span className="text-[14px] font-bold uppercase tracking-[0.6em] text-white/10 italic transition-colors duration-500 group-hover/marquee:text-white">
                  Mega Contracting NY Group
                </span>
                <div className="w-3 h-3 bg-primary rotate-45" />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between py-6 xs:py-8 md:py-10 text-[8px] xs:text-[9px] md:text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] gap-4 md:gap-0 text-center md:text-left pb-20 md:pb-10">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
            <span>{bottom.copyright}</span>
            <div className="hidden sm:block w-1 h-1 bg-primary rounded-full" />
            <span>{bottom.rights}</span>
          </div>
          <div className="flex items-center justify-center flex-wrap gap-4 xs:gap-8 mt-2 xs:mt-4 md:mt-0">
            {bottom.links.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-primary transition-colors text-stable">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;