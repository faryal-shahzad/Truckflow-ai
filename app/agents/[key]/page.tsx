import AgentDetailClient from "./AgentDetailClient";

export default async function AgentDetailPage({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  const { key } = await params;
  return <AgentDetailClient agentKey={key} />;
}
