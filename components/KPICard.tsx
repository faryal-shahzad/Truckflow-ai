import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function KPICard({
  label,
  value,
  icon: Icon,
  trend,
  accent = false,
  progress,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  accent?: boolean;
  /** Optional 0-100 fill, rendered as a restrained progress bar under the value. */
  progress?: number;
}) {
  return (
    <div
      className={cn(
        "card card-hover relative flex flex-col gap-4 overflow-hidden p-5",
        accent && "ring-1 ring-accent-teal/15"
      )}
    >
      {accent && (
        <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-accent-teal to-accent-blue" />
      )}
      <div className="flex items-center justify-between">
        <span className="section-label">{label}</span>
        <div
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
            accent ? "bg-navy-900 text-accent-teal" : "bg-steel-100 text-steel-500"
          )}
        >
          <Icon size={15} strokeWidth={2} />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-[28px] font-extrabold leading-none tracking-tight text-navy-900">
          {value}
        </span>
        {trend && (
          <span className="text-xs font-semibold text-accent-tealSoft">
            {trend}
          </span>
        )}
      </div>
      {typeof progress === "number" && (
        <div className="h-1 w-full overflow-hidden rounded-full bg-steel-100">
          <div
            className="h-full rounded-full bg-accent-teal"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>
      )}
    </div>
  );
}
