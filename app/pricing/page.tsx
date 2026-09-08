import PricingCard from "@/components/PricingCard";
import { plans } from "@/lib/pricing-data";

export default function PricingPage() {
  return (
    <div className="container-lg py-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="page-eyebrow">Pricing</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900">
          Simple, transparent packages
        </h1>
        <p className="mt-3 text-sm text-steel-500">
          Prototype pricing assumptions, not validated market prices — final
          plans are customized to fleet size and workflow.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <PricingCard key={p.name} {...p} />
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-2xl rounded-2xl bg-steel-50 p-6 text-center">
        <p className="text-sm text-steel-600">
          Every plan starts with a working session on your lanes, trucks, and
          brokers so the AI agents reflect how your operation actually runs.
        </p>
        <a
          href="mailto:hello@truckflow.ai?subject=TruckFlow%20AI%20Consultation"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-800"
        >
          Book a Consultation
        </a>
      </div>
    </div>
  );
}
