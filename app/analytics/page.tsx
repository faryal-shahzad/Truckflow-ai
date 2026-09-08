import { Clock, Route, Handshake, FileScan, DollarSign } from "lucide-react";
import { businessImpact, kpis } from "@/lib/demo-data";
import DemoModeBanner from "@/components/DemoModeBanner";
import KPICard from "@/components/KPICard";

export default function AnalyticsPage() {
  return (
    <div className="container-lg py-8">
      <div className="mb-6">
        <h1 className="page-title">Analytics</h1>
        <p className="page-subtitle">
          Business impact of the AI operations workflow this period.
        </p>
      </div>

      <div className="mb-6">
        <DemoModeBanner />
      </div>

      <div className="mb-4 inline-block rounded-full bg-navy-900 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-accent-teal">
        Simulated Demo Metrics — not real customer results
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <KPICard
          label="Time Saved"
          value={`${businessImpact.timeSavedHrsPerWeek} hrs/wk`}
          icon={Clock}
          accent
          progress={(businessImpact.timeSavedHrsPerWeek / 40) * 100}
          trend="of a 40-hr week"
        />
        <KPICard label="Loads Analyzed" value={String(businessImpact.loadsAnalyzed)} icon={Route} />
        <KPICard
          label="Negotiations Prepared"
          value={String(businessImpact.negotiationsPrepared)}
          icon={Handshake}
        />
        <KPICard
          label="Documents Processed"
          value={String(businessImpact.documentsProcessed)}
          icon={FileScan}
        />
        <KPICard
          label="Revenue Opportunity"
          value={`$${businessImpact.revenueOpportunity.toLocaleString()}`}
          icon={DollarSign}
          accent
        />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-base font-bold text-navy-900">
            Fleet Snapshot
          </h2>
          <div className="mt-4 space-y-3 text-sm">
            <Row label="Active Trucks" value={String(kpis.activeTrucks)} />
            <Row label="Loads Matched" value={String(kpis.loadsMatched)} />
            <Row label="Loads Booked" value={String(kpis.loadsBooked)} />
            <Row label="Revenue Protected" value={`$${kpis.revenueProtected.toLocaleString()}`} />
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-base font-bold text-navy-900">
            What &ldquo;Revenue Protected&rdquo; Means
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-steel-600">
            The difference between each broker&apos;s initial offer and the
            rate the AI ultimately negotiated or held the line on, summed
            across this period&apos;s bookings. In this demo, it reflects
            simulated negotiation outcomes — a real deployment would compute
            this from actual booked rates.
          </p>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-steel-100 pb-3 last:border-0 last:pb-0">
      <span className="text-steel-500">{label}</span>
      <span className="font-bold text-navy-900">{value}</span>
    </div>
  );
}
