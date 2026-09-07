import { ArrowRight, Sparkles } from "lucide-react";
import { Load } from "@/lib/types";
import StatusBadge from "./StatusBadge";
import { formatCurrency, formatRpm } from "@/lib/utils";

export default function LoadCard({
  load,
  onAnalyze,
  selected,
  onClick,
}: {
  load: Load;
  onAnalyze?: () => void;
  selected?: boolean;
  onClick?: () => void;
}) {
  const totalMiles = load.loadedMiles + load.deadheadMiles;
  const rpm = load.rate / totalMiles;

  return (
    <div
      onClick={onClick}
      className={`card p-5 flex flex-col gap-4 transition-all ${
        onClick ? "cursor-pointer card-hover" : ""
      } ${selected ? "ring-2 ring-accent-teal border-transparent" : ""}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-steel-400 mono">
            LOAD #{load.number}
          </p>
          <div className="mt-1 flex items-center gap-2 text-sm font-bold text-navy-900">
            <span>{load.pickup}</span>
            <ArrowRight size={14} className="text-steel-400" />
            <span>{load.delivery}</span>
          </div>
          <p className="mt-0.5 text-xs text-steel-500">{load.broker}</p>
        </div>
        <StatusBadge status={load.status} />
      </div>

      <div className="grid grid-cols-4 gap-2 text-center">
        <div className="rounded-lg bg-steel-50 py-2">
          <p className="text-sm font-bold text-navy-900">
            {formatCurrency(load.rate)}
          </p>
          <p className="text-[10px] uppercase tracking-wide text-steel-500">
            Rate
          </p>
        </div>
        <div className="rounded-lg bg-steel-50 py-2">
          <p className="text-sm font-bold text-navy-900">{load.loadedMiles}</p>
          <p className="text-[10px] uppercase tracking-wide text-steel-500">
            Miles
          </p>
        </div>
        <div className="rounded-lg bg-steel-50 py-2">
          <p className="text-sm font-bold text-navy-900">
            {load.deadheadMiles}
          </p>
          <p className="text-[10px] uppercase tracking-wide text-steel-500">
            Deadhead
          </p>
        </div>
        <div className="rounded-lg bg-steel-50 py-2">
          <p className="text-sm font-bold text-navy-900">{formatRpm(rpm)}</p>
          <p className="text-[10px] uppercase tracking-wide text-steel-500">
            RPM
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <div className="relative h-8 w-8">
            <svg viewBox="0 0 36 36" className="h-8 w-8 -rotate-90">
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke="#e6eaef"
                strokeWidth="3"
              />
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke={load.score >= 85 ? "#2dd4c8" : load.score >= 70 ? "#3b82f6" : "#94a3b8"}
                strokeWidth="3"
                strokeDasharray={`${(load.score / 100) * 97.4} 97.4`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-navy-900">
              {load.score}
            </span>
          </div>
          <span className="text-xs font-medium text-steel-500">AI Score</span>
        </div>
        {onAnalyze && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAnalyze();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800"
          >
            <Sparkles size={13} className="text-accent-teal" />
            AI Analyze
          </button>
        )}
      </div>
    </div>
  );
}
