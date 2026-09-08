import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Agent } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AGENT_ACCENTS, AGENT_ICONS, AGENT_ROUTES } from "@/lib/agent-icons";
import StatusBadge from "./StatusBadge";

export default function AgentCard({ agent }: { agent: Agent }) {
  const Icon = AGENT_ICONS[agent.key];
  return (
    <Link
      href={AGENT_ROUTES[agent.key]}
      className="card card-hover group flex flex-col gap-5 p-6"
    >
      <div className="flex items-start justify-between">
        <div
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900",
            AGENT_ACCENTS[agent.key].icon
          )}
        >
          <Icon size={20} />
        </div>
        <StatusBadge status={agent.status} />
      </div>

      <div>
        <div className="flex items-center gap-1.5">
          <h3 className="text-lg font-bold text-navy-900">{agent.name}</h3>
          <ArrowUpRight
            size={16}
            className="text-steel-400 opacity-0 transition-opacity group-hover:opacity-100"
          />
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-steel-500">
          {agent.purpose}
        </p>
      </div>

      <div className="mt-auto grid grid-cols-3 gap-2 border-t border-steel-100 pt-4">
        <div>
          <p className="text-lg font-bold text-navy-900">{agent.tasksCompleted}</p>
          <p className="text-[11px] leading-tight text-steel-500">
            Loads analyzed
          </p>
        </div>
        <div>
          <p className="text-lg font-bold text-navy-900">
            {agent.secondaryMetricValue}
          </p>
          <p className="text-[11px] leading-tight text-steel-500">
            {agent.secondaryMetricLabel}
          </p>
        </div>
        <div>
          <p className={cn("text-lg font-bold", AGENT_ACCENTS[agent.key].text)}>
            {agent.successMetricValue}
          </p>
          <p className="text-[11px] leading-tight text-steel-500">
            {agent.successMetricLabel}
          </p>
        </div>
      </div>
    </Link>
  );
}
