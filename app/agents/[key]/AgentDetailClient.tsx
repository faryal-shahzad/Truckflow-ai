"use client";

import { useEffect, useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { agents, candidateLoads, documentExtractionDemo } from "@/lib/demo-data";
import { AgentKey } from "@/lib/types";
import { AGENT_ICONS } from "@/lib/agent-icons";
import StatusBadge from "@/components/StatusBadge";
import AgentActivity from "@/components/AgentActivity";
import LoadCard from "@/components/LoadCard";
import DocumentExtraction from "@/components/DocumentExtraction";
import WorkflowTimeline from "@/components/WorkflowTimeline";
import { formatCurrency } from "@/lib/utils";

const CURRENT_TASK: Record<AgentKey, string> = {
  "load-hunter": "Finding freight for Truck #27...",
  "load-intelligence": "Analyzing Load #1847 for profitability...",
  "rate-negotiator": "Preparing counteroffer for Load #1847...",
  "operations-coordinator": "Monitoring Load #1847 through delivery...",
  "document-ai": "Extracting Rate Confirmation for Load #1847...",
};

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

export default function AgentDetailClient({ agentKey }: { agentKey: string }) {
  const agent = agents.find((a) => a.key === agentKey);
  const [activityIndex, setActivityIndex] = useState(0);

  useEffect(() => {
    if (!agent) return;
    setActivityIndex(0);
    const interval = setInterval(() => {
      setActivityIndex((i) => Math.min(i + 1, agent.activityFeed.length - 1));
    }, 700);
    return () => clearInterval(interval);
  }, [agent]);

  if (!agent) return notFound();

  const Icon = AGENT_ICONS[agent.key];
  const done = activityIndex >= agent.activityFeed.length - 1;

  return (
    <div className="container-lg py-8">
      <Link
        href="/agents"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-steel-500 hover:text-navy-900"
      >
        <ArrowLeft size={15} />
        AI Agent Center
      </Link>

      <div className="mb-6 flex flex-wrap items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-accent-teal">
          <Icon size={26} />
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900">
            {agent.name}
          </h1>
          <p className="text-sm text-steel-500">{agent.tagline}</p>
        </div>
        <StatusBadge status={agent.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-1">
          <div className="card p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-steel-400">
              Mission
            </p>
            <p className="mt-2 text-sm leading-relaxed text-steel-600">
              {agent.purpose}
            </p>
          </div>

          <div className="card p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-steel-400">
              Current Task
            </p>
            <p className="mt-2 text-sm font-semibold text-navy-900">
              {CURRENT_TASK[agent.key]}
            </p>
          </div>

          <div className="card p-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-steel-400">
              Activity Feed
            </p>
            <AgentActivity items={agent.activityFeed} activeIndex={activityIndex} />
          </div>

          <div className="card grid grid-cols-3 divide-x divide-steel-100 p-5 text-center">
            <MetricCol value={String(agent.tasksCompleted)} label="Loads analyzed" />
            <MetricCol value={String(agent.secondaryMetricValue)} label={agent.secondaryMetricLabel} />
            <MetricCol value={agent.successMetricValue} label={agent.successMetricLabel} accent />
          </div>
        </div>

        <div className="lg:col-span-2">
          {done ? (
            <AgentResults agentKey={agent.key} />
          ) : (
            <div className="card flex h-full min-h-[280px] flex-col items-center justify-center gap-3 p-10 text-center">
              <p className="text-sm font-semibold text-navy-900">
                Generating recommendation...
              </p>
              <p className="text-xs text-steel-500">
                {agent.name} is working through the activity feed on the
                left. Results will appear here once it's done.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AgentResults({ agentKey }: { agentKey: AgentKey }) {
  switch (agentKey) {
    case "load-hunter":
      return (
        <div className="animate-fade-in grid gap-4 sm:grid-cols-2">
          {candidateLoads.map((l) => (
            <LoadCard key={l.id} load={l} />
          ))}
        </div>
      );

    case "load-intelligence":
      return (
        <div className="card animate-fade-in p-6">
          <p className="text-xs font-bold uppercase tracking-wide text-accent-teal">
            Recommendation
          </p>
          <h3 className="mt-1 text-xl font-extrabold text-navy-900">
            Pursue Load #1847
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <MiniStat label="Score" value="91/100" />
            <MiniStat label="Recommended Counter" value={formatCurrency(3150)} />
            <MiniStat label="Minimum Acceptable" value={formatCurrency(2950)} />
            <MiniStat label="Effective RPM" value="$12.44" />
          </div>
          <p className="mt-4 rounded-lg bg-steel-50 p-3 text-sm text-steel-600">
            Low deadhead, strong lane fit, favorable delivery window, and
            sufficient margin.
          </p>
        </div>
      );

    case "rate-negotiator":
      return (
        <div className="card animate-fade-in p-6">
          <div className="grid grid-cols-3 gap-2 text-center">
            <MiniStat label="Broker Offer" value={formatCurrency(2850)} />
            <MiniStat label="AI Target" value={formatCurrency(3150)} accent />
            <MiniStat label="AI Floor" value={formatCurrency(2950)} />
          </div>
          <p className="mt-4 rounded-lg bg-steel-50 p-3 text-sm text-steel-600">
            &ldquo;Hi, we can cover this load today. Given the deadhead and
            delivery requirements, can you do $3,150?&rdquo;
          </p>
          <p className="mt-3 text-xs text-steel-500">
            Draft ready for dispatcher approval — human-in-the-loop before
            sending.
          </p>
        </div>
      );

    case "operations-coordinator":
      return (
        <div className="card animate-fade-in p-6">
          <WorkflowTimeline stages={OPS_TIMELINE} activeIndex={4} />
        </div>
      );

    case "document-ai":
      return (
        <div className="animate-fade-in">
          <DocumentExtraction
            processing={false}
            result={documentExtractionDemo}
            updates={[
              "Load record updated",
              "Driver instructions generated",
              "Operations timeline updated",
            ]}
          />
        </div>
      );
  }
}

function MetricCol({
  value,
  label,
  accent,
}: {
  value: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <div>
      <p className={`text-lg font-extrabold ${accent ? "text-accent-teal" : "text-navy-900"}`}>
        {value}
      </p>
      <p className="mt-0.5 text-[11px] leading-tight text-steel-500">{label}</p>
    </div>
  );
}

function MiniStat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-lg bg-steel-50 p-3 text-center">
      <p className={`text-sm font-bold ${accent ? "text-accent-teal" : "text-navy-900"}`}>
        {value}
      </p>
      <p className="mt-0.5 text-[10px] uppercase tracking-wide text-steel-500">
        {label}
      </p>
    </div>
  );
}
