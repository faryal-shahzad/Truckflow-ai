import { Sparkles } from "lucide-react";

export default function DemoModeBanner({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-2.5 py-1 text-[11px] font-semibold text-accent-teal">
        <Sparkles size={11} />
        DEMO MODE
      </span>
    );
  }
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-accent-teal/25 bg-accent-teal/5 px-4 py-2.5 text-sm text-navy-800">
      <Sparkles size={15} className="shrink-0 text-accent-teal" />
      <span>
        <strong className="font-semibold">Demo Mode —</strong> all AI
        responses and operational data on this page are simulated for
        demonstration.
      </span>
    </div>
  );
}
