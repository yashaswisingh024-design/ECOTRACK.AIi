import React from "react";
import { UserProfile, EmissionLog } from "../types";
import { calculateLogEmissions, calculateSustainabilityScore } from "../utils";
import { 
  Calculator, 
  Car, 
  Zap, 
  Utensils, 
  Trash2, 
  ShoppingBag, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  Sparkles
} from "lucide-react";

interface CarbonCalculatorProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  setActiveTab: (tab: string) => void;
}

export default function CarbonCalculator({ profile, setProfile, setActiveTab }: CarbonCalculatorProps) {
  const [step, setStep] = React.useState<number>(1);
  const [successReport, setSuccessReport] = React.useState<EmissionLog | null>(null);

  // Form State
  const [transportMiles, setTransportMiles] = React.useState<number>(300);
  const [transportType, setTransportType] = React.useState<EmissionLog["transportType"]>("gasoline");
  const [electricityKwh, setElectricityKwh] = React.useState<number>(180);
  const [heatingType, setHeatingType] = React.useState<EmissionLog["heatingType"]>("gas");
  const [heatingValue, setHeatingValue] = React.useState<number>(8);
  const [dietType, setDietType] = React.useState<EmissionLog["dietType"]>("balanced");
  const [organicPercentage, setOrganicPercentage] = React.useState<number>(30);
  const [wasteVolumeField, setWasteVolumeField] = React.useState<number>(25);
  const [recyclePercentage, setRecyclePercentage] = React.useState<number>(40);
  const [clothingPurchases, setClothingPurchases] = React.useState<number>(2);
  const [electronicPurchases, setElectronicPurchases] = React.useState<number>(0);
  const [generalPurchases, setGeneralPurchases] = React.useState<number>(4);

  const totalSteps = 5;

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Compute carbon using formula in utils
    const inputs = {
      transportMiles,
      transportType,
      electricityKwh,
      heatingType,
      heatingValue,
      dietType,
      organicPercentage,
      wasteVolumeField,
      recyclePercentage,
      clothingPurchases,
      electronicPurchases,
      generalPurchases,
    };

    const computed = calculateLogEmissions(inputs);
    const newLog: EmissionLog = {
      ...computed,
      id: "log-" + Date.now(),
      date: new Date().toISOString().split("T")[0],
    };

    // Calculate score
    const newScore = calculateSustainabilityScore(newLog.computedTotal, profile.monthlyGoalKg);

    // Update Profile
    setProfile(prev => {
      const isFirstLog = prev.history.length === 0;
      const alreadyHasScholarBadge = prev.badges.some(b => b.id === "bg-explorer");
      
      const newBadges = [...prev.badges];
      if (!alreadyHasScholarBadge) {
        newBadges.push({
          id: "bg-explorer",
          title: "Carbon Scholar",
          description: "Calculated your personal carbon footprint configuration for the first time.",
          icon: "Calculator",
          unlockedAt: new Date().toISOString(),
          category: "calculator"
        });
      }

      const updatedHistory = [...prev.history, newLog];

      const updated = {
        ...prev,
        history: updatedHistory,
        sustainabilityScore: newScore,
        points: prev.points + 100, // +100 Eco Points reward for computing
        badges: newBadges
      };

      localStorage.setItem("ecotrack_user_profile", JSON.stringify(updated));
      return updated;
    });

    setSuccessReport(newLog);
  };

  const resetFormAndGoDashboard = () => {
    setSuccessReport(null);
    setStep(1);
    setActiveTab("dashboard");
  };

  return (
    <div id="calculator-section" className="max-w-3xl mx-auto pb-16 animate-fade-in">
      
      {/* Page header */}
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center justify-center gap-2">
          <Calculator className="w-6 h-6 text-emerald-500 animate-spin-slow" />
          Carbon Footprint Diagnostic questionnaire
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Enter your typical monthly habits to calculate your carbon equivalent output.
        </p>
      </div>

      {successReport ? (
        /* SUCCESS SUMMARY COMPLETED */
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 shadow-xl text-center space-y-6" id="calculator-success-panel">
          <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Emissions Mapping Computed!</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Your carbon output history log which dates <strong>{successReport.date}</strong> has been saved.
            </p>
          </div>

          {/* Metric circle display */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-teal-550/5 border border-emerald-500/10 max-w-md mx-auto grid grid-cols-2 gap-4 items-center">
            <div className="text-left py-2 border-r border-slate-150 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Total Output</span>
              <p className="text-3xl font-black text-emerald-500 mt-1">{successReport.computedTotal} <span className="text-xs text-slate-650 dark:text-slate-450 font-normal">kg CO₂e</span></p>
              <p className="text-[10px] text-slate-400 mt-1">~{(successReport.computedTotal / 1000).toFixed(2)} metric tons</p>
            </div>

            <div className="text-left py-2 pl-4">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Points Awarded</span>
              <p className="text-3xl font-black text-emerald-500 mt-1">+100 <span className="text-xs text-slate-650 dark:text-slate-450 font-normal">eco pts</span></p>
              <p className="text-[9px] text-slate-400 mt-1">Unlocked: 🏆 Carbon Scholar badge!</p>
            </div>
          </div>

          {/* Individual Category Sub-results */}
          <div className="grid grid-cols-5 gap-2 max-w-xl mx-auto text-xs font-semibold">
            <div className="p-2.5 bg-slate-50 dark:bg-slate-850 rounded-xl">
              <p className="text-slate-400 text-[9px] uppercase">Transport</p>
              <p className="font-extrabold text-slate-850 dark:text-white mt-1">{successReport.computedTransport} kg</p>
            </div>
            <div className="p-2.5 bg-slate-50 dark:bg-slate-850 rounded-xl">
              <p className="text-slate-400 text-[9px] uppercase">Utilities</p>
              <p className="font-extrabold text-slate-850 dark:text-white mt-1">{successReport.computedEnergy} kg</p>
            </div>
            <div className="p-2.5 bg-slate-50 dark:bg-slate-850 rounded-xl">
              <p className="text-slate-400 text-[9px] uppercase">Food</p>
              <p className="font-extrabold text-slate-850 dark:text-white mt-1">{successReport.computedFood} kg</p>
            </div>
            <div className="p-2.5 bg-slate-50 dark:bg-slate-850 rounded-xl">
              <p className="text-slate-400 text-[9px] uppercase">Waste</p>
              <p className="font-extrabold text-slate-850 dark:text-white mt-1">{successReport.computedWaste} kg</p>
            </div>
            <div className="p-2.5 bg-slate-50 dark:bg-slate-850 rounded-xl">
              <p className="text-slate-400 text-[9px] uppercase">Shopping</p>
              <p className="font-extrabold text-slate-850 dark:text-white mt-1">{successReport.computedShopping} kg</p>
            </div>
          </div>

          <div className="pt-4 flex justify-center gap-3">
            <button
              onClick={resetFormAndGoDashboard}
              className="inline-flex items-center gap-1.5 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-450 hover:to-teal-500 text-slate-950 font-bold rounded-xl text-xs transition-colors"
              id="calculator-success-dashboard-button"
            >
              Open Analytical Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => {
                setSuccessReport(null);
                setStep(1);
              }}
              className="px-6 py-3 bg-slate-100 dark:bg-slate-805 text-slate-700 dark:text-slate-350 text-xs font-bold rounded-xl transition-colors hover:bg-slate-200"
            >
              Re-calculate / New log
            </button>
          </div>
        </div>
      ) : (
        /* CURRENT STEPPED FORM */
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md space-y-6" id="calculator-form">
          
          {/* Form Progress Meter */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 font-bold">
              <span>Step {step} of {totalSteps}: {
                step === 1 ? "Transportation & Travel" :
                step === 2 ? "Household Utility Grids" :
                step === 3 ? "Nutrition & Organic Eats" :
                step === 4 ? "Household Trash & Recycling" :
                "Purchased Materials & Logistics"
              }</span>
              <span>{Math.round((step / totalSteps) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-300"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          {/* STEP 1: TRANSPORTATION */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in" id="step-transport">
              <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-850 pb-3">
                <div className="p-2 bg-indigo-55/15 rounded-lg text-indigo-550 dark:text-indigo-400">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white">Transportation Travel Rates</h3>
                  <p className="text-[11px] text-slate-400">Specify your approximate monthly motorized mileage.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-semibold text-slate-700 dark:text-slate-300">Estimated Monthly Miles Traveled:</label>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{transportMiles} miles</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="2500"
                    step="20"
                    value={transportMiles}
                    onChange={(e) => setTransportMiles(parseInt(e.target.value))}
                    className="w-full filter accent-indigo-500 bg-slate-205 h-2 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-450">
                    <span>0 mi (Active Commuter)</span>
                    <span>1000 mi (Average worker)</span>
                    <span>2500 mi+</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">Primary Travel Vehicle Frame:</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { type: "gasoline", label: "Gasoline Car", desc: "Standard fossil car" },
                      { type: "diesel", label: "Diesel Truck", desc: "Heavy fuel load" },
                      { type: "hybrid", label: "Hybrid vehicle", desc: "Partial electric grid" },
                      { type: "electric", label: "Pure Electric", desc: "Charged from power grids" },
                      { type: "transit", label: "Transit Rail/Bus", desc: "Shared passenger bus" },
                      { type: "flight", label: "Aviation Flights", desc: "Long range jets" },
                      { type: "bicycle", label: "Bicycle / Walk", desc: "Zero equivalent footprint" },
                    ].map((btn) => (
                      <button
                        type="button"
                        key={btn.type}
                        onClick={() => setTransportType(btn.type as any)}
                        className={`p-3 rounded-xl border text-left text-xs transition-all ${
                          transportType === btn.type
                            ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/10"
                            : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-100"
                        }`}
                      >
                        <p className="font-bold">{btn.label}</p>
                        <p className="text-[9px] opacity-75 mt-0.5">{btn.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: ENERGY */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in" id="step-energy">
              <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-850 pb-3">
                <div className="p-2 bg-teal-50/15 rounded-lg text-teal-600 dark:text-teal-400">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white">Household Utilities & Grids</h3>
                  <p className="text-[11px] text-slate-400">Electricity bills and winter heating parameters.</p>
                </div>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-semibold text-slate-700 dark:text-slate-300">Monthly Electricity Usage:</label>
                    <span className="font-mono font-bold text-teal-600 dark:text-teal-400">{electricityKwh} kWh</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="10"
                    value={electricityKwh}
                    onChange={(e) => setElectricityKwh(parseInt(e.target.value))}
                    className="w-full filter accent-teal-500 bg-slate-200 h-2 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-450">
                    <span>0 kWh (Solar panels)</span>
                    <span>350 kWh (Average flat)</span>
                    <span>1000 kWh+ (Large home)</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 dark:border-slate-850 pt-4">
                  <div className="space-y-2 sm:col-span-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">Heating Source</label>
                    <select
                      value={heatingType}
                      onChange={(e) => setHeatingType(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs py-2 px-3 rounded-lg text-slate-800 dark:text-slate-350 focus:outline-none"
                    >
                      <option value="gas">Natural Gas</option>
                      <option value="electric">Electric Heat Pump</option>
                      <option value="oil">Heating Fuel Oil</option>
                      <option value="solar">Geothermal / Passive Solar</option>
                    </select>
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <div className="flex justify-between items-center text-xs">
                      <label className="font-semibold text-slate-700 dark:text-slate-200">Heating Energy Value</label>
                      <span className="font-mono font-bold text-teal-600 dark:text-teal-400">{heatingValue} {heatingType === "gas" ? "Therms" : "units"}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={heatingValue}
                      onChange={(e) => setHeatingValue(parseInt(e.target.value))}
                      className="w-full filter accent-teal-550 bg-slate-200 h-2 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: FOOD NUTRITION */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in" id="step-food">
              <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-850 pb-3">
                <div className="p-2 bg-emerald-50/15 rounded-lg text-emerald-600 dark:text-emerald-400">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white">Nutrition Dietary Habits</h3>
                  <p className="text-[11px] text-slate-400">Food sourcing is highly correlated to global emissions.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">Typical Eating Style:</label>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                    {[
                      { id: "heavy-meat", label: "Beef & Meat Intensive", desc: "Beef or lamb almost daily" },
                      { id: "balanced", label: "Balanced / Moderate", desc: "Poultry, pork, fish, some grains" },
                      { id: "vegetarian", label: "Vegetarian Diet", desc: "No meat, incorporates cheese & eggs" },
                      { id: "vegan", label: "Pure Plant-Based (Vegan)", desc: "100% fruits, beans, and grains" },
                    ].map((btn) => (
                      <button
                        type="button"
                        key={btn.id}
                        onClick={() => setDietType(btn.id as any)}
                        className={`p-3 rounded-xl border text-left text-xs transition-all ${
                          dietType === btn.id
                            ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-700 dark:text-emerald-300 ring-2 ring-emerald-500/10"
                            : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-100"
                        }`}
                      >
                        <p className="font-bold">{btn.label}</p>
                        <p className="text-[9px] opacity-75 mt-0.5">{btn.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 border-t border-slate-100 dark:border-slate-850 pt-4">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-semibold text-slate-700 dark:text-slate-300">Organic Sourced / Local Sourced Fraction:</label>
                    <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{organicPercentage}% Organic</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={organicPercentage}
                    onChange={(e) => setOrganicPercentage(parseInt(e.target.value))}
                    className="w-full filter accent-emerald-500 bg-slate-200 h-2 rounded-lg cursor-pointer"
                  />
                  <p className="text-[10px] text-slate-500 leading-relaxed">
                    Buying local/organic ingredients limits cargo aviation shipping and intensive synthetic pesticides.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: WASTE & RECYCLING */}
          {step === 4 && (
            <div className="space-y-6 animate-fade-in" id="step-waste">
              <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-850 pb-3">
                <div className="p-2 bg-amber-50/15 rounded-lg text-amber-600 dark:text-amber-400">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white">Household Trash & Disposal</h3>
                  <p className="text-[11px] text-slate-400">Sorting behavior decreases landfill methane gases.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-semibold text-slate-700 dark:text-slate-300">Estimated Monthly Trash volume (kg):</label>
                    <span className="font-mono font-bold text-amber-600 dark:text-amber-400">{wasteVolumeField} kg / month</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="150"
                    value={wasteVolumeField}
                    onChange={(e) => setWasteVolumeField(parseInt(e.target.value))}
                    className="w-full filter accent-amber-500 bg-slate-200 h-2 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-450">
                    <span>0 kg (Zero-waste hero)</span>
                    <span>40 kg (Average single)</span>
                    <span>150 kg+ (Large household)</span>
                  </div>
                </div>

                <div className="space-y-2 border-t border-slate-100 dark:border-slate-850 pt-4">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-semibold text-slate-700 dark:text-slate-300">Recycled / Composting sorting fraction:</label>
                    <span className="font-mono font-bold text-amber-600 dark:text-amber-400">{recyclePercentage}% Separated</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={recyclePercentage}
                    onChange={(e) => setRecyclePercentage(parseInt(e.target.value))}
                    className="w-full filter accent-amber-500 bg-slate-200 h-2 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: MATERIAL SHOPPING */}
          {step === 5 && (
            <div className="space-y-6 animate-fade-in" id="step-shopping">
              <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-850 pb-3">
                <div className="p-2 bg-rose-50/15 rounded-lg text-rose-600 dark:text-rose-400">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white">Purchased Material Goods</h3>
                  <p className="text-[11px] text-slate-400">Clothing factories and electronic freight footprints.</p>
                </div>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">New Apparel Purchases</label>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">Items/month:</span>
                      <input
                        type="number"
                        min="0"
                        max="20"
                        value={clothingPurchases}
                        onChange={(e) => setClothingPurchases(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-12 text-center bg-white dark:bg-slate-900 border font-bold border-slate-200 text-xs py-1 rounded"
                      />
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">New Electronic Gadgets</label>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">Items/month:</span>
                      <input
                        type="number"
                        min="0"
                        max="10"
                        value={electronicPurchases}
                        onChange={(e) => setElectronicPurchases(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-12 text-center bg-white dark:bg-slate-900 border font-bold border-slate-200 text-xs py-1 rounded"
                      />
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">General Hardware & Misc</label>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">Items/month:</span>
                      <input
                        type="number"
                        min="0"
                        max="30"
                        value={generalPurchases}
                        onChange={(e) => setGeneralPurchases(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-12 text-center bg-white dark:bg-slate-900 border font-bold border-slate-200 text-xs py-1 rounded"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-gradient-to-br from-indigo-500/5 to-emerald-500/5 rounded-xl border border-slate-100 dark:border-slate-800 flex items-start gap-2 text-[10px] text-slate-500 dark:text-slate-400 mt-2">
                  <Sparkles className="w-5 h-5 text-indigo-500 flex-shrink-0 animate-bounce" />
                  <span>
                    Manufacturing consumer electronics carries massive upstream industrial overhead: producing a single average smartphone consumes roughly <strong>78 kg of CO₂ equivalent</strong> due to high-vacuum refining and heavy-metal mining cargo.
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Stepped Actions bar */}
          <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-850">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 1}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-colors border ${
                step === 1 
                  ? "border-slate-100 text-slate-300 cursor-not-allowed dark:border-slate-800" 
                  : "border-slate-200 text-slate-650 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-850"
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Previous step
            </button>

            {step < totalSteps ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-slate-900 hover:bg-slate-850 text-white rounded-lg text-xs font-bold transition-all"
                id="calculator-next-step"
              >
                Next section
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-450 hover:to-teal-500 text-slate-950 font-extrabold rounded-lg text-xs hover:shadow-md transition-all animate-bounce"
                id="calculator-submit"
              >
                Compute & Save Report
                <CheckCircle className="w-4 h-4" />
              </button>
            )}
          </div>

        </form>
      )}

    </div>
  );
}
