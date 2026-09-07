"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
  Search,
  Brain,
  Handshake,
  Workflow,
  FileScan,
  Truck as TruckIcon,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import {
  DEMO_STEPS,
  STAGE_ORDER,
  STAGE_LABELS,
  DemoStageKey,
} from "@/lib/demo-script";
import { candidateLoads } from "@/lib/demo-data";
import { formatCurrency } from "@/lib/utils";

const OPS_STAGES = [
  "Load Booked",
  "Driver Notified",
  "Pickup Reminder",
  "Pickup Confirmed",
  "In Transit",
  "Delivery Reminder",
  "POD Requested",
  "POD Received",
  "Load Closed",
];

export default function DemoModal({ onClose }: { onClose: () => void }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [ended, setEnded] = useState(false);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startedAtRef = useRef<number>(0);
  const remainingRef = useRef<number>(DEMO_STEPS[0].ms);

  const step = DEMO_STEPS[stepIndex];
  const stage = step.stage;

  const elapsedMs = useMemo(
    () => DEMO_STEPS.slice(0, stepIndex).reduce((s, x) => s + x.ms, 0),
    [stepIndex]
  );
  const totalMs = useMemo(
    () => DEMO_STEPS.reduce((s, x) => s + x.ms, 0),
    []
  );

  const stageProgressIndex = STAGE_ORDER.indexOf(stage);

  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1.0;
      utter.pitch = 1.0;
      utter.volume = 1;
      window.speechSynthesis.speak(utter);
    } catch {
      // speech synthesis unavailable — captions still drive the demo
    }
  };

  const clearTimer = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
  };

  const goToStep = (index: number) => {
    clearTimer();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (index >= DEMO_STEPS.length) {
      setEnded(true);
      setPlaying(false);
      return;
    }
    setEnded(false);
    setStepIndex(index);
    remainingRef.current = DEMO_STEPS[index].ms;
  };

  const restart = () => {
    goToStep(0);
    setPlaying(true);
  };

  // Drive playback: schedule advance to next step after `remainingRef.current` ms.
  useEffect(() => {
    if (!playing || ended) return;
    if (!muted) speak(step.text);
    startedAtRef.current = Date.now();
    const remaining = remainingRef.current;
    timeoutRef.current = setTimeout(() => {
      goToStep(stepIndex + 1);
    }, remaining);
    return () => clearTimer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex, playing, muted, ended]);

  useEffect(() => {
    return () => {
      clearTimer();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const togglePlay = () => {
    if (ended) {
      restart();
      return;
    }
    if (playing) {
      // pausing: compute remaining time left on current step
      const elapsed = Date.now() - startedAtRef.current;
      remainingRef.current = Math.max(300, remainingRef.current - elapsed);
      clearTimer();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.pause();
      }
      setPlaying(false);
    } else {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.resume();
      }
      setPlaying(true);
    }
  };

  const toggleMute = () => {
    setMuted((m) => {
      if (!m && typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      return !m;
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 backdrop-blur-sm p-3 sm:p-6">
      <div className="relative flex h-full max-h-[820px] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-navy-900 text-white shadow-2xl">
        {/* header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent-teal/15 text-accent-teal">
              <TruckIcon size={14} />
            </div>
            <span className="text-sm font-bold tracking-tight">
              TruckFlow AI — Operations Demo
            </span>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-steel-300 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Close demo"
          >
            <X size={18} />
          </button>
        </div>

        {/* stage dots */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-thin px-5 pt-3 sm:px-6">
          {STAGE_ORDER.map((s, i) => (
            <div
              key={s}
              className={`h-1 flex-1 min-w-[16px] rounded-full transition-colors ${
                i < stageProgressIndex
                  ? "bg-accent-teal"
                  : i === stageProgressIndex
                  ? "bg-accent-blue"
                  : "bg-white/10"
              }`}
              title={STAGE_LABELS[s]}
            />
          ))}
        </div>

        {/* body */}
        <div className="relative flex-1 overflow-y-auto px-5 py-6 sm:px-10 sm:py-8">
          {ended ? (
            <EndScreen onRestart={restart} onClose={onClose} />
          ) : (
            <StageScene stage={stage} />
          )}
        </div>

        {/* caption */}
        {!ended && (
          <div className="border-t border-white/10 bg-navy-950/60 px-5 py-4 sm:px-10">
            <p
              key={step.text}
              className="animate-fade-in text-center text-base font-medium leading-relaxed text-steel-100 sm:text-lg"
            >
              {step.text}
            </p>
          </div>
        )}

        {/* controls */}
        <div className="flex items-center gap-4 border-t border-white/10 px-5 py-3.5 sm:px-6">
          <button
            onClick={togglePlay}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
          </button>
          <button
            onClick={restart}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            aria-label="Restart demo"
          >
            <RotateCcw size={15} />
          </button>
          <button
            onClick={toggleMute}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>

          <div className="mx-1 flex-1">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-teal transition-all duration-500 ease-linear"
                style={{
                  width: `${Math.min(100, (elapsedMs / totalMs) * 100)}%`,
                }}
              />
            </div>
          </div>

          <span className="mono hidden text-xs text-steel-400 sm:block">
            {STAGE_LABELS[stage]}
          </span>
        </div>
      </div>
    </div>
  );
}

function SceneShell({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center gap-6 text-center animate-fade-in">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-teal">
          {eyebrow}
        </p>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

function AgentBadge({
  icon: Icon,
  label,
  active = true,
}: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
}) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full ${
          active ? "bg-accent-teal text-navy-950" : "bg-white/10 text-steel-300"
        }`}
      >
        <Icon size={13} />
      </span>
      <span className="text-sm font-semibold">{label}</span>
      {active && (
        <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent-teal" />
      )}
    </div>
  );
}

function StageScene({ stage }: { stage: DemoStageKey }) {
  switch (stage) {
    case "INTRO":
      return (
        <div className="flex h-full flex-col items-center justify-center gap-6 text-center animate-fade-in">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-accent-teal/15 text-accent-teal">
            <TruckIcon size={36} />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            TruckFlow <span className="text-accent-teal">AI</span>
          </h2>
          <p className="max-w-md text-steel-300">
            An AI operations team, working alongside your dispatchers.
          </p>
        </div>
      );

    case "TRUCK_AVAILABLE":
      return (
        <SceneShell eyebrow="Fleet Status" title="Truck #27 · Dallas, TX">
          <div className="w-full max-w-sm rounded-xl border border-white/10 bg-white/5 p-5 text-left">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-bold">
                <TruckIcon size={15} className="text-accent-teal" /> Truck #27
              </span>
              <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                Available Tomorrow
              </span>
            </div>
            <div className="mt-3 space-y-1 text-sm text-steel-300">
              <p>Dry Van · Dallas, TX</p>
              <p>Available: Tomorrow, 8:00 AM</p>
            </div>
          </div>
        </SceneShell>
      );

    case "LOAD_SEARCH":
      return (
        <SceneShell eyebrow="Agent Active" title="Load Hunter is searching...">
          <AgentBadge icon={Search} label="Load Hunter" />
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-2.5 w-2.5 animate-pulse-dot rounded-full bg-accent-teal"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
          <p className="text-sm text-steel-400">
            Scanning lanes TX → OK → KS for dry van freight...
          </p>
        </SceneShell>
      );

    case "LOAD_RESULTS":
      return (
        <div className="mx-auto flex h-full max-w-3xl flex-col justify-center gap-5 animate-fade-in">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-teal">
              Load Hunter
            </p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight">
              3 loads found &amp; ranked
            </h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {candidateLoads.map((l, i) => (
              <div
                key={l.id}
                className="animate-fade-in rounded-xl border border-white/10 bg-white/5 p-4"
                style={{ animationDelay: `${i * 0.25}s` }}
              >
                <p className="mono text-[11px] text-steel-400">
                  LOAD #{l.number}
                </p>
                <p className="mt-1 text-sm font-bold">
                  {l.pickup.split(",")[0]} → {l.delivery.split(",")[0]}
                </p>
                <p className="mt-2 text-lg font-extrabold text-accent-teal">
                  {formatCurrency(l.rate)}
                </p>
                <p className="text-xs text-steel-400">
                  {l.loadedMiles} mi loaded · {l.deadheadMiles} mi deadhead
                </p>
                <div className="mt-2 text-xs font-bold text-white">
                  Score {l.score}/100
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "LOAD_ANALYSIS":
      return (
        <SceneShell eyebrow="Load Intelligence" title="Recommendation: Load #1847">
          <AgentBadge icon={Brain} label="Load Intelligence" />
          <div className="w-full max-w-sm space-y-2 rounded-xl border border-white/10 bg-white/5 p-5 text-left">
            <Row label="Score" value="91 / 100" highlight />
            <Row label="Recommended Counter" value={formatCurrency(3150)} />
            <Row label="Minimum Acceptable" value={formatCurrency(2950)} />
            <p className="pt-2 text-xs leading-relaxed text-steel-400">
              Low deadhead, strong lane fit, favorable delivery window, and
              sufficient margin.
            </p>
          </div>
        </SceneShell>
      );

    case "NEGOTIATION":
      return (
        <SceneShell eyebrow="Rate Negotiator" title="Preparing broker message">
          <AgentBadge icon={Handshake} label="Rate Negotiator" />
          <div className="grid w-full max-w-md grid-cols-2 gap-3 text-left">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-steel-400">Broker Offer</p>
              <p className="mt-1 text-xl font-extrabold">{formatCurrency(2850)}</p>
            </div>
            <div className="rounded-xl border border-accent-teal/30 bg-accent-teal/10 p-4">
              <p className="text-xs text-accent-teal">AI Target</p>
              <p className="mt-1 text-xl font-extrabold text-accent-teal">
                {formatCurrency(3150)}
              </p>
            </div>
          </div>
          <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/5 p-4 text-left text-sm text-steel-200">
            &ldquo;Hi, we can cover this load today. Given the deadhead and
            delivery requirements, can you do $3,150?&rdquo;
          </div>
        </SceneShell>
      );

    case "BROKER_RESPONSE":
      return (
        <SceneShell eyebrow="Broker Reply" title="Broker responds">
          <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/5 p-4 text-left">
            <p className="text-xs font-semibold text-steel-400">BROKER</p>
            <p className="mt-1 text-lg font-semibold text-steel-100">
              &ldquo;Can you meet us at $3,000?&rdquo;
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-accent-teal">
            <CheckCircle2 size={16} />
            Counter is within acceptable range
          </div>
        </SceneShell>
      );

    case "BOOKED":
      return (
        <div className="flex h-full flex-col items-center justify-center gap-6 text-center animate-fade-in">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
            <CheckCircle2 size={40} />
          </div>
          <h3 className="text-3xl font-extrabold tracking-tight text-emerald-300">
            LOAD BOOKED
          </h3>
          <p className="text-steel-300">Load #1847 · {formatCurrency(3000)} · Dallas, TX → Oklahoma City, OK</p>
        </div>
      );

    case "OPERATIONS":
      return (
        <div className="mx-auto flex h-full max-w-2xl flex-col justify-center gap-5 animate-fade-in">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-teal">
              Operations Coordinator
            </p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight">
              Coordinating the workflow
            </h3>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-1 gap-y-3">
            {OPS_STAGES.map((s, i) => (
              <div key={s} className="flex items-center">
                <span
                  className="animate-fade-in rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-steel-200"
                  style={{ animationDelay: `${i * 0.35}s` }}
                >
                  {s}
                </span>
                {i < OPS_STAGES.length - 1 && (
                  <ArrowRight size={12} className="mx-1 text-steel-500" />
                )}
              </div>
            ))}
          </div>
        </div>
      );

    case "DOCUMENT_PROCESSING":
      return (
        <SceneShell eyebrow="Document AI" title="Extracting Rate Confirmation">
          <AgentBadge icon={FileScan} label="Document AI" />
          <div className="grid w-full max-w-md grid-cols-2 gap-x-6 gap-y-2 rounded-xl border border-white/10 bg-white/5 p-5 text-left text-sm">
            <Field label="Load Number" value="1847" />
            <Field label="Broker" value="Summit Freight" />
            <Field label="Rate" value={formatCurrency(3000)} />
            <Field label="Commodity" value="Dry Goods" />
          </div>
          <div className="flex items-center gap-2 text-sm text-emerald-300">
            <CheckCircle2 size={15} /> Load record updated automatically
          </div>
        </SceneShell>
      );

    case "IMPACT":
      return (
        <div className="flex h-full flex-col items-center justify-center gap-8 text-center animate-fade-in">
          <div className="grid grid-cols-3 gap-6 sm:gap-10">
            <Stat value="5" label="AI Agents" />
            <Stat value="1" label="Connected Workflow" />
            <Stat value="18.5 hrs" label="Saved / Week (DEMO)" />
          </div>
          <h3 className="max-w-lg text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl">
            One workflow. Five AI agents.
            <br />
            Less repetitive work.
          </h3>
        </div>
      );

    default:
      return null;
  }
}

function Row({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-steel-400">{label}</span>
      <span
        className={`text-sm font-bold ${highlight ? "text-accent-teal" : "text-white"}`}
      >
        {value}
      </span>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-steel-500">
        {label}
      </p>
      <p className="font-semibold text-white">{value}</p>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-3xl font-extrabold text-accent-teal sm:text-4xl">
        {value}
      </p>
      <p className="mt-1 text-xs font-medium text-steel-400">{label}</p>
    </div>
  );
}

function EndScreen({
  onRestart,
  onClose,
}: {
  onRestart: () => void;
  onClose: () => void;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-8 text-center animate-fade-in">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          TruckFlow <span className="text-accent-teal">AI</span>
        </h2>
        <p className="mt-4 text-lg font-semibold text-steel-200">
          One workflow. Five AI agents. Less repetitive work.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={onRestart}
          className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
        >
          <RotateCcw size={15} /> Replay Demo
        </button>
        <Link
          href="/dashboard"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-lg bg-accent-teal px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-accent-glow"
        >
          Explore Platform
        </Link>
        <Link
          href="/pricing"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          Book a Consultation
        </Link>
      </div>
    </div>
  );
}
