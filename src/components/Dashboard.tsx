import React from "react";
import { UserProfile, EmissionLog } from "../types";
import { defaultBadges } from "../utils";
import { 
  Zap, 
  Trash2, 
  ShoppingBag, 
  Leaf, 
  Award, 
  Trees, 
  Sparkles, 
  AlertTriangle, 
  TrendingDown, 
  ChevronRight, 
  Share2 
} from "lucide-react";

interface DashboardProps {
  profile: UserProfile;
  setActiveTab: (tab: string) => void;
}

export default function Dashboard({ profile, setActiveTab }: DashboardProps) {
  const [selectedLogId, setSelectedLogId] = React.useState<string | null>(
    profile.history.length > 0 ? profile.history[profile.history.length - 1].id : null
  );

  const activeLog = profile.history.find(log => log.id === selectedLogId) || 
    (profile.history.length > 0 ? profile.history[profile.history.length - 1] : null);

  // Total calculated values of last metric
  const totalCo2 = activeLog ? activeLog.computedTotal : 0;
  const transportCo2 = activeLog ? activeLog.computedTransport : 0;
  const energyCo2 = activeLog ? activeLog.computedEnergy : 0;
  const foodCo2 = activeLog ? activeLog.computedFood : 0;
  const wasteCo2 = activeLog ? activeLog.computedWaste : 0;
  const shoppingCo2 = activeLog ? activeLog.computedShopping : 0;

  // Track primary emission driver
  let primaryDriver = "None";
  let maxDriverAmount = 0;
  if (activeLog) {
    const drivers = [
      { name: "Transportation", value: activeLog.computedTransport },
      { name: "Home Energy", value: activeLog.computedEnergy },
      { name: "Eating Habits", value: activeLog.computedFood },
      { name: "Waste Disposal", value: activeLog.computedWaste },
      { name: "Shopping Behavior", value: activeLog.computedShopping },
    ];
    const top = drivers.reduce((prev, current) => (prev.value > current.value) ? prev : current);
    if (top.value > 0) {
      primaryDriver = top.name;
      maxDriverAmount = top.value;
    }
  }

  // Calculate score colors
  const score = profile.sustainabilityScore;
  const getScoreColor = (val: number) => {
    if (val >= 80) return { text: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-950/20", border: "border-emerald-200", stroke: "#10b981" };
    if (val >= 50) return { text: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-950/20", border: "border-amber-250", stroke: "#f59e0b" };
    return { text: "text-rose-500", bg: "bg-rose-50 dark:bg-rose-950/20", border: "border-rose-200", stroke: "#f43f5e" };
  };
  const scoreTheme = getScoreColor(score);

  // Dynamic advice generator based on drivers
  const getDynamicAdvice = () => {
    if (!activeLog) return ["Please fill out the Carbon Questionnaire in the 'Calculator' tab to unlock dynamic suggestions."];
    
    const advice: string[] = [];
    if (primaryDriver === "Transportation") {
      advice.push("🚗 Transportation is your heaviest emission contributor. Swapping or carpooling 3 days a week cuts up to 30% immediately.");
      advice.push("🚴 For short market trips under 3-5 miles, walk or ride a hybrid bike. It generates exactly zero greenhouse gases!");
    } else if (primaryDriver === "Home Energy") {
      advice.push("⚡ Your household electrical draw is high. Investigate utility 'phantom loads' by pulling standby sockets when idle.");
      advice.push("🌡️ Lowering your winter thermostat by 2 degrees can immediately scale down gas grid inputs by 5-8% monthly.");
    } else if (primaryDriver === "Eating Habits") {
      advice.push("🥗 Livestock grazing fuels substantial methane. Try adopting 'Meatless Monday' eating habits to shave off several kg of carbon.");
      advice.push("🗑️ High food trash releases landfills decay. Plan precise meal recipes and begin composting organic materials.");
    } else if (primaryDriver === "Waste Disposal") {
      advice.push("♻️ Landfill decomposition drives significant emissions. Solidify sorting protocols to get recycled rates past 70%.");
    } else if (primaryDriver === "Shopping Behavior") {
      advice.push("🛍️ Consumer material lifecycles carry freight overhead. Settle on second-hand gear or limit brand-new apparel shopping.");
    }
    
    advice.push("🌱 Plant virtual Trees in the 'Home' tab by redeeming 200 eco points to build an ecological buffer forest.");
    return advice;
  };

  // Safe chart data mapping
  const sortedLogs = [...profile.history].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  // Custom SVG Bar Chart constants
  const chartHeight = 120;
  const chartWidth = 480;
  const maxVal = Math.max(...profile.history.map(l => l.computedTotal), 100);

  // Offset simulation sharing
  const [copiedLink, setCopiedLink] = React.useState(false);
  const handleShareReport = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  return (
    <div id="dashboard-container" className="space-y-8 pb-16 animate-fade-in">
      
      {/* Header and Log Chooser */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            Sustainability Account Analytics
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Compare historic carbon diagnostics and review dynamic micro-suggestions.
          </p>
        </div>

        {profile.history.length > 0 && (
          <div className="flex items-center gap-1.5 self-stretch sm:self-auto bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            <span className="text-[10px] text-slate-500 px-2 font-bold uppercase">Select Log:</span>
            <select
              value={selectedLogId || ""}
              onChange={(e) => setSelectedLogId(e.target.value)}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 text-xs font-semibold py-1 px-3 rounded-lg text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              id="dashboard-log-selector"
            >
              {sortedLogs.map((log) => (
                <option key={log.id} value={log.id}>
                  {log.date} ({Math.round(log.computedTotal)} kg)
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {profile.history.length === 0 ? (
        /* Empty State */
        <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-4" id="dashboard-empty-state">
          <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto animate-bounce">
            <Leaf className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">Begin Your Carbon Portrait</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
            You don't have any logged emissions yet. Complete the quick Carbon Footprint Calculator to unlock carbon scoring and trends charts!
          </p>
          <button
            onClick={() => setActiveTab("calculator")}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500 text-slate-950 font-bold rounded-xl text-xs hover:bg-emerald-450 transition-colors"
          >
            Launch Calculator Form
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        /* Populated Dashboard */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard-grids">
          
          {/* Column 1: Score Circle Gauge & Quick Stats */}
          <div className="space-y-6 lg:col-span-1">
            
            {/* Sustainability Score Dial */}
            <div className={`bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center text-center transition-all`}>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Sustainability Score</h3>
              
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  {/* Track ring */}
                  <circle
                    cx="80"
                    cy="80"
                    r="68"
                    stroke="#e2e8f0"
                    strokeWidth="10"
                    fill="transparent"
                    className="dark:stroke-slate-800"
                  />
                  {/* Progress ring */}
                  <circle
                    cx="80"
                    cy="80"
                    r="68"
                    stroke={scoreTheme.stroke}
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 68}
                    strokeDashoffset={2 * Math.PI * 68 * (1 - score / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                
                {/* Score Number inside */}
                <div className="absolute flex flex-col items-center">
                  <span className={`text-4xl font-extrabold tracking-tight ${scoreTheme.text}`}>{score}</span>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">out of 100</span>
                </div>
              </div>

              {/* Score level badges */}
              <div className={`mt-4 px-3 py-1 rounded-full text-xs font-semibold ${scoreTheme.bg} ${scoreTheme.text} border border-transparent`}>
                {score >= 80 ? "Eco Guardian 🌳" : score >= 50 ? "Eco Transitioner ⚡" : "High Carbon Risk ⚠️"}
              </div>

              <div className="mt-4 text-[11px] text-slate-500 leading-relaxed">
                {score >= 80 
                  ? "Outstanding balance. You emit near-sustainable carbon boundaries." 
                  : score >= 50 
                    ? "Adequate start. You can achieve 'Guardian' levels by optimizing transport styles." 
                    : "High risk grids. Reduce meat frequencies and commute fossil miles."}
              </div>
            </div>

            {/* Core Metrics summary cards */}
            <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Historical Totals</h3>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <p className="text-[10px] text-slate-350">Monthly Emissions</p>
                  <p className="text-lg font-black text-emerald-400 mt-1">{Math.round(totalCo2)} <span className="text-[10px] text-white">kg</span></p>
                </div>

                <div className="bg-white/5 p-3 rounded-xl border border-white/5 font-semibold">
                  <p className="text-[10px] text-slate-350">Active Target Goal</p>
                  <p className="text-lg font-black text-emerald-400 mt-1">{profile.monthlyGoalKg} <span className="text-[10px] text-white">kg</span></p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
                <div className="flex items-center gap-1.5 text-emerald-300">
                  <TrendingDown className="w-4 h-4" />
                  Target Differential
                </div>
                <span className={`font-bold ${totalCo2 <= profile.monthlyGoalKg ? 'text-emerald-300' : 'text-red-300'}`}>
                  {totalCo2 <= profile.monthlyGoalKg 
                    ? `🟢 Under goal by ${Math.round(profile.monthlyGoalKg - totalCo2)} kg` 
                    : `🔴 Over goal by ${Math.round(totalCo2 - profile.monthlyGoalKg)} kg`}
                </span>
              </div>
            </div>

          </div>

          {/* Column 2 & 3: Historic Linear charts + Category-wise grids */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Trend Chart (Fully Custom Professional SVG) */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Emission Trend Progress</h3>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Monthly footprint (kg CO2 equivalente)</p>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block"></span>
                  Historic Logs
                </div>
              </div>

              {/* Render dynamic inline SVG */}
              <div className="w-full overflow-x-auto">
                <svg viewBox={`0 0 ${chartWidth} ${chartHeight + 30}`} className="w-full h-auto min-w-[380px]" id="dashboard-svg-trend-chart">
                  {/* Grid Lines */}
                  <line x1="30" y1="10" x2={chartWidth - 10} y2="10" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-slate-850" />
                  <line x1="30" y1="50" x2={chartWidth - 10} y2="50" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-slate-850" />
                  <line x1="30" y1="90" x2={chartWidth - 10} y2="90" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-slate-850" />
                  <line x1="30" y1={chartHeight} x2={chartWidth - 10} y2={chartHeight} stroke="#94a3b8" strokeWidth="1" className="dark:stroke-slate-700" />

                  {/* Render Columns/Bars dynamically */}
                  {sortedLogs.map((log, index) => {
                    // X Coordinates
                    const spacing = (chartWidth - 60) / Math.max(sortedLogs.length - 1, 1);
                    const x = 40 + index * (sortedLogs.length === 1 ? 0 : spacing);
                    
                    // Height and Y calculation (maxVal maps to chartHeight pixels, 0 maps to y=chartHeight)
                    const normalizedHeight = (log.computedTotal / maxVal) * (chartHeight - 15);
                    const barHeight = Math.max(8, normalizedHeight);
                    const y = chartHeight - barHeight;

                    const isCurrent = log.id === selectedLogId;

                    return (
                      <g key={log.id} className="cursor-pointer group" onClick={() => setSelectedLogId(log.id)}>
                        {/* Interactive Bar Hover guide */}
                        <rect
                          x={x - 15}
                          y="5"
                          width="30"
                          height={chartHeight}
                          fill="transparent"
                          className="hover:fill-slate-550/5 dark:hover:fill-slate-800/20"
                        />
                        
                        {/* Emission rect */}
                        <rect
                          x={x - 10}
                          y={y}
                          width="20"
                          height={barHeight}
                          rx="4"
                          fill={isCurrent ? "url(#emerald-gradient)" : "#94a3b8"}
                          opacity={isCurrent ? 1 : 0.65}
                          className="transition-all duration-300 group-hover:opacity-100"
                        />

                        {/* Top total label */}
                        <text
                          x={x}
                          y={y - 4}
                          textAnchor="middle"
                          fontSize="9px"
                          fontWeight="bold"
                          className="fill-slate-600 dark:fill-slate-300 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          {Math.round(log.computedTotal)} kg
                        </text>

                        {/* Month/Date label at bottom */}
                        <text
                          x={x}
                          y={chartHeight + 18}
                          textAnchor="middle"
                          fontSize="9px"
                          className="fill-slate-500 dark:fill-slate-400 font-semibold"
                        >
                          {log.date.substring(5)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Gradient definition */}
                  <defs>
                    <linearGradient id="emerald-gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-100 dark:border-slate-850 pt-3 mt-3">
                <span>⚡ Click on any bar segment above to focus detail diagnostics.</span>
                <span>Max emission tracked: <strong>{Math.round(maxVal)} kg CO2/mo</strong></span>
              </div>
            </div>

            {/* Category breakdown (Progress bars) & Recommendation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Category Breakdown list */}
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
                <div className="border-b border-slate-100 dark:border-slate-850 pb-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase">Category Emission Factors</h4>
                  <p className="text-xs text-slate-550 dark:text-slate-400 mt-1">Breakdown for report: <strong>{activeLog?.date}</strong></p>
                </div>

                <div className="space-y-3.5">
                  {[
                    { label: "Transportation", value: transportCo2, color: "bg-indigo-500", rawVal: transportCo2 },
                    { label: "Utility Grids (Home)", value: energyCo2, color: "bg-teal-500", rawVal: energyCo2 },
                    { label: "Nutrition & Eats", value: foodCo2, color: "bg-emerald-500", rawVal: foodCo2 },
                    { label: "Trash & Landfill Waste", value: wasteCo2, color: "bg-amber-500", rawVal: wasteCo2 },
                    { label: "Material Purchases", value: shoppingCo2, color: "bg-rose-500", rawVal: shoppingCo2 },
                  ].map((cat, idx) => {
                    const ratio = totalCo2 > 0 ? (cat.value / totalCo2) * 100 : 0;
                    return (
                      <div key={idx} className="space-y-1 text-xs">
                        <div className="flex justify-between items-center font-medium">
                          <span className="text-slate-700 dark:text-slate-300">{cat.label}</span>
                          <span className="text-slate-500 dark:text-slate-400">{Math.round(cat.rawVal)} kg ({Math.round(ratio)}%)</span>
                        </div>
                        <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${cat.color} rounded-full transition-all duration-700`}
                            style={{ width: `${ratio}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Smart AI suggestions */}
              <div className="bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                    <Sparkles className="w-4 h-4 animate-spin-slow" />
                    Smart Coach Guidelines
                  </div>
                  
                  <div className="px-2.5 py-1 text-[9px] font-bold bg-white dark:bg-slate-850 border border-emerald-100 dark:border-slate-750 rounded text-slate-700 dark:text-slate-300">
                    🔥 HEAVIEST OUTFLOW DRIVER: <strong className="text-emerald-500">{primaryDriver}</strong> ({Math.round(maxDriverAmount)} kg CO₂ eq)
                  </div>

                  <div className="space-y-2 text-xs text-slate-650 dark:text-slate-350" id="smart-coach-list">
                    {getDynamicAdvice().map((val, key) => (
                      <div key={key} className="flex items-start gap-2 leading-relaxed">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0"></div>
                        <p>{val}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 pt-4">
                  <button
                    onClick={() => setActiveTab("ai-coach")}
                    className="text-xs font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1 hover:gap-1.5 transition-all"
                  >
                    Discuss on AI Chatroom
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <button
                    onClick={handleShareReport}
                    className="text-xs font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 inline-flex items-center gap-1 transition-all"
                  >
                    <Share2 className="w-3 h-3" />
                    {copiedLink ? "Copied Link!" : "Share Profile"}
                  </button>
                </div>
              </div>

            </div>

            {/* Badges Display */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Earned Badges & Unlocks ({profile.badges.length}/{defaultBadges.length})</h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {defaultBadges.map((badge) => {
                  const unlocked = profile.badges.find(b => b.id === badge.id);
                  return (
                    <div 
                      key={badge.id}
                      className={`p-3 rounded-xl border text-center flex flex-col items-center justify-between transition-all ${
                        unlocked 
                          ? "bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-emerald-500/20 shadow-sm" 
                          : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-40 hover:opacity-60"
                      }`}
                      title={badge.description}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 text-base ${
                        unlocked ? "text-emerald-500 bg-emerald-50" : "text-slate-400 bg-slate-100"
                      }`}>
                        {badge.id === "bg-explorer" && <Leaf className="w-4 h-4" />}
                        {badge.id === "bg-ai" && <Sparkles className="w-4 h-4" />}
                        {badge.id === "bg-tree" && <Trees className="w-4 h-4" />}
                        {badge.id === "bg-badge-challenge" && <Award className="w-4 h-4" />}
                        {badge.id === "bg-scholar" && <Award className="w-4 h-4" />}
                        {badge.id === "bg-business" && <Zap className="w-4 h-4" />}
                      </div>

                      <div>
                        <p className="text-[10px] font-bold text-slate-800 dark:text-slate-100 truncate w-full max-w-[90px]">{badge.title}</p>
                        <p className="text-[8px] text-slate-400 mt-0.5">{unlocked ? "Unlocked 🟢" : "Locked 🔒"}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
