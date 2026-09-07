"use client";

import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AgentActivity({
  items,
  activeIndex,
}: {
  items: string[];
  activeIndex: number;
}) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => {
        const done = i < activeIndex;
        const active = i === activeIndex;
        return (
          <li
            key={item}
            className={cn(
              "flex items-center gap-2.5 text-sm transition-opacity",
              i > activeIndex && "opacity-40"
            )}
          >
            <span
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                done && "bg-emerald-100 text-emerald-600",
                active && "bg-blue-100 text-blue-600",
                !done && !active && "bg-steel-100 text-steel-400"
              )}
            >
              {done ? (
                <Check size={12} strokeWidth={3} />
              ) : active ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
              )}
            </span>
            <span
              className={cn(
                "font-medium",
                done && "text-steel-500 line-through decoration-steel-300",
                active && "text-navy-900",
                !done && !active && "text-steel-400"
              )}
            >
              {item}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
