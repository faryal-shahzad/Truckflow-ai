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
  { href: "/pricing", label: "Pricing" },
];

export default function Nav({ onWatchDemo }: { onWatchDemo: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-steel-100 bg-white/85 backdrop-blur-md">
      <div className="container-lg flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 text-accent-teal">
              <Truck size={16} />
            </div>
            <span className="text-[15px] font-extrabold tracking-tight text-navy-900">
              TruckFlow <span className="text-accent-teal">AI</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "bg-steel-100 text-navy-900"
                    : "text-steel-500 hover:bg-steel-50 hover:text-navy-900"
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
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            <PlayCircle size={16} className="text-accent-teal" />
            Watch Demo
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-steel-100 text-xs font-bold text-navy-900">
            DA
          </button>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg text-navy-900 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-steel-100 bg-white px-4 pb-4 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium",
                  pathname === link.href
                    ? "bg-steel-100 text-navy-900"
                    : "text-steel-600"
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
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <PlayCircle size={16} className="text-accent-teal" />
              Watch Demo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
