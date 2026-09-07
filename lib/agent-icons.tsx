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
