import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function KPICard({
  label,
  value,
  icon: Icon,
  trend,
  accent = false,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  accent?: boolean;
}) {
  return (
    <div className="card card-hover p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-steel-500">
          {label}
        </span>
        <div
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg",
            accent ? "bg-navy-900 text-accent-teal" : "bg-steel-100 text-steel-600"
          )}
        >
          <Icon size={16} strokeWidth={2} />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-3xl font-bold tracking-tight text-navy-900">
          {value}
        </span>
        {trend && (
          <span className="text-xs font-medium text-emerald-600 mb-1">
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}
