import { Search, Brain, Handshake, Workflow, FileScan } from "lucide-react";
import { cn } from "@/lib/utils";
import { AGENT_ACCENTS } from "@/lib/agent-icons";

const AGENTS = [
  { key: "load-hunter" as const, name: "Load Hunter", icon: Search },
  { key: "load-intelligence" as const, name: "Load Intelligence", icon: Brain },
  { key: "rate-negotiator" as const, name: "Rate Negotiator", icon: Handshake },
  { key: "operations-coordinator" as const, name: "Operations Coordinator", icon: Workflow },
  { key: "document-ai" as const, name: "Document AI", icon: FileScan },
];

const INTEGRATIONS = [
  "Load Boards",
  "TMS",
  "Email",
  "SMS",
  "Maps / Routing",
  "Document Storage",
  "Accounting",
  "CRM",
];

function Node({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border px-5 py-3 text-center text-sm font-semibold shadow-card",
        dark
          ? "border-navy-900 bg-navy-900 text-white"
          : "border-steel-200 bg-white text-navy-900"
      )}
    >
      {children}
    </div>
  );
}

function Connector() {
  return <div className="h-8 w-px bg-steel-300 mx-auto" />;
}

export default function ArchitectureDiagram() {
  return (
    <div className="flex flex-col items-center gap-0 py-4">
      <Node>User / Dispatcher</Node>
      <Connector />
      <Node dark>
        TruckFlow Orchestrator
      </Node>
      <Connector />

      <div className="grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-5">
        {AGENTS.map((a) => (
          <div
            key={a.name}
            className="flex flex-col items-center gap-2 rounded-xl border border-steel-200 bg-white p-4 text-center shadow-card"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900">
              <a.icon size={16} className={AGENT_ACCENTS[a.key].icon} />
            </div>
            <span className="text-xs font-semibold text-navy-900 leading-tight">
              {a.name}
            </span>
          </div>
        ))}
      </div>

      <Connector />
      <Node>Data / Integrations Layer</Node>

      <div className="mt-4 flex flex-wrap justify-center gap-2 max-w-3xl">
        {INTEGRATIONS.map((i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-steel-300 bg-steel-50 px-3 py-1.5 text-xs font-medium text-steel-600"
          >
            {i}
            <span className="text-[9px] font-bold uppercase tracking-wide text-accent-blue">
              Planned
            </span>
          </span>
        ))}
      </div>

      <p className="mt-6 max-w-xl text-center text-sm text-steel-500">
        Human approval remains in the loop for high-impact actions such as
        booking and outbound communication.
      </p>
    </div>
  );
}
