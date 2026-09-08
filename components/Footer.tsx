import Link from "next/link";
import { Truck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-navy-700/60 bg-navy-900">
      <div className="container-lg py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-accent-teal ring-1 ring-white/10">
                <Truck size={14} />
              </div>
              <span className="text-sm font-extrabold tracking-tight text-white">
                TruckFlow AI
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-steel-300">
              AI operations for modern carriers. From available truck to
              completed load — coordinated by AI.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-steel-400">
                Platform
              </p>
              <ul className="mt-3 space-y-2 text-sm text-steel-300">
                <li><Link href="/dashboard" className="hover:text-white">Dashboard</Link></li>
                <li><Link href="/agents" className="hover:text-white">AI Agents</Link></li>
                <li><Link href="/architecture" className="hover:text-white">Architecture</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-steel-400">
                Company
              </p>
              <ul className="mt-3 space-y-2 text-sm text-steel-300">
                <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
                <li><Link href="/#trust" className="hover:text-white">Trust &amp; Safety</Link></li>
                <li><Link href="/#cta" className="hover:text-white">Book a Consultation</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-navy-700/60 pt-6 text-xs text-steel-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} TruckFlow AI. Prototype for demonstration purposes only.</p>
          <p>All AI agents, metrics, and data shown are simulated (DEMO MODE).</p>
        </div>
      </div>
    </footer>
  );
}
