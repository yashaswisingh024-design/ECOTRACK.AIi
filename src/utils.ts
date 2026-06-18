import { EmissionLog, Challenge, Badge, QuizQuestion, UserProfile } from "./types";

// Formulas to compute emissions (monthly kg CO2 Equivalent)
export function calculateLogEmissions(inputs: {
  transportMiles: number;
  transportType: "gasoline" | "diesel" | "hybrid" | "electric" | "transit" | "flight" | "bicycle";
  electricityKwh: number;
  heatingType: "gas" | "electric" | "oil" | "solar";
  heatingValue: number;
  dietType: "heavy-meat" | "balanced" | "vegetarian" | "vegan";
  organicPercentage: number;
  wasteVolumeField: number;
  recyclePercentage: number;
  clothingPurchases: number;
  electronicPurchases: number;
  generalPurchases: number;
}): Omit<EmissionLog, "id" | "date"> {
  // 1. Transportation (Miles * Emission Factor)
  let transportFactor = 0;
  switch (inputs.transportType) {
    case "gasoline":
      transportFactor = 0.411; // kg CO2 per mile (US average)
      break;
    case "diesel":
      transportFactor = 0.380;
      break;
    case "hybrid":
      transportFactor = 0.200;
      break;
    case "electric":
      transportFactor = 0.082; // average power grid mix
      break;
    case "transit":
      transportFactor = 0.055; // high pass density average
      break;
    case "flight":
      transportFactor = 0.245; // long/short-haul average
      break;
    case "bicycle":
    default:
      transportFactor = 0.0;
  }
  const computedTransport = inputs.transportMiles * transportFactor;

  // 2. Household Energy
  const computedElectricity = inputs.electricityKwh * 0.385; // average grid index 0.385 kg/kWh
  let heatingFactor = 0;
  switch (inputs.heatingType) {
    case "gas":
      heatingFactor = 5.3; // per therm
      break;
    case "electric":
      heatingFactor = 0.385; // per kWh used
      break;
    case "oil":
      heatingFactor = 10.1; // per gallon
      break;
    case "solar":
    default:
      heatingFactor = 0.01;
  }
  const computedEnergy = computedElectricity + (inputs.heatingValue * heatingFactor);

  // 3. Nutrition (Per-day scaled to 30 days)
  let dietBase = 0;
  switch (inputs.dietType) {
    case "heavy-meat":
      dietBase = 8.2; // kg CO2e/day
      break;
    case "balanced":
      dietBase = 5.1;
      break;
    case "vegetarian":
      dietBase = 3.2;
      break;
    case "vegan":
      dietBase = 1.9;
      break;
  }
  // Up to 15% discount for organic sourcing
  const foodDiscount = 1 - (Math.min(inputs.organicPercentage, 100) * 0.0015);
  const computedFood = dietBase * 30 * foodDiscount;

  // 4. Waste & Disposal (kg * Disposal impact minus Recycle credit)
  const landfillCo2 = inputs.wasteVolumeField * 1.4; // 1.4kg CO2 average landfill impact per kg garbage
  const recycleDiscount = (inputs.recyclePercentage / 100) * inputs.wasteVolumeField * 0.85; // saved credit
  const computedWaste = Math.max(0, landfillCo2 - recycleDiscount);

  // 5. Material Shopping Consumption
  const computedShopping = 
    (inputs.clothingPurchases * 14.5) + 
    (inputs.electronicPurchases * 78.0) + 
    (inputs.generalPurchases * 4.2);

  const computedTotal = computedTransport + computedEnergy + computedFood + computedWaste + computedShopping;

  return {
    ...inputs,
    computedTransport: Math.round(computedTransport * 10) / 10,
    computedEnergy: Math.round(computedEnergy * 10) / 10,
    computedFood: Math.round(computedFood * 10) / 10,
    computedWaste: Math.round(computedWaste * 10) / 10,
    computedShopping: Math.round(computedShopping * 10) / 10,
    computedTotal: Math.round(computedTotal * 10) / 10,
  };
}

// Sustainability Score Calculation (Out of 100)
// Higher emissions = lower score. Baseline US individual is ~1600 kg/month.
// Target personal sustainable envelope is ~400 kg/month.
export function calculateSustainabilityScore(monthlyTotalKg: number, goalKg: number): number {
  if (monthlyTotalKg <= 0) return 95; // Initial high starting score
  
  // Linear scale: 400kg or below earns 98-100 score. 2000kg or above earns 20-30 score.
  let score = 100 - (monthlyTotalKg / 22);
  
  // Add direct reward bonus if user is within their monthly emission target
  if (monthlyTotalKg <= goalKg) {
    score += 8;
  }
  
  return Math.min(100, Math.max(10, Math.round(score)));
}

// Initial default challenges
export const defaultChallenges: Challenge[] = [
  {
    id: "ch-1",
    title: "Eco Commuter Challenge",
    description: "Replace all drive-alone car trips under 5 miles with biking, walking, or writing public transit for a full week.",
    category: "transport",
    pointsReward: 150,
    co2ReductionValue: 42,
    durationDays: 7,
  },
  {
    id: "ch-2",
    title: "Cold Water Wizard",
    description: "Wash 100% of your laundry loads in cold water and skip the electrical lint dryer entirely by line-drying your items.",
    category: "energy",
    pointsReward: 120,
    co2ReductionValue: 28,
    durationDays: 14,
  },
  {
    id: "ch-3",
    title: "Plant-Powered Plate Streak",
    description: "Incorporate completely vegan breakfasts and dinners into your meals for 5 consecutive days to reduce herd carbon grids.",
    category: "food",
    pointsReward: 180,
    co2ReductionValue: 35,
    durationDays: 5,
  },
  {
    id: "ch-4",
    title: "The Phantom Hunter",
    description: "Identify and unplug 5 standby electrical appliances in your house (TV, toaster, consoles, chargers) before leaving or sleeping.",
    category: "energy",
    pointsReward: 100,
    co2ReductionValue: 15,
    durationDays: 3,
  },
  {
    id: "ch-5",
    title: "Zero Landfill Target",
    description: "Commit to sorting 95%+ of your metal and paper containers into composting or recycling bins to minimize garbage dumps.",
    category: "waste",
    pointsReward: 130,
    co2ReductionValue: 22,
    durationDays: 7,
  },
  {
    id: "ch-6",
    title: "Ethical Consumer",
    description: "Acknowledge climate freight by declining any expedited overseas fast-shipping packages or instant apparel purchases for 1 month.",
    category: "shopping",
    pointsReward: 200,
    co2ReductionValue: 65,
    durationDays: 30,
  }
];

// Initial default Badges
export const defaultBadges: Badge[] = [
  {
    id: "bg-explorer",
    title: "Carbon Scholar",
    description: "Calculated your personal carbon footprint configuration for the first time.",
    icon: "Calculator",
    category: "calculator"
  },
  {
    id: "bg-ai",
    title: "Green Conversationalist",
    description: "Interacted with your server-side AI Coach for customized environmental ideas.",
    icon: "MessageSquare",
    category: "ai"
  },
  {
    id: "bg-tree",
    title: "Carbon Offsetter",
    description: "Volunteered resources or points to plant your first virtual reforestation tree.",
    icon: "Trees",
    category: "offsets"
  },
  {
    id: "bg-badge-challenge",
    title: "Empowered Activist",
    description: "Successfully finished your first eco-friendly carbon challenge.",
    icon: "Award",
    category: "challenges"
  },
  {
    id: "bg-scholar",
    title: "Climate Literate",
    description: "Achieved a perfect score in our Interactive Carbon Literacy Quiz.",
    icon: "GraduationCap",
    category: "quizzes"
  },
  {
    id: "bg-business",
    title: "Corporate Steward",
    description: "Reviewed the Business Solution dashboard and reviewed the ESG reporting tool.",
    icon: "Building",
    category: "business"
  }
];

// Interactive carbon quiz questions
export const defaultQuizQuestions: QuizQuestion[] = [
  {
    id: "q-1",
    question: "Which of the following transport methods produces the highest greenhouse emissions per passenger-mile on average?",
    options: [
      "Charter Bus",
      "Electric Rail/Subway",
      "Solo Occupied SUV",
      "Commercial Jetliner Flight"
    ],
    correctOptionIndex: 2,
    explanation: "While commercial flights emit enormous totals, fully empty or single-driver SUVs generate the highest emissions *per passenger mile* due to low passenger density and high engine weights."
  },
  {
    id: "q-2",
    question: "What is the primary greenhouse gas emitted when organic waste decomposes in empty anaerobic conditions, like deep landfills?",
    options: [
      "Methane (CH4)",
      "Nitrous Oxide (N2O)",
      "Carbon dioxide (CO2)",
      "Helium Gas"
    ],
    correctOptionIndex: 0,
    explanation: "Under dense landfill piles where oxygen is blocked, anaerobic digestion of food and paper creates highly potent Methane (CH4), which warms the atmosphere over 28-36 times more than CO2."
  },
  {
    id: "q-3",
    question: "What is meant by the term 'phantom load' in residential energy conservation?",
    options: [
      "Utility fraud where meters are broken",
      "Power drawn by devices left plugged in but in standby/off states",
      "Energy lost on high-voltage neighborhood distribution wires",
      "Inefficiency of electrical heating wires during sub-zero winters"
    ],
    correctOptionIndex: 1,
    explanation: "Phantom load is electric juice drawn by appliances like televisions, clocks, and laptop chargers that remain in wall sockets, accounting for up to 10% of home utility emissions."
  },
  {
    id: "q-4",
    question: "Swapping beef dishes with plant-based alternatives (such as beans, soy, or lentils) reduces food-system greenhouse impacts by about what ratio?",
    options: [
      "Around 10%",
      "Around 35%",
      "Around 85-90%",
      "No real reduction occurs"
    ],
    correctOptionIndex: 2,
    explanation: "Steer and cattle grazing requires up to 20 times more land and intensive gas digestion cycles. Swapping beef for legumes delivers over 85% carbon savings per gram of protein!"
  },
  {
    id: "q-5",
    question: "What is carbon offsetting?",
    options: [
      "Paying to clear all old trash bins",
      "Funding renewable energy or forestry elsewhere to compensate for your own residual greenhouse output",
      "Adding physical filters to home car exhaust tailpipes",
      "Shifting company carbon targets backward retrospectively"
    ],
    correctOptionIndex: 1,
    explanation: "Carbon offsetting is funding third-party initiatives (like canopy protection or wind arrays) to capture carbon dioxide or prevent greenhouse activities proportionally to your own remaining footprint."
  }
];

// Sample default logs for initial dashboard hydration
export const initialHistoryLogs: EmissionLog[] = [
  {
    id: "log-1",
    date: "2026-04-10",
    transportMiles: 380,
    transportType: "gasoline",
    electricityKwh: 240,
    heatingType: "gas",
    heatingValue: 12,
    dietType: "heavy-meat",
    organicPercentage: 10,
    wasteVolumeField: 45,
    recyclePercentage: 30,
    clothingPurchases: 3,
    electronicPurchases: 1,
    generalPurchases: 6,
    computedTransport: 156.2,
    computedEnergy: 156.0,
    computedFood: 241.6,
    computedWaste: 51.4,
    computedShopping: 146.7,
    computedTotal: 751.9
  },
  {
    id: "log-2",
    date: "2026-05-15",
    transportMiles: 260,
    transportType: "hybrid",
    electricityKwh: 190,
    heatingType: "gas",
    heatingValue: 6,
    dietType: "balanced",
    organicPercentage: 40,
    wasteVolumeField: 35,
    recyclePercentage: 50,
    clothingPurchases: 1,
    electronicPurchases: 0,
    generalPurchases: 4,
    computedTransport: 52.0,
    computedEnergy: 105.0,
    computedFood: 143.8,
    computedWaste: 34.1,
    computedShopping: 31.3,
    computedTotal: 366.2
  },
  {
    id: "log-3",
    date: "2026-06-12",
    transportMiles: 120,
    transportType: "electric",
    electricityKwh: 145,
    heatingType: "solar",
    heatingValue: 0,
    dietType: "vegan",
    organicPercentage: 80,
    wasteVolumeField: 20,
    recyclePercentage: 85,
    clothingPurchases: 0,
    electronicPurchases: 0,
    generalPurchases: 2,
    computedTransport: 9.8,
    computedEnergy: 55.8,
    computedFood: 50.2,
    computedWaste: 13.5,
    computedShopping: 8.4,
    computedTotal: 137.7
  }
];

// LocalStorage Hydration Helper
export function getStoredUserProfile(): UserProfile {
  try {
    const data = localStorage.getItem("ecotrack_user_profile");
    if (data) {
      const parsed = JSON.parse(data);
      // Fallback upgrade in case of missing badges/challenges
      if (!parsed.badges) parsed.badges = [];
      if (!parsed.activeChallenges) parsed.activeChallenges = [];
      if (!parsed.completedChallenges) parsed.completedChallenges = [];
      return parsed;
    }
  } catch (e) {
    console.error("Local storage read failure, falling back to clean profile", e);
  }

  // Safe initial default profile
  const initialProfile: UserProfile = {
    id: "usr-active",
    name: "Yashaswi Singh",
    email: "yashaswisingh024@gmail.com",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    isBusiness: false,
    sustainabilityScore: 82,
    points: 350,
    treesPlanted: 1,
    monthlyGoalKg: 450,
    history: initialHistoryLogs,
    badges: [
      {
        id: "bg-explorer",
        title: "Carbon Scholar",
        description: "Calculated your personal carbon footprint configuration for the first time.",
        icon: "Calculator",
        unlockedAt: "2026-04-10T12:00:00Z",
        category: "calculator"
      }
    ],
    activeChallenges: ["ch-1", "ch-4"],
    completedChallenges: []
  };

  localStorage.setItem("ecotrack_user_profile", JSON.stringify(initialProfile));
  return initialProfile;
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem("ecotrack_user_profile", JSON.stringify(profile));
  } catch (e) {
    console.error("Local storage save error", e);
  }
}
