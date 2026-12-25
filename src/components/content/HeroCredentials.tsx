import { ShieldCheck, MapPin, Clock } from "lucide-react";
import { business } from "@/config/business";

/**
 * License numbers, Bronx HQ address and 24/7 line shown under hero CTAs (dark background by default).
 * licenses: "all" = DCWP + GC, "gc" = GC only (when DCWP is already shown nearby), "none".
 */
export function HeroCredentials({ light = true, licenses = "all" }: { light?: boolean; licenses?: "all" | "gc" | "none" }) {
  const list: string[] = [];
  if (licenses === "all" && business.dcwpLicense) list.push(`DCWP Home Improvement License #${business.dcwpLicense}`);
  if (licenses !== "none" && business.licenseLines[0]) list.push(business.licenseLines[0].number);
  const a = business.address;
  const pill = `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider border ${
    light ? "bg-white/5 border-white/15 text-white/80" : "bg-gray-50 border-gray-200 text-gray-700"
  }`;
  const icon = `h-4 w-4 ${light ? "text-green-400" : "text-emerald-600"}`;
  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      {list.map((l) => (
        <span key={l} className={pill}>
          <ShieldCheck className={icon} aria-hidden /> {l}
        </span>
      ))}
      <span className={pill}>
        <MapPin className={icon} aria-hidden /> {`Based at ${a.street}, ${a.city} NY ${a.zip}`}
      </span>
      {business.emergency247 && (
        <span className={pill}>
          <Clock className={icon} aria-hidden /> 24/7 emergency service
        </span>
      )}
    </div>
  );
}
