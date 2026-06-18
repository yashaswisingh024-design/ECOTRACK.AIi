export interface EmissionLog {
  id: string;
  date: string;
  
  // Transport
  transportMiles: number;
  transportType: "gasoline" | "diesel" | "hybrid" | "electric" | "transit" | "flight" | "bicycle";
  
  // Energy
  electricityKwh: number;
  heatingType: "gas" | "electric" | "oil" | "solar";
  heatingValue: number; // in therms or kWh equivalents
  
  // Food
  dietType: "heavy-meat" | "balanced" | "vegetarian" | "vegan";
  organicPercentage: number; // 0 - 100
  
  // Waste
  wasteVolumeField: number; // in kg
  recyclePercentage: number; // 0 - 100
  
  // Shopping
  clothingPurchases: number; // count
  electronicPurchases: number; // count
  generalPurchases: number; // count
  
  // Computed (in kg CO2 Equivalent)
  computedTransport: number;
  computedEnergy: number;
  computedFood: number;
  computedWaste: number;
  computedShopping: number;
  computedTotal: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: "transport" | "energy" | "food" | "waste" | "shopping";
  pointsReward: number;
  co2ReductionValue: number; // estimated saving in kg
  durationDays: number;
  isJoined?: boolean;
  progressPercent?: number;
  isCompleted?: boolean;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
  unlockedAt?: string;
  category: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  isCurrentUser?: boolean;
  score: number; // Sustainability score (out of 100)
  co2Saved: number; // in kg CO2/mo
  badgesCount: number;
  avatarUrl?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  isBusiness: boolean;
  companyName?: string;
  employeeCount?: number;
  sustainabilityScore: number; // 0 to 100
  points: number;
  treesPlanted: number;
  monthlyGoalKg: number; // target emissions limit
  history: EmissionLog[];
  badges: Badge[];
  activeChallenges: string[]; // Challenge ID list
  completedChallenges: string[]; // Challenge ID list
}
