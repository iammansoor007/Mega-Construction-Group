import Link from "next/link";
import { Phone, ShieldCheck, ArrowRight } from "lucide-react";
import { business } from "@/config/business";
import type { PageCopy } from "@/data/pageCopy";

/** License line for the trust bar. DCWP is preferred (DCWP requires it in home-improvement advertising). */
export function licenseDisplay(): string | null {
  if (business.dcwpLicense) return `DCWP Home Improvement License #${business.dcwpLicense}`;
  return business.licenseLines[0]?.number ?? null;
}

export function TrustBar({ estimateHref = "/contact" }: { estimateHref?: string }) {
  const license = licenseDisplay();
  return (
    <div className="flex flex-wrap items-center gap-3 my-6">
      <a
        href={`tel:${business.phoneE164}`}
        className="inline-flex items-center gap-2 rounded-md bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
      >
        <Phone className="h-4 w-4" /> Call {business.phone}
      </a>
      <Link
        href={estimateHref}
        className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50"
      >
        Request a written estimate <ArrowRight className="h-4 w-4" />
      </Link>
      {license && (
        <span className="inline-flex items-center gap-1.5 text-sm text-gray-600">
          <ShieldCheck className="h-4 w-4 text-emerald-600" /> {license}
        </span>
      )}
    </div>
  );
}

/**
 * Renders strategy page copy as plain, crawlable HTML (H2s, lists, steps, tables, FAQs, internal links).
 * `showHeader` renders H1 + intro; set false when the host page already has its own H1.
 */
export default function PageCopySection({
  copy,
  showHeader = false,
  estimateHref,
}: {
  copy: PageCopy;
  showHeader?: boolean;
  estimateHref?: string;
}) {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 text-gray-800 leading-relaxed">
      {showHeader ? (
        <header>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight font-heading">{copy.h1}</h1>
          {copy.lastChecked && (
            <p className="mt-3 text-sm text-gray-500">
              Last checked against NYC agency pages: {new Date(copy.lastChecked).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </p>
          )}
          <p className="mt-5 text-lg">
            {copy.shortAnswer && <strong>Short answer. </strong>}
            {copy.intro}
          </p>
        </header>
      ) : (
        <p className="text-lg">{copy.intro}</p>
      )}

      <TrustBar estimateHref={estimateHref} />

      {copy.blocks.map((b) => (
        <section key={b.h2} className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">{b.h2}</h2>
          {b.list && (
            <ul className="mt-4 list-disc pl-6 space-y-2">
              {b.list.map((i, k) => (
                <li key={k}>
                  {i.label && <strong>{i.label} </strong>}
                  {i.text}
                </li>
              ))}
            </ul>
          )}
          {b.steps && (
            <ol className="mt-4 list-decimal pl-6 space-y-2">
              {b.steps.map((i, k) => (
                <li key={k}>
                  {i.label && <strong>{i.label} </strong>}
                  {i.text}
                </li>
              ))}
            </ol>
          )}
          {b.table && (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border border-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    {b.table.headers.map((h, k) => (
                      <th key={k} className="p-3 text-left font-semibold border-b border-gray-200">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.table.rows.map((r, k) => (
                    <tr key={k} className="border-b border-gray-100">
                      {r.map((c, j) => (
                        <td key={j} className={`p-3 ${j === 0 ? "font-semibold" : ""}`}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {b.paragraphs?.map((p, k) => (
            <p key={k} className="mt-4">{p}</p>
          ))}
          {b.links && (
            <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
              {b.links.map((l) => (
                <Link key={l.href} href={l.href} className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900">
                  {l.text}
                </Link>
              ))}
            </p>
          )}
        </section>
      ))}

      {copy.faqs.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">FAQs</h2>
          <dl className="mt-4 space-y-5">
            {copy.faqs.map((f) => (
              <div key={f.question}>
                <dt className="font-semibold text-gray-900">{f.question}</dt>
                <dd className="mt-1">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {copy.related.length > 0 && (
        <nav aria-label="Related pages" className="mt-12 border-t border-gray-200 pt-6">
          <h2 className="text-lg font-bold text-gray-900">Related</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {copy.related.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-blue-700 underline underline-offset-2 hover:text-blue-900">{l.text}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  );
}
