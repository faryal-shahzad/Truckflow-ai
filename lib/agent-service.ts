/**
 * Agent service abstraction.
 *
 * The UI talks to `AgentService`, never to a specific implementation.
 * Today only `DemoAgentService` exists — it returns realistic, hand-authored
 * simulated data with artificial "thinking" delays so the product feels
 * agentic in DEMO MODE, with no external API calls and no API key required.
 *
 * Later, a `ClaudeAgentService` (or similar) can implement the same
 * interface using real model calls / live integrations (load boards, TMS,
 * email, GPS) without any change to components — they only depend on this
 * contract.
 */
import {
  BrokerCheck,
  DocumentExtractionResult,
  Load,
  LoadAnalysis,
} from "./types";
import {
  analyzeLoad,
  brokerChecks,
  candidateLoads,
  documentExtractionDemo,
} from "./demo-data";

export interface NegotiationTurn {
  from: "ai" | "broker";
  message: string;
}

export interface AgentService {
  findLoads(input: {
    truckNumber: string;
    location: string;
  }): Promise<Load[]>;
  analyzeLoad(load: Load): Promise<LoadAnalysis>;
  draftNegotiationMessage(load: Load, analysis: LoadAnalysis): Promise<string>;
  simulateBrokerResponse(load: Load, analysis: LoadAnalysis): Promise<NegotiationTurn[]>;
  bookLoad(load: Load): Promise<{ confirmed: true; loadNumber: string }>;
  extractDocument(): Promise<DocumentExtractionResult>;
  checkBroker(brokerName: string): Promise<BrokerCheck | null>;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

class DemoAgentService implements AgentService {
  async findLoads(_input: { truckNumber: string; location: string }): Promise<Load[]> {
    await wait(1100);
    return candidateLoads;
  }

  async analyzeLoad(load: Load): Promise<LoadAnalysis> {
    await wait(1400);
    return analyzeLoad(load);
  }

  async draftNegotiationMessage(load: Load, analysis: LoadAnalysis): Promise<string> {
    await wait(900);
    return `Hi, we can cover Load #${load.number} today. Given the deadhead and delivery requirements, can you do $${analysis.recommendedCounter.toLocaleString()}?`;
  }

  async simulateBrokerResponse(load: Load, analysis: LoadAnalysis): Promise<NegotiationTurn[]> {
    await wait(1200);
    const counter = Math.round((load.rate + analysis.recommendedCounter) / 2 / 10) * 10;
    return [
      {
        from: "broker",
        message: `Can you meet us at $${counter.toLocaleString()}?`,
      },
    ];
  }

  async bookLoad(load: Load): Promise<{ confirmed: true; loadNumber: string }> {
    await wait(700);
    return { confirmed: true, loadNumber: load.number };
  }

  async extractDocument(): Promise<DocumentExtractionResult> {
    await wait(1600);
    return documentExtractionDemo;
  }

  async checkBroker(brokerName: string): Promise<BrokerCheck | null> {
    await wait(500);
    return brokerChecks[brokerName] ?? null;
  }
}

export const agentService: AgentService = new DemoAgentService();
