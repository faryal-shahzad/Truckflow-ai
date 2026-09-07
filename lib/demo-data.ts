import {
  Agent,
  BrokerCheck,
  DocumentExtractionResult,
  Load,
  LoadAnalysis,
  Truck,
} from "./types";

export const trucks: Truck[] = [
  {
    id: "t27",
    number: "27",
    type: "Dry Van",
    location: "Dallas, TX",
    driver: "M. Reyes",
    status: "SEARCHING",
    availability: "Tomorrow, 8:00 AM",
  },
  {
    id: "t18",
    number: "18",
    type: "Reefer",
    location: "Houston, TX",
    driver: "K. Owusu",
    status: "IN_TRANSIT",
    availability: "In transit to Memphis, TN",
    currentLoad: "1802",
  },
  {
    id: "t09",
    number: "09",
    type: "Dry Van",
    location: "Fort Worth, TX",
    driver: "D. Patel",
    status: "DELIVERING",
    availability: "Delivering today, 3:00 PM",
    currentLoad: "1793",
  },
  {
    id: "t14",
    number: "14",
    type: "Flatbed",
    location: "San Antonio, TX",
    driver: "R. Sandoval",
    status: "AVAILABLE",
    availability: "Available now",
  },
  {
    id: "t31",
    number: "31",
    type: "Dry Van",
    location: "Austin, TX",
    driver: "J. Nguyen",
    status: "BOOKED",
    availability: "Pickup tomorrow, 10:00 AM",
    currentLoad: "1858",
  },
  {
    id: "t22",
    number: "22",
    type: "Reefer",
    location: "Tulsa, OK",
    driver: "L. Bennett",
    status: "AVAILABLE",
    availability: "Available now",
  },
];

export const loadHunterInputDefaults = {
  truck: "Truck #27",
  type: "Dry Van" as const,
  location: "Dallas, TX",
  available: "Tomorrow, 8:00 AM",
  lanes: "TX → OK → KS",
  maxDeadhead: 100,
  minRpm: 2.5,
};

export const candidateLoads: Load[] = [
  {
    id: "l1847",
    number: "1847",
    truck: "27",
    broker: "Summit Freight Logistics",
    pickup: "Dallas, TX",
    delivery: "Oklahoma City, OK",
    loadedMiles: 205,
    deadheadMiles: 42,
    rate: 3050,
    commodity: "Dry Goods",
    pickupAppointment: "08:00 AM",
    deliveryAppointment: "04:00 PM",
    status: "AVAILABLE",
    score: 94,
  },
  {
    id: "l1852",
    number: "1852",
    truck: "27",
    broker: "Panhandle Logistics Group",
    pickup: "Fort Worth, TX",
    delivery: "Wichita, KS",
    loadedMiles: 430,
    deadheadMiles: 78,
    rate: 2850,
    commodity: "Packaged Foods",
    pickupAppointment: "09:30 AM",
    deliveryAppointment: "07:00 PM",
    status: "AVAILABLE",
    score: 86,
  },
  {
    id: "l1861",
    number: "1861",
    truck: "27",
    broker: "Redline Brokerage",
    pickup: "Dallas, TX",
    delivery: "Tulsa, OK",
    loadedMiles: 260,
    deadheadMiles: 115,
    rate: 2600,
    commodity: "Retail Goods",
    pickupAppointment: "11:00 AM",
    deliveryAppointment: "05:30 PM",
    status: "AVAILABLE",
    score: 71,
  },
];

export const loadBoard: Load[] = [
  ...candidateLoads.map((l) => ({ ...l })),
  {
    id: "l1802",
    number: "1802",
    truck: "18",
    broker: "Coldline Partners",
    pickup: "Houston, TX",
    delivery: "Memphis, TN",
    loadedMiles: 565,
    deadheadMiles: 12,
    rate: 3820,
    commodity: "Refrigerated Produce",
    pickupAppointment: "06:00 AM",
    deliveryAppointment: "11:00 PM",
    status: "IN_TRANSIT",
    score: 89,
  },
  {
    id: "l1793",
    number: "1793",
    truck: "09",
    broker: "Lone Star Logistics",
    pickup: "El Paso, TX",
    delivery: "Fort Worth, TX",
    loadedMiles: 600,
    deadheadMiles: 0,
    rate: 3400,
    commodity: "Auto Parts",
    pickupAppointment: "07:00 AM",
    deliveryAppointment: "03:00 PM",
    status: "IN_TRANSIT",
    score: 90,
  },
  {
    id: "l1858",
    number: "1858",
    truck: "31",
    broker: "Summit Freight Logistics",
    pickup: "Austin, TX",
    delivery: "Shreveport, LA",
    loadedMiles: 320,
    deadheadMiles: 25,
    rate: 3150,
    commodity: "Dry Goods",
    pickupAppointment: "10:00 AM",
    deliveryAppointment: "06:00 PM",
    status: "BOOKED",
    score: 92,
  },
  {
    id: "l1875",
    number: "1875",
    truck: "22",
    broker: "Panhandle Logistics Group",
    pickup: "Tulsa, OK",
    delivery: "Springfield, MO",
    loadedMiles: 210,
    deadheadMiles: 18,
    rate: 2100,
    commodity: "Building Materials",
    pickupAppointment: "07:30 AM",
    deliveryAppointment: "01:00 PM",
    status: "ANALYZING",
    score: 82,
  },
  {
    id: "l1869",
    number: "1869",
    truck: "14",
    broker: "Redline Brokerage",
    pickup: "San Antonio, TX",
    delivery: "Houston, TX",
    loadedMiles: 197,
    deadheadMiles: 5,
    rate: 1980,
    commodity: "Flatbed Steel",
    pickupAppointment: "06:45 AM",
    deliveryAppointment: "11:30 AM",
    status: "NEGOTIATING",
    score: 88,
  },
  {
    id: "l1710",
    number: "1710",
    truck: "14",
    broker: "Redline Brokerage",
    pickup: "San Antonio, TX",
    delivery: "Corpus Christi, TX",
    loadedMiles: 145,
    deadheadMiles: 8,
    rate: 1450,
    commodity: "Steel Coils",
    pickupAppointment: "08:00 AM",
    deliveryAppointment: "01:00 PM",
    status: "COMPLETED",
    score: 88,
  },
  {
    id: "l1699",
    number: "1699",
    truck: "22",
    broker: "Coldline Partners",
    pickup: "Tulsa, OK",
    delivery: "Kansas City, MO",
    loadedMiles: 250,
    deadheadMiles: 15,
    rate: 2200,
    commodity: "Frozen Goods",
    pickupAppointment: "09:00 AM",
    deliveryAppointment: "02:00 PM",
    status: "COMPLETED",
    score: 84,
  },
];

export function analyzeLoad(load: Load): LoadAnalysis {
  const totalMiles = load.loadedMiles + load.deadheadMiles;
  const effectiveRpm = Math.round((load.rate / totalMiles) * 100) / 100;
  const estFuelCost = Math.round(totalMiles * 0.62 * 100) / 100;
  const deadheadPct = load.deadheadMiles / totalMiles;

  const deadheadRisk =
    deadheadPct < 0.15 ? "Low" : deadheadPct < 0.3 ? "Moderate" : "High";
  const laneQuality =
    load.score >= 88 ? "Strong" : load.score >= 75 ? "Fair" : "Weak";
  const deliveryUrgency =
    load.loadedMiles > 450 ? "High" : load.loadedMiles > 250 ? "Moderate" : "Low";

  const recommendedCounter = Math.round((load.rate + 100) / 10) * 10;
  const minimumAcceptable = Math.round((load.rate - 100) / 10) * 10;

  const reasonParts: string[] = [];
  reasonParts.push(
    deadheadRisk === "Low" ? "Low deadhead" : `${deadheadRisk.toLowerCase()} deadhead exposure`
  );
  reasonParts.push(
    laneQuality === "Strong" ? "strong lane fit" : `${laneQuality.toLowerCase()} lane fit`
  );
  reasonParts.push("favorable delivery window");
  reasonParts.push(
    effectiveRpm >= 6 ? "sufficient margin" : "acceptable but tighter margin"
  );

  return {
    loadId: load.id,
    grossRate: load.rate,
    loadedMiles: load.loadedMiles,
    deadheadMiles: load.deadheadMiles,
    totalMiles,
    effectiveRpm,
    estFuelCost,
    deliveryUrgency,
    laneQuality,
    deadheadRisk,
    profitabilityScore: load.score - 3,
    recommendedCounter,
    minimumAcceptable,
    reason: `${reasonParts[0]}, ${reasonParts[1]}, ${reasonParts[2]}, and ${reasonParts[3]}.`,
  };
}

export const brokerChecks: Record<string, BrokerCheck> = {
  "Summit Freight Logistics": {
    broker: "Summit Freight Logistics",
    authorityStatus: "VERIFIED — DEMO DATA",
    insurance: "ACTIVE — DEMO DATA",
    paymentHistory: "GOOD — DEMO DATA",
    riskLevel: "LOW",
    recommendation: "Proceed with normal verification.",
  },
  "Panhandle Logistics Group": {
    broker: "Panhandle Logistics Group",
    authorityStatus: "VERIFIED — DEMO DATA",
    insurance: "ACTIVE — DEMO DATA",
    paymentHistory: "GOOD — DEMO DATA",
    riskLevel: "LOW",
    recommendation: "Proceed with normal verification.",
  },
  "Redline Brokerage": {
    broker: "Redline Brokerage",
    authorityStatus: "VERIFIED — DEMO DATA",
    insurance: "ACTIVE — DEMO DATA",
    paymentHistory: "FAIR — DEMO DATA",
    riskLevel: "MEDIUM",
    recommendation: "Proceed with normal verification; confirm rate confirmation before dispatch.",
  },
  "Coldline Partners": {
    broker: "Coldline Partners",
    authorityStatus: "VERIFIED — DEMO DATA",
    insurance: "ACTIVE — DEMO DATA",
    paymentHistory: "GOOD — DEMO DATA",
    riskLevel: "LOW",
    recommendation: "Proceed with normal verification.",
  },
  "Lone Star Logistics": {
    broker: "Lone Star Logistics",
    authorityStatus: "VERIFIED — DEMO DATA",
    insurance: "ACTIVE — DEMO DATA",
    paymentHistory: "GOOD — DEMO DATA",
    riskLevel: "LOW",
    recommendation: "Proceed with normal verification.",
  },
};

export const documentExtractionDemo: DocumentExtractionResult = {
  loadNumber: "1847",
  broker: "Summit Freight Logistics",
  pickup: "Dallas, TX",
  delivery: "Oklahoma City, OK",
  rate: 3000,
  commodity: "Dry Goods",
  pickupAppointment: "08:00 AM",
  deliveryAppointment: "04:00 PM",
};

export const agents: Agent[] = [
  {
    key: "load-hunter",
    name: "Load Hunter",
    tagline: "Finding freight for Truck #27.",
    purpose: "Finds and ranks suitable freight for available trucks based on lane fit, deadhead, and rate targets.",
    status: "ACTIVE",
    tasksCompleted: 27,
    secondaryMetricLabel: "High-fit matches",
    secondaryMetricValue: 8,
    successMetricLabel: "Match accuracy (DEMO)",
    successMetricValue: "94%",
    activityFeed: [
      "Reading truck availability",
      "Applying lane preferences",
      "Evaluating deadhead",
      "Ranking freight",
      "Generating recommendation",
    ],
  },
  {
    key: "load-intelligence",
    name: "Load Intelligence",
    tagline: "I've identified the strongest opportunity.",
    purpose: "Analyzes selected loads for true profitability — beyond gross rate — and issues a pursue/pass recommendation.",
    status: "READY",
    tasksCompleted: 27,
    secondaryMetricLabel: "Loads deep-analyzed",
    secondaryMetricValue: 19,
    successMetricLabel: "Recommendation confidence (DEMO)",
    successMetricValue: "91%",
    activityFeed: [
      "Analyzing miles",
      "Calculating effective RPM",
      "Evaluating deadhead",
      "Checking lane fit",
      "Generating recommendation",
    ],
  },
  {
    key: "rate-negotiator",
    name: "Rate Negotiator",
    tagline: "I recommend countering at $3,150.",
    purpose: "Drafts broker negotiation messages, evaluates counteroffers, and recommends accept/reject decisions.",
    status: "READY",
    tasksCompleted: 8,
    secondaryMetricLabel: "Rate lift secured",
    secondaryMetricValue: 4850,
    successMetricLabel: "Offers within target (DEMO)",
    successMetricValue: "87%",
    activityFeed: [
      "Reviewing broker offer",
      "Comparing to target and floor",
      "Drafting negotiation message",
      "Awaiting dispatcher approval",
      "Evaluating counteroffer",
    ],
  },
  {
    key: "operations-coordinator",
    name: "Operations Coordinator",
    tagline: "I'll monitor the workflow.",
    purpose: "Coordinates the booked load through pickup, transit, delivery, and POD collection — without manual chasing.",
    status: "MONITORING",
    tasksCompleted: 5,
    secondaryMetricLabel: "Reminders sent",
    secondaryMetricValue: 22,
    successMetricLabel: "On-time check-ins (DEMO)",
    successMetricValue: "96%",
    activityFeed: [
      "Notifying driver",
      "Scheduling pickup reminder",
      "Confirming pickup",
      "Monitoring transit",
      "Requesting POD",
    ],
  },
  {
    key: "document-ai",
    name: "Document AI",
    tagline: "I've extracted the load information.",
    purpose: "Extracts structured data from rate confirmations and paperwork, then updates load records automatically.",
    status: "READY",
    tasksCompleted: 19,
    secondaryMetricLabel: "Fields auto-filled",
    secondaryMetricValue: 152,
    successMetricLabel: "Extraction accuracy (DEMO)",
    successMetricValue: "98%",
    activityFeed: [
      "Reading rate confirmation",
      "Extracting load details",
      "Validating against load record",
      "Updating operations timeline",
      "Notifying dispatcher",
    ],
  },
];

export const kpis = {
  activeTrucks: 12,
  loadsMatched: 27,
  negotiations: 8,
  loadsBooked: 5,
  documentsProcessed: 19,
  revenueProtected: 4850,
};

export const businessImpact = {
  timeSavedHrsPerWeek: 18.5,
  loadsAnalyzed: 27,
  negotiationsPrepared: 8,
  documentsProcessed: 19,
  revenueOpportunity: 4850,
};
