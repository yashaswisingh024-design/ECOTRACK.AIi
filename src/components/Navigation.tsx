import React from "react";
import { UserProfile } from "../types";
import { Leaf, User, Building, Trees, Award, ChevronDown } from "lucide-react";

interface NavigationProps {
  profile: UserProfile;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onProfileToggle: (isBusiness: boolean) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Navigation({
  profile,
  activeTab,
  setActiveTab,
  onProfileToggle,
  darkMode,
  setDarkMode,
}: NavigationProps) {
  const [profileDropdownOpen, setProfileDropdownOpen] = React.useState(false);

  const tabs = [
    { id: "landing", label: "Home" },
    { id: "dashboard", label: "Dashboard" },
    { id: "calculator", label: "Calculator" },
    { id: "ai-coach", label: "AI Coach" },
    { id: "challenges", label: "Challenges" },
    { id: "learning-center", label: "Learning Center" },
    { id: "business", label: "Business Hub" },
    { id: "contact", label: "Support" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-emerald-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveTab("landing")} 
            className="flex items-center gap-2 cursor-pointer group"
            id="nav-logo"
          >
            <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-300">
              <Leaf className="w-6 h-6 animate-pulse" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              EcoTrack<span className="text-emerald-400 font-extrabold">.ai</span>
            </span>
          </div>

          {/* Center Navigation Tabs (Scrollable on mobile) */}
          <nav className="hidden lg:flex space-x-1" id="nav-desktop-tabs">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 font-semibold"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right Metrics & Profile Options */}
          <div className="flex items-center gap-3" id="nav-metrics-actions">
            
            {/* Quick Metrics display */}
            <div className="hidden md:flex items-center gap-4 bg-emerald-50/50 dark:bg-slate-800/50 px-3 py-1.5 rounded-full border border-emerald-100/50 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-1">
                <Award className="w-4 h-4 text-amber-500" />
                <span className="font-semibold">{profile.points}</span>
                <span className="opacity-85 text-[10px]">Points</span>
              </div>
              <div className="w-[1px] h-3 bg-emerald-200 dark:bg-slate-700"></div>
              <div className="flex items-center gap-1">
                <Trees className="w-4 h-4 text-emerald-500 animate-bounce" />
                <span className="font-semibold">{profile.treesPlanted}</span>
                <span className="opacity-85 text-[10px]">Planted</span>
              </div>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              title="Toggle theme"
              id="theme-toggle-button"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>

            {/* Client Mode Switch & Avatar Dropdown with explicit dropdown handler */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-1.5 p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                id="profile-dropdown-trigger"
              >
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-7 h-7 rounded-md object-cover border border-slate-300/60"
                />
                <span className="hidden sm:inline text-xs font-semibold text-slate-700 dark:text-slate-200 max-w-[100px] truncate">
                  {profile.isBusiness ? profile.companyName || "My Business" : profile.name}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {profileDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  id="profile-dropdown-menu"
                >
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                    <p className="text-xs text-slate-400 dark:text-slate-500">Currently Acting as</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {profile.isBusiness ? profile.companyName : profile.name}
                    </p>
                    <p className="text-[10px] text-slate-500 truncate">{profile.email}</p>
                  </div>

                  <div className="p-1">
                    <button
                      onClick={() => {
                        onProfileToggle(false);
                        setProfileDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-left text-xs transition-colors ${
                        !profile.isBusiness
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 font-semibold"
                          : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                      }`}
                      id="toggle-profile-personal"
                    >
                      <User className="w-3.5 h-3.5" />
                      <div>
                        <p className="font-medium text-xs">Personal Account</p>
                        <p className="text-[9px] opacity-75">Individual carbon tracking</p>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        onProfileToggle(true);
                        setProfileDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-left text-xs transition-colors mt-1 ${
                        profile.isBusiness
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 font-semibold"
                          : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                      }`}
                      id="toggle-profile-business"
                    >
                      <Building className="w-3.5 h-3.5" />
                      <div>
                        <p className="font-medium text-xs">Business Portal</p>
                        <p className="text-[9px] opacity-75">SaaS ESG metrics & goals</p>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Mobile Nav Scroll Rail for accessibility */}
        <div className="lg:hidden flex space-x-1 pb-2 overflow-x-auto scrollbar-none" id="nav-mobile-rail">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-none px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
                id={`tab-mobile-${tab.id}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
}
