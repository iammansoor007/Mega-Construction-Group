import ServiceCTA from "@/components/ServiceCTA";
import { business } from "@/config/business";

/** Closing CTA band: the same red ServiceCTA the legacy service pages end with. */
export function ContentCTA({
  title = "Ready for Your Free Estimate?",
  description = "Tell us about the building and the problem. After a site visit you get a written, itemized estimate.",
  estimateHref = "/contact",
  estimateText = "Request estimate",
}: {
  title?: string;
  description?: string;
  estimateHref?: string;
  estimateText?: string;
}) {
  return (
    <section className="pb-4 lg:pb-8 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ServiceCTA
          cta={{
            title,
            description,
            buttons: [
              { text: estimateText, href: estimateHref, primary: true },
              { text: `Call ${business.phone}`, href: `tel:${business.phoneE164}`, primary: false },
            ],
          }}
        />
      </div>
    </section>
  );
}

export default ContentCTA;
