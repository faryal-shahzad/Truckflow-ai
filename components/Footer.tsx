import Link from "next/link";
import { Truck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-steel-100 bg-white">
      <div className="container-lg py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy-900 text-accent-teal">
                <Truck size={14} />
              </div>
              <span className="text-sm font-extrabold tracking-tight text-navy-900">
                TruckFlow AI
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-steel-500">
              AI operations for modern carriers. From available truck to
              completed load — coordinated by AI.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-steel-400">
                Platform
              </p>
              <ul className="mt-3 space-y-2 text-sm text-steel-600">
                <li><Link href="/dashboard" className="hover:text-navy-900">Dashboard</Link></li>
                <li><Link href="/agents" className="hover:text-navy-900">AI Agents</Link></li>
                <li><Link href="/architecture" className="hover:text-navy-900">Architecture</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-steel-400">
                Company
              </p>
              <ul className="mt-3 space-y-2 text-sm text-steel-600">
                <li><Link href="/pricing" className="hover:text-navy-900">Pricing</Link></li>
                <li><Link href="/#trust" className="hover:text-navy-900">Trust &amp; Safety</Link></li>
                <li><Link href="/#cta" className="hover:text-navy-900">Book a Consultation</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-steel-100 pt-6 text-xs text-steel-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} TruckFlow AI. Prototype for demonstration purposes only.</p>
          <p>All AI agents, metrics, and data shown are simulated (DEMO MODE).</p>
        </div>
      </div>
    </footer>
  );
}
