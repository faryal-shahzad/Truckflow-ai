"use client";

import { useEffect, useRef, useState } from "react";
import {
  Search,
  Sparkles,
  Loader2,
  CheckCircle2,
  Handshake,
  Pencil,
  Send,
  ShieldCheck,
  RotateCcw,
  Upload,
  Truck as TruckIcon,
  UserCheck,
} from "lucide-react";
import { agentService, NegotiationTurn } from "@/lib/agent-service";
import { Load, LoadAnalysis, Truck } from "@/lib/types";
import { trucks, loadHunterInputDefaults, brokerChecks } from "@/lib/demo-data";
import { cn, formatCurrency, formatRpm } from "@/lib/utils";
import { AGENT_ACCENTS } from "@/lib/agent-icons";
import LoadCard from "./LoadCard";
import AgentActivity from "./AgentActivity";
import WorkflowTimeline from "./WorkflowTimeline";
import DocumentExtraction from "./DocumentExtraction";
import StatusBadge from "./StatusBadge";

type OpStep =
  | "select"
  | "searching"
  | "results"
  | "analyzing"
  | "analysis"
  | "negotiation"
  | "broker"
  | "booked"
  | "operations"
  | "documents"
  | "done";

const CONSOLE_STAGES = [
  "Truck",
  "Load Hunter",
  "Load Intelligence",
  "Rate Negotiator",
  "Booked",
  "Operations",
  "Document AI",
];

const STEP_TO_STAGE: Record<OpStep, number> = {
  select: 0,
  searching: 1,
  results: 1,
  analyzing: 2,
  analysis: 2,
  negotiation: 3,
  broker: 3,
  booked: 4,
  operations: 5,
  documents: 6,
  done: 6,
};

const ANALYSIS_ACTIVITY = [
  "Analyzing miles",
  "Calculating effective RPM",
  "Evaluating deadhead",
  "Checking lane fit",
  "Generating recommendation",
];

const OPS_TIMELINE = [
  { key: "booked", label: "Load Booked" },
  { key: "driver", label: "Driver Notified" },
  { key: "pickup-reminder", label: "Pickup Reminder" },
  { key: "pickup-confirmed", label: "Pickup Confirmed" },
  { key: "transit", label: "In Transit" },
  { key: "delivery-reminder", label: "Delivery Reminder" },
  { key: "pod-requested", label: "POD Requested" },
  { key: "pod-received", label: "POD Received" },
  { key: "closed", label: "Load Closed" },
];

const eligibleTrucks = trucks.filter(
  (t) => t.status === "AVAILABLE" || t.status === "SEARCHING"
);

export default function OperatorConsole() {
  const consoleTopRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<OpStep>("select");
  const [truck, setTruck] = useState<Truck>(
    eligibleTrucks[0] ?? trucks[0]
  );
  const [loads, setLoads] = useState<Load[]>([]);
  const [selectedLoad, setSelectedLoad] = useState<Load | null>(null);
  const [analysis, setAnalysis] = useState<LoadAnalysis | null>(null);
  const [analysisActivityIndex, setAnalysisActivityIndex] = useState(0);
  const [message, setMessage] = useState("");
  const [editingMessage, setEditingMessage] = useState(false);
  const [brokerTurns, setBrokerTurns] = useState<NegotiationTurn[]>([]);
  const [opsIndex, setOpsIndex] = useState(0);
  const [docProcessing, setDocProcessing] = useState(false);
  const [docResult, setDocResult] = useState<
    Awaited<ReturnType<typeof agentService.extractDocument>> | null
  >(null);
  const [docUpdates, setDocUpdates] = useState<string[]>([]);

  const findLoads = async () => {
    setStep("searching");
    const results = await agentService.findLoads({
      truckNumber: truck.number,
      location: truck.location,
    });
    setLoads(results);
    setStep("results");
  };

  const analyzeLoad = async (load: Load) => {
    setSelectedLoad(load);
    setStep("analyzing");
    setAnalysisActivityIndex(0);
    const interval = setInterval(() => {
      setAnalysisActivityIndex((i) => Math.min(i + 1, ANALYSIS_ACTIVITY.length - 1));
    }, 480);
    const result = await agentService.analyzeLoad(load);
    clearInterval(interval);
    setAnalysisActivityIndex(ANALYSIS_ACTIVITY.length - 1);
    setAnalysis(result);
    const draft = await agentService.draftNegotiationMessage(load, result);
    setMessage(draft);
    setStep("analysis");
  };

  const approveAndSend = async () => {
    if (!selectedLoad || !analysis) return;
    setStep("broker");
    const turns = await agentService.simulateBrokerResponse(selectedLoad, analysis);
    setBrokerTurns(turns);
  };

  const acceptAndBook = async () => {
    if (!selectedLoad) return;
    await agentService.bookLoad(selectedLoad);
    setStep("booked");
    setTimeout(() => setStep("operations"), 1600);
  };

  useEffect(() => {
    if (step !== "operations") return;
    if (opsIndex >= OPS_TIMELINE.length - 1) {
      const t = setTimeout(() => setStep("documents"), 1000);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setOpsIndex((i) => i + 1), 750);
    return () => clearTimeout(t);
  }, [step, opsIndex]);

  const processDocument = async () => {
    setDocProcessing(true);
    setDocUpdates([]);
    const result = await agentService.extractDocument();
    setDocResult(result);
    setDocProcessing(false);
    const updates = [
      "Load record updated",
      "Driver instructions generated",
      "Operations timeline updated",
    ];
    updates.forEach((u, i) => {
      setTimeout(() => setDocUpdates((prev) => [...prev, u]), i * 500);
    });
    setTimeout(() => setStep("done"), updates.length * 500 + 700);
  };

  const reset = () => {
    setStep("select");
    setLoads([]);
    setSelectedLoad(null);
    setAnalysis(null);
    setMessage("");
    setBrokerTurns([]);
    setOpsIndex(0);
    setDocResult(null);
    setDocUpdates([]);
    setDocProcessing(false);
  };

  useEffect(() => {
    consoleTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  const brokerCheck = selectedLoad ? brokerChecks[selectedLoad.broker] : null;
  const brokerCounter =
    brokerTurns.find((t) => t.from === "broker")?.message.match(/\$([\d,]+)/)?.[1] ??
    null;
  const brokerCounterValue = brokerCounter
    ? Number(brokerCounter.replace(/,/g, ""))
    : null;

  return (
    <div ref={consoleTopRef} className="grid gap-6 lg:grid-cols-[220px_1fr] scroll-mt-20">
      <div className="hidden lg:block">
        <div className="card sticky top-24 p-5">
          <p className="mb-4 text-xs font-bold uppercase tracking-wide text-steel-400">
            Operator Console
          </p>
          <WorkflowTimeline
            stages={CONSOLE_STAGES.map((s) => ({ key: s, label: s }))}
            activeIndex={STEP_TO_STAGE[step]}
            vertical
          />
        </div>
      </div>

      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-steel-200 bg-white px-4 py-2.5 text-sm">
          <TruckIcon size={14} className="text-steel-400" />
          <span className="font-bold text-navy-900">Truck #{truck.number}</span>
          <span className="text-steel-300">·</span>
          <span className="text-steel-500">{truck.type}</span>
          <span className="text-steel-300">·</span>
          <span className="text-steel-500">{truck.location}</span>
          {selectedLoad && (
            <>
              <span className="text-steel-300">·</span>
              <span className="text-steel-500">Load #{selectedLoad.number}</span>
            </>
          )}
          <span className="ml-auto">
            <StatusBadge status={truck.status} />
          </span>
        </div>

        {step === "select" && (
          <div className="card p-6">
            <div className="mb-5 flex items-center gap-2.5">
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900",
                  AGENT_ACCENTS["load-hunter"].icon
                )}
              >
                <Search size={16} />
              </div>
              <div>
                <p className="text-sm font-bold text-navy-900">Load Hunter</p>
                <p className="text-xs text-steel-500">
                  Select an available truck to find freight.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {eligibleTrucks.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTruck(t)}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    truck.id === t.id
                      ? "border-accent-teal bg-accent-teal/5 ring-1 ring-accent-teal"
                      : "border-steel-200 hover:border-steel-300"
                  }`}
                >
                  <p className="text-sm font-bold text-navy-900">
                    Truck #{t.number}
                  </p>
                  <p className="text-xs text-steel-500">
                    {t.type} · {t.location}
                  </p>
                  <p className="mt-1 text-xs font-medium text-steel-600">
                    {t.availability}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-5 grid gap-3 rounded-xl bg-steel-50 p-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <Field label="Preferred Lanes" value={loadHunterInputDefaults.lanes} />
              <Field label="Max Deadhead" value={`${loadHunterInputDefaults.maxDeadhead} mi`} />
              <Field label="Min Target RPM" value={formatRpm(loadHunterInputDefaults.minRpm)} />
              <Field label="Truck Type" value={truck.type} />
            </div>

            <button
              onClick={findLoads}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              <Sparkles size={15} className="text-accent-teal" />
              Find Loads for Truck #{truck.number}
            </button>
          </div>
        )}

        {step === "searching" && (
          <div className="card flex flex-col items-center justify-center gap-4 p-16 text-center">
            <Loader2 size={28} className="animate-spin text-accent-blue" />
            <p className="text-sm font-semibold text-navy-900">
              Searching available freight...
            </p>
            <p className="text-xs text-steel-500">
              Scanning lanes {loadHunterInputDefaults.lanes} for Truck #{truck.number}
            </p>
          </div>
        )}

        {step === "results" && (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="section-label">AI Discovered</p>
                <h3 className="mt-0.5 text-base font-bold text-navy-900">
                  3 loads found for Truck #{truck.number}
                </h3>
              </div>
              <StatusBadge status="ACTIVE" label="Load Hunter" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {loads.map((load) => (
                <LoadCard key={load.id} load={load} onAnalyze={() => analyzeLoad(load)} />
              ))}
            </div>
          </div>
        )}

        {(step === "analyzing" || step === "analysis") && selectedLoad && (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="card p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900",
                    AGENT_ACCENTS["load-intelligence"].icon
                  )}
                >
                  <Sparkles size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold text-navy-900">Load Intelligence</p>
                  <p className="text-xs text-steel-500">
                    Analyzing Load #{selectedLoad.number}
                  </p>
                </div>
              </div>
              <AgentActivity items={ANALYSIS_ACTIVITY} activeIndex={analysisActivityIndex} />
            </div>

            {step === "analysis" && analysis && (
              <div className="card animate-fade-in p-6">
                <p className="text-xs font-bold uppercase tracking-wide text-accent-teal">
                  Recommendation
                </p>
                <h4 className="mt-1 text-lg font-extrabold text-navy-900">
                  Pursue Load #{selectedLoad.number}
                </h4>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <Stat label="Score" value={`${analysis.profitabilityScore}/100`} />
                  <Stat label="Effective RPM" value={formatRpm(analysis.effectiveRpm)} />
                  <Stat label="Recommended Counter" value={formatCurrency(analysis.recommendedCounter)} />
                  <Stat label="Minimum Acceptable" value={formatCurrency(analysis.minimumAcceptable)} />
                  <Stat label="Lane Quality" value={analysis.laneQuality} />
                  <Stat label="Deadhead Risk" value={analysis.deadheadRisk} />
                </div>
                <p className="mt-4 rounded-lg bg-steel-50 p-3 text-xs leading-relaxed text-steel-600">
                  {analysis.reason}
                </p>
                <button
                  onClick={() => setStep("negotiation")}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                >
                  <Handshake size={15} className="text-accent-teal" />
                  Proceed to Negotiation
                </button>
              </div>
            )}
          </div>
        )}

        {(step === "negotiation" || step === "broker") && selectedLoad && analysis && (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="card p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900",
                    AGENT_ACCENTS["rate-negotiator"].icon
                  )}
                >
                  <Handshake size={16} />
                </div>
                <p className="text-sm font-bold text-navy-900">Rate Negotiator</p>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-steel-50 py-3">
                  <p className="text-base font-bold text-navy-900">
                    {formatCurrency(selectedLoad.rate)}
                  </p>
                  <p className="text-[10px] uppercase tracking-wide text-steel-500">
                    Broker Offer
                  </p>
                </div>
                <div className="rounded-lg bg-accent-teal/10 py-3">
                  <p className="text-base font-bold text-accent-teal">
                    {formatCurrency(analysis.recommendedCounter)}
                  </p>
                  <p className="text-[10px] uppercase tracking-wide text-steel-500">
                    AI Target
                  </p>
                </div>
                <div className="rounded-lg bg-steel-50 py-3">
                  <p className="text-base font-bold text-navy-900">
                    {formatCurrency(analysis.minimumAcceptable)}
                  </p>
                  <p className="text-[10px] uppercase tracking-wide text-steel-500">
                    AI Floor
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-steel-400">
                    AI-Generated Message
                  </p>
                  {step === "negotiation" && <HumanApprovalTag />}
                </div>
                {editingMessage ? (
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    className="w-full rounded-lg border border-steel-200 p-3 text-sm text-navy-900 focus:border-accent-teal focus:outline-none"
                  />
                ) : (
                  <p className="rounded-lg bg-steel-50 p-3 text-sm text-steel-700">
                    &ldquo;{message}&rdquo;
                  </p>
                )}
              </div>

              {step === "negotiation" && (
                <div className="mt-4 flex gap-2.5">
                  <button
                    onClick={() => setEditingMessage((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-steel-200 px-4 py-2 text-xs font-semibold text-steel-600 transition-colors hover:bg-steel-50"
                  >
                    <Pencil size={12} />
                    {editingMessage ? "Done Editing" : "Edit Message"}
                  </button>
                  <button
                    onClick={approveAndSend}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800"
                  >
                    <Send size={12} className="text-accent-teal" />
                    Approve &amp; Send
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-5">
              {step === "broker" && (
                <div className="card animate-fade-in p-6">
                  {brokerTurns.length === 0 ? (
                    <div className="flex items-center gap-2 text-sm text-steel-500">
                      <Loader2 size={14} className="animate-spin" />
                      Awaiting broker response...
                    </div>
                  ) : (
                    <>
                      <p className="text-xs font-semibold uppercase tracking-wide text-steel-400">
                        Broker
                      </p>
                      <p className="mt-1.5 rounded-lg bg-steel-50 p-3 text-sm font-medium text-navy-900">
                        &ldquo;{brokerTurns[0].message}&rdquo;
                      </p>
                      <div className="mt-3 flex items-center gap-2 text-sm text-emerald-600">
                        <CheckCircle2 size={15} />
                        Counter is within acceptable range
                      </div>
                      {brokerCounterValue && (
                        <p className="mt-3 text-sm font-bold text-navy-900">
                          Recommendation: ACCEPT {formatCurrency(brokerCounterValue)}
                        </p>
                      )}
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button
                          onClick={acceptAndBook}
                          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                        >
                          <CheckCircle2 size={15} />
                          Accept &amp; Book
                        </button>
                        <HumanApprovalTag />
                      </div>
                    </>
                  )}
                </div>
              )}

              {brokerCheck && (
                <div className="card p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <ShieldCheck size={15} className="text-accent-teal" />
                    <p className="text-sm font-bold text-navy-900">Broker Check</p>
                    <span className="ml-auto text-[10px] font-bold uppercase tracking-wide text-steel-400">
                      Demo / Future Integration
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <Row label="Broker" value={brokerCheck.broker} />
                    <Row label="Authority" value={brokerCheck.authorityStatus} />
                    <Row label="Insurance" value={brokerCheck.insurance} />
                    <Row label="Payment History" value={brokerCheck.paymentHistory} />
                    <Row label="Risk Level" value={brokerCheck.riskLevel} />
                  </div>
                  <p className="mt-3 text-xs text-steel-500">
                    {brokerCheck.recommendation}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {step === "booked" && selectedLoad && (
          <div className="card flex flex-col items-center justify-center gap-3 p-16 text-center animate-fade-in">
            <CheckCircle2 size={40} className="text-emerald-500" />
            <h3 className="text-2xl font-extrabold tracking-tight text-emerald-600">
              LOAD BOOKED ✓
            </h3>
            <p className="text-sm text-steel-500">
              Load #{selectedLoad.number} · {selectedLoad.pickup} → {selectedLoad.delivery}
            </p>
          </div>
        )}

        {step === "operations" && (
          <div className="card p-6">
            <div className="mb-5 flex items-center gap-2.5">
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900",
                  AGENT_ACCENTS["operations-coordinator"].icon
                )}
              >
                <CheckCircle2 size={16} />
              </div>
              <div>
                <p className="text-sm font-bold text-navy-900">Operations Coordinator</p>
                <p className="text-xs text-steel-500">
                  Coordinating Load #{selectedLoad?.number} through delivery.
                </p>
              </div>
            </div>
            <WorkflowTimeline stages={OPS_TIMELINE} activeIndex={opsIndex} />
          </div>
        )}

        {step === "documents" && (
          <div className="space-y-4">
            {!docResult && !docProcessing && (
              <div className="card flex flex-col items-center justify-center gap-4 p-10 text-center">
                <Upload size={26} className="text-steel-400" />
                <div>
                  <p className="text-sm font-semibold text-navy-900">
                    Upload Rate Confirmation
                  </p>
                  <p className="mt-1 text-xs text-steel-500">
                    Demo document · click to simulate AI extraction
                  </p>
                </div>
                <button
                  onClick={processDocument}
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                >
                  <Sparkles size={15} className="text-accent-teal" />
                  Process Rate Confirmation.pdf
                </button>
              </div>
            )}
            {(docProcessing || docResult) && (
              <DocumentExtraction
                processing={docProcessing}
                result={docResult}
                updates={docUpdates}
              />
            )}
          </div>
        )}

        {step === "done" && (
          <div className="card flex flex-col items-center justify-center gap-4 p-16 text-center animate-fade-in">
            <CheckCircle2 size={36} className="text-emerald-500" />
            <h3 className="text-xl font-extrabold text-navy-900">
              Workflow complete
            </h3>
            <p className="max-w-sm text-sm text-steel-500">
              Load #{selectedLoad?.number} was found, analyzed, negotiated,
              booked, coordinated, and documented — five agents, one
              workflow.
            </p>
            <button
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              <RotateCcw size={14} />
              Run Another Truck
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function HumanApprovalTag() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-inset ring-amber-600/20">
      <UserCheck size={12} />
      Human approval required
    </span>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-steel-400">
        {label}
      </p>
      <p className="text-sm font-semibold text-navy-900">{value}</p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-steel-50 p-3">
      <p className="text-[10px] uppercase tracking-wide text-steel-500">
        {label}
      </p>
      <p className="text-sm font-bold text-navy-900">{value}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-steel-500">{label}</span>
      <span className="font-semibold text-navy-900">{value}</span>
    </div>
  );
}
