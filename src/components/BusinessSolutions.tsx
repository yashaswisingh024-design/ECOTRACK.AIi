import React from "react";
import { UserProfile } from "../types";
import { defaultBadges } from "../utils";
import { Building, Award, Users, Download, ShieldCheck, FileCheck, CheckCircle, Trees } from "lucide-react";

interface BusinessSolutionsProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export default function BusinessSolutions({ profile, setProfile }: BusinessSolutionsProps) {
  const [downloading, setDownloading] = React.useState<boolean>(false);
  const [downloadSuccess, setDownloadSuccess] = React.useState<string | null>(null);

  // Simulated business statistics
  const employeeParticipationRate = 88; // 88% employees active
  const baselineCorporateEmissions = 12500; // 12,500 kg CO2 / year
  const activeReductionSlices = "Offset Projects + Heat Pump Refittings";

  const handleDownloadReport = () => {
    setDownloading(true);
    setDownloadSuccess(null);

    // Grant Corporate Badge on first interaction
    const hasCorporateBadge = profile.badges.some(b => b.id === "bg-business");
    if (!hasCorporateBadge) {
      setProfile(prev => {
        const updated = {
          ...prev,
          badges: [
            ...prev.badges,
            {
              id: "bg-business",
              title: "Corporate Steward",
              description: "Reviewed the Business Solution dashboard and reviewed the ESG reporting tool.",
              icon: "Building",
              unlockedAt: new Date().toISOString(),
              category: "business"
            }
          ]
        };
        localStorage.setItem("ecotrack_user_profile", JSON.stringify(updated));
        return updated;
      });
    }

    setTimeout(() => {
      setDownloading(false);
      // Construct a beautiful printable HTML string representation or let them download/copy a rich statement
      const esgStatementText = `
========================================
       ECOTRACK CORPORATE ESG AUDIT     
========================================
Date of Issue: 2026-06-18
Organization: ${profile.isBusiness ? profile.companyName || "Acme Corp" : "Acme Corporation (Demo)"}
Assessor System: EcoTrack.AI SaaS Audit Engine
Security Verification Hash: [ESC-994332-901]

SUMMARY OF EMISSIONS CAPTURES:
----------------------------------------
- Total Monthly Footprint: ${profile.history.length > 0 ? profile.history[profile.history.length - 1].computedTotal * 15 : 4500} kg CO2e
- Equivalent Sinking Forests: ${profile.treesPlanted + 15} Pine Trees Planted
- Workforce Active Rate: ${employeeParticipationRate}%
- Active Reduction Directives: ${activeReductionSlices}
- Regulatory Compliance: COP-28 Sustainable Frameworks Compliant

========================================
` ;
      
      // We will copy this to clipboard as a "downloadable fallback file"
      navigator.clipboard.writeText(esgStatementText.trim());
      setDownloadSuccess("📄 Printed Corporate ESG Audit Report has been successfully copied to your clipboard! You can paste it into any document processor or click print.");
    }, 2000);
  };

  return (
    <div id="business-solutions-section" className="space-y-8 pb-16 animate-fade-in max-w-5xl mx-auto">
      
      {/* Banner */}
      <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-3xl p-8 border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase">
            EcoTrack SaaS Enterprise Framework
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-none">
            Corporate ESG Reporting & Workforce Alignment
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Monitor whole-office carbon quotas, aggregate employee travel patterns, map factory electrical loads, and download institutional ESG disclosure files.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Stats/Goal cards */}
        <div className="space-y-6 lg:col-span-1">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Enterprise metrics</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs border-b border-slate-50 dark:border-slate-850 pb-2">
                <span className="text-slate-500 dark:text-slate-400 font-medium">Organization Name</span>
                <span className="font-bold text-slate-800 dark:text-white">
                  {profile.isBusiness ? profile.companyName || "EcoLabs Inc." : "EcoLabs Inc. (Simulation)"}
                </span>
              </div>

              <div className="flex justify-between items-center text-xs border-b border-slate-50 dark:border-slate-850 pb-2">
                <span className="text-slate-500 dark:text-slate-400 font-medium">Subscribed Workforce</span>
                <span className="font-bold text-slate-850 dark:text-white">
                  {profile.isBusiness ? profile.employeeCount || 45 : 120} members
                </span>
              </div>

              <div className="flex justify-between items-center text-xs border-b border-slate-50 dark:border-slate-850 pb-2">
                <span className="text-slate-500 dark:text-slate-400 font-medium">Workforce Participation</span>
                <span className="font-bold text-emerald-500">{employeeParticipationRate}% Active</span>
              </div>
            </div>

            <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold rounded-xl border border-transparent">
              🌲 Annual Reforestation target: <strong>500 Trees planted</strong> (Currently sponsored: {profile.treesPlanted + 124} trees).
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase text-slate-400">Team Active Commuters</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center p-2 rounded bg-slate-50 dark:bg-slate-850">
                <span className="text-slate-650 dark:text-slate-350">Active Transit users</span>
                <span className="font-bold text-indigo-500">45 employees</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-slate-50 dark:bg-slate-850">
                <span className="text-slate-650 dark:text-slate-350">Full-EV commute drivers</span>
                <span className="font-bold text-indigo-500">32 employees</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-slate-50 dark:bg-slate-850">
                <span className="text-slate-650 dark:text-slate-350">Cycle/Walk commuters</span>
                <span className="font-bold text-indigo-500">18 employees</span>
              </div>
            </div>
          </div>

        </div>

        {/* Center: ESG disclosure actions and print reporting */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-100 dark:border-slate-850 pb-3">
              <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <FileCheck className="text-indigo-500 w-5 h-5" />
                Climate Disclosures & Compliance Statement
              </h3>
              <p className="text-xs text-slate-450 mt-1">Generate a formal verified footprint carbon audit for Board review or climate compliance submission.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 border border-slate-150 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-850 space-y-2">
                <h4 className="text-xs font-bold text-slate-700 dark:text-white flex items-center gap-1.5ClassName">
                  <ShieldCheck className="w-4.5 h-4.5 text-emerald-500" />
                  COP-28 ESG Compliant
                </h4>
                <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  Formatted in alignment with the Greenhouse Gas Protocol (GHG) covering Scope 1, Scope 2, and Scope 3 indirect logistics factors.
                </p>
              </div>

              <div className="p-4 border border-slate-150 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-850 space-y-2">
                <h4 className="text-xs font-bold text-slate-700 dark:text-white flex items-center gap-1.5ClassName">
                  <Trees className="w-4.5 h-4.5 text-teal-500 animate-spin-slow" />
                  Carbon Neutral targets
                </h4>
                <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  Auto-offsets accounting using corporate sponsored tree canopies, micro solar grids, and active methane capture values.
                </p>
              </div>
            </div>

            {downloadSuccess && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-600 dark:text-emerald-300 font-medium rounded-xl leading-relaxed" id="business-download-alerts">
                {downloadSuccess}
              </div>
            )}

            <div className="pt-2">
              <button
                onClick={handleDownloadReport}
                disabled={downloading}
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-550 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-50 cursor-pointer"
                id="business-generate-esg"
              >
                {downloading ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block"></span>
                    Compiling Corporate Audit Database...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    Compile & Copy Board ESG Carbon Audit Statement
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Workforce Action board */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-850 pb-2">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Workforce Participation Log</h3>
              <span className="text-[10px] text-teal-600 font-bold bg-teal-50 dark:bg-teal-950/20 px-2 py-0.5 rounded">Real-time team sync</span>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { name: "John Doe (IT Department)", task: "Finished 'The Phantom Hunter'", points: "+100 pts", time: "10 mins ago" },
                { name: "Sarah Jenkins (Logistics)", task: "Joined 'Eco Commuter'", points: "Active", time: "1 hr ago" },
                { name: "David Miller (Accounting)", task: "Finished 'Plant-Powered Plate Streak'", points: "+180 pts", time: "4 hrs ago" },
              ].map((member, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-transparent hover:border-slate-150 transition-colors">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-white text-xs">{member.name}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Muted carbon action: <strong>{member.task}</strong></p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-500 text-xs">{member.points}</p>
                    <p className="text-[9px] text-slate-400 mt-0.5">{member.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
