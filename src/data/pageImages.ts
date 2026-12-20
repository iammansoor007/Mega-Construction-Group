/**
 * Main image per strategy page (hero + social share). Each photo is used by one page only.
 * Pages missing from this map have no suitable photo yet: add a real project photo when available.
 */
export const pageImages: Record<string, { src: string; alt: string }> = {
  "/services/sidewalk": { src: "/assets/sidewalkreplacementreal.jpg", alt: "Replaced concrete sidewalk in front of an NYC home" },
  "/services/waterproofing": { src: "/assets/updatedservicesassets/megafacaderestoreation2.jpeg", alt: "New parapet coping and roof flashing on an NYC building" },
  "/services/waterproofing/leak-detection": { src: "/assets/updatedservicesassets/WhatsApp Image 2026-05-10 at 5.27.05 PM.jpeg", alt: "Brick parapet wall inspected for water entry on an NYC roof" },
  "/services/violations": { src: "/assets/megaviolationremoved3.jpg", alt: "Newly poured concrete walk replacing defective flags" },
  "/services/violations/local-law-11": { src: "/assets/updatedservicesassets/WhatsApp Image 2026-05-10 at 5.29.05 PM.jpeg", alt: "Scaffolding on a brick facade during NYC facade repairs" },
  "/services/painting": { src: "/assets/megahomerestoreation2.jpg", alt: "Freshly painted living room with crown molding in an NYC home" },
  "/services/painting/interior-painting": { src: "/assets/megahomerestoreation3.jpg", alt: "Interior room with newly painted walls and trim" },
  "/services/home-renovation/gut-renovation": { src: "/assets/full-shot-man-woman-standing-ladder.jpg", alt: "Crew installing a new ceiling during a gut renovation" },
  "/services/roofing-services/commercial-roofing": { src: "/assets/megatpomaincard.jpeg", alt: "TPO membrane on a commercial flat roof in NYC" },
  "/services/roofing-services/emergency-roof-repair": { src: "/assets/megashingleroof1.jpg", alt: "Roof repair on an NYC house" },
  "/services/masonry-work/backyard-renovation": { src: "/assets/patios.jpg", alt: "Backyard patio built in an NYC yard" },
  "/landlords": { src: "/assets/megaparapetwall3.jpg", alt: "Brick two-family rental building in NYC" },
};
