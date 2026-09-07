export type DemoStageKey =
  | "INTRO"
  | "TRUCK_AVAILABLE"
  | "LOAD_SEARCH"
  | "LOAD_RESULTS"
  | "LOAD_ANALYSIS"
  | "NEGOTIATION"
  | "BROKER_RESPONSE"
  | "BOOKED"
  | "OPERATIONS"
  | "DOCUMENT_PROCESSING"
  | "IMPACT";

export interface DemoStep {
  stage: DemoStageKey;
  text: string;
  ms: number;
}

export const STAGE_ORDER: DemoStageKey[] = [
  "INTRO",
  "TRUCK_AVAILABLE",
  "LOAD_SEARCH",
  "LOAD_RESULTS",
  "LOAD_ANALYSIS",
  "NEGOTIATION",
  "BROKER_RESPONSE",
  "BOOKED",
  "OPERATIONS",
  "DOCUMENT_PROCESSING",
  "IMPACT",
];

export const STAGE_LABELS: Record<DemoStageKey, string> = {
  INTRO: "Welcome",
  TRUCK_AVAILABLE: "Truck Available",
  LOAD_SEARCH: "Load Hunter",
  LOAD_RESULTS: "Load Results",
  LOAD_ANALYSIS: "Load Intelligence",
  NEGOTIATION: "Rate Negotiator",
  BROKER_RESPONSE: "Broker Response",
  BOOKED: "Booked",
  OPERATIONS: "Operations",
  DOCUMENT_PROCESSING: "Document AI",
  IMPACT: "Business Impact",
};

export const DEMO_STEPS: DemoStep[] = [
  { stage: "INTRO", text: "Welcome to TruckFlow AI.", ms: 3200 },
  {
    stage: "INTRO",
    text: "Let me show you how an AI operations team can work alongside a trucking dispatcher.",
    ms: 5200,
  },
  {
    stage: "TRUCK_AVAILABLE",
    text: "Truck 27 is available tomorrow in Dallas.",
    ms: 4200,
  },
  {
    stage: "LOAD_SEARCH",
    text: "The Load Hunter Agent is now searching for suitable freight.",
    ms: 4800,
  },
  {
    stage: "LOAD_RESULTS",
    text: "Three loads have been identified and ranked according to lane fit, deadhead, delivery requirements, and profitability.",
    ms: 7200,
  },
  {
    stage: "LOAD_ANALYSIS",
    text: "The Load Intelligence Agent recommends Load 1847.",
    ms: 4200,
  },
  {
    stage: "LOAD_ANALYSIS",
    text: "It calculates the effective rate and recommends a counteroffer of three thousand one hundred fifty dollars.",
    ms: 5800,
  },
  {
    stage: "NEGOTIATION",
    text: "The Rate Negotiator prepares the broker message.",
    ms: 4200,
  },
  {
    stage: "BROKER_RESPONSE",
    text: "The broker responds with three thousand dollars.",
    ms: 4200,
  },
  {
    stage: "BOOKED",
    text: "The AI determines that the offer is within the carrier's acceptable range.",
    ms: 4800,
  },
  { stage: "BOOKED", text: "The load is booked.", ms: 3000 },
  {
    stage: "OPERATIONS",
    text: "But the workflow doesn't stop there.",
    ms: 3200,
  },
  {
    stage: "OPERATIONS",
    text: "The Operations Agent now coordinates the load through pickup, transit, delivery, and POD collection.",
    ms: 6800,
  },
  {
    stage: "DOCUMENT_PROCESSING",
    text: "Finally, Document AI extracts the rate confirmation and updates the load record automatically.",
    ms: 6200,
  },
  { stage: "IMPACT", text: "Five specialized agents.", ms: 2600 },
  { stage: "IMPACT", text: "One connected workflow.", ms: 2600 },
  {
    stage: "IMPACT",
    text: "Less repetitive work for your dispatch team.",
    ms: 3600,
  },
];

export const TOTAL_DEMO_MS = DEMO_STEPS.reduce((sum, s) => sum + s.ms, 0);
