"use client";

import { useState } from "react";
import { FileText, Sparkles, CheckCircle2 } from "lucide-react";
import { agentService } from "@/lib/agent-service";
import { DocumentExtractionResult } from "@/lib/types";
import DocumentExtraction from "@/components/DocumentExtraction";
import DemoModeBanner from "@/components/DemoModeBanner";

interface ProcessedDoc {
  id: string;
  fileName: string;
  result: DocumentExtractionResult;
}

const PROCESSED_HISTORY: ProcessedDoc[] = [
  {
    id: "d1",
    fileName: "RateCon_1802_ColdlinePartners.pdf",
    result: {
      loadNumber: "1802",
      broker: "Coldline Partners",
      pickup: "Houston, TX",
      delivery: "Memphis, TN",
      rate: 3820,
      commodity: "Refrigerated Produce",
      pickupAppointment: "06:00 AM",
      deliveryAppointment: "11:00 PM",
    },
  },
  {
    id: "d2",
    fileName: "RateCon_1793_LoneStarLogistics.pdf",
    result: {
      loadNumber: "1793",
      broker: "Lone Star Logistics",
      pickup: "El Paso, TX",
      delivery: "Fort Worth, TX",
      rate: 3400,
      commodity: "Auto Parts",
      pickupAppointment: "07:00 AM",
      deliveryAppointment: "03:00 PM",
    },
  },
];

export default function DocumentsPage() {
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<DocumentExtractionResult | null>(null);
  const [updates, setUpdates] = useState<string[]>([]);

  const processDemo = async () => {
    setProcessing(true);
    setResult(null);
    setUpdates([]);
    const extracted = await agentService.extractDocument();
    setResult(extracted);
    setProcessing(false);
    ["Load record updated", "Driver instructions generated", "Operations timeline updated"].forEach(
      (u, i) => {
        setTimeout(() => setUpdates((prev) => [...prev, u]), i * 450);
      }
    );
  };

  return (
    <div className="container-lg py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900">
          Documents
        </h1>
        <p className="mt-1 text-sm text-steel-500">
          Document AI extracts structured data from rate confirmations and
          updates load records automatically.
        </p>
      </div>

      <div className="mb-6">
        <DemoModeBanner />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card flex flex-col items-center justify-center gap-4 p-10 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-steel-100 text-steel-500">
            <FileText size={26} />
          </div>
          <div>
            <p className="text-sm font-semibold text-navy-900">
              Upload Rate Confirmation
            </p>
            <p className="mt-1 text-xs text-steel-500">
              Demo document · click to simulate AI extraction of Load #1847
            </p>
          </div>
          <button
            onClick={processDemo}
            disabled={processing}
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60"
          >
            <Sparkles size={15} className="text-accent-teal" />
            RateConfirmation_1847.pdf
          </button>
        </div>

        {(processing || result) && (
          <DocumentExtraction processing={processing} result={result} updates={updates} />
        )}
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-base font-bold text-navy-900">
          Recently Processed
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {PROCESSED_HISTORY.map((doc) => (
            <div key={doc.id} className="card p-5">
              <div className="flex items-center gap-2.5">
                <FileText size={15} className="text-steel-400" />
                <p className="mono text-xs text-steel-500">{doc.fileName}</p>
              </div>
              <div className="mt-3 space-y-1 text-sm">
                <p className="font-semibold text-navy-900">
                  Load #{doc.result.loadNumber} · {doc.result.broker}
                </p>
                <p className="text-steel-500">
                  {doc.result.pickup} → {doc.result.delivery} ·{" "}
                  ${doc.result.rate.toLocaleString()}
                </p>
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                <CheckCircle2 size={13} />
                Processed &amp; record updated
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
