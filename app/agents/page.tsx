import { agents } from "@/lib/demo-data";
import AgentCard from "@/components/AgentCard";
import DemoModeBanner from "@/components/DemoModeBanner";
import StatusBadge from "@/components/StatusBadge";

export default function AgentsPage() {
  return (
    <div className="container-lg py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900">
            AI Agent Center
          </h1>
          <p className="mt-1 text-sm text-steel-500">
            Five specialized agents working as one connected operations team.
          </p>
        </div>
        <StatusBadge status="ONLINE" label="AI Operations: Online" />
      </div>

      <div className="mb-6">
        <DemoModeBanner />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent) => (
          <AgentCard key={agent.key} agent={agent} />
        ))}
      </div>
    </div>
  );
}
