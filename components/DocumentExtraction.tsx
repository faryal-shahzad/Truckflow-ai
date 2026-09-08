"use client";

import { CheckCircle2, FileText, Loader2 } from "lucide-react";
import { DocumentExtractionResult } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { AGENT_ACCENTS } from "@/lib/agent-icons";

export default function DocumentExtraction({
  processing,
  result,
  updates,
}: {
  processing: boolean;
  result: DocumentExtractionResult | null;
  updates: string[];
}) {
  return (
    <div className="card p-6">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 ${AGENT_ACCENTS["document-ai"].icon}`}
        >
          <FileText size={18} />
        </div>
        <div>
          <p className="text-sm font-bold text-navy-900">Document AI</p>
          <p className="text-xs text-steel-500">
            {processing
              ? "Processing Rate Confirmation..."
              : result
              ? "Rate Confirmation processed"
              : "Awaiting document"}
          </p>
        </div>
        {processing && (
          <Loader2 size={16} className="ml-auto animate-spin text-accent-blue" />
        )}
      </div>

      {result && (
        <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 rounded-xl bg-steel-50 p-4 text-sm animate-fade-in">
          <Field label="Load Number" value={result.loadNumber} />
          <Field label="Broker" value={result.broker} />
          <Field label="Pickup" value={result.pickup} />
          <Field label="Delivery" value={result.delivery} />
          <Field label="Rate" value={formatCurrency(result.rate)} />
          <Field label="Commodity" value={result.commodity} />
          <Field label="Pickup Appointment" value={result.pickupAppointment} />
          <Field label="Delivery Appointment" value={result.deliveryAppointment} />
        </div>
      )}

      {updates.length > 0 && (
        <ul className="mt-4 space-y-1.5">
          {updates.map((u) => (
            <li
              key={u}
              className="flex items-center gap-2 text-sm font-medium text-emerald-700 animate-fade-in"
            >
              <CheckCircle2 size={14} />
              {u}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-steel-400">
        {label}
      </p>
      <p className="font-semibold text-navy-900">{value}</p>
    </div>
  );
}
