export type TruckStatus =
  | "AVAILABLE"
  | "SEARCHING"
  | "BOOKED"
  | "IN_TRANSIT"
  | "DELIVERING";

export type TruckType = "Dry Van" | "Reefer" | "Flatbed";

export interface Truck {
  id: string;
  number: string;
  type: TruckType;
  location: string;
  driver: string;
  status: TruckStatus;
  availability: string;
  currentLoad?: string;
}

export type LoadStatus =
  | "AVAILABLE"
  | "ANALYZING"
  | "NEGOTIATING"
  | "BOOKED"
  | "IN_TRANSIT"
  | "COMPLETED";

export interface Load {
  id: string;
  number: string;
  truck?: string;
  broker: string;
  pickup: string;
  delivery: string;
  loadedMiles: number;
  deadheadMiles: number;
  rate: number;
  commodity: string;
  pickupAppointment: string;
  deliveryAppointment: string;
  status: LoadStatus;
  score: number;
}

export interface LoadAnalysis {
  loadId: string;
  grossRate: number;
  loadedMiles: number;
  deadheadMiles: number;
  totalMiles: number;
  effectiveRpm: number;
  estFuelCost: number;
  deliveryUrgency: "Low" | "Moderate" | "High";
  laneQuality: "Weak" | "Fair" | "Strong";
  deadheadRisk: "Low" | "Moderate" | "High";
  profitabilityScore: number;
  recommendedCounter: number;
  minimumAcceptable: number;
  reason: string;
}

export type AgentKey =
  | "load-hunter"
  | "load-intelligence"
  | "rate-negotiator"
  | "operations-coordinator"
  | "document-ai";

export type AgentStatus = "ACTIVE" | "READY" | "MONITORING" | "IDLE";

export interface Agent {
  key: AgentKey;
  name: string;
  tagline: string;
  purpose: string;
  status: AgentStatus;
  tasksCompleted: number;
  secondaryMetricLabel: string;
  secondaryMetricValue: number;
  successMetricLabel: string;
  successMetricValue: string;
  activityFeed: string[];
}

export interface BrokerCheck {
  broker: string;
  authorityStatus: string;
  insurance: string;
  paymentHistory: string;
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  recommendation: string;
}

export type OperationsStage =
  | "LOAD_BOOKED"
  | "DRIVER_NOTIFIED"
  | "PICKUP_REMINDER"
  | "PICKUP_CONFIRMED"
  | "IN_TRANSIT"
  | "DELIVERY_REMINDER"
  | "POD_REQUESTED"
  | "POD_RECEIVED"
  | "LOAD_CLOSED";

export interface DocumentExtractionResult {
  loadNumber: string;
  broker: string;
  pickup: string;
  delivery: string;
  rate: number;
  commodity: string;
  pickupAppointment: string;
  deliveryAppointment: string;
}
