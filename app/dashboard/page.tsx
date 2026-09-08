"use client";

import { useState } from "react";
import { Building2, Radio } from "lucide-react";
import { cn } from "@/lib/utils";
import ManagerView from "@/components/ManagerView";
import OperatorConsole from "@/components/OperatorConsole";
import DemoModeBanner from "@/components/DemoModeBanner";

type Mode = "manager" | "operator";

export default function DashboardPage() {
  const [mode, setMode] = useState<Mode>("manager");

  return (
    <div className="container-lg py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="page-title">TruckFlow Command Center</h1>
          <p className="page-subtitle">
            {mode === "manager"
              ? "Fleet-wide overview of trucks, loads, and AI agent activity."
              : "Live operator console — work one truck through the full AI workflow."}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-xl border border-steel-200 bg-white p-1 shadow-card">
            <ModeButton
              icon={Building2}
              label="Manager Mode"
              active={mode === "manager"}
              onClick={() => setMode("manager")}
            />
            <ModeButton
              icon={Radio}
              label="Operator Mode"
              active={mode === "operator"}
              onClick={() => setMode("operator")}
            />
          </div>
        </div>
      </div>

      <div className="mb-6">
        <DemoModeBanner />
      </div>

      <div key={mode} className="animate-fade-in">
        {mode === "manager" ? <ManagerView /> : <OperatorConsole />}
      </div>
    </div>
  );
}

function ModeButton({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors",
        active
          ? "bg-navy-900 text-white"
          : "text-steel-500 hover:bg-steel-50 hover:text-navy-900"
      )}
    >
      <Icon size={15} className={active ? "text-accent-teal" : ""} />
      {label}
    </button>
  );
}
