"use client";

import { useEffect, useState } from "react";
import { Workflow } from "lucide-react";
import { loadBoard } from "@/lib/demo-data";
import { AGENT_ACCENTS } from "@/lib/agent-icons";
import WorkflowTimeline from "@/components/WorkflowTimeline";
import DemoModeBanner from "@/components/DemoModeBanner";
import StatusBadge from "@/components/StatusBadge";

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

const monitored = loadBoard.filter(
  (l) => l.status === "BOOKED" || l.status === "IN_TRANSIT"
);

const STARTING_INDEX: Record<string, number> = {
  l1858: 1,
  l1802: 4,
  l1793: 6,
};

export default function OperationsPage() {
  const [indices, setIndices] = useState<Record<string, number>>(() =>
    Object.fromEntries(monitored.map((l) => [l.id, STARTING_INDEX[l.id] ?? 0]))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setIndices((prev) => {
        const next = { ...prev };
        for (const l of monitored) {
          if (next[l.id] < OPS_TIMELINE.length - 1) {
            next[l.id] = next[l.id] + 1;
          }
        }
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container-lg py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="page-title">Operations</h1>
          <p className="page-subtitle">
            The Operations Coordinator monitors every booked load through
            delivery — without manual chasing.
          </p>
        </div>
        <StatusBadge status="MONITORING" label="Operations Coordinator: Monitoring" />
      </div>

      <div className="mb-6">
        <DemoModeBanner />
      </div>

      <div className="space-y-6">
        {monitored.map((load) => (
          <div key={load.id} className="card p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 ${AGENT_ACCENTS["operations-coordinator"].icon}`}
                >
                  <Workflow size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold text-navy-900">
                    Load #{load.number} · Truck #{load.truck}
                  </p>
                  <p className="text-xs text-steel-500">
                    {load.pickup} → {load.delivery} · {load.broker}
                  </p>
                </div>
              </div>
              <StatusBadge status={load.status} />
            </div>
            <WorkflowTimeline stages={OPS_TIMELINE} activeIndex={indices[load.id]} />
          </div>
        ))}
      </div>
    </div>
  );
}
