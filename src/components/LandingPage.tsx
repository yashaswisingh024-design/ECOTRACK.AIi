import { UserProfile } from "../types";
import { TreePine, ArrowRight, Activity, Award, CheckCircle2, Globe, Flame, ShieldCheck } from "lucide-react";
import React from "react";

interface LandingPageProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  setActiveTab: (tab: string) => void;
}

export default function LandingPage({ profile, setProfile, setActiveTab }: LandingPageProps) {
  const [offsetTons, setOffsetTons] = React.useState<number>(1.2);
  const [plantingFeedback, setPlantingFeedback] = React.useState<string | null>(null);

  // Constants
  const TREE_CAPTURE_CO2_YR = 22; // 22 kg CO2 per year average captured by a mature pine tree
  const requiredTrees = Math.ceil((offsetTons * 1000) / TREE_CAPTURE_CO2_YR);
  const pointsRequiredToPlant = 200; // 200 eco points plants a new tree

  const handlePlantVirtualTree = () => {
    if (profile.points < pointsRequiredToPlant) {
      setPlantingFeedback("⚠️ Insufficient Eco points! Join active Environmental Challenges in the 'Challenges' tab to earn more points.");
      setTimeout(() => setPlantingFeedback(null), 5000);
      return;
    }

    // Success
    setProfile(prev => {
      const updatedProfile = {
        ...prev,
        points: prev.points - pointsRequiredToPlant,
        treesPlanted: prev.treesPlanted + 1,
        // Award badge if they plant a tree
        badges: prev.badges.some(b => b.id === "bg-tree")
          ? prev.badges
          : [
              ...prev.badges,
              {
                id: "bg-tree",
                title: "Carbon Offsetter",
                description: "Volunteered resources or points to plant your first virtual reforestation tree.",
                icon: "Trees",
                unlockedAt: new Date().toISOString(),
                category: "offsets"
              }
            ]
      };
      localStorage.setItem("ecotrack_user_profile", JSON.stringify(updatedProfile));
      return updatedProfile;
    });

    setPlantingFeedback("🎉 Congratulations! You have successfully redeemed 200 Eco Points and planted a clean virtual tree! Your carbon offset metric has updated.");
    setTimeout(() => setPlantingFeedback(null), 6000);
  };

  const handleSimulateDirectPlanting = () => {
    // Allows user to simulate planting without checking points limit (as a direct sponsor demo)
    setProfile(prev => {
      const updatedProfile = {
        ...prev,
        treesPlanted: prev.treesPlanted + 1,
        badges: prev.badges.some(b => b.id === "bg-tree")
          ? prev.badges
          : [
              ...prev.badges,
              {
                id: "bg-tree",
                title: "Carbon Offsetter",
                description: "Volunteered resources or points to plant your first virtual reforestation tree.",
                icon: "Trees",
                unlockedAt: new Date().toISOString(),
                category: "offsets"
              }
            ]
      };
      localStorage.setItem("ecotrack_user_profile", JSON.stringify(updatedProfile));
      return updatedProfile;
    });

    setPlantingFeedback("🌱 You funded a real-world project! Simulating direct tree sponsorship. Added +1 tree to your personal environmental history.");
    setTimeout(() => setPlantingFeedback(null), 6000);
  };

  return (
    <div id="landing-container" className="space-y-12 pb-16 animate-fade-in">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-emerald-950 text-white shadow-2xl border border-emerald-950 p-8 sm:p-12 lg:p-16">
        
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <Globe className="w-4 h-4 animate-spin-slow text-teal-400" />
              Empowered Carbon Minimization
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none">
              A Cleaner Future Starts <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">With Action.</span>
            </h1>
            
            <p className="text-base sm:text-lg text-slate-300 max-w-lg leading-relaxed">
              Welcome back to <span className="text-emerald-400 font-semibold">EcoTrack AI</span>. Our advanced algorithm assists you in computing commutes, utility grids, eating impacts, and disposal volumes, suggesting personalized carbon offset pipelines.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setActiveTab("calculator")}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold py-3.5 px-6 rounded-xl hover:shadow-lg transition-transform hover:-translate-y-0.5"
                id="hero-cta-calculator"
              >
                Start Carbon Mapping
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => setActiveTab("ai-coach")}
                className="inline-flex items-center gap-2 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/60 text-emerald-350 hover:text-emerald-200 font-semibold py-3.5 px-6 rounded-xl transition-colors"
                id="hero-cta-ai-coach"
              >
                Consult AI Coach
              </button>
            </div>
            
            <div className="flex items-center gap-6 pt-4 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Vite + React 19 Engine
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Gemini 2.5-Flash Active
              </div>
            </div>
          </div>

          {/* Interactive Hero Asset */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-slate-700/30 p-6 space-y-6">
            <h3 className="text-lg font-bold text-teal-300 flex items-center gap-2">
              <TreePine className="w-5 h-5 text-emerald-400" />
              Live Tree Reforestation Tracker
            </h3>
            
            <p className="text-xs text-slate-300 leading-relaxed">
              Every Pine tree absorbs approximately 22 kg of carbon dioxide annually. Use your accumulated points from green challenges to offset your daily fossil emissions.
            </p>

            <div className="grid grid-cols-2 gap-4 pb-2">
              <div className="bg-slate-900/50 p-3.5 rounded-xl border border-slate-800">
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Tons to Offset</p>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="number"
                    value={offsetTons}
                    onChange={(e) => setOffsetTons(Math.max(0.1, parseFloat(e.target.value) || 0))}
                    className="w-full bg-transparent text-xl font-bold text-white focus:outline-none"
                    step="0.1"
                  />
                  <span className="text-xs text-emerald-400 font-bold">Tons</span>
                </div>
              </div>

              <div className="bg-slate-900/50 p-3.5 rounded-xl border border-slate-800">
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Pine Trees Required</p>
                <p className="text-xl font-bold text-white mt-1">
                  {requiredTrees} <span className="text-xs text-slate-400 font-normal">Trees</span>
                </p>
              </div>
            </div>

            {plantingFeedback && (
              <div className="p-3.5 rounded-xl border border-emerald-500/10 bg-emerald-500/10 text-xs text-emerald-300 animate-shake" id="planting-feedback">
                {plantingFeedback}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={handlePlantVirtualTree}
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold py-2.5 px-4 rounded-xl transition-colors"
                id="hero-plant-points"
              >
                Redeem {pointsRequiredToPlant} pts to plant 1 tree
              </button>
              <button
                onClick={handleSimulateDirectPlanting}
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700/80 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors"
                id="hero-plant-direct"
              >
                Sponsor 1 tree directly
              </button>
            </div>

            <div className="flex justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-700/30">
              <span>Your Accumulated Points: <strong>{profile.points} pts</strong></span>
              <span>Total Offset Forest: <strong>{profile.treesPlanted} Pine Trees</strong></span>
            </div>
          </div>

        </div>
      </section>

      {/* Highlights Bento-like grid */}
      <section className="space-y-6" id="landing-features">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            EcoTrack AI Interactive Suite
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            A comprehensive, fully localized mapping and diagnostic approach to neutralizing carbon output.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 p-6 flex flex-col justify-between transition-all">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 flex items-center justify-center">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">1. Carbon Diagnostic Mapping</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Log mileage, HVAC, diet varieties, recycling rates, and purchases. Our automated calculator updates historical records and compares monthly trajectories immediately.
              </p>
            </div>
            <button
              onClick={() => setActiveTab("calculator")}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:gap-2.5 transition-all"
            >
              Start Calculator
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 p-6 flex flex-col justify-between transition-all">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">2. Collaborative Eco Challenges</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Take part in structural local action drives like 'The Phantom Hunter' or 'Eco Commuter'. Track daily check-ins, earn badges, unlock trophies, and accrue points.
              </p>
            </div>
            <button
              onClick={() => setActiveTab("challenges")}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:gap-2.5 transition-all"
            >
              View Challenges
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 p-6 flex flex-col justify-between transition-all">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-500 flex items-center justify-center">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">3. Real-Time Gemini Advisor</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Consult our server-side LLM on climate sciences, heat-loss optimization, organic carbon indexes, and personalized reduction guides backed by real-time details.
              </p>
            </div>
            <button
              onClick={() => setActiveTab("ai-coach")}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 dark:text-teal-400 hover:gap-2.5 transition-all"
            >
              Consult AI Now
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* Infosection: Climate Change Impact & Awareness */}
      <section className="bg-gradient-to-r from-emerald-500/5 to-teal-500/5 rounded-3xl border border-emerald-500/10 p-8 sm:p-10 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
          
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Why Carbon Accounting Matters Today
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Global carbon concentrations have reached <strong>422 parts per million</strong>, a record in human history. Rising temperatures amplify crop system dehydration, coastal erosion, and extreme oceanic heating cycles. By charting our outputs, we build actionable mitigation pipelines.
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              An average individual generates approximately <strong>1.3 tons of CO2 equivalent per month</strong>. A global sustainable target to hold global warming limits within +1.5°C requires dropping this budget into <strong>0.3 tons/month</strong> by 2030. EcoTrack helps you bridge this transition loop seamlessly.
            </p>
            <div className="flex gap-4 pt-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                Data Authenticity
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <Flame className="w-4 h-4" />
                Zero Greenwashing
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
            <h4 className="text-xs font-bold uppercase text-slate-400">The Carbon Hierarchy</h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center p-2 rounded bg-slate-100 dark:bg-slate-800">
                <span className="font-medium text-slate-700 dark:text-slate-300">Heavy Carbon (fossil)</span>
                <span className="font-bold text-red-500">100% Impact</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-slate-100 dark:bg-slate-800">
                <span className="font-medium text-slate-700 dark:text-slate-300">Mitigation (EV/trains)</span>
                <span className="font-bold text-amber-500">-70% Savings</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-slate-100 dark:bg-slate-800">
                <span className="font-medium text-slate-700 dark:text-slate-300">Offsets (Reforestation)</span>
                <span className="font-bold text-emerald-500">Neutralized</span>
              </div>
            </div>
            <button
              onClick={() => setActiveTab("learning-center")}
              className="w-full text-center py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-bold transition-colors"
            >
              Open Climate Quiz & Articles
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
