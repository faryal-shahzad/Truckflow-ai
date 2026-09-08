import { AgentKey } from "./types";
import {
  Search,
  Brain,
  Handshake,
  Workflow,
  FileScan,
  LucideIcon,
} from "lucide-react";

export const AGENT_ICONS: Record<AgentKey, LucideIcon> = {
  "load-hunter": Search,
  "load-intelligence": Brain,
  "rate-negotiator": Handshake,
  "operations-coordinator": Workflow,
  "document-ai": FileScan,
};

export const AGENT_ROUTES: Record<AgentKey, string> = {
  "load-hunter": "/agents/load-hunter",
  "load-intelligence": "/agents/load-intelligence",
  "rate-negotiator": "/agents/rate-negotiator",
  "operations-coordinator": "/agents/operations-coordinator",
  "document-ai": "/agents/document-ai",
};

/**
 * Restrained per-agent tint so the five agents read as distinct
 * teammates while staying inside the same navy/teal/blue system.
 * `icon` is calibrated for a dark (navy-900) badge background;
 * `text` is calibrated for use directly on a light card surface.
 */
export const AGENT_ACCENTS: Record<AgentKey, { icon: string; text: string }> = {
  "load-hunter": { icon: "text-teal-400", text: "text-teal-600" },
  "load-intelligence": { icon: "text-cyan-400", text: "text-cyan-700" },
  "rate-negotiator": { icon: "text-sky-400", text: "text-sky-700" },
  "operations-coordinator": { icon: "text-blue-400", text: "text-blue-600" },
  "document-ai": { icon: "text-blue-300", text: "text-slate-600" },
};
