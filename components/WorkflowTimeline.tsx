"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface WorkflowStage {
  key: string;
  label: string;
}

export default function WorkflowTimeline({
  stages,
  activeIndex,
  onSelect,
  vertical = false,
}: {
  stages: WorkflowStage[];
  activeIndex: number;
  onSelect?: (index: number) => void;
  vertical?: boolean;
}) {
  if (vertical) {
    return (
      <div className="flex flex-col">
        {stages.map((stage, i) => {
          const done = i < activeIndex;
          const active = i === activeIndex;
          return (
            <div key={stage.key} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors",
                    done && "border-accent-teal bg-accent-teal text-white",
                    active &&
                      "border-accent-blue bg-accent-blue text-white ring-4 ring-accent-blue/15",
                    !done && !active && "border-steel-200 bg-white text-steel-400"
                  )}
                >
                  {done ? <Check size={13} /> : i + 1}
                </div>
                {i < stages.length - 1 && (
                  <div
                    className={cn(
                      "w-0.5 flex-1 min-h-[24px]",
                      done ? "bg-accent-teal" : "bg-steel-200"
                    )}
                  />
                )}
              </div>
              <button
                disabled={!onSelect}
                onClick={() => onSelect?.(i)}
                className={cn(
                  "pb-6 text-left text-sm font-semibold transition-colors",
                  active ? "text-navy-900" : "text-steel-500 font-medium",
                  onSelect && "hover:text-navy-900"
                )}
              >
                {stage.label}
              </button>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex w-full items-center overflow-x-auto scrollbar-thin pb-1">
      {stages.map((stage, i) => {
        const done = i < activeIndex;
        const active = i === activeIndex;
        return (
          <div key={stage.key} className="flex items-center flex-1 min-w-[90px]">
            <button
              onClick={() => onSelect?.(i)}
              disabled={!onSelect}
              className="flex flex-col items-center gap-2 px-1"
            >
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition-all",
                  done && "border-accent-teal bg-accent-teal text-white",
                  active &&
                    "border-accent-blue bg-accent-blue text-white shadow-glow",
                  !done && !active && "border-steel-200 bg-white text-steel-400"
                )}
              >
                {done ? <Check size={14} /> : i + 1}
              </div>
              <span
                className={cn(
                  "text-center text-[11px] font-semibold leading-tight whitespace-nowrap",
                  active ? "text-navy-900" : "text-steel-500"
                )}
              >
                {stage.label}
              </span>
            </button>
            {i < stages.length - 1 && (
              <div
                className={cn(
                  "h-0.5 flex-1 -mt-5",
                  done ? "bg-accent-teal" : "bg-steel-200"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
