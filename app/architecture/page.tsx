import { ArrowRight, ShieldCheck } from "lucide-react";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import { brokerChecks } from "@/lib/demo-data";
import DemoModeBanner from "@/components/DemoModeBanner";

const HUMAN_LOOP = [
  ["AI recommends a load", "Dispatcher approves"],
  ["AI recommends a counteroffer", "Dispatcher approves"],
  ["AI drafts broker communication", "Dispatcher sends"],
  ["AI extracts documents", "Dispatcher verifies"],
];

const summit = brokerChecks["Summit Freight Logistics"];

export default function ArchitecturePage() {
  return (
    <div className="container-lg py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900">
          TruckFlow AI Architecture
        </h1>
        <p className="mt-1 text-sm text-steel-500">
          How the orchestrator, agents, and future integrations fit together.
        </p>
      </div>

      <div className="mb-6">
        <DemoModeBanner />
      </div>

      <div className="card p-6">
        <ArchitectureDiagram />
      </div>

      <div className="mt-10">
        <h2 className="text-xl font-extrabold tracking-tight text-navy-900">
          AI does the repetitive work. Your team makes the final call.
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {HUMAN_LOOP.map(([left, right]) => (
            <div key={left} className="card flex items-center justify-between gap-3 p-5">
              <span className="text-sm font-medium text-steel-600">{left}</span>
              <ArrowRight size={15} className="shrink-0 text-steel-400" />
              <span className="text-sm font-bold text-navy-900">{right}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <div className="mb-3 flex items-center gap-2">
            <ShieldCheck size={16} className="text-accent-teal" />
            <h3 className="text-base font-bold text-navy-900">Broker Check</h3>
            <span className="ml-auto text-[10px] font-bold uppercase tracking-wide text-steel-400">
              Demo / Future Integration
            </span>
          </div>
          <div className="space-y-2.5 text-sm">
            <Row label="Broker" value={summit.broker} />
            <Row label="Authority Status" value={summit.authorityStatus} />
            <Row label="Insurance" value={summit.insurance} />
            <Row label="Payment History" value={summit.paymentHistory} />
            <Row label="Risk Level" value={summit.riskLevel} />
          </div>
          <p className="mt-4 rounded-lg bg-steel-50 p-3 text-xs leading-relaxed text-steel-500">
            TruckFlow AI does not legally certify brokers. This panel
            illustrates a future integration surface backed by simulated
            demo data; production verification should follow standard
            carrier vetting practices.
          </p>
        </div>

        <div className="card p-6">
          <h3 className="text-base font-bold text-navy-900">
            Planned Integrations
          </h3>
          <p className="mt-2 text-sm text-steel-500">
            The agents above are architected to plug into real systems
            without changing how dispatchers work with them.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-steel-600">
            <li>• Load boards — freight discovery data source</li>
            <li>• TMS — load and driver record sync</li>
            <li>• Email / SMS — broker and driver communication</li>
            <li>• Maps / Routing — deadhead and ETA accuracy</li>
            <li>• Document storage — rate confirmations, PODs, BOLs</li>
            <li>• Accounting — invoicing on load close</li>
            <li>• CRM — broker relationship history</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-steel-100 pb-2.5 last:border-0">
      <span className="text-steel-500">{label}</span>
      <span className="font-semibold text-navy-900">{value}</span>
    </div>
  );
}
