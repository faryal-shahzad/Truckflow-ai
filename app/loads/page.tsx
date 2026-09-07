"use client";

import { useMemo, useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { loadBoard } from "@/lib/demo-data";
import { agentService } from "@/lib/agent-service";
import { Load, LoadAnalysis, LoadStatus } from "@/lib/types";
import LoadCard from "@/components/LoadCard";
import DemoModeBanner from "@/components/DemoModeBanner";
import { cn, formatCurrency, formatRpm } from "@/lib/utils";

const TABS: { key: LoadStatus; label: string }[] = [
  { key: "AVAILABLE", label: "Available" },
  { key: "ANALYZING", label: "Analyzing" },
  { key: "NEGOTIATING", label: "Negotiating" },
  { key: "BOOKED", label: "Booked" },
  { key: "IN_TRANSIT", label: "In Transit" },
  { key: "COMPLETED", label: "Completed" },
];

export default function LoadsPage() {
  const [tab, setTab] = useState<LoadStatus>("AVAILABLE");
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [analysisResults, setAnalysisResults] = useState<Record<string, LoadAnalysis>>({});

  const filtered = useMemo(
    () => loadBoard.filter((l) => l.status === tab),
    [tab]
  );

  const runAnalysis = async (load: Load) => {
    setAnalyzingId(load.id);
    const result = await agentService.analyzeLoad(load);
    setAnalysisResults((prev) => ({ ...prev, [load.id]: result }));
    setAnalyzingId(null);
  };

  return (
    <div className="container-lg py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900">
            Loads
          </h1>
          <p className="mt-1 text-sm text-steel-500">
            Track every load from discovery through completion.
          </p>
        </div>
      </div>

      <div className="mb-6">
        <DemoModeBanner />
      </div>

      <div className="mb-6 flex flex-wrap gap-1 rounded-xl bg-steel-100 p-1 sm:inline-flex">
        {TABS.map((t) => {
          const count = loadBoard.filter((l) => l.status === t.key).length;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                "rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
                tab === t.key
                  ? "bg-white text-navy-900 shadow-sm"
                  : "text-steel-500 hover:text-navy-900"
              )}
            >
              {t.label}
              <span
                className={cn(
                  "ml-1.5 rounded-full px-1.5 py-0.5 text-[10px]",
                  tab === t.key ? "bg-steel-100 text-steel-600" : "bg-white/60 text-steel-500"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="card flex flex-col items-center justify-center gap-2 py-16 text-center">
          <p className="text-sm font-semibold text-navy-900">
            No loads in this stage right now
          </p>
          <p className="text-xs text-steel-500">
            Try another tab, or watch the AI demo to see the full workflow.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((load) => (
            <div key={load.id} className="flex flex-col gap-2">
              <LoadCard
                load={load}
                onAnalyze={
                  analyzingId === load.id
                    ? undefined
                    : () => runAnalysis(load)
                }
              />
              {analyzingId === load.id && (
                <div className="flex items-center gap-2 rounded-lg bg-steel-50 px-3 py-2 text-xs font-medium text-steel-500">
                  <Loader2 size={12} className="animate-spin" />
                  Load Intelligence analyzing...
                </div>
              )}
              {analysisResults[load.id] && (
                <div className="animate-fade-in rounded-lg border border-accent-teal/25 bg-accent-teal/5 px-3 py-2.5 text-xs text-navy-800">
                  <span className="inline-flex items-center gap-1 font-semibold text-accent-teal">
                    <Sparkles size={11} /> AI Recommendation
                  </span>
                  <p className="mt-1">
                    Effective RPM {formatRpm(analysisResults[load.id].effectiveRpm)} · Counter{" "}
                    {formatCurrency(analysisResults[load.id].recommendedCounter)} · Floor{" "}
                    {formatCurrency(analysisResults[load.id].minimumAcceptable)}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
