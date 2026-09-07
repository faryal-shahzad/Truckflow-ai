import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PricingCard({
  name,
  price,
  period,
  description,
  features,
  featured,
  cta,
}: {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  featured?: boolean;
  cta: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl p-8",
        featured
          ? "bg-navy-900 text-white shadow-card-hover ring-1 ring-navy-700 md:-translate-y-3"
          : "card"
      )}
    >
      {featured && (
        <span className="mb-4 w-fit rounded-full bg-accent-teal/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent-teal">
          Most Popular
        </span>
      )}
      <h3
        className={cn(
          "text-sm font-bold uppercase tracking-wide",
          featured ? "text-steel-300" : "text-steel-500"
        )}
      >
        {name}
      </h3>
      <div className="mt-3 flex items-baseline gap-1">
        <span className="text-4xl font-extrabold tracking-tight">{price}</span>
        {period && (
          <span className={featured ? "text-steel-400" : "text-steel-500"}>
            {period}
          </span>
        )}
      </div>
      <p className={cn("mt-3 text-sm", featured ? "text-steel-300" : "text-steel-500")}>
        {description}
      </p>

      <ul className="mt-6 flex-1 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <Check
              size={16}
              className={cn(
                "mt-0.5 shrink-0",
                featured ? "text-accent-teal" : "text-accent-teal"
              )}
            />
            <span className={featured ? "text-steel-200" : "text-steel-600"}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      <button
        className={cn(
          "mt-8 w-full rounded-xl py-3 text-sm font-semibold transition-colors",
          featured
            ? "bg-accent-teal text-navy-950 hover:bg-accent-glow"
            : "bg-navy-900 text-white hover:bg-navy-800"
        )}
      >
        {cta}
      </button>
    </div>
  );
}
