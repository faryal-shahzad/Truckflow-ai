export type DemoStageKey =
  | "INTRO"
  | "TRUCK_AVAILABLE"
  | "LOAD_SEARCH"
  | "LOAD_RESULTS"
  | "LOAD_ANALYSIS"
  | "NEGOTIATION"
  | "BROKER_RESPONSE"
  | "BOOKED"
  | "LOADING"
  | "IN_TRANSIT"
  | "DOCUMENT_PROCESSING"
  | "POD_REVIEW"
  | "DELIVERY"
  | "COMPLETED"
  | "FINAL_BRAND";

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
  "LOADING",
  "IN_TRANSIT",
  "DOCUMENT_PROCESSING",
  "POD_REVIEW",
  "DELIVERY",
  "COMPLETED",
  "FINAL_BRAND",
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
  LOADING: "Loading",
  IN_TRANSIT: "In Transit",
  DOCUMENT_PROCESSING: "Document AI",
  POD_REVIEW: "POD Review",
  DELIVERY: "Delivery",
  COMPLETED: "Completed",
  FINAL_BRAND: "TruckFlow AI",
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
    text: "Truck 27 becomes available tomorrow in Dallas.",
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
    text: "It calculates the effective rate, deadhead exposure, and fuel impact to confirm this load is worth pursuing.",
    ms: 5600,
  },
  {
    stage: "NEGOTIATION",
    text: "The Rate Negotiator reviews the broker's offer of three thousand four hundred fifty dollars.",
    ms: 5200,
  },
  {
    stage: "NEGOTIATION",
    text: "It sets a counteroffer target of three thousand six hundred fifty dollars, with a floor of three thousand two hundred fifty.",
    ms: 6200,
  },
  {
    stage: "NEGOTIATION",
    text: "The Rate Negotiator prepares the broker message for dispatcher approval.",
    ms: 4400,
  },
  {
    stage: "BROKER_RESPONSE",
    text: "The broker responds, and the AI checks the counter against the carrier's acceptable range.",
    ms: 4600,
  },
  {
    stage: "BOOKED",
    text: "The offer is within range. The load is booked.",
    ms: 3800,
  },
  {
    stage: "LOADING",
    text: "Pickup is confirmed, and the driver is notified.",
    ms: 4200,
  },
  {
    stage: "LOADING",
    text: "At the dock, the crew loads the freight onto the trailer.",
    ms: 4800,
  },
  {
    stage: "IN_TRANSIT",
    text: "Truck 27 is now in transit from Dallas to Atlanta.",
    ms: 4600,
  },
  {
    stage: "DOCUMENT_PROCESSING",
    text: "Document AI extracts the rate confirmation automatically — load number, broker, pickup, delivery, and rate.",
    ms: 6000,
  },
  {
    stage: "POD_REVIEW",
    text: "When the proof of delivery is uploaded, the AI checks it for a load number, location, date and time, and a signature.",
    ms: 6400,
  },
  {
    stage: "POD_REVIEW",
    text: "The POD is accepted for review — not legal certification, just faster paperwork.",
    ms: 5200,
  },
  {
    stage: "DELIVERY",
    text: "Truck 27 arrives at the destination, and the freight is unloaded.",
    ms: 4600,
  },
  { stage: "COMPLETED", text: "The load is complete.", ms: 2400 },
  {
    stage: "COMPLETED",
    text: "Across this period, the AI has analyzed twenty-seven loads, prepared eight negotiations, and processed nineteen documents — saving the dispatch team over eighteen hours a week.",
    ms: 7600,
  },
  {
    stage: "FINAL_BRAND",
    text: "Give your dispatch operation an AI operations team.",
    ms: 4200,
  },
  {
    stage: "FINAL_BRAND",
    text: "Find better loads. Analyze profitability. Negotiate smarter. Coordinate operations. Close the load.",
    ms: 6600,
  },
];

export const TOTAL_DEMO_MS = DEMO_STEPS.reduce((sum, s) => sum + s.ms, 0);
