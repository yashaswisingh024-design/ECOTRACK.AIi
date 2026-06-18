import React from "react";
import { UserProfile } from "./types";
import { getStoredUserProfile, saveUserProfile } from "./utils";

// Modular Component Imports
import Navigation from "./components/Navigation";
import LandingPage from "./components/LandingPage";
import Dashboard from "./components/Dashboard";
import CarbonCalculator from "./components/CarbonCalculator";
import AICoach from "./components/AICoach";
import EcoChallenges from "./components/EcoChallenges";
import LearningCenter from "./components/LearningCenter";
import BusinessSolutions from "./components/BusinessSolutions";
import ContactSupport from "./components/ContactSupport";

export default function App() {
  const [activeTab, setActiveTab] = React.useState<string>("landing");
  const [profile, setProfile] = React.useState<UserProfile>(getStoredUserProfile());
  const [darkMode, setDarkMode] = React.useState<boolean>(() => {
    const saved = localStorage.getItem("ecotrack_dark_mode");
    return saved === "true";
  });

  // Manage Dark/Light theme class applying
  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("ecotrack_dark_mode", String(darkMode));
  }, [darkMode]);

  // Handle switching profiles (Personal vs Business)
  const handleProfileToggle = (isBusiness: boolean) => {
    setProfile(prev => {
      const updated = {
        ...prev,
        isBusiness,
        companyName: isBusiness ? "Google Cloud Run Cooperative" : undefined,
        employeeCount: isBusiness ? 145 : undefined,
      };
      saveUserProfile(updated);
      return updated;
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 flex flex-col font-sans">
      
      {/* Dynamic Navigation */}
      <Navigation
        profile={profile}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onProfileToggle={handleProfileToggle}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Body content frame */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "landing" && (
          <LandingPage
            profile={profile}
            setProfile={setProfile}
            setActiveTab={setActiveTab}
          />
        )}
        {activeTab === "dashboard" && (
          <Dashboard
            profile={profile}
            setActiveTab={setActiveTab}
          />
        )}
        {activeTab === "calculator" && (
          <CarbonCalculator
            profile={profile}
            setProfile={setProfile}
            setActiveTab={setActiveTab}
          />
        )}
        {activeTab === "ai-coach" && (
          <AICoach
            profile={profile}
            setProfile={setProfile}
          />
        )}
        {activeTab === "challenges" && (
          <EcoChallenges
            profile={profile}
            setProfile={setProfile}
          />
        )}
        {activeTab === "learning-center" && (
          <LearningCenter
            profile={profile}
            setProfile={setProfile}
          />
        )}
        {activeTab === "business" && (
          <BusinessSolutions
            profile={profile}
            setProfile={setProfile}
          />
        )}
        {activeTab === "contact" && (
          <ContactSupport
            profile={profile}
          />
        )}
      </main>

      {/* Global Footer */}
      <footer className="border-t border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-900 py-8 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">
              © 2026 EcoTrack AI Inc. Greenhouse Gas Auditing Suite.
            </p>
            <p className="text-[10px] text-slate-400 mt-1 leading-normal">
              Empowering global individuals and enterprises to compute Scope 1-3 carbon outputs, backed by server-side Gemini 2.5-Flash capabilities.
            </p>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-semibold text-slate-400">
            <span className="flex items-center gap-1">🟢 Server Live</span>
            <span>•</span>
            <span className="text-emerald-500">COP-28 Standard</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
