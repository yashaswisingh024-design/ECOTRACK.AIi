import React from "react";
import { UserProfile, Challenge } from "../types";
import { defaultChallenges } from "../utils";
import { Award, Flame, Sparkles, CheckCircle2, Trees, Play, Check } from "lucide-react";

interface EcoChallengesProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export default function EcoChallenges({ profile, setProfile }: EcoChallengesProps) {
  // Safe challenge list with join status
  const getAugmentedChallenges = (): Challenge[] => {
    return defaultChallenges.map(ch => {
      const isJoined = profile.activeChallenges.includes(ch.id);
      const isCompleted = profile.completedChallenges.includes(ch.id);
      return {
        ...ch,
        isJoined,
        isCompleted,
        progressPercent: isCompleted ? 100 : (isJoined ? 20 : 0) // Simulates 20% partial completion to offer check-in metrics
      };
    });
  };

  const [challenges, setChallenges] = React.useState<Challenge[]>(getAugmentedChallenges());
  const [completeFeedback, setCompleteFeedback] = React.useState<string | null>(null);

  React.useEffect(() => {
    setChallenges(getAugmentedChallenges());
  }, [profile]);

  const handleJoin = (id: string) => {
    setProfile(prev => {
      const updated = {
        ...prev,
        activeChallenges: prev.activeChallenges.includes(id) 
          ? prev.activeChallenges 
          : [...prev.activeChallenges, id]
      };
      localStorage.setItem("ecotrack_user_profile", JSON.stringify(updated));
      return updated;
    });
  };

  const handleSimulateCheckin = (id: string) => {
    const ch = challenges.find(item => item.id === id);
    if (!ch) return;

    // Simulate complete achievement
    setProfile(prev => {
      const activeFiltered = prev.activeChallenges.filter(cid => cid !== id);
      const completedUpdated = prev.completedChallenges.includes(id)
        ? prev.completedChallenges
        : [...prev.completedChallenges, id];

      // Unlock 'bg-badge-challenge' (Empowered Activist badge)
      const hasChallengeBadge = prev.badges.some(b => b.id === "bg-badge-challenge");
      const updatedBadges = [...prev.badges];
      if (!hasChallengeBadge) {
        updatedBadges.push({
          id: "bg-badge-challenge",
          title: "Empowered Activist",
          description: "Successfully finished your first eco-friendly carbon challenge.",
          icon: "Award",
          unlockedAt: new Date().toISOString(),
          category: "challenges"
        });
      }

      const updated = {
        ...prev,
        points: prev.points + ch.pointsReward,
        activeChallenges: activeFiltered,
        completedChallenges: completedUpdated,
        badges: updatedBadges
      };

      localStorage.setItem("ecotrack_user_profile", JSON.stringify(updated));
      return updated;
    });

    setCompleteFeedback(`🎉 Excellent! You checked off: "${ch.title}". Awarded +${ch.pointsReward} eco-points and recorded ${ch.co2ReductionValue} kg of mitigated atmospheric carbon!`);
    setTimeout(() => setCompleteFeedback(null), 6000);
  };

  return (
    <div id="challenges-section" className="space-y-8 pb-16 animate-fade-in max-w-5xl mx-auto">
      
      {/* Intro info box */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            🌳 Collaborative Eco-challenges Board
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Adopt progressive habits, track carbon reduction targets, and redeem points for virtual reforestation forestry.
          </p>
        </div>

        <div className="flex gap-4 text-xs font-semibold">
          <div className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 px-3.5 py-2 rounded-xl text-center">
            <p className="text-[10px] text-slate-400 uppercase">Challenges Compl.</p>
            <p className="text-base font-black mt-0.5">{profile.completedChallenges.length}</p>
          </div>
          <div className="bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 px-3.5 py-2 rounded-xl text-center">
            <p className="text-[10px] text-slate-400 uppercase">Accumulated Points</p>
            <p className="text-base font-black mt-0.5">{profile.points} pts</p>
          </div>
        </div>
      </div>

      {completeFeedback && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-600 dark:text-emerald-300 font-medium animate-bounce shadow-md" id="challenge-alerts">
          {completeFeedback}
        </div>
      )}

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="challenges-grid">
        {challenges.map((ch) => (
          <div 
            key={ch.id}
            className={`bg-white dark:bg-slate-900 border rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between transition-all ${
              ch.isCompleted 
                ? "border-emerald-500/10 shadow-sm opacity-90" 
                : ch.isJoined 
                  ? "border-indigo-500/20 ring-1 ring-indigo-500/5 bg-slate-50/20 dark:bg-slate-900" 
                  : "border-slate-105 dark:border-slate-800"
            }`}
          >
            <div className="space-y-4">
              {/* Card Title Header with Category Indicator */}
              <div className="flex justify-between items-start">
                <span className={`px-2.5 py-1 rounded text-[9px] font-bold uppercase ${
                  ch.category === "transport" ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-300" :
                  ch.category === "energy" ? "bg-teal-50 text-teal-600 dark:bg-teal-950/30 dark:text-teal-300" :
                  ch.category === "food" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300" :
                  ch.category === "waste" ? "bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-300" :
                  "bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-300"
                }`}>
                  {ch.category}
                </span>

                <div className="flex items-center gap-2 text-[10px] text-slate-450">
                  <span>⏱️ {ch.durationDays} Days</span>
                </div>
              </div>

              <div>
                <h3 className="text-base font-extrabold text-slate-800 dark:text-white leading-tight">
                  {ch.title}
                </h3>
                <p className="text-xs text-slate-550 dark:text-slate-450 leading-relaxed mt-2">
                  {ch.description}
                </p>
              </div>

              {/* Footprint saving details */}
              <div className="grid grid-cols-2 gap-3 pt-1 text-[11px] font-medium text-slate-600 dark:text-slate-350">
                <div className="flex items-center gap-1">
                  <Flame className="w-4 h-4 text-emerald-500" />
                  Estimated CO₂ Saved: <strong className="text-emerald-500">{ch.co2ReductionValue} kg</strong>
                </div>
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4 text-amber-500" />
                  Eco-Reward: <strong className="text-amber-500">+{ch.pointsReward} pts</strong>
                </div>
              </div>

              {/* Progress Bar (if active or done) */}
              {(ch.isJoined || ch.isCompleted) && (
                <div className="space-y-1 pt-2">
                  <div className="flex justify-between text-[10px] font-bold text-slate-500">
                    <span>Task Mileage Target:</span>
                    <span className="text-emerald-500">{ch.progressPercent}% Complete</span>
                  </div>
                  <div className="w-full bg-slate-105 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-300 ${ch.isCompleted ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                      style={{ width: `${ch.progressPercent}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Actions banner */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-850 flex gap-2">
              {ch.isCompleted ? (
                <div className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-emerald-5 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 text-xs font-semibold rounded-xl border border-emerald-500/10">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Completed & Pointed!
                </div>
              ) : ch.isJoined ? (
                <div className="w-full flex gap-2">
                  <button
                    onClick={() => handleSimulateCheckin(ch.id)}
                    className="flex-1 py-2 px-4 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer inline-flex items-center justify-center gap-1"
                  >
                    <Check className="w-4 h-4" />
                    Simulate Finish Check-in
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleJoin(ch.id)}
                  className="w-full py-2.5 border border-emerald-500/15 bg-emerald-500/5 hover:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-xl transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  Accept & Join Challenge
                </button>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
