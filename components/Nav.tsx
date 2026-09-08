"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, PlayCircle, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import DemoModeBanner from "./DemoModeBanner";

const LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/trucks", label: "Trucks" },
  { href: "/loads", label: "Loads" },
  { href: "/agents", label: "AI Agents" },
  { href: "/operations", label: "Operations" },
  { href: "/documents", label: "Documents" },
  { href: "/analytics", label: "Analytics" },
  { href: "/architecture", label: "Architecture" },
  { href: "/pricing", label: "Pricing" },
];

export default function Nav({ onWatchDemo }: { onWatchDemo: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-700/60 bg-navy-900/95 backdrop-blur-md">
      <div className="container-lg flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-7">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-accent-teal ring-1 ring-white/10">
              <Truck size={16} />
            </div>
            <span className="text-[15px] font-extrabold tracking-tight text-white">
              TruckFlow <span className="text-accent-teal">AI</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-[13px] font-medium transition-colors",
                  pathname === link.href
                    ? "bg-white/10 text-white shadow-nav-active"
                    : "text-steel-300 hover:bg-white/5 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="hidden xl:block">
            <DemoModeBanner compact />
          </div>
          <button
            onClick={onWatchDemo}
            className="inline-flex items-center gap-2 rounded-lg bg-accent-teal px-4 py-2 text-sm font-semibold text-navy-950 transition-colors hover:bg-accent-glow"
          >
            <PlayCircle size={16} />
            Watch Demo
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white ring-1 ring-white/10">
            DA
          </button>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-navy-700/60 bg-navy-900 px-4 pb-4 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium",
                  pathname === link.href
                    ? "bg-white/10 text-white"
                    : "text-steel-300"
                )}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                onWatchDemo();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-accent-teal px-4 py-2.5 text-sm font-semibold text-navy-950"
            >
              <PlayCircle size={16} />
              Watch Demo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
