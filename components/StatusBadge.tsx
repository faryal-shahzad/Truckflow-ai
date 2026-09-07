import { cn } from "@/lib/utils";

type Tone = "teal" | "blue" | "amber" | "slate" | "green" | "red";

const TONE_STYLES: Record<Tone, string> = {
  teal: "bg-teal-50 text-teal-700 ring-teal-600/20",
  blue: "bg-blue-50 text-blue-700 ring-blue-600/20",
  amber: "bg-amber-50 text-amber-700 ring-amber-600/20",
  slate: "bg-slate-100 text-slate-600 ring-slate-500/20",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  red: "bg-rose-50 text-rose-700 ring-rose-600/20",
};

const TONE_DOT: Record<Tone, string> = {
  teal: "bg-teal-500",
  blue: "bg-blue-500",
  amber: "bg-amber-500",
  slate: "bg-slate-400",
  green: "bg-emerald-500",
  red: "bg-rose-500",
};

const STATUS_MAP: Record<string, { label: string; tone: Tone; pulse?: boolean }> = {
  AVAILABLE: { label: "Available", tone: "green" },
  SEARCHING: { label: "Searching", tone: "blue", pulse: true },
  BOOKED: { label: "Booked", tone: "teal" },
  IN_TRANSIT: { label: "In Transit", tone: "blue" },
  DELIVERING: { label: "Delivering", tone: "amber" },
  ANALYZING: { label: "Analyzing", tone: "blue", pulse: true },
  NEGOTIATING: { label: "Negotiating", tone: "amber", pulse: true },
  COMPLETED: { label: "Completed", tone: "slate" },
  ACTIVE: { label: "Active", tone: "green", pulse: true },
  READY: { label: "Ready", tone: "teal" },
  MONITORING: { label: "Monitoring", tone: "blue", pulse: true },
  IDLE: { label: "Idle", tone: "slate" },
  ONLINE: { label: "Online", tone: "green", pulse: true },
  LOW: { label: "Low", tone: "green" },
  MEDIUM: { label: "Medium", tone: "amber" },
  HIGH: { label: "High", tone: "red" },
};

export default function StatusBadge({
  status,
  label,
}: {
  status: string;
  label?: string;
}) {
  const meta = STATUS_MAP[status] ?? { label: status, tone: "slate" as Tone };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset whitespace-nowrap",
        TONE_STYLES[meta.tone]
      )}
    >
      <span
        className={cn(
          "dot",
          TONE_DOT[meta.tone],
          meta.pulse && "animate-pulse-dot"
        )}
      />
      {label ?? meta.label}
    </span>
  );
}
