"use client";

import { useState } from "react";
import {
  Truck as TruckIcon,
  Route,
  Handshake,
  PackageCheck,
  FileScan,
  DollarSign,
} from "lucide-react";
import KPICard from "./KPICard";
import TruckCard from "./TruckCard";
import StatusBadge from "./StatusBadge";
import WorkflowTimeline from "./WorkflowTimeline";
import { AGENT_ACCENTS, AGENT_ICONS } from "@/lib/agent-icons";
import { agents, kpis, trucks } from "@/lib/demo-data";
import { cn, formatCurrency } from "@/lib/utils";

const WORKFLOW_STAGES = [
  { key: "available", label: "Truck Available", blurb: "6 trucks currently open for freight across the fleet." },
  { key: "discovery", label: "Freight Discovery", blurb: "Load Hunter is actively scanning lanes for 1 truck right now." },
  { key: "analysis", label: "Load Analysis", blurb: "Load Intelligence has 3 loads queued for profitability review." },
  { key: "negotiation", label: "Rate Negotiation", blurb: "8 negotiations in progress with brokers across active lanes." },
  { key: "booked", label: "Booked", blurb: "5 loads booked this week, all within target margin." },
  { key: "operations", label: "Operations", blurb: "2 loads currently in transit under Operations Coordinator monitoring." },
  { key: "documents", label: "Documents", blurb: "19 rate confirmations processed automatically this week." },
  { key: "completed", label: "Completed", blurb: "12 loads closed with POD received and records updated." },
];

export default function ManagerView() {
  const [activeStage, setActiveStage] = useState(4);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <KPICard label="Active Trucks" value={String(kpis.activeTrucks)} icon={TruckIcon} accent />
        <KPICard label="Loads Matched" value={String(kpis.loadsMatched)} icon={Route} />
        <KPICard label="Negotiations" value={String(kpis.negotiations)} icon={Handshake} />
        <KPICard label="Loads Booked" value={String(kpis.loadsBooked)} icon={PackageCheck} />
        <KPICard label="Documents Processed" value={String(kpis.documentsProcessed)} icon={FileScan} />
        <KPICard
          label="Revenue Protected"
          value={formatCurrency(kpis.revenueProtected)}
          icon={DollarSign}
          accent
        />
      </div>

      {/* Active load workflow */}
      <div className="card p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="section-label">Live Workflow</p>
            <h2 className="mt-0.5 text-base font-bold text-navy-900">
              Active Load Workflow
            </h2>
          </div>
          <span className="text-xs font-medium text-steel-400">
            Click a stage for details
          </span>
        </div>
        <WorkflowTimeline
          stages={WORKFLOW_STAGES}
          activeIndex={activeStage}
          onSelect={setActiveStage}
        />
        <div className="mt-5 rounded-xl bg-canvas-muted p-4 text-sm text-steel-600 animate-fade-in" key={activeStage}>
          <span className="font-semibold text-navy-900">
            {WORKFLOW_STAGES[activeStage].label}:{" "}
          </span>
          {WORKFLOW_STAGES[activeStage].blurb}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Active trucks */}
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="section-label">Fleet</p>
              <h2 className="mt-0.5 text-base font-bold text-navy-900">Active Trucks</h2>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {trucks.map((t) => (
              <TruckCard key={t.id} truck={t} />
            ))}
          </div>
        </div>

        {/* Agent status */}
        <div>
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <p className="section-label">Operations Team</p>
              <h2 className="mt-0.5 text-base font-bold text-navy-900">AI Agent Status</h2>
            </div>
            <StatusBadge status="ONLINE" label="AI Operations: Online" />
          </div>
          <div className="card divide-y divide-steel-100">
            {agents.map((agent) => {
              const Icon = AGENT_ICONS[agent.key];
              return (
                <div key={agent.key} className="flex items-center gap-3 p-4">
                  <div
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900",
                      AGENT_ACCENTS[agent.key].icon
                    )}
                  >
                    <Icon size={16} />
                  </div>
                  <span className="flex-1 text-sm font-semibold text-navy-900">
                    {agent.name}
                  </span>
                  <StatusBadge status={agent.status} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
