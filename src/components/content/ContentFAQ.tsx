import Link from "next/link";
import { ArrowRight, ChevronDown, Phone } from "lucide-react";
import { business } from "@/config/business";
import { ContentHeading } from "./ContentHeading";
import { ContentSection, type ContentTone } from "./ContentSection";
import { pad2 } from "./utils";

/**
 * FAQ in the site's accordion style (sticky intro + call card on the left, numbered <details> on the right).
 * Uses <details>, so every answer is in the server HTML even when collapsed.
 */
export function ContentFAQ({
  faqs,
  title = "FAQs",
  description,
  tone = "white",
  estimateHref = "/contact",
}: {
  faqs: { question: string; answer: string }[];
  title?: string;
  description?: string;
  tone?: ContentTone;
  estimateHref?: string;
}) {
  if (!faqs.length) return null;
  return (
    <ContentSection tone={tone === "dark" ? "white" : tone}>
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-28 self-start space-y-6 text-left">
          <ContentHeading title={title} badge="FAQ" description={description} accentLastWord={false} className="mb-0" />

          <div className="relative p-6 sm:p-7 border border-gray-200 bg-gray-50/70 shadow-sm hover:shadow-md transition-shadow rounded-2xl text-left overflow-hidden">
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[11px] uppercase tracking-wider text-green-700 font-bold">Have a question?</span>
                </div>
                <Phone className="w-4 h-4 text-red-600" aria-hidden />
              </div>
              <a
                href={`tel:${business.phoneE164}`}
                className="text-xl sm:text-2xl font-black text-gray-900 hover:text-red-600 transition-colors tracking-tight block"
              >
                {business.phone}
              </a>
              <Link
                href={estimateHref}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs uppercase tracking-wider font-bold transition-all shadow-md hover:shadow-red-600/30 min-h-[44px]"
              >
                <span>Request a written estimate</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-3.5">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              open={i === 0}
              className="group rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 open:border-red-500 open:shadow-md open:ring-1 open:ring-red-500/20 overflow-hidden"
            >
              <summary className="w-full text-left p-5 sm:p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 flex items-start sm:items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <div className="flex items-start sm:items-center gap-3 sm:gap-4 flex-1">
                  <span aria-hidden className="flex-shrink-0 text-xs font-mono font-bold px-2 py-1 rounded-md border border-gray-200 bg-gray-100 text-gray-600 transition-colors group-open:bg-red-600 group-open:text-white group-open:border-red-600">
                    Q{pad2(i + 1)}
                  </span>
                  <h3 className="text-sm sm:text-base md:text-lg font-bold leading-snug transition-colors text-gray-900 group-open:text-red-600 text-left">
                    {faq.question}
                  </h3>
                </div>
                <div aria-hidden className="flex-shrink-0 ml-2 w-8 h-8 rounded-full border border-gray-200 bg-gray-50 text-gray-500 flex items-center justify-center transition-all duration-300 group-hover:border-red-400 group-hover:text-red-600 group-open:bg-red-600 group-open:border-red-600 group-open:text-white group-open:rotate-180">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </summary>
              <div className="px-5 sm:px-6 pb-6 pt-1">
                <p className="pl-4 sm:pl-5 border-l-2 border-red-600 text-gray-700 text-sm sm:text-base leading-relaxed bg-red-50/20 py-2.5 pr-3 rounded-r-lg">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </ContentSection>
  );
}

export default ContentFAQ;
