"use client";

import Link from "next/link";
import {
  PlayCircle,
  ArrowRight,
  Radar,
  Clock,
  FileWarning,
  PhoneCall,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Truck as TruckIcon,
  PackageCheck,
} from "lucide-react";
import { useDemo } from "@/lib/demo-context";
import TruckHero from "@/components/TruckHero";
import TruckOnRoad from "@/components/TruckOnRoad";
import LoadingDockScene from "@/components/LoadingDockScene";
import AgentCard from "@/components/AgentCard";
import PricingCard from "@/components/PricingCard";
import { agents, businessImpact } from "@/lib/demo-data";
import { plans } from "@/lib/pricing-data";

export default function LandingPage() {
  const { openDemo } = useDemo();

  return (
    <div>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(45,212,200,0.10),_transparent_60%)]" />
        <div className="container-lg relative grid gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:items-center lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent-teal">
              <Sparkles size={12} />
              AI Operations Platform for Carriers
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              TruckFlow <span className="text-accent-teal">AI</span>
            </h1>
            <p className="mt-3 text-lg font-semibold text-steel-200 sm:text-xl">
              AI Operations for Modern Carriers
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-steel-300 sm:text-lg">
              From available truck to completed load — coordinated by AI.
              Find better loads. Analyze profitability. Negotiate smarter.
              Automate repetitive operations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={openDemo}
                className="inline-flex items-center gap-2 rounded-xl bg-accent-teal px-6 py-3.5 text-sm font-bold text-navy-950 shadow-glow transition-transform hover:scale-[1.03] hover:bg-accent-glow"
              >
                <PlayCircle size={18} />
                WATCH AI DEMO
              </button>
              <a
                href="#agents"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                EXPLORE AGENTS
                <ArrowRight size={16} />
              </a>
            </div>
            <a
              href="#cta"
              className="mt-4 inline-block text-sm font-semibold text-steel-300 underline decoration-steel-500 underline-offset-4 hover:text-white"
            >
              Book a Consultation →
            </a>
          </div>

          <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_1px_0_rgba(255,255,255,0.06)_inset] sm:p-8">
            <TruckHero />
          </div>
        </div>
      </section>

      {/* ================= PROBLEM ================= */}
      <section className="border-b border-steel-100 bg-white py-20 sm:py-24">
        <div className="container-lg">
          <div className="mx-auto max-w-2xl text-center">
            <p className="page-eyebrow">The Problem</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Dispatch teams spend hours on repetitive operational work
            </h2>
            <p className="mt-4 text-steel-500">
              Searching load boards, calculating rates by hand, chasing
              broker replies, re-typing rate confirmations, and following up
              for POD — every single load.
            </p>
          </div>

          <div className="mx-auto mt-14 flex max-w-4xl flex-wrap items-start justify-center divide-x divide-steel-100">
            {[
              { icon: Radar, label: "Searching load boards" },
              { icon: Clock, label: "Manually calculating rates" },
              { icon: PhoneCall, label: "Calling & emailing brokers" },
              { icon: FileWarning, label: "Re-entering paperwork" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex w-1/2 flex-col items-center gap-3 px-4 py-4 text-center sm:w-auto sm:flex-1"
              >
                <item.icon size={22} className="text-steel-400" />
                <p className="text-sm font-medium text-steel-600">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SOLUTION / HOW IT WORKS ================= */}
      <section className="bg-steel-50 py-20 sm:py-24">
        <div className="container-lg">
          <div className="mx-auto max-w-2xl text-center">
            <p className="page-eyebrow">The Solution</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              TruckFlow AI creates an AI operations team
            </h2>
            <p className="mt-4 text-steel-500">
              One AI-powered operations team working alongside your
              dispatchers — from finding freight to closing the load.
            </p>
          </div>

          <div className="relative mx-auto mt-14 flex max-w-4xl flex-wrap items-center justify-center gap-2">
            <div className="absolute left-6 right-6 top-1/2 hidden h-px -translate-y-1/2 bg-steel-200 sm:block" />

            <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-900 text-accent-teal ring-4 ring-steel-50">
              <TruckIcon size={18} />
            </div>
            <ArrowRight size={16} className="relative z-10 text-steel-400" />

            {["Find", "Analyze", "Negotiate", "Book", "Operate", "Close"].map(
              (step, i, arr) => (
                <div key={step} className="relative z-10 flex items-center gap-2">
                  <div className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white">
                    {step}
                  </div>
                  <ArrowRight
                    size={16}
                    className={i < arr.length - 1 ? "text-steel-400" : "hidden"}
                  />
                </div>
              )
            )}

            <ArrowRight size={16} className="relative z-10 text-steel-400" />
            <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-teal text-navy-950 ring-4 ring-steel-50">
              <PackageCheck size={18} />
            </div>
          </div>
          <p className="mt-4 text-center text-xs font-medium uppercase tracking-wide text-steel-400">
            Truck available → Completed load
          </p>
        </div>
      </section>

      {/* ================= REAL OPERATIONS ================= */}
      <section className="overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
        <div className="container-lg grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent-teal">
              Behind the Software
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Real trucking operations, not an abstraction
            </h2>
            <p className="mt-4 max-w-md text-steel-300">
              TruckFlow AI coordinates freight that real people are loading,
              hauling, and delivering — dock crews, drivers, and dispatchers.
              The AI clears the repetitive work; the physical operation, and
              the judgment calls, stay with your team.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Dock crew", "Driver", "Dispatcher"].map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-steel-200"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
          <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
            <LoadingDockScene />
          </div>
        </div>
      </section>

      {/* ================= AGENTS ================= */}
      <section id="agents" className="bg-white py-20 sm:py-24 scroll-mt-16">
        <div className="container-lg">
          <div className="mx-auto max-w-2xl text-center">
            <p className="page-eyebrow">The Agents</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Five specialized agents. One connected workflow.
            </h2>
            <p className="mt-4 text-steel-500">
              Not five unrelated chatbots — digital coworkers that hand off
              work to each other automatically.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {agents.map((agent) => (
              <AgentCard key={agent.key} agent={agent} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= DEMO CTA ================= */}
      <section className="overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
        <div className="container-lg grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-teal">
              The Demo
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Watch the AI execute the workflow
            </h2>
            <p className="mt-4 text-steel-300">
              A cinematic walkthrough: a truck becomes available, the agents
              find, analyze, negotiate, book, coordinate loading, travel,
              document, and deliver the load — narrated end to end.
            </p>
            <button
              onClick={openDemo}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent-teal px-8 py-4 text-sm font-bold text-navy-950 shadow-glow transition-transform hover:scale-[1.03] hover:bg-accent-glow"
            >
              <PlayCircle size={20} />
              WATCH AI DEMO
            </button>
          </div>
          <div className="mx-auto w-full max-w-lg opacity-90">
            <TruckOnRoad />
          </div>
        </div>
      </section>

      {/* ================= VALUE / ROI ================= */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-lg">
          <div className="mx-auto max-w-2xl text-center">
            <p className="page-eyebrow">Business Value</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Let your dispatchers handle exceptions — not repetitive work.
            </h2>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
            <div className="card p-7">
              <p className="text-xs font-bold uppercase tracking-wide text-steel-400">
                What your dispatch team does today
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-steel-600">
                {[
                  "Manually search loads",
                  "Analyze rates by hand",
                  "Call & email brokers",
                  "Negotiate one message at a time",
                  "Enter load details",
                  "Process paperwork",
                  "Send reminders",
                  "Follow up for POD",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-steel-400" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-accent-teal/30 bg-navy-900 p-7 text-white">
              <p className="text-xs font-bold uppercase tracking-wide text-accent-teal">
                What TruckFlow AI can automate
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-steel-200">
                {[
                  "Finds suitable freight",
                  "Analyzes true profitability",
                  "Prepares negotiation messages",
                  "Coordinates pickup → delivery → POD",
                  "Extracts document data",
                  "Monitors the workflow",
                  "Alerts on exceptions",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <CheckCircle2 size={15} className="text-accent-teal" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BUSINESS IMPACT ================= */}
      <section className="bg-steel-50 py-20 sm:py-24">
        <div className="container-lg">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-navy-900 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-accent-teal">
              Simulated Demo Metrics
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Example demo outcomes
            </h2>
            <p className="mt-3 text-sm text-steel-500">
              These figures illustrate what the workflow demonstrates — not
              real customer results.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            <Impact value={`${businessImpact.timeSavedHrsPerWeek} hrs`} label="Time Saved / Week" />
            <Impact value={`${businessImpact.loadsAnalyzed}`} label="Loads Analyzed" />
            <Impact value={`${businessImpact.negotiationsPrepared}`} label="Negotiations Prepared" />
            <Impact value={`$${businessImpact.revenueOpportunity.toLocaleString()}`} label="Revenue Opportunity" />
          </div>
        </div>
      </section>

      {/* ================= TRUST ================= */}
      <section id="trust" className="bg-white py-20 sm:py-24 scroll-mt-16">
        <div className="container-lg">
          <div className="mx-auto max-w-2xl text-center">
            <p className="page-eyebrow">Trust</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              AI does the repetitive work.
              <br />
              Your team makes the final call.
            </h2>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
            {[
              ["AI recommends a load", "Dispatcher approves"],
              ["AI recommends a counteroffer", "Dispatcher approves"],
              ["AI drafts broker communication", "Dispatcher sends"],
              ["AI extracts documents", "Dispatcher verifies"],
            ].map(([left, right]) => (
              <div
                key={left}
                className="card flex items-center justify-between gap-3 p-5"
              >
                <span className="text-sm font-medium text-steel-600">{left}</span>
                <ArrowRight size={15} className="shrink-0 text-steel-400" />
                <span className="text-sm font-bold text-navy-900">{right}</span>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-8 flex max-w-4xl items-center justify-center gap-2.5 rounded-xl bg-steel-50 px-5 py-4 text-center text-sm text-steel-600">
            <ShieldCheck size={16} className="shrink-0 text-accent-teal" />
            Human approval remains in the loop for high-impact actions such
            as booking and outbound communication.
          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section id="pricing" className="bg-steel-50 py-20 sm:py-24 scroll-mt-16">
        <div className="container-lg">
          <div className="mx-auto max-w-2xl text-center">
            <p className="page-eyebrow">Pricing</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Simple packages
            </h2>
            <p className="mt-3 text-sm text-steel-500">
              Prototype pricing — final plans customized to fleet size and
              workflow.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {plans.map((p) => (
              <PricingCard key={p.name} {...p} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/pricing"
              className="text-sm font-semibold text-navy-900 underline underline-offset-4 hover:text-accent-teal"
            >
              View full pricing details →
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section id="cta" className="bg-navy-900 py-20 text-white sm:py-28 scroll-mt-16">
        <div className="container-lg text-center">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            You already have dispatchers.
            <br />
            Give them an AI operations team.
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={openDemo}
              className="inline-flex items-center gap-2 rounded-xl bg-accent-teal px-7 py-3.5 text-sm font-bold text-navy-950 shadow-glow transition-transform hover:scale-[1.03] hover:bg-accent-glow"
            >
              <PlayCircle size={18} />
              WATCH AI DEMO
            </button>
            <a
              href="mailto:hello@truckflow.ai?subject=TruckFlow%20AI%20Consultation"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              BOOK A CONSULTATION
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function Impact({ value, label }: { value: string; label: string }) {
  return (
    <div className="card p-5 text-center">
      <p className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
        {value}
      </p>
      <p className="mt-1 text-xs font-medium text-steel-500">{label}</p>
    </div>
  );
}
